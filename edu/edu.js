/* Soignote, édition pédagogique.
   Outil de révision pour étudiants en soins infirmiers : cas cliniques fictifs uniquement.
   Aucun calcul n'est fait sur les données d'un vrai patient. */

/* ===================== Version gratuite / complète ===================== */
const EDU_KEY="soignote-edu-licence";
const EDU_SHOP_URL="";                 /* À compléter : lien de paiement Stripe (Payment Link) */
const EDU_CONTACT="[e-mail de contact]"; /* À compléter */
const CODE_ALPHA="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
/* Code de licence : SGN-XXXX-XXXX ; les 2 derniers caractères sont une somme de contrôle des 6 premiers.
   Protection simple, côté appareil : elle décourage le partage mais ne remplace pas un vrai serveur de licences. */
function codeCheck(body){let h=7;for(const ch of body){h=(h*31+CODE_ALPHA.indexOf(ch)+11)%1024}return CODE_ALPHA[h%32]+CODE_ALPHA[(h>>5)%32]}
function codeValid(code){const c=String(code||"").toUpperCase().replace(/[^A-Z0-9]/g,"");if(!/^SGN[A-Z0-9]{8}$/.test(c))return false;const b=c.slice(3,9);if([...b].some(x=>!CODE_ALPHA.includes(x)))return false;return codeCheck(b)===c.slice(9)}
function eduFull(){try{return codeValid(localStorage.getItem(EDU_KEY))}catch(e){return false}}
/* Version gratuite : les 2 premières fiches de chaque spécialité + 3 types d'exercices. */
const FREE_FICHES=(()=>{const s=new Set(),n={};F.forEach(f=>{n[f.cat]=(n[f.cat]||0)+1;if(n[f.cat]<=2)s.add(f.id)});return s})();
const eduCanOpen=id=>eduFull()||FREE_FICHES.has(id);

