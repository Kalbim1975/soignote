# Passerelle IA de Soignote (Cloudflare Worker)

Soignote n'appelle jamais une IA directement : la PWA envoie la fiche et la question à ce Worker. Les clés API restent cachées chez Cloudflare.

- Bascule automatique Groq → Mistral → Gemini en cas de quota atteint (429) ou de panne.
- Seul le site `ALLOWED_ORIGIN` est accepté, avec une limite de 20 demandes par tranche de 10 minutes par appareil.
- Le prompt système interdit toute posologie, dose, débit ou calcul de dilution.

## Déploiement (offre gratuite)

1. Clés gratuites : https://console.groq.com/keys et https://console.mistral.ai/api-keys (Gemini en option : https://aistudio.google.com/app/apikey).
2. https://dash.cloudflare.com → Workers & Pages → Create → Worker → nom `soignote-ia` → Deploy, puis Edit code : coller `soignote-ia-worker.js` → Deploy.
3. Settings → Variables and Secrets :
   - Secret `GROQ_API_KEY`, secret `MISTRAL_API_KEY` (et `GEMINI_API_KEY` si besoin)
   - Texte `ALLOWED_ORIGIN` = `https://kalbim1975.github.io`
4. Copier l'adresse du Worker (`https://soignote-ia.<ton-sous-domaine>.workers.dev`) et la mettre dans `index.html` : `const AI_URL="…";`. Changer aussi `VERSION` dans `sw.js`.

Tant que `AI_URL` est vide, l'assistant est masqué et l'appli fonctionne exactement comme avant, hors ligne compris.
