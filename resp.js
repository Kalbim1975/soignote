/* Soignote : module Respirateur.
   1) Repères de ventilation (Guide SMUR v2, p. 96-102) : modes, paramètres, volume courant, réglages de base, VNI.
   2) Aide au réglage à partir d'un gaz du sang : photo lue sur le téléphone (OCR hors ligne) puis saisie vérifiée.
   Les propositions sont une aide : le réglage du respirateur relève de la prescription médicale. */

const R_esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const R_num=v=>lireNombre(v).x;
const R_fr=(x,d=1)=>Number(x).toLocaleString("fr-FR",{maximumFractionDigits:d});
const R_tbl=(head,rows)=>`<div class="rtbl"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;

/* ---------- Repères (contenu du guide, reformulé) ---------- */
const RESP_REF=()=>`
<section class="news2-card rexp"><h2>Volumétrique ou barométrique : la différence</h2>
<p>Un respirateur ne peut imposer qu'une seule des deux choses : <b>le volume</b> ou <b>la pression</b>. Celle qu'on ne règle pas dépend des poumons du patient (souplesse, résistance des bronches, efforts, fuites).</p>
<div class="rduo">
 <div class="rbox rvol"><h3>🔴 Volumétrique</h3><p><b>On règle le volume</b> (Vt) : la machine pousse ce volume à chaque cycle, coûte que coûte.</p><p><b>Ce qui varie : la pression.</b> Poumon raide ou bronches serrées → la pression monte.</p><p><b>On surveille :</b> Pmax et pression de plateau (≤ 30 cmH2O). Alarme clé : pression haute.</p><p><b>Avantage :</b> ventilation minute garantie, le CO2 est maîtrisé.</p><p><b>Risque :</b> barotraumatisme (pneumothorax) si la pression monte.</p><p><b>Pour qui :</b> patient intubé, sédaté, curarisé (SMUR, ACR, transport).</p><p><b>Exemples :</b> VC, VAC, VACI.</p></div>
 <div class="rbox rbar"><h3>🔵 Barométrique</h3><p><b>On règle la pression</b> (aide inspiratoire ou pression contrôlée) : la machine monte à cette pression, pas au-delà.</p><p><b>Ce qui varie : le volume.</b> Poumon raide, bronchospasme, fatigue ou fuite → le volume baisse.</p><p><b>On surveille :</b> Vte (6 à 8 ml/kg) et ventilation minute. Alarme clé : volume bas, fuites.</p><p><b>Avantage :</b> pression limitée, moins de barotraumatisme, plus confortable, compense les fuites du masque.</p><p><b>Risque :</b> hypoventilation si le volume chute sans qu’on le voie.</p><p><b>Pour qui :</b> patient qui respire (VNI, sevrage, BPCO, OAP).</p><p><b>Exemples :</b> VPC, VS-AI, CPAP, BIPAP, VNI.</p></div>
</div>

<p><b>Exemple : le patient fait un bronchospasme</b></p>
<ul class="rlist"><li>En <b>VAC</b> à Vt 450 ml : le volume reste à 450 ml mais la pression grimpe de 20 à 45 cmH2O → l'alarme de pression sonne.</li>
<li>En <b>VPC</b> à 20 cmH2O : la pression reste à 20 mais le volume tombe de 450 à 250 ml → hypoventilation, la PaCO2 monte, l'alarme de volume doit sonner.</li></ul>
<p><b>Modes mixtes</b> (🔴🔵) : VAC-AI ou AI avec volume garanti. La machine aide en pression mais assure un volume minimum à chaque cycle.</p>
<p class="rwarn">À retenir : en volumétrique on regarde la pression, en barométrique on regarde le volume.</p>
</section>
<section class="news2-card rcirc"><style>
.rcirc svg{width:100%;height:auto;display:block;max-width:680px;margin:6px auto 0}
.rcirc ol{margin:12px 0 0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:8px 16px;counter-reset:lg}
.rcirc ol li{counter-increment:lg;display:grid;grid-template-columns:26px minmax(0,1fr);gap:8px;align-items:start;margin:0}
.rcirc ol li::before{content:counter(lg);width:24px;height:24px;border-radius:50%;background:var(--ink);color:var(--surface);font:700 .78rem/24px var(--f-body);text-align:center}