/* ===================== Outils de génération ===================== */
const rnd=(a,b,step=1)=>a+step*Math.floor(Math.random()*(Math.floor((b-a)/step)+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const fr=(x,d=2)=>Number(x).toLocaleString("fr-FR",{maximumFractionDigits:d});
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};

/* Chaque générateur renvoie {q, unit, ans, tol (tolérance relative), steps[]} ou {q, choices[], good, steps[]} */
const EX={
volume:{t:"Volume à prélever",d:"Dose prescrite et présentation du médicament",free:true,gen(){
  const c=pick([["Furosémide",20,2,[20,40,60]],["Morphine (diluée)",10,10,[2,3,4,5]],["Amoxicilline (reconstituée)",1000,20,[250,500,750]],["Paracétamol",1000,100,[500,650,750]],["Héparine",25000,5,[5000,7500,12500]],["Kétoprofène (dilué)",100,100,[50,75]],["Métoclopramide",10,2,[5,10]]]);
  const [n,q,v,doses]=c,dose=pick(doses),u=n==="Héparine"?"UI":"mg",ans=dose*v/q;
  return {q:`Prescription : ${n} ${fr(dose)} ${u}. Présentation : ${fr(q)} ${u} dans ${fr(v)} ml. Quel volume prélever ?`,unit:"ml",ans,tol:.02,
    steps:[`Concentration = ${fr(q)} ${u} ÷ ${fr(v)} ml = ${fr(q/v,3)} ${u}/ml`,`Volume = dose ÷ concentration = ${fr(dose)} ÷ ${fr(q/v,3)} = ${fr(ans)} ml`,`Règle de trois : ${fr(q)} ${u} → ${fr(v)} ml, donc ${fr(dose)} ${u} → ${fr(dose)} × ${fr(v)} ÷ ${fr(q)} = ${fr(ans)} ml`]};}},
gouttes:{t:"Débit en gouttes/min",d:"Perfusion par gravité, perfuseur standard",free:true,gen(){
  const vol=pick([250,500,1000,1500,2000]),h=pick([1,2,4,6,8,12,24]),g=pick([20,20,20,15]);
  const ans=vol*g/(h*60);
  return {q:`Passer ${fr(vol)} ml en ${h} h avec un ${g===20?"perfuseur standard (20 gouttes/ml)":"transfuseur (15 gouttes/ml)"}. Combien de gouttes par minute ?`,unit:"gouttes/min",ans,tol:.04,round:true,
    steps:[`Gouttes/min = volume (ml) × gouttes/ml ÷ durée (min)`,`= ${fr(vol)} × ${g} ÷ ${h*60} = ${fr(ans,1)}`,`Arrondi : ≈ ${Math.round(ans)} gouttes/min`]};}},
debit:{t:"Débit en ml/h",d:"Pompe volumétrique",free:true,gen(){
  const vol=pick([50,100,250,500,1000]),m=pick([30,60,90,120,240,360,480,720]);const ans=vol/(m/60);
  return {q:`Passer ${fr(vol)} ml en ${m>=60&&m%60===0?(m/60)+" h":m+" min"}. Quel débit régler sur la pompe ?`,unit:"ml/h",ans,tol:.02,
    steps:[`Débit = volume ÷ durée en heures`,`= ${fr(vol)} ÷ ${fr(m/60)} = ${fr(ans,1)} ml/h`]};}},
concentration:{t:"Dilution et concentration",d:"Concentration finale d'une seringue",gen(){
  const q=pick([5,10,20,25,50,100,250,500]),v=pick([10,20,40,50]);const ans=q/v;
  return {q:`On dilue ${fr(q)} mg de produit pour obtenir ${v} ml au total. Quelle est la concentration finale ?`,unit:"mg/ml",ans,tol:.02,
    steps:[`Concentration = quantité ÷ volume total = ${fr(q)} ÷ ${v} = ${fr(ans,3)} mg/ml`]};}},
pse:{t:"Seringue électrique (mg/h)",d:"Prescription en mg/h",gen(){
  const q=pick([50,100,250,500]),v=50,dose=pick([1,2,3,4,5,8,10,20].filter(x=>x<=q/2));const ans=dose/(q/v);
  return {q:`Seringue de ${fr(q)} mg dans ${v} ml. Prescription : ${fr(dose)} mg/h. Débit du PSE ?`,unit:"ml/h",ans,tol:.02,
    steps:[`Concentration = ${fr(q)} ÷ ${v} = ${fr(q/v,2)} mg/ml`,`Débit = dose horaire ÷ concentration = ${fr(dose)} ÷ ${fr(q/v,2)} = ${fr(ans,2)} ml/h`]};}},
psekg:{t:"Seringue électrique (µg/kg/min)",d:"Amines, posologie au poids",gen(){
  const kg=rnd(50,100,5),mg=pick([5,8,10,25]),v=50,poso=pick([0.1,0.2,0.25,0.3,0.5,1,2,5].filter(p=>mg>=10||p<=1));
  const ugmin=poso*kg,ugh=ugmin*60,conc=mg*1000/v,ans=ugh/conc;
  return {q:`Patient fictif de ${kg} kg. Prescription : ${fr(poso)} µg/kg/min. Seringue : ${mg} mg dans ${v} ml. Débit du PSE ?`,unit:"ml/h",ans,tol:.03,
    steps:[`Dose par minute = ${fr(poso)} × ${kg} = ${fr(ugmin,1)} µg/min`,`Dose par heure = ${fr(ugmin,1)} × 60 = ${fr(ugh,0)} µg/h`,`Concentration = ${mg} mg = ${mg*1000} µg dans ${v} ml = ${fr(conc,1)} µg/ml`,`Débit = ${fr(ugh,0)} ÷ ${fr(conc,1)} = ${fr(ans,2)} ml/h`]};}},
o2:{t:"Autonomie d'une bouteille d'O2",d:"Pression, volume, débit",gen(){
  const b=pick([200,180,150,120,100,80]),vb=pick([5,5,15,2]),d=pick([2,3,4,6,9,12,15]);const brut=b*vb/d,ans=brut*0.9;
  return {q:`Bouteille de ${vb} l à ${b} bar, débit ${d} l/min. Autonomie en minutes, en gardant 10 % de marge de sécurité ?`,unit:"min",ans,tol:.03,round:true,
    steps:[`Volume disponible = pression × volume = ${b} × ${vb} = ${b*vb} l`,`Durée = ${b*vb} ÷ ${d} = ${fr(brut,0)} min`,`Avec 10 % de marge : ${fr(brut,0)} × 0,9 ≈ ${Math.round(ans)} min (${Math.floor(ans/60)} h ${String(Math.round(ans%60)).padStart(2,"0")})`]};}},
imc:{t:"IMC",d:"Indice de masse corporelle",gen(){
  const kg=rnd(45,120),cm=rnd(150,195);const ans=kg/((cm/100)**2);
  const cls=ans<18.5?"insuffisance pondérale":ans<25?"corpulence normale":ans<30?"surpoids":"obésité";
  return {q:`Patient fictif : ${kg} kg, ${cm} cm. Calcule l'IMC.`,unit:"kg/m²",ans,tol:.02,
    steps:[`IMC = poids ÷ taille² = ${kg} ÷ (${fr(cm/100)})² = ${kg} ÷ ${fr((cm/100)**2,3)} = ${fr(ans,1)} kg/m²`,`Repère adulte : ${cls}`]};}},
clairance:{t:"Clairance de Cockcroft-Gault",d:"Fonction rénale estimée",gen(){
  const age=rnd(25,90),kg=rnd(45,100),sexe=pick(["homme","femme"]),cr=rnd(60,260,5);const k=sexe==="homme"?1.23:1.04,ans=k*(140-age)*kg/cr;
  return {q:`Patient fictif : ${sexe}, ${age} ans, ${kg} kg, créatinine ${cr} µmol/l. Clairance estimée (Cockcroft-Gault) ?`,unit:"ml/min",ans,tol:.05,round:true,
    steps:[`Formule en µmol/l : k × (140 − âge) × poids ÷ créatinine, avec k = 1,23 (homme) ou 1,04 (femme)`,`= ${k.toLocaleString("fr-FR")} × ${140-age} × ${kg} ÷ ${cr} = ${fr(ans,0)} ml/min`]};}},
glasgow:{t:"Score de Glasgow",d:"Coter un patient décrit",gen(){
  const Y=[[4,"ouvre les yeux spontanément"],[3,"ouvre les yeux à l'appel"],[2,"ouvre les yeux à la douleur"],[1,"n'ouvre pas les yeux"]];
  const V=[[5,"répond de façon orientée"],[4,"tient des propos confus"],[3,"prononce des mots inappropriés"],[2,"émet des sons incompréhensibles"],[1,"n'émet aucun son"]];
  const M=[[6,"obéit aux ordres"],[5,"localise la douleur"],[4,"retire le membre à la douleur (évitement)"],[3,"présente une flexion anormale (décortication)"],[2,"présente une extension (décérébration)"],[1,"ne bouge pas"]];
  const y=pick(Y),v=pick(V),m=pick(M),ans=y[0]+v[0]+m[0];
  return {q:`Un patient fictif ${y[1]}, ${v[1]} et ${m[1]}. Quel est son score de Glasgow ?`,unit:"/ 15",ans,tol:0,round:true,
    steps:[`Yeux : ${y[0]} · Verbal : ${v[0]} · Moteur : ${m[0]}`,`Total = ${ans} / 15${ans<=8?" : coma grave, protection des voies aériennes à discuter":""}`]};}},
news2:{t:"Score NEWS2",d:"Calculer le score à partir de constantes",gen(){
  const rr=pick([8,10,14,18,22,26]),spo2=pick([90,93,95,97]),o2=pick([0,0,2]),sbp=pick([88,95,105,120,140]),hr=pick([45,72,95,115,135]),cons=pick([0,0,0,3]),t=pick([35,35.8,37,38.4,39.4]);
  const s={rr:rr<=8?3:rr<=11?1:rr<=20?0:rr<=24?2:3,spo2:spo2<=91?3:spo2<=93?2:spo2<=95?1:0,sbp:sbp<=90?3:sbp<=100?2:sbp<=110?1:sbp<=219?0:3,hr:hr<=40?3:hr<=50?1:hr<=90?0:hr<=110?1:hr<=130?2:3,t:t<=35?3:t<=36?1:t<=38?0:t<=39?1:2};
  const ans=s.rr+s.spo2+o2+s.sbp+s.hr+cons+s.t;
  return {q:`Constantes fictives : FR ${rr}/min, SpO2 ${spo2} % (échelle 1) ${o2?"sous O2":"à l'air"}, PAS ${sbp} mmHg, FC ${hr}/min, ${cons?"confusion nouvelle":"alerte"}, T° ${fr(t,1)} °C. Score NEWS2 total ?`,unit:"points",ans,tol:0,round:true,
    steps:[`FR ${s.rr} + SpO2 ${s.spo2} + O2 ${o2} + PAS ${s.sbp} + FC ${s.hr} + conscience ${cons} + T° ${s.t} = ${ans}`,ans>=7?"≥ 7 : risque élevé, appel médical urgent":ans>=5?"5-6 : risque moyen, évaluation médicale rapide":Object.values(s).includes(3)||cons===3?"Un paramètre à 3 : risque faible-moyen, évaluation médicale":"Risque faible"]};}},
gds:{t:"Gaz du sang",d:"Identifier le trouble acido-basique",gen(){
  const C=[
   ["pH 7,25 · PaCO2 60 mmHg · HCO3 26 mmol/l","Acidose respiratoire aiguë","pH bas, PaCO2 haute : origine respiratoire. HCO3 peu modifié : pas encore de compensation rénale (aiguë). Ex. : surdosage en morphiniques."],
   ["pH 7,34 · PaCO2 65 mmHg · HCO3 34 mmol/l","Acidose respiratoire chronique compensée","PaCO2 haute et HCO3 élevé (+3,5 par 10 mmHg) : le rein compense. Typique d'une BPCO."],
   ["pH 7,15 · PaCO2 22 mmHg · HCO3 8 mmol/l","Acidose métabolique compensée par la respiration","HCO3 bas = métabolique. Winter : PaCO2 attendue = 1,5 × 8 + 8 = 20 ± 2 → compensation adaptée (respiration de Kussmaul). Ex. : acidocétose."],
   ["pH 7,28 · PaCO2 40 mmHg · HCO3 18 mmol/l","Acidose mixte (métabolique + respiratoire)","HCO3 bas mais PaCO2 normale alors que la compensation attendue serait ≈ 35 : il y a aussi un défaut respiratoire (épuisement)."],
   ["pH 7,52 · PaCO2 28 mmHg · HCO3 22 mmol/l","Alcalose respiratoire aiguë","pH haut, PaCO2 basse : hyperventilation (douleur, anxiété, EP débutante)."],
   ["pH 7,49 · PaCO2 48 mmHg · HCO3 36 mmol/l","Alcalose métabolique","HCO3 élevé, PaCO2 un peu haute par compensation (0,7 × 36 + 21 ≈ 46). Ex. : vomissements, diurétiques."],
   ["pH 7,40 · PaCO2 40 mmHg · HCO3 24 mmol/l","Équilibre acido-basique normal","Toutes les valeurs sont dans les normes."],
   ["pH 7,30 · PaCO2 32 mmHg · HCO3 15 mmol/l · Na 140 · Cl 115","Acidose métabolique à trou anionique normal","TA = 140 − (115 + 15) = 10 : normal → acidose hyperchlorémique, par ex. diarrhée."],
   ["pH 7,22 · PaCO2 28 mmHg · HCO3 11 mmol/l · Na 138 · Cl 100 · lactates 7","Acidose métabolique à trou anionique augmenté","TA = 138 − (100 + 11) = 27 : augmenté, lactates élevés → acidose lactique (choc)."]];
  const c=pick(C),labels=[...new Set(C.map(x=>x[1]))];
  const choices=shuffle([c[1],...shuffle(labels.filter(l=>l!==c[1])).slice(0,3)]);
  return {q:`Gaz du sang artériel d'un patient fictif : ${c[0]}. Quel est le trouble ?`,choices,good:c[1],steps:[c[2]]};}}
};
const EX_ORDER=["volume","gouttes","debit","concentration","pse","psekg","o2","imc","clairance","glasgow","news2","gds"];

/* ===================== Interface Entraînement ===================== */
const EX_STATS_KEY="soignote-edu-stats";
let exStats={};try{exStats=JSON.parse(localStorage.getItem(EX_STATS_KEY)||"{}")||{}}catch(e){}
const saveStats=()=>{try{localStorage.setItem(EX_STATS_KEY,JSON.stringify(exStats))}catch(e){}};
const exAllowed=k=>eduFull()||EX[k].free;
function renderTrain(){
  app.innerHTML=`<section class="hero">
    <div class="eyebrow">Entraînement · cas fictifs corrigés</div>
    <h1>Calculs de doses, <mark>sans stress</mark>.</h1>
    <p>Des exercices générés à l’infini, sur des patients fictifs, avec la correction pas à pas. Idéal pour préparer les évaluations de calculs de doses.</p>
    <div class="stats"><span><b>${EX_ORDER.length}</b> types d’exercices</span><span><b>${Object.values(exStats).reduce((a,s)=>a+(s.n||0),0)}</b> faits</span><span><b>${Object.values(exStats).reduce((a,s)=>a+(s.ok||0),0)}</b> réussis</span></div>
  </section>
  <section class="grid">${EX_ORDER.map(k=>{const e=EX[k],s=exStats[k]||{},lock=!exAllowed(k);
    return `<button class="card" style="--c:var(--accent)" data-ex="${k}">${lock?'<span class="marks">🔒</span>':""}<span class="tag">${lock?"Version complète":"Exercice"}</span><h3>${esc(e.t)}</h3><p>${esc(e.d)}</p><p style="font-size:.8rem">${s.n?`${s.ok||0} / ${s.n} réussis`:"Pas encore commencé"}</p></button>`}).join("")}</section>
  <p class="note">Exercices d’entraînement sur cas fictifs. Soignote n’est pas un outil d’aide à la prescription ni au calcul de doses pour un patient réel.</p>`;
  app.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>{const k=b.dataset.ex;if(!exAllowed(k)){location.hash="unlock";return}location.hash="ex-"+k});
}
function renderExercise(k){
  if(!EX[k]){go("train");return}
  if(!exAllowed(k)){renderUnlock();return}
  const e=EX[k],it=e.gen();let done=false;
  app.innerHTML=`<section class="quiz">
    <button class="back" id="exback">← Entraînement</button>
    <div class="qcard" style="--c:var(--accent)"><span class="tag">${esc(e.t)}</span>
      <h2 style="margin-top:10px">${esc(it.q)}</h2>
      ${it.choices?`<div class="btnrow" style="flex-direction:column">${it.choices.map((c,i)=>`<button class="btn" data-ch="${i}" style="text-align:left">${esc(c)}</button>`).join("")}</div>`
      :`<div class="news2-row" style="margin-top:14px"><label for="exans">Ta réponse<small>${esc(it.unit)}</small></label><input id="exans" inputmode="decimal" autocomplete="off" placeholder="ex. 2,5"></div>
        <div class="btnrow"><button class="btn primary" id="excheck">Vérifier</button><button class="btn" id="exshow">Voir la correction</button></div>`}
      <div id="exfb"></div>
    </div>
    <div class="btnrow"><button class="btn primary" id="exnext">Exercice suivant</button></div>
  </section>`;
  const fb=document.getElementById("exfb");
  const finish=(ok,given)=>{
    if(!done){done=true;const s=exStats[k]||(exStats[k]={n:0,ok:0});s.n++;if(ok)s.ok++;saveStats()}
    const good=it.choices?it.good:`${fr(it.round?Math.round(it.ans):it.ans,2)} ${it.unit}`;
    fb.innerHTML=`<div class="answer" style="${ok?"":"background:var(--danger-bg)"}"><b>${ok?"Juste !":given===null?"Correction":"Pas tout à fait."}</b> Réponse attendue : <b>${esc(good)}</b>
      <ol style="margin:8px 0 0;padding-left:20px">${it.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>`;
  };
  if(it.choices){app.querySelectorAll("[data-ch]").forEach(b=>b.onclick=()=>{const c=it.choices[+b.dataset.ch],ok=c===it.good;
    app.querySelectorAll("[data-ch]").forEach(x=>{const cc=it.choices[+x.dataset.ch];x.disabled=true;if(cc===it.good)x.classList.add("good");else if(x===b)x.classList.add("bad")});finish(ok,c)})}
  else{
    const inp=document.getElementById("exans");
    const check=()=>{const v=readNum(inp.value,true);if(v===null){fb.innerHTML=`<div class="answer" style="background:var(--danger-bg)">Saisis un nombre (la virgule est acceptée).</div>`;return}
      const target=it.round?Math.round(it.ans):it.ans;const ok=it.tol===0?Math.round(v)===Math.round(target):Math.abs(v-it.ans)<=Math.max(it.tol*Math.abs(it.ans),0.05)||(it.round&&Math.round(v)===Math.round(it.ans));finish(ok,v)};
    document.getElementById("excheck").onclick=check;inp.addEventListener("keydown",ev=>{if(ev.key==="Enter")check()});
    document.getElementById("exshow").onclick=()=>finish(false,null);
  }
  document.getElementById("exnext").onclick=()=>renderExercise(k);
  document.getElementById("exback").onclick=()=>{history.replaceState(null,"",location.pathname+location.search);go("train")};
  window.scrollTo(0,0);
}

