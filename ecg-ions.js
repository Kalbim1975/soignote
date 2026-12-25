/* Soignote : module « ECG et ions ».
   Tracés animés des troubles du potassium, du calcium et du magnésium, comparaison au normal et quiz.
   Les tracés sont calculés (aucune image), à l'échelle standard : 1 grand carreau = 0,20 s et 0,5 mV.
   GSAP (gsap.min.js, copie locale) cadence l'animation ; sans lui, le module repasse sur requestAnimationFrame. */
(function(){
const PPS=110, MV=44, H=150, BASE=98;            // px par seconde, px par mV, hauteur, ligne de base
const NORMAL={rr:.8,p:.12,pr:.16,qw:.08,r:1,st:0,tc:.25,ts:.035,ta:.28};

/* tc/ts/ta : centre, largeur et amplitude de l'onde T ; u : onde U. Temps en secondes depuis le pic R. */
const IONS={
 k:{n:"Potassium",s:"K⁺",c:"--e-k",norme:"3,5 à 5,0 mmol/l"},
 ca:{n:"Calcium",s:"Ca²⁺",c:"--e-ca",norme:"calcémie totale 2,20 à 2,60 mmol/l"},
 mg:{n:"Magnésium",s:"Mg²⁺",c:"--e-mg",norme:"environ 0,75 à 1,00 mmol/l"}};
const T=[
 {id:"hyperk",ion:"k",up:1,n:"Hyperkaliémie",signe:"Onde T ample, pointue et étroite",w:{...NORMAL,p:.06,pr:.18,qw:.1,r:.85,tc:.25,ts:.026,ta:.95,sym:1},mark:"t",
  ecg:["T amples, pointues, symétriques, à base étroite","Si ça s'aggrave : P aplatie puis absente, PR long, QRS qui s'élargit","Stade ultime : aspect sinusoïdal, puis fibrillation ventriculaire ou asystolie"],
  causes:["Insuffisance rénale, IEC, ARA2, spironolactone","Acidose, rhabdomyolyse, écrasement de membre","Fausse hyperkaliémie : tube hémolysé, garrot prolongé"],
  danger:"Arrêt cardiaque, parfois brutal. Un ECG normal n'élimine pas une hyperkaliémie grave.",
  role:["Scope et ECG 12 dérivations sans attendre","Alerter le médecin tout de suite si signe ECG","Arrêter les apports de potassium selon prescription, préparer le gluconate de calcium","Contrôler le prélèvement si le résultat ne colle pas au patient"],smur:"smur-k"},
 {id:"hypok",ion:"k",up:0,n:"Hypokaliémie",signe:"Onde T plate, puis onde U",w:{...NORMAL,rr:.9,st:-.09,tc:.25,ts:.035,ta:.06,u:.24,uc:.45},mark:"u",
  ecg:["T aplatie, voire inversée","Onde U : petite bosse juste après la T, elle peut la dépasser","ST sous-décalé, QT qui paraît allongé (T et U fusionnent)"],
  causes:["Diurétiques, vomissements, diarrhée","Insuline, bêta-2 mimétiques, alcalose","Souvent associée à une hypomagnésémie"],
  danger:"Extrasystoles, torsades de pointes, fibrillation ventriculaire. Risque majoré sous digoxine.",
  role:["Scope, ECG, vérifier aussi la magnésémie","KCl IV : jamais en direct, toujours dilué, au débit prescrit","Surveiller la voie veineuse (douleur, extravasation) et la diurèse","Rechercher crampes, faiblesse, constipation"],smur:"smur-k"},
 {id:"hyperca",ion:"ca",up:1,n:"Hypercalcémie",signe:"QT court",w:{...NORMAL,tc:.155,ts:.03,ta:.28},mark:"qt",lab:"QT court",
  ecg:["QT raccourci : le segment ST disparaît presque","L'onde T démarre juste après le QRS","Formes sévères : bradycardie, bloc auriculo-ventriculaire"],
  causes:["Hyperparathyroïdie, cancers et métastases osseuses","Excès de vitamine D ou de calcium, thiazidiques","Immobilisation prolongée"],
  danger:"Troubles du rythme et de la conduction. La toxicité de la digoxine est majorée.",
  role:["Scope, ECG, surveiller conscience et diurèse","Repérer soif, polyurie, constipation, confusion","Hydratation selon prescription, bilan entrées/sorties"]},
 {id:"hypoca",ion:"ca",up:0,n:"Hypocalcémie",signe:"QT long par allongement du ST",w:{...NORMAL,rr:.95,tc:.42,ts:.035,ta:.26},mark:"qt",lab:"QT long",
  ecg:["QT allongé : le segment ST est long et plat","L'onde T garde une forme à peu près normale","Torsades de pointes possibles, mais rares"],
  causes:["Chirurgie de la thyroïde ou des parathyroïdes","Insuffisance rénale, carence en vitamine D","Pancréatite aiguë, transfusion massive, hypomagnésémie"],
  danger:"Laryngospasme, convulsions, trouble du rythme.",
  role:["Scope, ECG, liberté des voies aériennes","Repérer fourmillements autour de la bouche et des doigts, crampes, signes de Chvostek et Trousseau","Calcium IV lent sur prescription, sous scope, sur une voie sûre","Jamais avec du bicarbonate dans la même ligne (précipitation)"]},
 {id:"hypermg",ion:"mg",up:1,n:"Hypermagnésémie",signe:"PR long, QRS élargi, bradycardie",w:{...NORMAL,rr:1.35,pr:.28,qw:.13,tc:.33,ts:.045,ta:.3},mark:"pr",lab:"PR long",
  ecg:["PR allongé, au-delà d'un grand carreau","QRS élargi","Bradycardie, puis bloc auriculo-ventriculaire"],
  causes:["Perfusion de sulfate de magnésium (éclampsie, asthme)","Insuffisance rénale","Laxatifs ou antiacides au magnésium"],
  danger:"Disparition des réflexes, puis dépression respiratoire et arrêt cardiaque.",
  role:["Sous magnésium IV : réflexes, fréquence respiratoire, diurèse, conscience","Réflexes abolis ou FR qui chute : arrêter la perfusion et alerter","Avoir le gluconate de calcium à portée de main"]},
 {id:"hypomg",ion:"mg",up:0,n:"Hypomagnésémie",signe:"QT long, risque de torsade de pointes",w:{...NORMAL,rr:.95,tc:.38,ts:.05,ta:.2},tors:1,mark:"qt",lab:"QT long",
  ecg:["QT souvent allongé, T aplatie : signes peu spécifiques","La torsade de pointes est la complication, pas un signe constant","Torsade : QRS larges dont les pointes tournent autour de la ligne de base"],
  causes:["Dénutrition, alcoolisme chronique, diarrhée","Diurétiques, inhibiteurs de la pompe à protons","Accompagne souvent hypokaliémie et hypocalcémie"],
  danger:"La torsade peut dégénérer en fibrillation ventriculaire.",
  role:["Scope, ECG, défibrillateur à proximité","Hypokaliémie qui ne se corrige pas : penser au magnésium","Torsade : alerter, sulfate de magnésium sur prescription ; sans pouls, réanimation et choc","Signaler les médicaments qui allongent le QT"]}
];
const NORM={id:"normal",n:"Tracé normal",w:NORMAL,mark:"none"};

/* ---------- Calcul du tracé ---------- */
const g=(t,c,s)=>Math.exp(-((t-c)**2)/(2*s*s));
const pOn=w=>-w.qw/2-w.pr;
const tEnd=w=>w.tc+2.2*w.ts;
function beat(t,w){                               // t : secondes depuis le pic R
  let v=w.p*g(t,pOn(w)+.045,.019);
  v+=-.1*g(t,-w.qw*.34,w.qw*.11)+w.r*g(t,0,w.qw*.15)-.24*g(t,w.qw*.36,w.qw*.13);
  const sl=w.sym?w.ts:w.ts*1.45;
  v+=w.ta*g(t,w.tc,t<w.tc?sl:w.ts);
  if(w.st&&t>w.qw*.5&&t<w.tc+.04)v+=w.st*Math.min(1,(t-w.qw*.5)/.03,(w.tc+.04-t)/.06);
  if(w.u)v+=w.u*g(t,w.uc,.036);
  return v;
}
const T0=.38, TORS=1.86;
function peaks(d,sec){const a=[];for(let r=T0;r<sec+.4;r+=d.w.rr){if(d.tors&&r>TORS-.3)break;a.push(r)}return a}
function sample(d,sec){
  const pk=peaks(d,sec),pts=[];
  for(let x=0;x<=sec*PPS;x++){
    const t=x/PPS;let v=0;
    if(d.tors&&t>=TORS){const u=t-TORS;v=.8*Math.min(1,u/.12)*((.35+.75*Math.abs(Math.sin(Math.PI*u/1.15)))*Math.sin(2*Math.PI*3.9*u)+.22*Math.sin(2*Math.PI*u/2.3))}
    else for(const r of pk)if(t-r>-.6&&t-r<.8)v+=beat(t-r,d.w);
    pts.push(BASE-v*MV);
  }
  return {pts,pk};
}

/* ---------- Dessin ---------- */
const css=(el,n)=>getComputedStyle(el).getPropertyValue(n).trim();
function rgba(hex,a){const h=hex.replace("#","");const n=parseInt(h.length===3?h.replace(/./g,"$&$&"):h,16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`}
function line(c,pts,a,b){c.beginPath();for(let x=Math.max(0,a|0);x<=Math.min(pts.length-1,b);x++)x===Math.max(0,a|0)?c.moveTo(x,pts[x]):c.lineTo(x,pts[x]);c.stroke()}
function band(c,x0,x1,col){c.fillStyle=rgba(col,.17);c.fillRect(x0,6,x1-x0,H-12)}
function bracket(c,x0,x1,txt,col,ink){
  const y=H-22;c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(x0,y-5);c.lineTo(x0,y+1);c.lineTo(x1,y+1);c.lineTo(x1,y-5);c.stroke();
  c.fillStyle=ink;c.textAlign="center";c.fillText(txt,Math.max((x0+x1)/2,30),y+16);
}
function Trace(cv,d,o={}){this.cv=cv;this.d=d;this.o=o;this.off=Math.random()*2;this.seen=true;this.resize()}
Trace.prototype.resize=function(){
  const w=Math.max(120,Math.floor(this.cv.clientWidth)),dpr=Math.min(3,window.devicePixelRatio||1);
  this.W=w;this.dpr=dpr;this.cv.width=w*dpr;this.cv.height=H*dpr;
  this.base=document.createElement("canvas");this.base.width=w*dpr;this.base.height=H*dpr;
  Object.assign(this,sample(this.d,w/PPS));this.paint();
};
Trace.prototype.paint=function(){
  const c=this.base.getContext("2d"),d=this.d,W=this.W,el=this.cv,ink=css(el,"--ink"),mut=css(el,"--muted");
  if(this.o.bare){                                 // version décorative : sans grille ni légende, sur fond coloré
    this.col=css(el,"--pulse");c.setTransform(this.dpr,0,0,this.dpr,0,0);c.clearRect(0,0,W,H);
    c.lineJoin=c.lineCap="round";c.strokeStyle=rgba(css(el,"--trace"),.45);c.lineWidth=2;line(c,this.pts,0,W);this.draw(null);return}
  const col=this.col=css(el,d.ion&&!this.o.blind?IONS[d.ion].c:"--e-ca");
  c.setTransform(this.dpr,0,0,this.dpr,0,0);c.clearRect(0,0,W,H);
  c.lineWidth=1;const sq=PPS*.2;
  for(let i=0,x=0;x<=W;i++,x=i*sq/5){c.strokeStyle=rgba(mut,i%5?.1:.27);c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}
  for(let i=0,y=BASE%(sq/5);y<=H;i++,y+=sq/5){const maj=Math.abs(((y-BASE)/sq)-Math.round((y-BASE)/sq))<.02;c.strokeStyle=rgba(mut,maj?.27:.1);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  c.font='700 13px "Atkinson Hyperlegible",system-ui,sans-serif';c.textAlign="center";c.lineJoin=c.lineCap="round";
  const w=d.w,X=t=>t*PPS,notes=!this.o.blind;
  if(notes)this.pk.forEach((r,i)=>{
    if(d.mark==="t")band(c,X(r+w.tc-2.4*w.ts),X(r+w.tc+2.4*w.ts),col);
    if(d.mark==="u")band(c,X(r+w.uc-.085),X(r+w.uc+.085),col);
    if(d.mark==="qt"&&X(r+tEnd(w))<W)band(c,X(r-w.qw/2),X(r+tEnd(w)),col);
    if(d.mark==="pr"&&X(r)<W)band(c,X(r+pOn(w)),X(r-w.qw/2),col);
  });
  if(this.o.ghost&&notes){c.strokeStyle=mut;c.lineWidth=1.6;c.setLineDash([3,4]);
    this.pk.forEach(r=>{c.beginPath();for(let x=X(r-.24);x<=X(r+.4);x++){const y=BASE-beat(x/PPS-r,NORMAL)*MV;x===X(r-.24)?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()});c.setLineDash([])}
  c.strokeStyle=ink;c.lineWidth=1.9;line(c,this.pts,0,W);
  if(notes)this.pk.forEach((r,i)=>{
    c.fillStyle=ink;
    if(d.mark==="t"&&X(r+w.tc)<W-6)c.fillText("T",X(r+w.tc),BASE-w.ta*MV-7);
    if(d.mark==="u"&&X(r+w.uc)<W-6)c.fillText("U",X(r+w.uc),BASE-w.u*MV-8);
    if(d.mark==="qt"&&X(r+tEnd(w))<W)bracket(c,X(r-w.qw/2),X(r+tEnd(w)),d.lab,col,ink);
    if(d.mark==="pr"&&X(r)<W)bracket(c,X(r+pOn(w)),X(r-w.qw/2),d.lab,col,ink);
    if(d.mark==="none"&&i===0){c.fillText("P",X(r+pOn(w)+.045),BASE-w.p*MV-8);c.fillText("QRS",X(r)+20,BASE-w.r*MV+8);c.fillText("T",X(r+w.tc),BASE-w.ta*MV-8)}
  });
  if(notes&&d.tors&&X(TORS+.7)<W){c.fillStyle=ink;c.fillText("Torsade",Math.min(X(TORS+.75),W-32),17)}
  this.draw(null);
};
Trace.prototype.draw=function(time){
  const c=this.cv.getContext("2d");c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,this.cv.width,this.cv.height);c.drawImage(this.base,0,0);
  if(time===null)return;
  c.setTransform(this.dpr,0,0,this.dpr,0,0);c.lineJoin=c.lineCap="round";
  const tail=PPS*1.1,span=this.W+tail,h=((time+this.off)*PPS)%span,n=8;
  for(let i=0;i<n;i++){                            // traînée : de plus en plus vive vers la tête
    const a=h-tail+tail*i/n,b=h-tail+tail*(i+1)/n;if(b<0||a>this.W)continue;
    const k=(i+1)/n;c.strokeStyle=rgba(this.col,.22*k);c.lineWidth=9;line(c,this.pts,a,b);
    c.strokeStyle=rgba(this.col,k);c.lineWidth=3.2;line(c,this.pts,a,b);
  }
  if(h<=this.W){const y=this.pts[Math.min(this.pts.length-1,h|0)];c.fillStyle=rgba(this.col,.28);c.beginPath();c.arc(h,y,9,0,7);c.fill();c.fillStyle=this.col;c.beginPath();c.arc(h,y,4.5,0,7);c.fill()}
};

/* ---------- Horloge unique (GSAP, sinon requestAnimationFrame) ---------- */
let traces=[],clock=0,last=0,paused=false,running=false,io=null,ghost=false,tab="voir",quiz=null;
const calm=window.matchMedia("(prefers-reduced-motion: reduce)");
function tick(){
  if(!traces.length||!traces[0].cv.isConnected){stop();return}
  const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
  if(paused||document.hidden)return;
  clock+=dt;for(const t of traces)if(t.seen)t.draw(clock);
}
function raf(){if(!running)return;tick();if(!window.gsap)requestAnimationFrame(raf)}
function start(){if(running||calm.matches)return;running=true;last=performance.now();window.gsap?gsap.ticker.add(tick):requestAnimationFrame(raf)}
function stop(){running=false;if(window.gsap)gsap.ticker.remove(tick);if(io){io.disconnect();io=null}traces=[]}
let gsapP=null;
function loadGsap(){return window.gsap?Promise.resolve():gsapP||(gsapP=new Promise(ok=>{const s=document.createElement("script");s.src="gsap.min.js";s.onload=s.onerror=ok;document.head.appendChild(s)}))}
function mount(root,make){
  stop();traces=[...root.querySelectorAll("canvas[data-ei]")].map(make);
  if("IntersectionObserver" in window){io=new IntersectionObserver(es=>es.forEach(e=>{const t=traces.find(x=>x.cv===e.target);if(t)t.seen=e.isIntersecting}));traces.forEach(t=>io.observe(t.cv))}
  loadGsap().then(()=>{if(traces.length&&traces[0].cv.isConnected)start()});
}
let rz;window.addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>traces.forEach(t=>{if(t.cv.isConnected&&t.cv.clientWidth!==t.W)t.resize()}),120)});
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>traces.forEach(t=>t.paint()));
new MutationObserver(()=>traces.forEach(t=>t.paint())).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
calm.addEventListener("change",()=>{if(calm.matches){running=false;if(window.gsap)gsap.ticker.remove(tick);traces.forEach(t=>t.draw(null))}else start()});

/* ---------- Affichage ---------- */
const STYLE=`<style>
.ei{padding-block:22px 44px}.ei h1{font-size:clamp(1.7rem,4.5vw,2.4rem);line-height:1.1}
.ei .lead{color:var(--muted);max-width:60ch;margin:10px 0 0}
.ei .btn{min-height:44px}.ei-bar{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}
.ei canvas{display:block;width:100%;height:${H}px;border-radius:12px;background:var(--paper);}
.ei-ion{margin-top:28px}.ei-ion>header{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.ei-ion h2{font-size:1.35rem;line-height:1.15}.ei-ion header p{margin:2px 0 0;color:var(--muted);font-size:.92rem}
.ei-sym{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;border:3px solid var(--c);font:800 1.05rem var(--f-display);color:var(--ink);background:var(--surface)}
.ei-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}
.ei-card{background:var(--surface);border-radius:var(--r);padding:14px;min-width:0}
.ei-card h3{font-size:1.12rem;display:flex;align-items:center;gap:8px}.ei-card h3 svg{width:20px;height:20px;flex:none;stroke:var(--c);stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round}
.ei-card>p{margin:4px 0 10px;font-weight:700}
.ei-card details{margin-top:8px}.ei-card summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700;color:var(--accent);list-style:none}
.ei-card summary::-webkit-details-marker{display:none}.ei-card summary::after{content:"+";margin-left:auto;font-size:1.4rem;line-height:1}.ei-card details[open] summary::after{content:"−"}
.ei-card summary:focus-visible{outline:3px solid var(--accent);outline-offset:2px;border-radius:8px}
.ei-card h4{margin:12px 0 4px;font:700 .95rem var(--f-body)}.ei-card ul{margin:0;padding-left:20px}.ei-card li{margin:3px 0}
.ei-danger{background:var(--danger-bg);border-radius:10px;padding:10px 12px;margin:12px 0 0}
.ei-card a{display:flex;align-items:center;min-height:44px;color:var(--accent);font-weight:700}
.ei-note{color:var(--muted);font-size:.88rem;max-width:70ch;margin-top:22px}
.ei-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:14px}.ei-opts .btn{min-height:52px;padding:8px}
.ei-quiz{max-width:640px}.ei-quiz .ei-card{margin-top:14px}.ei-fb{margin-top:14px}.ei-fb p{margin:0 0 12px}
@media (max-width:720px){.ei-pair{grid-template-columns:minmax(0,1fr)}}
</style>`;
const li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
const arrow=up=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${up?"M12 20V5M5 12l7-7 7 7":"M12 4v15M5 12l7 7 7-7"}"/></svg>`;
const smurId=d=>{try{return d.smur&&SMUR_INDEX.has(d.smur)?d.smur:""}catch(e){return ""}};
const card=d=>`<article class="ei-card" style="--c:var(${IONS[d.ion].c})"><h3>${arrow(d.up)}${d.n}</h3><p>${d.signe}</p>
<canvas data-ei="${d.id}" role="img" aria-label="Tracé ECG simplifié, ${d.n.toLowerCase()} : ${d.signe.toLowerCase()}"></canvas>
<details><summary>Signes, causes et rôle infirmier</summary><h4>À l'ECG</h4>${li(d.ecg)}<h4>Causes à évoquer</h4>${li(d.causes)}<div class="ei-danger"><b>Danger.</b> ${d.danger}</div><h4>Rôle infirmier</h4>${li(d.role)}${smurId(d)?`<a href="#${smurId(d)}">Voir la conduite à tenir SMUR</a>`:""}</details></article>`;

function view(host){
  const body=host.querySelector("#ei-body");
  if(tab==="quiz")return viewQuiz(body);
  body.innerHTML=`<div class="ei-bar"><button class="btn" id="ei-ghost" aria-pressed="${ghost}">Comparer au normal</button>${calm.matches?"":`<button class="btn" id="ei-pause">${paused?"Reprendre":"Mettre en pause"}</button>`}</div>
  <article class="ei-card"><h3>Tracé normal</h3><p>Le repère : P, QRS, T, puis retour à la ligne de base</p><canvas data-ei="normal" role="img" aria-label="Tracé ECG normal simplifié avec onde P, complexe QRS et onde T"></canvas></article>
  ${Object.entries(IONS).map(([k,i])=>`<section class="ei-ion" style="--c:var(${i.c})"><header><span class="ei-sym" aria-hidden="true">${i.s}</span><div><h2>${i.n}</h2><p>Repère : ${i.norme}</p></div></header><div class="ei-pair">${T.filter(d=>d.ion===k).map(card).join("")}</div></section>`).join("")}
  <p class="ei-note">Tracés simplifiés pour la révision, à l'échelle 25 mm/s et 10 mm/mV : un grand carreau vaut 0,20 s et 0,5 mV. Les normes varient selon le laboratoire. L'ECG oriente mais ne remplace pas l'ionogramme, et les traitements relèvent de la prescription médicale.</p>
  <p class="ei-note">Pour aller plus loin : Diercks et al., « Electrocardiographic manifestations: electrolyte abnormalities », J Emerg Med, 2004.</p>`;
  mount(body,cv=>new Trace(cv,cv.dataset.ei==="normal"?NORM:T.find(d=>d.id===cv.dataset.ei),{ghost}));
  body.querySelector("#ei-ghost").onclick=e=>{ghost=!ghost;e.currentTarget.setAttribute("aria-pressed",String(ghost));traces.forEach(t=>{if(t.d!==NORM){t.o.ghost=ghost;t.paint()}})};
  const p=body.querySelector("#ei-pause");if(p)p.onclick=()=>{paused=!paused;p.textContent=paused?"Reprendre":"Mettre en pause"};
}
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function viewQuiz(body){
  if(!quiz)quiz={deck:mix(T),i:0,ok:0};
  if(quiz.i>=quiz.deck.length){
    stop();body.innerHTML=`<div class="ei-quiz"><div class="ei-card"><h3>${quiz.ok} sur ${quiz.deck.length}</h3><p>${quiz.ok===quiz.deck.length?"Sans faute.":"Revois les tracés manqués, puis recommence."}</p><button class="btn primary" id="ei-again">Recommencer</button></div></div>`;
    body.querySelector("#ei-again").onclick=()=>{quiz=null;viewQuiz(body)};return}
  const d=quiz.deck[quiz.i],opts=mix([d,...mix(T.filter(x=>x!==d)).slice(0,3)]);
  body.innerHTML=`<div class="ei-quiz"><div class="ei-card"><h3>Quel trouble évoque ce tracé ?</h3><p>Question ${quiz.i+1} sur ${quiz.deck.length}</p><canvas data-ei="q" role="img" aria-label="Tracé ECG à identifier"></canvas>
  <div class="ei-opts">${opts.map(o=>`<button class="btn" data-o="${o.id}">${o.n}</button>`).join("")}</div><div class="ei-fb" aria-live="polite"></div></div></div>`;
  paused=false;mount(body,cv=>new Trace(cv,d,{blind:true}));
  body.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{
    const good=b.dataset.o===d.id;if(good)quiz.ok++;
    body.querySelectorAll("[data-o]").forEach(x=>{x.disabled=true;if(x.dataset.o===d.id)x.classList.add("good");else if(x===b)x.classList.add("bad")});
    traces.forEach(t=>{t.o.blind=false;t.paint()});
    body.querySelector(".ei-fb").innerHTML=`<p><b>${good?"Exact.":"C'était : "+d.n+"."}</b> ${d.signe}.</p><button class="btn primary" id="ei-next">${quiz.i+1<quiz.deck.length?"Question suivante":"Voir le score"}</button>`;
    body.querySelector("#ei-next").onclick=()=>{quiz.i++;viewQuiz(body)};
  });
}
/* Tracés d'ambiance de l'accueil : <canvas data-strip="normal"> */
window.mountEcgStrips=function(root){stop();traces=[...root.querySelectorAll("canvas[data-strip]")].map(cv=>new Trace(cv,T.find(d=>d.id===cv.dataset.strip)||NORM,{bare:true}));paused=false;
  loadGsap().then(()=>{if(traces.length&&traces[0].cv.isConnected)start()})};
window.renderEcgIons=function(host,which){
  if(which)tab=which;
  host.innerHTML=`${STYLE}<section class="ei"><h1>ECG et ions</h1><p class="lead">Ce que le potassium, le calcium et le magnésium changent sur le tracé. La zone colorée montre l'endroit à regarder.</p>
  ${window.ecgTabs?ecgTabs("ecg-ions"):""}<nav class="subtabs" aria-label="ECG et ions"><button class="tab" data-et="voir">Tracés</button><button class="tab" data-et="quiz">Quiz des ions</button></nav><div id="ei-body"></div></section>`;
  const paintTabs=()=>host.querySelectorAll("[data-et]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.et===tab)));
  host.querySelectorAll("[data-et]").forEach(b=>b.onclick=()=>{tab=b.dataset.et;paintTabs();view(host)});
  paintTabs();view(host);
  loadGsap().then(()=>{if(!window.gsap||!host.querySelector(".ei"))return;
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)",()=>{gsap.from(host.querySelectorAll(".ei-ion"),{y:18,opacity:0,duration:.45,stagger:.08,ease:"power2.out",clearProps:"transform,opacity"})})});
};
})();