.iv-box{fill:var(--soft);stroke:var(--line);stroke-width:2}.iv-screen{fill:#0E2730}
.iv-scr-t{fill:#7CF0D8;font:800 16px var(--f-display)}.iv-scr-s{fill:#E6F4F1;font:600 13px "IBM Plex Mono",ui-monospace,monospace}.iv-scr-xs{fill:#9FB9B4;font:700 9px var(--f-body)}
.iv-curve{fill:none;stroke:#FFD66B;stroke-width:2.2;stroke-linejoin:round}.iv-axis{stroke:#3A5A60}
.iv-knob{fill:var(--surface);stroke:var(--muted);stroke-width:2}.iv-alarm{fill:var(--danger)}.iv-alarm-t{fill:#fff}
.iv-port{fill:var(--surface);stroke:var(--ink);stroke-width:2}.iv-lab{fill:var(--muted);font:700 11px var(--f-body)}
.iv-tube{fill:none;stroke-width:12;stroke-linecap:round}.iv-insp{stroke:#63C9F5}.iv-exp{stroke:#9AA9A6}.iv-sonde{stroke:#BFD9E2;stroke-width:8}
.iv-flow{fill:none;stroke:#fff;stroke-width:3;stroke-dasharray:2 14;stroke-linecap:round;opacity:.9;animation:ivflow 1.4s linear infinite}
@keyframes ivflow{to{stroke-dashoffset:-32}}@media (prefers-reduced-motion:reduce){.iv-flow{animation:none}}
.iv-filter{fill:var(--surface);stroke:#2A9DB5;stroke-width:2.5}.iv-mesh{stroke:#2A9DB5;stroke-width:1.5}.iv-co2{fill:#FFD166;stroke:var(--ink);stroke-width:1.5}
.iv-skin{fill:color-mix(in srgb,#D6688F 16%,var(--surface));stroke:var(--line);stroke-width:2}
.iv-trachea,.iv-bronchi{fill:none;stroke:color-mix(in srgb,#E0584D 32%,var(--surface));stroke-linecap:round}.iv-trachea{stroke-width:16}.iv-bronchi{stroke-width:8}
.iv-sonde-in{fill:none;stroke:#BFD9E2;stroke-width:6;stroke-linecap:round}
.iv-cuff{fill:rgba(42,157,181,.45);stroke:#2A9DB5;stroke-width:2}.iv-lung{fill:color-mix(in srgb,#2A9DB5 22%,var(--surface));stroke:#2A9DB5;stroke-width:2}
.iv-pin circle{fill:var(--ink)}.iv-pin text{fill:var(--surface);font:800 12px var(--f-body);text-anchor:middle}
</style><h2>Le circuit, de la machine au patient</h2>
<p>Ce qu'il faut savoir regarder autour d'un patient intubé : chaque numéro est un point de surveillance infirmière.</p>
<svg class="ill-svg" viewBox="0 0 660 380" role="img" aria-labelledby="ivT ivD"><title id="ivT">Schéma d'un patient intubé sous respirateur</title><desc id="ivD">Le respirateur envoie l'air par la branche inspiratoire, à travers le filtre et la pièce en Y, dans la sonde d'intubation dont le ballonnet est gonflé dans la trachée. L'air ressort par la branche expiratoire. L'écran affiche les réglages et la courbe de pression.</desc>

<rect x="18" y="40" width="206" height="250" rx="16" class="iv-box"/>
<rect x="34" y="56" width="174" height="134" rx="8" class="iv-screen"/>
<text x="44" y="76" class="iv-scr-t">VAC</text><text x="198" y="76" class="iv-scr-s" text-anchor="end">FiO2 40 %</text>
<text x="44" y="96" class="iv-scr-s">Vt 450 mL</text><text x="198" y="96" class="iv-scr-s" text-anchor="end">Fr 16/min</text>
<text x="44" y="114" class="iv-scr-s">PEP 5</text><text x="198" y="114" class="iv-scr-s" text-anchor="end">Pplat 22</text>
<path d="M44 176 h10 l6 -38 l8 0 l3 12 l14 0 l4 26 h28 l6 -38 l8 0 l3 12 l14 0 l4 26 h28" class="iv-curve"/>
<line x1="44" y1="176" x2="198" y2="176" class="iv-axis"/><text x="198" y="186" class="iv-scr-xs" text-anchor="end">pression des voies aériennes</text>
<circle cx="60" cy="226" r="11" class="iv-knob"/><circle cx="96" cy="226" r="11" class="iv-knob"/><circle cx="132" cy="226" r="11" class="iv-knob"/>
<rect x="160" y="214" width="48" height="24" rx="6" class="iv-alarm"/><text x="184" y="230" class="iv-scr-xs iv-alarm-t" text-anchor="middle">ALARME</text>
<circle cx="62" cy="268" r="8" class="iv-port"/><text x="76" y="272" class="iv-lab">insp.</text>
<circle cx="170" cy="268" r="8" class="iv-port"/><text x="138" y="272" class="iv-lab">exp.</text>

<path d="M62 276 C62 340 300 340 382 296 L420 270" class="iv-tube iv-insp"/>
<path d="M62 276 C62 340 300 340 382 296 L420 270" class="iv-flow"/>
<path d="M170 276 C180 312 300 306 372 278 L420 260" class="iv-tube iv-exp"/>

<rect x="418" y="246" width="34" height="34" rx="9" class="iv-filter"/><path d="M425 255 h20 M425 263 h20 M425 271 h20" class="iv-mesh"/>
<rect x="452" y="256" width="22" height="14" rx="3" class="iv-co2"/>
<path d="M474 263 C492 263 494 214 498 190" class="iv-tube iv-sonde"/>

<path d="M560 58 C520 58 496 92 500 130 C502 150 494 158 488 170 C484 178 492 182 500 182 C500 194 504 202 516 204 C530 206 540 214 542 232 L540 378 L640 378 L640 96 C632 72 600 58 560 58z" class="iv-skin"/>
<path d="M498 188 C522 186 542 190 554 202 C566 214 568 250 568 300" class="iv-trachea"/>
<path d="M498 188 C522 186 542 190 554 202 C566 214 568 250 568 300" class="iv-sonde-in"/>
<ellipse cx="567" cy="282" rx="11" ry="7" class="iv-cuff"/>
<path d="M568 300 C548 312 530 330 528 352 M568 300 C588 312 606 330 608 352" class="iv-bronchi"/>
<path d="M522 320 C506 332 500 360 512 372 C530 378 548 372 552 352 C556 336 548 318 522 320z M614 320 C630 332 636 360 624 372 C606 378 588 372 584 352 C580 336 588 318 614 320z" class="iv-lung"/>

<g class="iv-pin"><circle cx="216" cy="62" r="12"/><text x="216" y="67">1</text></g>
<g class="iv-pin"><circle cx="236" cy="226" r="12"/><text x="236" y="231">2</text></g>
<g class="iv-pin"><circle cx="300" cy="350" r="12"/><text x="300" y="355">3</text></g>
<g class="iv-pin"><circle cx="300" cy="286" r="12"/><text x="300" y="291">4</text></g>
<g class="iv-pin"><circle cx="436" cy="228" r="12"/><text x="436" y="233">5</text></g>
<g class="iv-pin"><circle cx="486" cy="286" r="12"/><text x="486" y="291">6</text></g>
<g class="iv-pin"><circle cx="470" cy="196" r="12"/><text x="470" y="201">7</text></g>
<g class="iv-pin"><circle cx="594" cy="282" r="12"/><text x="594" y="287">8</text></g>
</svg>
<ol><li><span>Écran : mode, réglages (Vt, Fr, PEP, FiO2) et pressions mesurées</span></li><li><span>Alarmes : regarder le patient avant la machine</span></li><li><span>Branche inspiratoire : l'air enrichi en O2 va vers le patient</span></li><li><span>Branche expiratoire : l'air revient au respirateur, qui maintient la PEP</span></li><li><span>Filtre échangeur de chaleur et d'humidité : à changer selon le protocole ou s'il est souillé</span></li><li><span>Capteur d'EtCO2 : la capnographie confirme que la sonde est dans la trachée</span></li><li><span>Sonde d'intubation : repère aux dents (en cm) noté et vérifié à chaque poste</span></li><li><span>Ballonnet gonflé à 20-30 cmH2O : évite les fuites et l'inhalation</span></li></ol>
<p class="rwarn">Désaturation brutale : pense DOPE (Déplacement de sonde, Obstruction, Pneumothorax, Équipement). Au moindre doute, débrancher et ventiler au BAVU sous O2.</p>
</section>
<section class="news2-card"><h2>Modes ventilatoires</h2>
${R_tbl(["Mode","Principe","Type"],[
 ["VS","Ventilation spontanée",""],
 ["VC","Volume contrôlé : Vt imposé. Risque de barotraumatisme, réservé au patient curarisé","Volumétrique"],
 ["VAC","Assistée contrôlée : VC + cycles déclenchés par le patient (trigger), Vt de la machine","Volumétrique"],
 ["VACI","Assistée contrôlée intermittente : cycles spontanés possibles avec le Vt du patient","Volumétrique"],
 ["VAC-AI","VAC + aide inspiratoire","Mixte"],
 ["AI + Vt","Spontanée avec aide inspiratoire et volume garanti par cycle","Mixte"],
 ["PC / VPC / PAC","Pression contrôlée prédéfinie : le volume dépend des résistances et de la compliance","Barométrique"],
 ["PACI","Pression assistée contrôlée intermittente","Barométrique"],
 ["VS-AI","Aide inspiratoire à chaque effort du patient","Barométrique"],
 ["VS-PEP","Ventilation spontanée + PEP","Barométrique"],
 ["CPAP","Pression positive continue (inspiration et expiration)","Barométrique"],
 ["BIPAP","Deux niveaux de pression : inspiratoire (AI) et expiratoire (PEP)","Barométrique"],
 ["BIPAP-VACI","BIPAP + aide sur les cycles spontanés","Barométrique"],
 ["VNI","Au masque, en BIPAP avec compensation des fuites","Barométrique"]])}
</section>
<section class="news2-card"><h2>Paramètres et réglage adulte</h2>
${R_tbl(["Paramètre","Définition","Réglage adulte"],[
 ["FiO2","Fraction inspirée d'oxygène","21 à 100 %"],
 ["FR","Cycles respiratoires par minute","10 à 25 /min"],
 ["Vt","Volume courant insufflé à chaque cycle","6 à 8 ml/kg de poids idéal"],
 ["Vm","Ventilation minute = Vt × FR","6 à 10 l/min"],
 ["Pmax","Pression maximale d'insufflation (à augmenter en RCP)","20 à 35 cmH2O (max 50)"],
 ["I/E","Temps inspiratoire / temps expiratoire","1/4 à 3/1 (normal 1/2)"],
 ["PEP","Pression expiratoire positive","0 à 15 cmH2O"],
 ["Trigger","Seuil de détection de l'effort inspiratoire","0 à 15 l/min"],
 ["AI","Niveau d'aide inspiratoire","0 à 35 cmH2O"],
 ["Pente AI","Vitesse de montée en pression : 0 rapide, 1 lente","0 à 1 (1 à 4 selon l'appareil)"]])}
</section>
<section class="news2-card"><h2>Réglages de base adulte par mode</h2>
${R_tbl(["","VC","VAC","VACI","BIPAP","BIPAP-AI","VS-PEP-AI"],[
 ["Vt (ml/kg)","6-8","6-8","6-8","","",""],
 ["FR (/min)","10-15","10-15","10-15","10-15","10-15",""],
 ["Pmax (cmH2O)","35-60","35-60","35-60","35-60","35-60","35-60"],
 ["FiO2 (%)","40-100","40-100","40-100","40-100","40-100","40-100"],
 ["PEP (cmH2O)","0-5","0-5","0-5","5","5","5"],
 ["I/E","1/2","1/2","½ Ti = 2","½ Ti = 2","½ Ti = 2",""],
 ["AI (cmH2O)","","","0","0","10-20","10-20"],
 ["Trigger (l/min)","","3","3","3","3","3"]])}
<ul class="rlist"><li><b>FiO2</b> : OAP 100 % puis baisser pour SpO2 &gt; 93 % ; insuffisance respiratoire chronique : partir de 21 % et monter pour SpO2 88 à 92 % ; autres : viser ≤ 60 % dès que possible.</li>
<li><b>Trigger</b> : 1 = très sensible (risque de déclenchements inappropriés) ; 5 = peu sensible (augmente le travail respiratoire).</li></ul>
</section>
<section class="news2-card"><h2>Volume courant selon la taille</h2>
<p>Poids idéal = X + 0,91 × (taille − 152,4), avec X = 50 (homme) ou 45,5 (femme). Adulte 6 à 8 ml/kg, enfant 10 ml/kg.</p>
${R_tbl(["Taille","Femme 6-8 ml/kg","Homme 6-8 ml/kg"],[150,155,160,165,170,175,180,185,190,195,200].map(t=>{const f=45.5+0.91*(t-152.4),h=50+0.91*(t-152.4);return [t+" cm",`${Math.round(f*6)} - ${Math.round(f*8)} ml`,`${Math.round(h*6)} - ${Math.round(h*8)} ml`]}))}
${R_tbl(["Âge (poids)","FR","Vt (ml)","Vm (l/min)"],[["Nouveau-né (&lt; 3 kg)","40-50","20-35","1-2"],["Nourrisson (3-10 kg)","30-40","40-100","2-3"],["Jeune enfant (10-30 kg)","20-30","150-200","3-5"],["Enfant (30-40 kg)","16-20","300-400","5-6"],["Adolescent (40-60 kg)","14-16","400-500","6-7"],["Adulte (&gt; 60 kg)","10-15","500-1000","7-12"]])}
</section>
<section class="news2-card"><h2>VNI : réglage et adaptation</h2>
${R_tbl(["Réglage initial","OAP","BPCO"],[["AI","7 cmH2O","6 à 8 cmH2O"],["Trigger","3","3"],["PEP","8 cmH2O","5 cmH2O"],["FiO2","60 à 100 % selon SpO2","30 à 40 % selon SpO2"],["Pente","Intermédiaire 0 à 0,5","Raide 0,5 à 1"],["Objectifs","SpO2 &gt; 93 %, FR &lt; 25, Vte 6-8 ml/kg","SpO2 88 à 92 %, FR &lt; 25, Vte 6-8 ml/kg"]])}
<ul class="rlist"><li>Bien expliquer, tenir le masque à la main au début ; surveiller FR, SpO2, gaz du sang avant puis à 30 min, FC, PA, conscience, tolérance et fuites.</li>
<li><b>PEP</b> : BPCO, l'augmenter progressivement pour compenser la PEP intrinsèque ; OAP, elle recrute les alvéoles et diminue l'œdème.</li>
<li><b>AI</b> : monter par paliers de 2 pour un Vte de 6 à 8 ml/kg.</li>
<li><b>Selon le gaz du sang</b> : PaCO2 en baisse de moins de 10 % → AI + 4 cmH2O ; PaCO2 identique ou en hausse → AI + 4 à 8 et PEP + 2 cmH2O.</li>
<li><b>Pente</b> : impression de manquer d'air → pente rapide (0) ; impression de trop d'air → pente plus lente.</li>
<li class="rwarn">PEP + AI = pression totale ≤ 20 cmH2O.</li></ul>
</section>`;

/* ---------- Lecture d'une photo de gaz du sang ---------- */
let R_worker=null;
async function R_ocrWorker(onp){
  if(R_worker)return R_worker;
  if(typeof Tesseract==="undefined"){await new Promise((ok,ko)=>{const s=document.createElement("script");s.src="ocr/tesseract.min.js";s.onload=ok;s.onerror=()=>ko(new Error("Module de lecture introuvable"));document.head.appendChild(s)})}
  const base=new URL("ocr/",location.href).href;
  R_worker=await Tesseract.createWorker("eng",1,{workerPath:base+"worker.min.js",corePath:base,langPath:base,gzip:true,workerBlobURL:false,logger:m=>onp&&m.status&&onp(m)});
  await R_worker.setParameters({tessedit_pageseg_mode:"6",preserve_interword_spaces:"1"});
  return R_worker;
}
function R_prep(file){return new Promise((ok,ko)=>{const img=new Image();img.onload=()=>{
  const sc=Math.min(2200/Math.max(img.width,img.height),2.5),w=Math.round(img.width*sc),h=Math.round(img.height*sc);
  const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.drawImage(img,0,0,w,h);
  const d=x.getImageData(0,0,w,h),p=d.data;let mn=255,mx=0;
  for(let i=0;i<p.length;i+=4){const g=0.299*p[i]+0.587*p[i+1]+0.114*p[i+2];p[i]=g;if(g<mn)mn=g;if(g>mx)mx=g}
  const k=255/Math.max(mx-mn,1);for(let i=0;i<p.length;i+=4){const g=(p[i]-mn)*k;p[i]=p[i+1]=p[i+2]=g}
  x.putImageData(d,0,0);URL.revokeObjectURL(img.src);ok(c)};img.onerror=()=>ko(new Error("Image illisible"));img.src=URL.createObjectURL(file)})}
/* Repère les valeurs dans le texte lu. Le premier nombre après le libellé est la valeur (les normes suivent souvent). */
function R_parse(raw){
  const t=raw.replace(/\r/g,"").replace(/[|]/g," ").split("\n").map(l=>l.replace(/(\d)\s?,\s?(\d)/g,"$1.$2").replace(/([A-Za-z])\s?[O0o]{1,2}\s?2(?![\d.,])/g,"$1O2").replace(/HC[O0o]{1,2}\s?3/gi,"HCO3"));
  const out={},kpa={};
  const N="(-?\\d{1,3}(?:\\.\\d{1,3})?)";
  const rules=[
   ["ph",new RegExp("\\bp\\s?H\\b[^\\d\\n]{0,14}"+N,"i"),v=>v>=6.5&&v<=8],
   ["pco2",new RegExp("p\\s?a?\\s?C\\s?[O0]\\s?2?[^\\d\\n]{0,16}"+N,"i"),v=>v>1&&v<200],
   ["pao2",new RegExp("(?<![CcIi]\\s?)\\bp\\s?a?\\s?[O0]\\s?2[^\\d\\n]{0,16}"+N,"i"),v=>v>1&&v<700],
   ["hco3",new RegExp("(?:HC[O0]\\s?3|Bicar\\w*)[^\\d\\n]{0,22}"+N,"i"),v=>v>1&&v<70],
   ["lac",new RegExp("(?:Lac\\w*)[^\\d\\n]{0,16}"+N,"i"),v=>v>=0&&v<40],
   ["sao2",new RegExp("\\bs\\s?a?\\s?[O0]\\s?2[^\\d\\n]{0,12}"+N,"i"),v=>v>30&&v<=100],
   ["fio2",new RegExp("\\bF\\s?I\\s?[O0]\\s?2[^\\d\\n]{0,12}"+N,"i"),v=>v>0&&v<=100],
   ["be",new RegExp("\\b(?:c?Base\\s?\\(?\\w*\\)?|A?BE(?:ecf|b)?)\\b[^\\d\\n-]{0,14}"+N,"i"),v=>v>-40&&v<40]];
  for(const line of t){for(const [k,re,ok] of rules){if(out[k]!==undefined)continue;const m=line.match(re);if(!m)continue;const v=Number(m[1]);if(!Number.isFinite(v)||!ok(v))continue;out[k]=v;if(/kpa/i.test(line))kpa[k]=true}}
  if(out.pco2!==undefined&&(kpa.pco2||out.pco2<15)){out.pco2=+(out.pco2*7.50062).toFixed(1);out._kpa=true}
  if(out.pao2!==undefined&&(kpa.pao2||(out._kpa&&out.pao2<70)||out.pao2<20)){out.pao2=+(out.pao2*7.50062).toFixed(0);out._kpa=true}
  if(out.fio2!==undefined&&out.fio2<=1)out.fio2=Math.round(out.fio2*100);
  return out;
}

/* ---------- Moteur de propositions ---------- */
const R_CTX={
 std:{t:"Standard",pco2:[35,45],tgt:40,pao2:[80,100],spo2:"94 à 98 %",frmax:30},
 bpco:{t:"BPCO / insuffisance respiratoire chronique",pco2:null,ph:7.35,pao2:[60,75],spo2:"88 à 92 %",frmax:20,ie:"1/3"},
 asthme:{t:"Asthme aigu grave",pco2:null,ph:7.20,pao2:[70,100],spo2:"94 à 98 %",frmax:16,ie:"1/3 à 1/4"},
 oap:{t:"OAP",pco2:[35,45],tgt:40,pao2:[70,100],spo2:"> 93 %",frmax:30},
 sdra:{t:"SDRA",pco2:null,ph:7.25,pao2:[55,80],spo2:"88 à 95 %",frmax:35},
 tc:{t:"Traumatisé crânien / HTIC",pco2:[35,40],tgt:38,pao2:[80,120],spo2:"> 95 %",frmax:30},
 met:{t:"Acidose métabolique (acidocétose, choc…)",pco2:"winter",pao2:[80,100],spo2:"94 à 98 %",frmax:35}
};
const R_pco2ForPh=(hco3,ph)=>hco3/(0.0307*Math.pow(10,ph-6.1));
function R_compute(v){
  const o={alerts:[],vent:[],oxy:[],info:[],sum:[]};const c=R_CTX[v.ctx]||R_CTX.std;
  const pbw=v.taille?(v.sexe==="f"?45.5:50)+0.91*(v.taille-152.4):null;
  if(pbw){o.info.push(`Poids idéal ${R_fr(pbw,0)} kg : Vt 6 ml/kg = ${Math.round(pbw*6)} ml · 7 ml/kg = ${Math.round(pbw*7)} ml · 8 ml/kg = ${Math.round(pbw*8)} ml.`)}
  const {ph,pco2,hco3,pao2,lac}=v;const fio2=v.fio2||21;
  /* Équilibre acido-basique */
  if(ph!==null&&pco2!==null){
    let d;if(ph<7.35)d=pco2>45?(hco3!==null&&hco3<22?"Acidose mixte (respiratoire et métabolique)":"Acidose respiratoire"):"Acidose métabolique";
    else if(ph>7.45)d=pco2<35?(hco3!==null&&hco3>26?"Alcalose mixte":"Alcalose respiratoire"):"Alcalose métabolique";
    else d=(pco2>45||pco2<35)?"pH normal avec PaCO2 anormale : trouble compensé ou mixte":"Équilibre acido-basique normal";
    o.sum.push(d);
    if(ph<7.20)o.alerts.push(`pH ${R_fr(ph,2)} : acidose sévère, appel médical immédiat.`);
    if(hco3!==null){const hcalc=0.0307*pco2*Math.pow(10,ph-6.1);if(Math.abs(hcalc-hco3)>4)o.alerts.push(`Valeurs incohérentes entre elles (HCO3 calculé ≈ ${R_fr(hcalc,0)}) : revérifier la lecture.`)}
  }
  if(lac!==null&&lac>2)o.alerts.push(`Lactates ${R_fr(lac)} mmol/l${lac>=4?" : hypoperfusion sévère probable":""}.`);
  /* Mécanique */
  if(pbw&&v.vt){const r=v.vt/pbw;o.info.push(`Vt actuel ${v.vt} ml = ${R_fr(r)} ml/kg de poids idéal.`);if(r>8.5)o.alerts.push(`Vt > 8 ml/kg de poids idéal : à réduire (protection pulmonaire), cible ≈ ${Math.round(pbw*(v.ctx==="sdra"?6:7))} ml.`)}
  if(v.pplat!==null){if(v.pplat>30)o.alerts.push(`Pression de plateau ${v.pplat} cmH2O > 30 : baisser le Vt.`);if(v.pep!==null&&v.pplat-v.pep>15)o.alerts.push(`Pression motrice (Pplat − PEP) = ${v.pplat-v.pep} cmH2O > 15 : risque de lésions pulmonaires.`)}
  /* Ventilation (CO2) */
  if(ph!==null&&pco2!==null){
    let tgt=null,why="";
    if(Array.isArray(c.pco2)){if(pco2<c.pco2[0]||pco2>c.pco2[1]){tgt=c.tgt;why=`objectif PaCO2 ${c.pco2[0]} à ${c.pco2[1]} mmHg`}}
    else if(c.pco2==="winter"){if(hco3!==null){const w=1.5*hco3+8;why=`compensation attendue (Winter) ${R_fr(w-2,0)} à ${R_fr(w+2,0)} mmHg`;
        o.alerts.push("Acidose métabolique : ne pas « normaliser » la PaCO2, la ventilation compense l'acidose. Une baisse de ventilation peut effondrer le pH.");
        if(pco2>w+2||pco2<w-4)tgt=Math.max(w,20)}}
    else{const lim=c.ph;if(ph<lim&&hco3!==null){tgt=Math.round(R_pco2ForPh(hco3,lim+0.02));why=`hypercapnie tolérée, objectif pH ≥ ${R_fr(lim,2)}`}
        else o.vent.push(`PaCO2 tolérée dans ce contexte (pH ${R_fr(ph,2)} ≥ ${R_fr(c.ph,2)}) : ne pas chercher à la normaliser.`)}
    if(tgt!==null){
      if(v.mode==="vac"&&v.fr&&v.vt){
        const vm=v.vt*v.fr/1000,need=vm*pco2/tgt;let fr=Math.round(v.fr*pco2/tgt),vt=v.vt;
        fr=Math.max(8,fr);
        if(fr>c.frmax){fr=c.frmax;const vtmax=pbw?Math.round(pbw*(v.ctx==="sdra"?6:8)):v.vt;vt=Math.min(vtmax,Math.round(need*1000/fr));if(vt<v.vt)vt=v.vt}
        const dir=pco2>tgt?"augmenter":"diminuer";
        o.vent.push(`PaCO2 ${R_fr(pco2,0)} mmHg (${why}) → ${dir} la ventilation minute : ${R_fr(vm)} → ≈ ${R_fr(need)} l/min.`);
        o.vent.push(`Proposition : FR ${v.fr} → <b>${fr}/min</b>${vt!==v.vt?` et Vt ${v.vt} → <b>${vt} ml</b>`:""} (Vm obtenue ≈ ${R_fr(fr*vt/1000)} l/min).`);
        if(fr*vt/1000<need*0.95)o.vent.push(`Limite atteinte (FR max ${c.frmax}/min${pbw?", Vt ≤ "+(v.ctx==="sdra"?6:8)+" ml/kg":""}) : discuter avec le médecin (espace mort, sédation, hypercapnie permissive).`);
        if(c.ie)o.vent.push(`Allonger l'expiration (I/E ${c.ie}) et surveiller la PEP intrinsèque (pause expiratoire).`);
        o.vent.push("La PaCO2 varie à peu près en sens inverse de la ventilation minute : refaire un gaz du sang 20 à 30 min après le changement ; suivre l'EtCO2.");
      }else if(v.mode==="vsai"){
        const tot=(v.ai||0)+(v.pep||0);
        if(pco2>tgt){
          let step=4,peplus=0;
          if(v.prev!==null){const drop=(v.prev-pco2)/v.prev;if(drop>=0.10){step=0;o.vent.push(`PaCO2 en baisse de ${R_fr(drop*100,0)} % depuis le gaz précédent : poursuivre les réglages, contrôler à 30-60 min.`)}else if(drop>0){step=4}else{step=6;peplus=2}}
          if(step){let ai=(v.ai||0)+step,pep=(v.pep||0)+peplus;if(ai+pep>20){ai=Math.max(v.ai||0,20-pep);o.alerts.push("Plafond VNI : PEP + AI ≤ 20 cmH2O. Au-delà, discuter l'intubation.")}
            o.vent.push(`PaCO2 ${R_fr(pco2,0)} mmHg (${why})${v.prev!==null?` contre ${R_fr(v.prev,0)} au gaz précédent`:""} → proposition : AI ${v.ai||0} → <b>${ai}</b>${peplus?` et PEP ${v.pep||0} → <b>${pep}</b>`:""} cmH2O.`)}
          if(pbw)o.vent.push(`Vérifier le Vte expiré : cible ${Math.round(pbw*6)} à ${Math.round(pbw*8)} ml.`);
          if(ph<7.25)o.alerts.push("Acidose sous VNI : réévaluation médicale rapide (échec de VNI ?).");
        }else o.vent.push(`PaCO2 ${R_fr(pco2,0)} mmHg (${why}) : aide suffisante pour le CO2 ; la baisser si Vte > 8 ml/kg ou inconfort.`);
        if(tot>20)o.alerts.push(`PEP + AI actuels = ${tot} cmH2O > 20.`);
      }else o.vent.push(`PaCO2 ${R_fr(pco2,0)} mmHg hors objectif (${why}) : renseigne le mode, le Vt et la FR pour une proposition chiffrée.`);
    }else if(Array.isArray(c.pco2))o.vent.push(`PaCO2 ${R_fr(pco2,0)} mmHg dans l'objectif (${c.pco2[0]} à ${c.pco2[1]}) : pas de changement de ventilation.`);
  }
  /* Oxygénation */
  if(pao2!==null){
    const pf=pao2/(fio2/100);o.sum.push(`PaO2/FiO2 = ${R_fr(pf,0)}`);
    if(pf<=300&&(v.pep||0)>=5)o.info.push(`PaO2/FiO2 ≤ 300 sous PEP ≥ 5 : ${pf<=100?"SDRA sévère":pf<=200?"SDRA modéré":"SDRA léger"} si le contexte correspond (critères de Berlin).`);
    const [lo,hi]=c.pao2;
    if(pao2<lo){
      if(fio2<60)o.oxy.push(`PaO2 ${R_fr(pao2,0)} mmHg &lt; ${lo} → FiO2 ${fio2} → <b>${Math.min(100,fio2+20)} %</b>.`);
      else{const pep=v.pep||0,max=v.mode==="vsai"?Math.max(0,20-(v.ai||0)):(v.ctx==="bpco"||v.ctx==="asthme"?8:14);
        o.oxy.push(pep+2<=max?`PaO2 ${R_fr(pao2,0)} mmHg &lt; ${lo} sous FiO2 ${fio2} % → PEP ${pep} → <b>${pep+2} cmH2O</b> (par paliers de 2, surveiller la PA${v.mode==="vac"?" et la Pplat ≤ 30":""}).`:`PaO2 ${R_fr(pao2,0)} mmHg &lt; ${lo} malgré FiO2 ${fio2} % et PEP ${pep} : appel médical (recrutement, curarisation, décubitus ventral selon le contexte).`);
        if(fio2<100)o.oxy.push(`Monter la FiO2 jusqu'à 100 % si besoin en attendant.`)}
    }else if(pao2>hi&&fio2>(v.ctx==="bpco"?21:30)){
      o.oxy.push(`PaO2 ${R_fr(pao2,0)} mmHg &gt; ${hi} → baisser la FiO2 : ${fio2} → <b>${Math.max(v.ctx==="bpco"?21:30,fio2-(pao2>2*hi?20:10))} %</b>, objectif SpO2 ${c.spo2}.`);
      if(fio2<=40&&(v.pep||0)>5&&v.ctx!=="oap"&&v.ctx!=="sdra")o.oxy.push("Puis baisser la PEP par paliers de 2 si la SpO2 reste dans l'objectif.");
    }else o.oxy.push(`PaO2 ${R_fr(pao2,0)} mmHg dans l'objectif (${lo} à ${hi}) : garder la FiO2 et la PEP, objectif SpO2 ${c.spo2}.`);
    if(fio2>60)o.info.push("FiO2 > 60 % : chercher à la réduire dès que possible.");
  }
  return o;
}

/* ---------- Interface ---------- */
let respTab="anim";
function renderResp(host,opts={}){
  const calc=opts.calc!==false;
  if(!calc)respTab="ref";
  host.innerHTML=`<section class="news2 resp">
<h1>Respirateur</h1>
  ${calc?`<nav class="tabs subtabs" style="margin:10px 0 14px"><button class="tab" data-rt="anim" aria-pressed="${respTab==="anim"}">Modes animés</button><button class="tab" data-rt="ref" aria-pressed="${respTab==="ref"}">Repères et réglages</button><button class="tab" data-rt="calc" aria-pressed="${respTab==="calc"}">Régler avec un gaz du sang</button></nav>`:""}
  <div id="rbody"></div></section>`;
  host.querySelectorAll("[data-rt]").forEach(b=>b.onclick=()=>{respTab=b.dataset.rt;renderResp(host,opts)});
  const body=host.querySelector("#rbody");
  if(respTab==="anim"){renderRespModes(body);return}
  if(respTab==="ref"){body.innerHTML=`<div class="rgrid">${RESP_REF()}</div>`;return}
  const F=(id,l,s,ph,extra="")=>`<div class="news2-row"><label for="r-${id}">${l}<small>${s}</small></label><input id="r-${id}" data-r="${id}" inputmode="decimal" autocomplete="off" placeholder="${ph}" ${extra}></div>`;
  body.innerHTML=`<p class="lead">Prends en photo le ticket du gaz du sang : les valeurs se remplissent toutes seules, sans réseau. <b>Vérifie chaque valeur avant de lire les propositions.</b></p>
  <div class="rgrid">
  <section class="news2-card"><h2>1. Gaz du sang</h2>
    <div class="btnrow" style="margin:0 0 10px"><label class="btn primary" for="r-photo" style="cursor:pointer">📷 Photographier le gaz du sang</label><input id="r-photo" type="file" accept="image/*" capture="environment" hidden><label class="btn" for="r-pick" style="cursor:pointer">Choisir une photo</label><input id="r-pick" type="file" accept="image/*" hidden></div>
    <div id="r-ocr"></div>
    ${F("ph","pH","7,35 à 7,45","7,40")}${F("pco2","PaCO2 (mmHg)","35 à 45 · kPa convertis","40")}${F("hco3","HCO3− (mmol/l)","22 à 26","24")}${F("pao2","PaO2 (mmHg)","80 à 100","90")}${F("lac","Lactates (mmol/l)","< 2","1,2")}${F("prev","PaCO2 du gaz précédent","Facultatif, pour la VNI","")}
    <label class="rcheck"><input type="checkbox" id="r-ok"> J’ai vérifié les valeurs avec le ticket</label>
  </section>
  <section class="news2-card"><h2>2. Patient et contexte</h2>
    <div class="news2-row"><label for="r-ctx">Contexte<small>Fixe les objectifs</small></label><select id="r-ctx" data-r="ctx">${Object.entries(R_CTX).map(([k,c])=>`<option value="${k}">${c.t}</option>`).join("")}</select></div>
    <div class="news2-row"><label for="r-sexe">Sexe<small>Pour le poids idéal</small></label><select id="r-sexe" data-r="sexe"><option value="h">Homme</option><option value="f">Femme</option></select></div>
    ${F("taille","Taille (cm)","Poids idéal → Vt","175")}
  </section>
  <section class="news2-card"><h2>3. Réglages actuels</h2>
    <div class="news2-row"><label for="r-mode">Mode<small></small></label><select id="r-mode" data-r="mode"><option value="vac">VAC / VC (volumétrique)</option><option value="vsai">VS-AI-PEP / VNI</option></select></div>
    ${F("fio2","FiO2 (%)","21 à 100","50")}${F("pep","PEP (cmH2O)","","5")}
    <div class="r-vac">${F("vt","Vt (ml)","","450")}${F("fr","FR (/min)","","14")}${F("pplat","Pression de plateau (cmH2O)","Facultatif","")}</div>
    <div class="r-vsai" hidden>${F("ai","Aide inspiratoire (cmH2O)","","8")}</div>
  </section>
  </div>
  <section class="news2-card" style="margin-top:14px"><h2>Propositions</h2><div id="r-out"><p>Remplis le gaz du sang et coche la vérification.</p></div>
  <p class="note">Aide au raisonnement pour un réglage déjà prescrit ou discuté avec le médecin : le réglage du respirateur relève de la prescription médicale. Toujours contrôler la clinique, la SpO2, l’EtCO2 et refaire un gaz du sang après chaque changement.</p></section>`;
  const $=id=>body.querySelector("#r-"+id);
  const run=()=>{
    body.querySelector(".r-vac").hidden=$("mode").value!=="vac";body.querySelector(".r-vsai").hidden=$("mode").value!=="vsai";
    const g=k=>$(k)?R_num(saisie($(k))):null;const v={ctx:$("ctx").value,sexe:$("sexe").value,mode:$("mode").value,taille:g("taille"),ph:g("ph"),pco2:g("pco2"),hco3:g("hco3"),pao2:g("pao2"),lac:g("lac"),prev:g("prev"),fio2:g("fio2"),pep:g("pep"),vt:g("vt"),fr:g("fr"),pplat:g("pplat"),ai:g("ai")};
    const out=$("out");
    if(refus(body)){out.innerHTML=`<p class="rwarn">${BLOQUE}</p>`;return}
    if(v.ph===null||v.pco2===null){out.innerHTML="<p>Saisis au minimum pH et PaCO2.</p>";return}
    if(!$("ok").checked){out.innerHTML=`<p class="rwarn">Coche « J’ai vérifié les valeurs » : une erreur de lecture de la photo changerait les propositions.</p>`;return}
    const o=R_compute(v),L=(t,a,cls="")=>a.length?`<h3>${t}</h3><ul class="rlist ${cls}">${a.map(x=>`<li>${x}</li>`).join("")}</ul>`:"";
    out.innerHTML=`${o.sum.length?`<p class="rsum">${o.sum.map(R_esc).join(" · ")}</p>`:""}${L("Alertes",o.alerts,"ralert")}${L("Ventilation (CO2)",o.vent)}${L("Oxygénation",o.oxy)}${L("Repères",o.info)}`;
  };
  body.querySelectorAll("[data-r],#r-ok").forEach(e=>{e.addEventListener("input",run);e.addEventListener("change",run)});
  const onFile=async f=>{
    if(!f)return;const box=$("ocr");
    box.innerHTML=`<div class="answer">Lecture de la photo… <span id="r-pg">préparation</span></div>`;
    try{
      const can=await R_prep(f);
      const w=await R_ocrWorker(m=>{const e=body.querySelector("#r-pg");if(e)e.textContent=m.status==="recognizing text"?Math.round((m.progress||0)*100)+" %":"chargement du module"});
      const {data}=await w.recognize(can);const r=R_parse(data.text||"");
      const map={ph:"ph",pco2:"pco2",hco3:"hco3",pao2:"pao2",lac:"lac",fio2:"fio2"};let n=0;
      for(const id of Object.values(map)){$(id).value="";$(id).classList.remove("rfill")}
      for(const [k,id] of Object.entries(map)){if(r[k]!==undefined){$(id).value=String(r[k]).replace(".",",");$(id).classList.add("rfill");n++}}
      $("ok").checked=false;
      box.innerHTML=`<div class="answer"${n?"":` style="background:var(--danger-bg)"`}>${n?`${n} valeur${n>1?"s":""} lue${n>1?"s":""}${r._kpa?" (kPa convertis en mmHg)":""}. Les champs surlignés viennent de la photo : <b>compare-les au ticket</b>, corrige si besoin, puis coche la vérification.`:"Aucune valeur reconnue. Reprends la photo bien à plat, nette, sans reflet, ticket entier dans le cadre, ou saisis les valeurs."}
        <details style="margin-top:6px"><summary>Texte lu</summary><pre class="rpre">${R_esc(data.text||"")}</pre></details></div>`;
      run();
    }catch(e){box.innerHTML=`<div class="answer" style="background:var(--danger-bg)">Lecture impossible (${R_esc(e.message||e)}). Saisis les valeurs à la main.</div>`}
  };
  $("photo").onchange=e=>onFile(e.target.files[0]);$("pick").onchange=e=>onFile(e.target.files[0]);
  body.querySelectorAll("[data-r]").forEach(e=>e.addEventListener("input",()=>e.classList.remove("rfill")));
  run();
}
(function(){const s=document.createElement("style");s.textContent=`.resp .rgrid{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.resp .rtbl{overflow-x:auto;margin:8px 0;-webkit-overflow-scrolling:touch}.resp table{border-collapse:collapse;width:100%;font-size:.88rem;min-width:280px}
.resp th,.resp td{border:1px solid var(--line,#d6dee4);padding:6px 8px;text-align:left;vertical-align:top}.resp thead th{background:var(--role-bg,#eef5f8)}
.resp tbody th{font-weight:700}.resp .rexp table{table-layout:fixed;min-width:0;font-size:.82rem}.resp .rexp th,.resp .rexp td{padding:5px 6px;word-break:break-word;hyphens:auto}.resp .rexp th:first-child{width:28%}.resp .rlist{margin:8px 0 0;padding-left:18px}.resp .rlist li{margin:4px 0}
.resp .rwarn{color:var(--danger,#b3261e);font-weight:700}.resp .ralert li{color:var(--danger,#b3261e)}.resp .rsum{font-weight:700;margin:0 0 6px}
.resp h3{margin:12px 0 2px;font-size:1rem}.resp select{width:100%;padding:10px;border-radius:10px;border:1px solid var(--line,#ccc);background:var(--card,#fff);color:inherit;font:inherit}
.resp .rcheck{display:flex;gap:10px;align-items:center;margin-top:12px;font-weight:700}.resp .rcheck input{width:22px;height:22px}
.resp input.rfill{outline:2px solid #e0a400;background:rgba(224,164,0,.12)}.resp .rexp{grid-column:1/-1}.resp .rduo{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));margin:10px 0}.resp .rbox{border-radius:12px;padding:10px 12px;border:1px solid var(--line,#d6dee4)}.resp .rbox p{margin:6px 0}.resp .rbox h3{margin:0 0 4px}.resp .rvol{border-left:5px solid #d32f2f}.resp .rbar{border-left:5px solid #1565c0}.resp .rpre{white-space:pre-wrap;font-size:.75rem;max-height:200px;overflow:auto}`;document.head.appendChild(s)})();