/* ===================== Déblocage ===================== */
function renderUnlock(){
  const full=eduFull();
  app.innerHTML=`<section class="privacy">
    <div class="eyebrow">Version complète</div>
    <h1>${full?"Version complète activée ✓":"Débloque tout Soignote"}</h1>
    <div class="privacy-grid">
      <section class="privacy-card safe"><h2>Version gratuite</h2><ul class="privacy-list"><li>${FREE_FICHES.size} fiches (2 par spécialité)</li><li>3 types d’exercices de calcul</li><li>Quiz sur les fiches gratuites</li></ul></section>
      <section class="privacy-card info"><h2>Version complète</h2><ul class="privacy-list"><li>Les ${F.length} fiches et le quiz complet</li><li>${EX_ORDER.length} types d’exercices corrigés, à l’infini</li><li>Fonctionne hors connexion, mises à jour incluses</li></ul></section>
    </div>
    ${full?"":`<p style="margin-top:16px">${EDU_SHOP_URL?`<a class="btn primary" href="${esc(EDU_SHOP_URL)}" rel="noopener" style="text-decoration:none;display:inline-block">Acheter la version complète</a>`:`<span class="btn" style="display:inline-block">Lien d’achat bientôt disponible</span>`}</p>
    <section class="news2-card" style="margin-top:16px"><h2>J’ai un code</h2>
      <div class="news2-row"><label for="lic">Code d’activation<small>Format SGN-XXXX-XXXX, reçu après l’achat</small></label><input id="lic" autocomplete="off" autocapitalize="characters" placeholder="SGN-XXXX-XXXX"></div>
      <div class="btnrow"><button class="btn primary" id="licgo">Activer</button></div><div id="licmsg"></div></section>`}
    <p class="note">Le code est conservé sur cet appareil uniquement. Une question ? ${esc(EDU_CONTACT)}</p>
  </section>`;
  const b=document.getElementById("licgo");
  if(b)b.onclick=()=>{const v=document.getElementById("lic").value,m=document.getElementById("licmsg");
    if(codeValid(v)){try{localStorage.setItem(EDU_KEY,v.toUpperCase().replace(/[^A-Z0-9]/g,""))}catch(e){}m.innerHTML=`<div class="answer">Version complète activée. Merci !</div>`;setTimeout(()=>go("home"),900)}
    else m.innerHTML=`<div class="answer" style="background:var(--danger-bg)">Code non reconnu. Vérifie la saisie.</div>`};
  window.scrollTo(0,0);
}

