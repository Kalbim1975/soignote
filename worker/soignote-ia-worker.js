/**
 * Soignote – passerelle IA (Cloudflare Worker, offre gratuite)
 *
 * Rôle : la PWA appelle CE worker, jamais l'API d'IA directement.
 * Les clés restent côté serveur (secrets Cloudflare), invisibles dans l'appli.
 * Bascule automatique : Groq -> Mistral -> Gemini si un fournisseur
 * répond 429 (quota atteint) ou tombe en panne.
 *
 * Secrets à créer dans Cloudflare (Settings > Variables and Secrets) :
 *   GROQ_API_KEY, MISTRAL_API_KEY, GEMINI_API_KEY  (au moins une des trois)
 * Variable (texte) :
 *   ALLOWED_ORIGIN = https://ton-domaine-soignote.fr
 */

const PROVIDERS = [
  {
    name: "groq",
    url: "https://api.groq.com/openai/v1/chat/completions",
    key: "GROQ_API_KEY",
    model: "openai/gpt-oss-120b",
  },
  {
    name: "mistral",
    url: "https://api.mistral.ai/v1/chat/completions",
    key: "MISTRAL_API_KEY",
    model: "mistral-small-latest",
  },
  {
    name: "gemini",
    url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    key: "GEMINI_API_KEY",
    model: "gemini-flash-latest",
  },
];

// Cadre imposé à chaque requête : l'IA reformule et interroge,
// elle ne produit jamais de posologie ni de calcul de dose.
const SYSTEM_PROMPT = `Tu es l'assistant de révision de Soignote, pour des étudiants infirmiers (IFSI) en France.
Réponds en français, de façon claire et concise.
Tu t'appuies uniquement sur le contenu de la fiche fournie par l'utilisateur.
Tu ne donnes JAMAIS de posologie, de dose, de débit ni de calcul de dilution :
dans ce cas, renvoie l'étudiant vers l'outil de calcul de Soignote et vers le protocole de son service.
Si la fiche ne contient pas l'information, dis-le au lieu d'inventer.`;

const MAX_INPUT_CHARS = 12000;

// Limite simple anti-abus : 20 requêtes par tranche de 10 min et par adresse IP
// (mémoire de l'instance Cloudflare, suffisant pour protéger le quota gratuit).
const LIMIT = 20, WINDOW_MS = 10 * 60 * 1000;
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT;
}

function cors(origin, allowed) {
  return {
    "Access-Control-Allow-Origin": origin === allowed ? origin : allowed,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "";
    const headers = cors(origin, allowed);

    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (request.method !== "POST") return json({ error: "Méthode non autorisée" }, 405, headers);
    if (allowed && origin !== allowed) return json({ error: "Origine non autorisée" }, 403, headers);

    const ip = request.headers.get("CF-Connecting-IP") || "inconnu";
    if (tooMany(ip)) return json({ error: "Trop de demandes. Patiente quelques minutes." }, 429, headers);

    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ error: "JSON invalide" }, 400, headers);
    }

    // Attendu : { fiche: "texte de la fiche", question: "consigne de l'étudiant" }
    const fiche = String(payload.fiche || "").slice(0, MAX_INPUT_CHARS);
    const question = String(payload.question || "").slice(0, 2000);
    if (!question) return json({ error: "Question manquante" }, 400, headers);

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `FICHE :\n${fiche}\n\nDEMANDE :\n${question}` },
    ];

    const errors = [];
    for (const p of PROVIDERS) {
      const apiKey = env[p.key];
      if (!apiKey) continue;
      try {
        const res = await fetch(p.url, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
          body: JSON.stringify({ model: p.model, messages, temperature: 0.3, max_tokens: 1200 }),
        });
        if (res.status === 429 || res.status >= 500) {
          errors.push(`${p.name}: ${res.status}`);
          continue; // quota ou panne -> fournisseur suivant
        }
        if (!res.ok) {
          errors.push(`${p.name}: ${res.status} ${(await res.text()).slice(0, 200)}`);
          continue;
        }
        const data = await res.json();
        const answer = data?.choices?.[0]?.message?.content?.trim();
        if (answer) return json({ answer, provider: p.name }, 200, headers);
        errors.push(`${p.name}: réponse vide`);
      } catch (e) {
        errors.push(`${p.name}: ${e.message}`);
      }
    }

    return json(
      { error: "Assistant IA indisponible pour le moment. Les fiches restent consultables hors ligne.", details: errors },
      503,
      headers
    );
  },
};
