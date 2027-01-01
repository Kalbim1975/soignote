/* Soignote : lexique des abréviations.
   Toucher une abréviation soulignée en pointillé affiche sa signification ; page complète : #lexique. */
const ABBR={
"AAP":"Antiagrégant plaquettaire","ABCDE":"Airway, Breathing, Circulation, Disability, Exposure : évaluation systématique du patient grave",
"ACFA":"Arythmie complète par fibrillation atriale","ACR":"Arrêt cardio-respiratoire","ACSOS":"Agressions cérébrales secondaires d'origine systémique (hypoxie, hypotension, hyperthermie, glycémie…)",
"AES":"Accident d'exposition au sang","AINS":"Anti-inflammatoire non stéroïdien","AIT":"Accident ischémique transitoire",
"AOD":"Anticoagulant oral direct (apixaban, rivaroxaban, dabigatran…)","AOMI":"Artériopathie oblitérante des membres inférieurs",
"ARA2":"Antagoniste des récepteurs de l'angiotensine II (sartan)","ASAT":"Aspartate aminotransférase (transaminase)","ALAT":"Alanine aminotransférase (transaminase)",
"ASIA":"Échelle de cotation des lésions médullaires (American Spinal Injury Association)","AVC":"Accident vasculaire cérébral","AVK":"Antivitamine K (warfarine, fluindione…)",
"AVPU":"Alert, Verbal, Pain, Unresponsive : évaluation rapide de la conscience","BAV":"Bloc auriculo-ventriculaire","BBD":"Bloc de branche droit","BBG":"Bloc de branche gauche",
"BLED":"HAS-BLED : score du risque hémorragique sous anticoagulant","BPCO":"Bronchopneumopathie chronique obstructive","C3G":"Céphalosporine de 3ᵉ génération (ceftriaxone, céfotaxime)",
"CATS":"Trousse de garrot tactique (Combat Application Tourniquet)","CCP":"Concentré de complexe prothrombinique (= PPSB)","CFTR":"Gène et protéine impliqués dans la mucoviscidose",
"CGR":"Concentré de globules rouges","CHA2DS2":"CHA2DS2-VASc : score du risque d'AVC dans la fibrillation atriale","CI":"Contre-indication","CIVD":"Coagulation intravasculaire disséminée",
"CO":"Monoxyde de carbone","CPAP":"Ventilation en pression positive continue","CPK":"Créatine phosphokinase (enzyme musculaire)","CRP":"Protéine C réactive (marqueur d'inflammation)",
"DEP":"Débit expiratoire de pointe","DFG":"Débit de filtration glomérulaire","DSA":"Défibrillateur semi-automatique","DAE":"Défibrillateur automatisé externe",
"ECBU":"Examen cytobactériologique des urines","ECG":"Électrocardiogramme","EP":"Embolie pulmonaire","EN":"Échelle numérique de la douleur (0 à 10)",
"ERC":"European Resuscitation Council (recommandations de réanimation)","ESC":"European Society of Cardiology","EtCO2":"CO2 en fin d'expiration (capnographie)",
"EVA":"Échelle visuelle analogique de la douleur","FA":"Fibrillation atriale","FAST":"Échographie ciblée du traumatisé, ou Face-Arm-Speech-Time pour repérer un AVC",
"FC":"Fréquence cardiaque","FFP2":"Masque de protection respiratoire filtrant","FiO2":"Fraction inspirée en oxygène","FR":"Fréquence respiratoire","FV":"Fibrillation ventriculaire",
"G5":"Glucosé à 5 %","G10":"Glucosé à 10 %","G30":"Glucosé à 30 %","GCS":"Score de Glasgow","GIR":"Groupe iso-ressources (niveau de dépendance)",
"HAS":"Haute Autorité de santé","HbA1c":"Hémoglobine glyquée","HBPM":"Héparine de bas poids moléculaire (énoxaparine…)","HCO3":"Bicarbonates",
"HDS":"Hémorragie digestive supérieure","HEA":"Hydroxyéthylamidon (soluté de remplissage)","HELLP":"Hemolysis, Elevated Liver enzymes, Low Platelets : complication de la prééclampsie",
"HNF":"Héparine non fractionnée","HTA":"Hypertension artérielle","HTIC":"Hypertension intracrânienne","IC":"Insuffisance cardiaque",
"IDE":"Infirmier diplômé d'État","IEC":"Inhibiteur de l'enzyme de conversion","IFSI":"Institut de formation en soins infirmiers","IM":"Intramusculaire",
"INR":"International Normalized Ratio (surveillance des AVK)","IO":"Intra-osseuse","IOT":"Intubation orotrachéale","IPP":"Inhibiteur de la pompe à protons",
"IPS":"Index de pression systolique (cheville / bras)","IRM":"Imagerie par résonance magnétique","IRSNA":"Inhibiteur de la recapture de la sérotonine et de la noradrénaline",
"ISR":"Induction en séquence rapide (intubation)","ISRS":"Inhibiteur sélectif de la recapture de la sérotonine","ISTH":"Société internationale de thrombose et d'hémostase",
"IV":"Intraveineuse","IVD":"Intraveineuse directe","IVL":"Intraveineuse lente","IVSE":"Intraveineuse à la seringue électrique","LCR":"Liquide céphalo-rachidien",
"LDH":"Lactate déshydrogénase","LDL":"Lipoprotéines de basse densité (« mauvais cholestérol »)","LP":"Libération prolongée","MACOCHA":"Score de prédiction d'intubation difficile",
"MEOPA":"Mélange équimolaire oxygène–protoxyde d'azote","MICI":"Maladie inflammatoire chronique de l'intestin (Crohn, RCH)","NFS":"Numération formule sanguine",
"NIHSS":"Score de gravité neurologique de l'AVC","OAP":"Œdème aigu du poumon",
"PA":"Pression artérielle","PAD":"Pression artérielle diastolique","PAM":"Pression artérielle moyenne","PAS":"Pression artérielle systolique","PaCO2":"Pression artérielle en CO2",
"PaO2":"Pression artérielle en oxygène","PCA":"Analgésie contrôlée par le patient","PCR":"Test d'amplification génique (Polymerase Chain Reaction)","PEP":"Pression expiratoire positive",
"PL":"Ponction lombaire","PLS":"Position latérale de sécurité","PO":"Per os (par la bouche)","PPC":"Pression de perfusion cérébrale","PPSB":"Concentré de complexe prothrombinique (facteurs II, VII, IX, X)",
"PSA":"Antigène prostatique spécifique","PSE":"Pousse-seringue électrique","P2Y12":"Récepteur plaquettaire ciblé par le clopidogrel, le prasugrel et le ticagrélor (antiagrégants)",
"QRS":"Complexe de dépolarisation des ventricules sur l'ECG","QT":"Intervalle QT sur l'ECG (dépolarisation + repolarisation ventriculaires)","RAI":"Recherche d'agglutinines irrégulières",
"RCP":"Réanimation cardio-pulmonaire, ou Résumé des caractéristiques du produit","RGPD":"Règlement général sur la protection des données","SA":"Semaines d'aménorrhée",
"SAMU":"Service d'aide médicale urgente","SaO2":"Saturation artérielle en oxygène (gaz du sang)","SC":"Sous-cutanée","SCA":"Syndrome coronarien aigu",
"SIADH":"Sécrétion inappropriée d'hormone antidiurétique","SMUR":"Structure mobile d'urgence et de réanimation","SNG":"Sonde naso-gastrique","SpO2":"Saturation pulsée en oxygène (oxymètre)",
"SRO":"Soluté de réhydratation orale","SSH":"Sérum salé hypertonique","ST":"Segment ST de l'ECG (sus-décalage = infarctus en cours)","TA":"Tension artérielle, ou trou anionique",
"TAVI":"Remplacement percutané de la valve aortique","TC":"Traumatisme crânien","TCA":"Temps de céphaline activée","TDM":"Tomodensitométrie (scanner)",
"TEP":"Tomographie par émission de positons","TIH":"Thrombopénie induite par l'héparine","TP":"Taux de prothrombine","TSH":"Hormone thyréostimulante",
"TV":"Tachycardie ventriculaire","MTEV":"Maladie thromboembolique veineuse : phlébite (thrombose veineuse profonde) et embolie pulmonaire","TVP":"Thrombose veineuse profonde","OD":"Oreillette droite","OG":"Oreillette gauche","VD":"Ventricule droit","VG":"Ventricule gauche","VHB":"Virus de l'hépatite B","VHC":"Virus de l'hépatite C",
"VIH":"Virus de l'immunodéficience humaine","VNI":"Ventilation non invasive","VRS":"Virus respiratoire syncytial","VS":"Vitesse de sédimentation","VVC":"Voie veineuse centrale",
"VVP":"Voie veineuse périphérique","VZV":"Virus varicelle-zona","GABA":"Neurotransmetteur inhibiteur (acide gamma-aminobutyrique)","AC":"Anticorps"
};
const ABBR_RE=new RegExp("(?<![A-Za-zÀ-ÿ0-9])("+Object.keys(ABBR).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")(?![A-Za-zÀ-ÿ0-9])","g");
const ABBR_SKIP="svg,#lexl,button,a,input,textarea,select,label,script,style,abbr,.tab,h1,.hm h2,.fhead h2,.hm-row,.tag,.qcard h2,#exfb";
/* Typographie : un « : » ou un « ? » ne doit pas se retrouver seul en début de ligne. */
function typoFix(root){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/ [:;?!»·→%]|« /.test(n.nodeValue)&&!n.parentElement.closest("svg,script,style,textarea,select")?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT});
  while(w.nextNode()){const n=w.currentNode;n.nodeValue=n.nodeValue.replace(/ (?=[:;?!»·→%])/g,"\u00a0").replace(/« /g,"«\u00a0")}
}
function abbrMark(root){
  if(!root)return;typoFix(root);const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{if(!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;const p=n.parentElement;if(!p||p.closest(ABBR_SKIP))return NodeFilter.FILTER_REJECT;ABBR_RE.lastIndex=0;return ABBR_RE.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
  const list=[];while(w.nextNode())list.push(w.currentNode);
  for(const n of list){const t=n.nodeValue,f=document.createDocumentFragment();let last=0;ABBR_RE.lastIndex=0;let m;
    while((m=ABBR_RE.exec(t))){if(m.index>last)f.appendChild(document.createTextNode(t.slice(last,m.index)));const a=document.createElement("abbr");a.className="ab";a.textContent=m[1];a.title=ABBR[m[1]];a.tabIndex=0;f.appendChild(a);last=m.index+m[1].length}
    if(last<t.length)f.appendChild(document.createTextNode(t.slice(last)));n.parentNode.replaceChild(f,n)}
}
(function(){
  const css=document.createElement("style");css.textContent=`abbr.ab{text-decoration:underline dotted;text-underline-offset:3px;cursor:help;-webkit-tap-highlight-color:transparent}
  #abpop{position:fixed;z-index:999;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom));max-width:520px;margin:0 auto;background:var(--ink,#13202b);color:var(--bg,#fff);border-radius:14px;padding:12px 14px;font-size:.95rem;line-height:1.4;box-shadow:0 8px 30px rgba(0,0,0,.35)}
  #abpop b{display:block;font-size:1.05rem;margin-bottom:2px}.lex-row{display:grid;grid-template-columns:96px 1fr;gap:10px;padding:9px 0;border-bottom:1px solid var(--line,#ddd)}.lex-row b{word-break:break-word}`;
  document.head.appendChild(css);
  let pop,timer;
  const show=el=>{const k=el.textContent;if(!pop){pop=document.createElement("div");pop.id="abpop";pop.setAttribute("role","status");document.body.appendChild(pop);pop.onclick=()=>pop.remove()}
    if(!pop.isConnected)document.body.appendChild(pop);pop.innerHTML="";const b=document.createElement("b");b.textContent=k;pop.append(b,document.createTextNode(ABBR[k]||""));clearTimeout(timer);timer=setTimeout(()=>pop&&pop.remove(),6000)};
  document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("abbr.ab");if(a){e.preventDefault();e.stopPropagation();show(a)}else if(pop&&!e.target.closest("#abpop"))pop.remove()},true);
  const app=document.getElementById("app");if(!app)return;
  let busy=false;new MutationObserver(()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{try{abbrMark(app)}finally{busy=false}})}).observe(app,{childList:true,subtree:true});
  abbrMark(app);
})();
function renderLexique(){
  const keys=Object.keys(ABBR).sort((a,b)=>a.localeCompare(b,"fr"));
  app.innerHTML=`<section class="privacy"><h1>Abréviations</h1>
    <p>Partout dans l’appli, une abréviation soulignée en pointillé s’explique d’un simple toucher.</p>
    <div class="search" style="margin:12px 0"><input id="lexq" type="search" placeholder="Rechercher (ex. HNF, P2Y12, héparine)" autocomplete="off" style="width:100%"></div>
    <div id="lexl"></div></section>`;
  const q=document.getElementById("lexq"),l=document.getElementById("lexl");
  const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
  const draw=()=>{const v=norm(q.value.trim());const ks=keys.filter(k=>!v||norm(k).includes(v)||norm(ABBR[k]).includes(v));
    l.innerHTML=ks.length?ks.map(k=>`<div class="lex-row"><b>${k}</b><span>${ABBR[k].replace(/[<>&]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[c]))}</span></div>`).join(""):`<p>Aucune abréviation trouvée.</p>`};
  q.addEventListener("input",draw);draw();window.scrollTo(0,0);
}
if(location.hash==="#lexique"&&document.getElementById("app"))renderLexique();