/* ===================== Pages légales ===================== */
const LEGAL={
 avertissement:["Avertissement pédagogique",[
  ["Finalité",["Soignote est un outil de révision destiné aux étudiants en soins infirmiers et à leurs formateurs.","Il n’a pas de finalité médicale : il ne sert ni à poser un diagnostic, ni à décider d’un traitement, ni à calculer une dose pour un patient réel."]],
  ["Exercices",["Tous les exercices portent sur des patients et des situations fictifs, générés automatiquement.","Les valeurs et posologies citées sont des exemples d’entraînement : elles ne remplacent ni la prescription médicale, ni les protocoles de l’établissement, ni le résumé des caractéristiques du produit."]],
  ["Contenu",["Les fiches sont des synthèses de révision. Elles peuvent comporter des simplifications et ne remplacent pas les cours ni les recommandations officielles en vigueur."]]]],
 mentions:["Mentions légales",[
  ["Éditeur",["[Nom et prénom de l’éditeur], entrepreneur individuel","SIRET : [à compléter]","Adresse : [à compléter]","Contact : "+EDU_CONTACT,"Directeur de la publication : [nom]"]],
  ["Hébergement",["[Nom de l’hébergeur, adresse, téléphone] (ex. GitHub Inc. ou autre prestataire)"]],
  ["Propriété intellectuelle",["Les textes, exercices et éléments graphiques de Soignote sont protégés. Toute reproduction ou rediffusion sans autorisation est interdite."]]]],
 cgv:["Conditions générales de vente",[
  ["Objet",["Les présentes conditions encadrent la vente d’une licence d’utilisation de la version complète de Soignote, contenu numérique fourni sans support matériel."]],
  ["Prix et paiement",["Prix indiqué TTC sur la page d’achat : [prix] €. TVA non applicable, article 293 B du CGI (si franchise en base).","Paiement sécurisé par le prestataire de paiement ; le code d’activation est envoyé par e-mail."]],
  ["Licence",["Licence personnelle, non transférable, pour [nombre] appareils de l’acheteur.","Accès aux mises à jour pendant [durée ou « la durée de vie du produit »]."]],
  ["Droit de rétractation",["Conformément à l’article L221-28 13° du Code de la consommation, l’acheteur accepte l’exécution immédiate du contenu numérique et renonce expressément à son droit de rétractation lors de la commande. Cette case doit être cochée sur la page de paiement."]],
  ["Responsabilité",["Soignote est un outil pédagogique : l’éditeur ne saurait être tenu responsable d’un usage clinique contraire à sa finalité."]],
  ["Litiges",["Droit français. En cas de litige, recours possible à un médiateur de la consommation : [nom et coordonnées du médiateur].","Contact préalable : "+EDU_CONTACT]]]],
 confidentialite:["Politique de confidentialité",[
  ["Données traitées dans l’application",["Aucun compte, aucune donnée de santé. L’application garde seulement sur l’appareil : favoris, fiches révisées, scores d’entraînement et code d’activation.","Ces données ne sont pas transmises à l’éditeur."]],
  ["Achat",["Lors de l’achat, le prestataire de paiement traite nom, e-mail et moyen de paiement selon sa propre politique. L’éditeur conserve l’e-mail et le code délivré pour le support et les obligations comptables (10 ans)."]],
  ["Vos droits",["Accès, rectification, effacement : écrire à "+EDU_CONTACT+". Réclamation possible auprès de la CNIL (cnil.fr)."]]]]
};
function renderLegal(k){
  const L=LEGAL[k];if(!L){go("home");return}
  app.innerHTML=`<section class="privacy"><button class="back" id="lgback">← Accueil</button><h1 style="margin-top:8px">${esc(L[0])}</h1>
    <div class="privacy-grid" style="grid-template-columns:1fr">${L[1].map(([h,l])=>`<section class="privacy-card info"><h2>${esc(h)}</h2><ul class="privacy-list">${l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>`).join("")}</div>
    <p class="note">Modèle à faire relire par un professionnel du droit avant la mise en vente.</p></section>`;
  document.getElementById("lgback").onclick=()=>{history.replaceState(null,"",location.pathname+location.search);go("home")};
  window.scrollTo(0,0);
}
