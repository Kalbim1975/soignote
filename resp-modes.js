/* Soignote : modes du respirateur animés (VAC, VPC, VS-AI, CPAP).
   Un poumon simulé à un compartiment : pression = volume / compliance + résistance × débit − effort du patient.
   Les courbes, les poumons et les chiffres sortent tous de ce même calcul : rien n'est dessiné à la main. */
(function(){
const DT=.005, WIN=10;                             // pas de calcul (s), largeur de l'écran (s)
/* C : compliance (l/cmH2O), R : résistance (cmH2O/l/s), eff : effort du patient */
const ETATS={
 normal:{n:"Poumon normal",C:.05,R:10,eff:1},
 effort:{n:"Le patient déclenche",C:.05,R:10,eff:1,trig:1},
 raide:{n:"Poumon raide (SDRA)",C:.025,R:11,eff:1},
 broncho:{n:"Bronchospasme",C:.05,R:32,eff:1},
 apnee:{n:"Il ne respire plus",C:.05,R:10,eff:0}};
const MODES={
 vac:{n:"VAC",long:"Ventilation assistée contrôlée",type:"Volumétrique",c:"--e-k",pep:5,fr:14,etats:["normal","effort","raide","broncho","apnee"],
  regle:"Le volume (450 ml), la fréquence (14/min), la PEP (5)",varie:"La pression",surv:"Pression de crête et pression de plateau (≤ 30 cmH2O)",
  idee:"La machine pousse le volume réglé à chaque cycle, coûte que coûte.",
  courbe:"Débit carré. La pression monte en pente jusqu'à la crête, puis redescend au plateau pendant la pause.",
  dit:{normal:"Patient sédaté : la machine fait tout, 14 fois par minute, toujours 450 ml.",
   effort:"Le patient fait un petit effort (creux avant le cycle) : la machine le sent et envoie un cycle complet de 450 ml. La fréquence dépasse celle réglée.",
   raide:"Le volume reste à 450 ml, mais la pression de plateau monte : le poumon se laisse moins gonfler.",
   broncho:"Le volume est maintenu, mais la crête s'envole alors que le plateau bouge peu : l'obstacle est dans les bronches. L'air a du mal à sortir : l'expiration est longue.",
   apnee:"Rien ne change : la fréquence réglée assure la ventilation. C'est la sécurité de ce mode."}},
 vpc:{n:"VPC",long:"Ventilation en pression contrôlée",type:"Barométrique",c:"--e-ca",pep:5,fr:14,etats:["normal","effort","raide","broncho","apnee"],
  regle:"La pression (10 au-dessus de la PEP), la fréquence, le temps inspiratoire",varie:"Le volume",surv:"Le volume expiré (Vte) et la ventilation minute",
  idee:"La machine monte à la pression réglée et s'y tient. Le volume qui entre dépend du poumon.",
  courbe:"Pression carrée. Le débit part fort puis diminue : on dit qu'il est décélérant.",
  dit:{normal:"La pression plafonne à 15 cmH2O (10 + PEP 5). Le volume obtenu est correct, mais il n'est pas garanti.",
   effort:"Le patient déclenche des cycles en plus. Chacun est à la pression réglée.",
   raide:"La pression ne bouge pas, mais le volume s'effondre. Sans alarme de volume bas, on ne verrait rien.",
   broncho:"Même pression, mais l'air passe mal : le volume baisse. La PaCO2 va monter.",
   apnee:"La machine continue à la fréquence réglée : le patient reste ventilé."}},
 vsai:{n:"VS-AI",long:"Ventilation spontanée avec aide inspiratoire",type:"Barométrique",c:"--e-mg",pep:5,fr:0,etats:["normal","raide","broncho","apnee"],
  regle:"L'aide inspiratoire (8), la PEP (5), le trigger",varie:"Le volume et la fréquence : c'est le patient qui commande",surv:"Fréquence respiratoire, Vte (6 à 8 ml/kg), fatigue, alarme d'apnée",
  idee:"Le patient lance chaque cycle. La machine le pousse, puis s'arrête quand le débit retombe.",
  courbe:"Un petit creux au début (l'effort), puis un plateau de pression. La durée change selon le patient.",
  dit:{normal:"Chaque effort est détecté et aidé. Le patient choisit sa fréquence et la durée de l'inspiration.",
   raide:"Même aide, mais moins de volume : le patient respire vite et petit. Il risque de s'épuiser.",
   broncho:"L'air entre lentement et le volume chute malgré l'aide.. Surveiller la fatigue.",
   apnee:"Pas d'effort, donc pas de cycle : il n'est plus ventilé. L'alarme d'apnée et la ventilation de secours doivent être réglées."}},
 cpap:{n:"CPAP",long:"Pression positive continue",type:"Barométrique",c:"--c-endo",pep:8,fr:0,etats:["normal","raide","broncho","apnee"],
  regle:"Une seule pression continue (8) et la FiO2",varie:"Tout le reste : le patient respire seul",surv:"Fréquence, SpO2, tirage, conscience, fuites du masque",
  idee:"La machine garde les alvéoles ouvertes. Elle n'aide pas à inspirer.",
  courbe:"Pression presque plate. Débit et volume viennent uniquement des efforts du patient.",
  dit:{normal:"La pression reste à 8 à l'inspiration comme à l'expiration. C'est le patient qui fait tout le travail.",
   raide:"Aucune aide pour vaincre un poumon raide : le volume est petit. Si le patient se fatigue, ce mode ne suffit plus.",
   broncho:"Le patient force contre des bronches serrées, sans aide de la machine.",
   apnee:"La machine souffle toujours sa pression, mais plus rien ne bouge : aucune ventilation. Urgence."}}
};
const ORDRE=["vac","vpc","vsai","cpap"];

/* Les trois questions de chaque cycle : qui commence, que garantit la machine, quand s'arrête-t-elle ? */
const TROIS={
 vac:["La machine, 14 fois par minute, ou le patient s'il fait un effort","Le volume : 450 ml. Le gardien est l'alarme de <b>pression haute</b>","Quand le volume est passé et que la pause est finie"],
 vpc:["La machine, ou le patient s'il fait un effort","La pression : 15 cmH2O. Le gardien est l'alarme de <b>volume bas</b>","Quand le temps inspiratoire réglé est écoulé (ici 1 seconde)"],
 vsai:["Le patient, toujours","Une pression d'aide. Les gardiens sont les alarmes de <b>volume bas</b> et d'<b>apnée</b>","Quand le débit retombe à une fraction de son pic (souvent 25 %) : le patient a fini d'inspirer"],
 cpap:["Le patient, toujours","Une pression continue qui garde les alvéoles ouvertes. Les gardiens sont les alarmes d'<b>apnée</b> et de <b>fréquence</b>","La machine n'arrête rien : c'est le patient qui finit son inspiration"]};
const QUEST=["Qui commence ?","Que garantit la machine ?","Quand s'arrête-t-elle ?"];

/* ---------- Simulation ---------- */
function Sim(mode,etat){this.m=mode;this.M=MODES[mode];this.reset(etat)}
Sim.prototype.reset=function(etat){
  const e=ETATS[etat];this.etat=etat;this.par={C:e.C,R:mode_R(this.m,e.R),eff:e.eff};this.t=0;this.V=this.M.pep*e.C;this.ph="exp";this.t0=-9;this.tb=0;this.te=.4;this.peak=0;this.q=0;this.P=this.M.pep;
  this.N=Math.round(WIN/DT/4);this.buf={p:new Float32Array(this.N),q:new Float32Array(this.N),v:new Float32Array(this.N)};this.k=0;this.i=0;
  this.out={crete:null,plat:null,vte:null,fr:null};this.cur={max:0,vmax:0,vmin:9};this.last=-1;this.debuts=[];
  for(let j=0;j<(WIN+14)/DT;j++)this.step();
};
const mode_R=(m,R)=>m==="cpap"?R*.55:R;            // masque : pas de sonde d'intubation
Sim.prototype.setEtat=function(etat){
  this.etat=etat;const e=ETATS[etat],to={C:e.C,R:mode_R(this.m,e.R),eff:e.eff};
  if(window.gsap&&!calm.matches)gsap.to(this.par,{...to,duration:1.2,ease:"sine.inOut",overwrite:true});else Object.assign(this.par,to);
};
/* Effort musculaire du patient (cmH2O) */
Sim.prototype.mus=function(){
  const spont=!this.M.fr,e=ETATS[this.etat];
  if(!spont&&!e.trig)return 0;
  const per=spont?(this.etat==="raide"||(this.etat==="broncho"&&this.m==="cpap")?2.3:3.5):3.1,amp=(this.m==="cpap"?9:spont?4.5:3)*this.par.eff,ti=spont?1.1:.7;
  if(this.t-this.te>=per)this.te+=per*Math.floor((this.t-this.te)/per);
  const x=this.t-this.te;return x<0||x>ti?0:amp*Math.sin(Math.PI*x/ti);
};
Sim.prototype.debut=function(){
  if(this.t-this.tb<.45&&this.debuts.length)return;
  const o=this.out;if(this.cur.vmax>0){o.crete=this.cur.max;o.vte=(this.cur.vmax-this.cur.vmin)*1000}
  this.debuts.push(this.t);if(this.debuts.length>4)this.debuts.shift();
  if(this.debuts.length>1)o.fr=60*(this.debuts.length-1)/(this.t-this.debuts[0]);
  this.cur={max:0,vmax:this.V,vmin:this.V};this.tb=this.t;
};
Sim.prototype.step=function(){
  const {C,R}=this.par,M=this.M,mus=this.mus();this.t+=DT;
  const el=this.V/C,x=this.t-this.t0;let P=M.pep,q;
  if(this.m==="cpap"){
    q=(P-el+mus)/R;P-=Math.max(-1,Math.min(1,q*1.6));
    if(q>.06&&this.ph==="exp"){this.par_patient=true;this.ph="insp";this.debut()}else if(q<-.03&&this.ph==="insp")this.ph="exp";
  }else if(this.ph==="exp"){
    q=(P-el+mus)/R;if(q>0)P-=Math.min(1.6,q*22);
    const demande=mus>.3&&q>.05,due=M.fr&&x>=60/M.fr;
    if((demande&&x>.9)||due){this.par_patient=demande;this.ph="insp";this.t0=this.t;this.peak=0;this.debut()}
  }else if(this.m==="vac"){
    if(x<.6){q=.75;P=el+R*q-mus}else{q=0;P=el-mus*.3;this.out.plat=el;if(x>=.95)this.ph="exp"}
  }else{
    P=M.pep+(this.m==="vpc"?10:8)*(1-Math.exp(-x/.07));q=(P-el+mus)/R;this.peak=Math.max(this.peak,q);
    if(this.m==="vpc"?x>=1:(x>.3&&q<this.peak*.25)||x>2.5)this.ph="exp";
  }
  if(this.ph!==this.ph0){if(this.ph==="exp")this.fin=this.t;this.ph0=this.ph}
  this.V=Math.max(0,this.V+q*DT);this.q=q;this.P=P;this.meff=mus;
  this.cur.max=Math.max(this.cur.max,P);this.cur.vmax=Math.max(this.cur.vmax,this.V);this.cur.vmin=Math.min(this.cur.vmin,this.V);
  if(++this.i%4===0){const b=this.buf;b.p[this.k]=P;b.q[this.k]=q*60;b.v[this.k]=(this.V-M.pep*C)*1000;this.k=(this.k+1)%this.N}
};
/* 0 : le cycle vient de partir, 1 : insufflation, 2 : il vient de s'arrêter, -1 : expiration */
Sim.prototype.etape=function(){return this.ph==="insp"?(this.t-this.tb<.32?0:1):this.t-(this.fin??-9)<.6?2:-1};
Sim.prototype.lire=function(){
  const sans=this.t-this.tb,o=this.out;
  if(sans>8)return {crete:this.M.pep,plat:null,vte:0,fr:0,al:["apnée, aucun cycle"]};
  const al=[];if(o.crete>35)al.push("Pression haute");if(o.vte!==null&&o.vte<300)al.push("Volume bas");if(this.m!=="vac"&&this.m!=="vpc"&&o.fr>24)al.push("Fréquence haute");
  return {crete:o.crete,plat:this.m==="vac"?o.plat:null,vte:o.vte,fr:o.fr,al};
};

/* ---------- Dessin : écran du respirateur ---------- */
const ECR=[["p","Pression","cmH2O",0,40,"#ffd166"],["q","Débit","l/min",-70,70,"#5ef0a5"],["v","Volume","ml",0,700,"#63c9f5"]];
function fit(cv,h){const w=Math.max(120,Math.floor(cv.clientWidth)),k=Math.min(3,devicePixelRatio||1);cv.width=w*k;cv.height=h*k;const c=cv.getContext("2d");c.setTransform(k,0,0,k,0,0);c.lineJoin=c.lineCap="round";return [c,w]}
const HE=270;
function ecran(cv,s,still){
  if(cv._w!==Math.floor(cv.clientWidth)){const [c,w]=fit(cv,HE);cv._c=c;cv._w=w}
  const c=cv._c,w=cv._w,H=HE/3,x0=6,pw=w-x0-6;
  c.fillStyle="#071510";c.fillRect(0,0,w,HE);
  ECR.forEach(([k,n,u,a,b,col],i)=>{
    const top=i*H,Y=v=>top+H-8-(Math.max(a,Math.min(b,v))-a)/(b-a)*(H-30);
    c.strokeStyle="rgba(160,220,195,.28)";c.lineWidth=1;c.beginPath();c.moveTo(x0,Y(0));c.lineTo(w-6,Y(0));c.stroke();
    if(k==="p"){c.setLineDash([3,5]);c.strokeStyle="rgba(255,209,102,.5)";c.beginPath();c.moveTo(x0,Y(s.M.pep));c.lineTo(w-6,Y(s.M.pep));c.stroke();
      c.setLineDash([]);c.lineWidth=1.6;c.strokeStyle="rgba(255,90,76,.9)";c.beginPath();c.moveTo(x0,Y(35));c.lineTo(w-6,Y(35));c.stroke();c.setLineDash([])}
    c.strokeStyle=col;c.lineWidth=2.1;c.beginPath();const N=s.N,trou=still?0:Math.round(N*.025);let pen=false;
    for(let j=0;j<N;j++){if(!still&&(j-s.k+N)%N<trou){pen=false;continue}const X=x0+j/N*pw,y=Y(s.buf[k][still?(s.k+j)%N:j]);pen?c.lineTo(X,y):c.moveTo(X,y);pen=true}c.stroke();
    if(!still){const j=(s.k-1+N)%N;c.fillStyle=col;c.beginPath();c.arc(x0+j/N*pw,Y(s.buf[k][j]),3.6,0,7);c.fill()}
    c.font='700 13px "Atkinson Hyperlegible",system-ui,sans-serif';c.fillStyle=col;c.textAlign="left";c.fillText(n,x0+2,top+15);c.font='400 12px "Atkinson Hyperlegible",system-ui,sans-serif';c.globalAlpha=.85;c.textAlign="right";c.fillText(u,w-8,top+15);c.globalAlpha=1;
    if(i){c.strokeStyle="rgba(160,220,195,.14)";c.beginPath();c.moveTo(0,top);c.lineTo(w,top);c.stroke()}
  });
}
/* ---------- Dessin : machine, tuyau, poumons (repère 340 x 210) ---------- */
let bulles=Array.from({length:14},(_,i)=>i/14);
function poumons(cv,s,dt){
  if(cv._w!==Math.floor(cv.clientWidth)){const [c,w]=fit(cv,210);cv._c=c;cv._w=w}
  const c=cv._c,w=cv._w,st=getComputedStyle(cv),ink=st.getPropertyValue("--ink").trim(),mut=st.getPropertyValue("--muted").trim();
  c.clearRect(0,0,w,210);c.save();const z=Math.min(1,w/340);c.translate(w/2-170*z,0);c.scale(z,z);
  const {C,R}=s.par,r0=s.m==="cpap"?R/.55:R,raide=Math.max(0,Math.min(1,(.05-C)/.025)),serre=Math.max(0,Math.min(1,(r0-11)/21)),vol=Math.max(0,Math.min(1.1,(s.V-.12)/.65)),ins=s.q>.02,ex=s.q<-.02;
  /* machine */
  c.fillStyle="#0c4a3f";rr(c,6,40,84,92,14);c.fill();c.fillStyle="#071510";rr(c,15,50,66,42,7);c.fill();
  c.strokeStyle="#ffd166";c.lineWidth=2;c.beginPath();const N=s.N;for(let j=0;j<=60;j++){const v=s.buf.p[(s.k-1-Math.round((60-j)*N/60*.45)+2*N)%N],y=87-Math.min(38,v)/38*32;j?c.lineTo(18+j,y):c.moveTo(18,y)}c.stroke();
  c.fillStyle="#fff";c.font='700 15px "Gabarito",system-ui,sans-serif';c.textAlign="center";c.fillText(s.M.n,48,117);
  /* tuyau, trachée, bronches */
  const pts=[[90,86],[150,86],[226,20],[226,70]],tu=(lw,col)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(90,100);c.bezierCurveTo(150,100,140,16,226,18);c.lineTo(226,72);c.stroke()};
  tu(15,"#7fa99c");tu(9,"#e9f5f0");
  /* poumons */
  const g=.86+.2*vol,teinte=mix("#f0a9a4","#a98f97",raide),plein=mix(teinte,"#ffd3cd",vol*.6);
  for(const d of[-1,1]){c.save();c.translate(226+d*14,122);c.scale(d*g,g);c.beginPath();c.moveTo(0,-44);c.bezierCurveTo(26,-66,62,-20,66,30);c.bezierCurveTo(68,56,40,46,12,42);c.bezierCurveTo(-2,38,2,0,0,-44);c.closePath();
    c.fillStyle=plein;c.fill();c.strokeStyle=mix("#a83a45","#5d4750",raide);c.lineWidth=(4+raide*3)/g;c.stroke();
    if(raide>.05){c.globalAlpha=raide*.55;c.fillStyle="#5d4750";for(const [a,b,q] of [[24,18,8],[40,2,6],[46,30,7],[18,-14,5]]){c.beginPath();c.arc(a,b,q,0,7);c.fill()}c.globalAlpha=1}c.restore()}
  const lb=9-serre*5.5,br=(lw,col)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(226,66);c.lineTo(226,86);for(const d of[-1,1]){c.moveTo(226,84);c.quadraticCurveTo(226+d*8,98,226+d*34,112);c.moveTo(226+d*24,106);c.lineTo(226+d*32,136)}c.stroke()};
  br(lb+5+serre*4,mix("#a83a45","#7a1f2a",serre));br(lb,"#fff3ee");
  /* air */
  const flux=s.q*(dt||0)*.75;bulles=bulles.map(b=>((b+flux)%1+1)%1);
  if(ins||ex)for(let i=0;i<bulles.length;i++){const p=chemin(bulles[i],i%2?1:-1);c.fillStyle=ins?"#1b7fd6":"#6f7f8b";c.beginPath();c.arc(p[0],p[1],3.4,0,7);c.fill()}
  /* diaphragme : bouge avec l'effort du patient */
  const e=Math.min(1,(s.meff||0)/6),dy=178+vol*7+e*7;c.strokeStyle=e>.08?"#e07a1f":mut;c.lineWidth=5;c.beginPath();c.moveTo(146,dy+6);c.quadraticCurveTo(186,dy-14+e*10,226,dy+2);c.quadraticCurveTo(266,dy-14+e*10,306,dy+6);c.stroke();
  c.fillStyle=ink;c.font='700 14px "Atkinson Hyperlegible",system-ui,sans-serif';c.textAlign="left";
  c.fillText(e>.08?"Effort du patient":ins?"L'air entre":ex?"L'air sort":"Pause",8,166);c.font='400 13px "Atkinson Hyperlegible",system-ui,sans-serif';c.fillStyle=mut;
  c.fillText(serre>.5?"Bronches serrées":raide>.5?"Poumon raide":"",8,186);
  c.restore();
}
function chemin(k,d){const B=(t,a,b,e,f)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*e+t**3*f;
  if(k<.5){const t=k/.5;return [B(t,90,150,140,226),B(t,100,100,16,18)]}if(k<.72){return [226,18+(k-.5)/.22*66]}const t=(k-.72)/.28;return [226+d*(8*2*t*(1-t)+34*t*t),84*(1-t)**2+98*2*t*(1-t)+112*t*t]}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function mix(a,b,k){const h=x=>x[0]==="#"?[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)):x.match(/\d+/g).map(Number),p=h(a),q=h(b);return `rgb(${p.map((v,i)=>Math.round(v+(q[i]-v)*k)).join(",")})`}

/* ---------- Horloge ---------- */
const calm=matchMedia("(prefers-reduced-motion: reduce)");
let vue=null,tourne=false,der=0,pause=false,lent=false,mode="vac",etat="normal",quiz=null,onglet="voir";
function boucle(){
  if(!tourne)return;if(!vue||!vue.ec.isConnected){tourne=false;return}
  const n=performance.now(),dt=Math.min(.06,(n-der)/1000)*(lent?.4:1);der=n;
  if(!pause&&!document.hidden){vue.acc+=dt;while(vue.acc>=DT){vue.s.step();vue.acc-=DT}rendu(dt)}
  requestAnimationFrame(boucle);
}
function rendu(dt){ecran(vue.ec,vue.s,calm.matches);if(vue.po)poumons(vue.po,vue.s,dt);if(vue.maj)vue.maj()}
function lancer(v){vue=v;vue.acc=0;rendu(0);document.fonts.ready.then(()=>{if(vue===v&&v.ec.isConnected)rendu(0)});if(calm.matches)return;der=performance.now();if(!tourne){tourne=true;requestAnimationFrame(boucle)}}
function gsapPret(){if(window.gsap||document.querySelector('script[src="gsap.min.js"]'))return;const s=document.createElement("script");s.src="gsap.min.js";document.head.appendChild(s)}

/* ---------- Affichage ---------- */
const CSS_=`<style>
.rm{display:block}.rm h2{font-size:1.35rem;margin:26px 0 10px}.rm .rm-lead{color:var(--muted);max-width:62ch;margin:0 0 12px}
.rm-modes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.rm-modes .btn{padding:8px 4px;min-height:52px;font-family:var(--f-display);font-size:1.1rem}
.rm-et{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:12px -16px 0;padding:2px 16px 4px}.rm-et::-webkit-scrollbar{display:none}.rm-et .btn{flex:none;min-height:44px;padding:8px 14px;font-size:.95rem}
.rm-duo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;margin-top:12px;align-items:start}
.rm-ecran{background:#071510;border-radius:var(--r);overflow:hidden;color:#fff}.rm-ecran canvas{display:block;width:100%;height:${HE}px}
.rm-num{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;padding:12px 12px 8px}.rm-num div{min-width:0}.rm-num small{display:block;font-size:.8rem;opacity:.88;line-height:1.2;min-height:2.4em}.rm-num b{font:600 1.45rem/1.1 "IBM Plex Mono",monospace}.rm-num .p b{color:#ffd166}.rm-num .v b{color:#63c9f5}.rm-num .f b{color:#5ef0a5}
.rm-al{min-height:34px;padding:7px 12px;font-weight:700;background:#0d2a20;color:#bfe0d5}.rm-al.on{background:#b3261e;color:#fff}
.rm-box{background:var(--surface);border-radius:var(--r);padding:16px;min-width:0}.rm-box h3{font-size:1.2rem;margin-bottom:4px}.rm-box p{margin:0 0 8px}.rm-box canvas{display:block;width:100%;height:210px}
.rm-dit{background:var(--role-bg);border-radius:14px;padding:12px 14px;font-weight:700;margin:10px 0 0!important}
.rm dl{margin:10px 0 0}.rm dl div{display:grid;grid-template-columns:104px minmax(0,1fr);gap:10px;padding:9px 0;border-top:1px solid var(--line)}.rm dt{font-weight:700}.rm dd{margin:0}
.rm-3{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:8px}.rm-3 li{display:grid;grid-template-columns:38px minmax(0,1fr);gap:12px;padding:12px;border-radius:14px;background:var(--surface);transition:background .12s}.rm-3 i{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font:700 1.1rem var(--f-display);background:var(--soft);color:var(--ink);font-style:normal}.rm-3 h3{font-size:1.08rem;margin:0 0 2px}.rm-3 p{margin:0}.rm-3 li.on{background:var(--field);color:#fff}.rm-3 li.on i{background:#ffd166;color:#10241e}
@media (min-width:761px){.rm-3{grid-template-columns:repeat(3,minmax(0,1fr))}}
.rm-tag{display:inline-block;font:700 .85rem/1 var(--f-body);padding:7px 11px;border-radius:99px;background:var(--soft);margin-bottom:10px}
.rm-cap{color:var(--muted);font-size:.88rem;margin:8px 0 0}
.rm-tab{overflow-x:auto;background:var(--surface);border-radius:var(--r);padding:6px 14px}.rm-tab table{border-collapse:collapse;width:100%;min-width:760px}.rm-tab th,.rm-tab td{text-align:left;padding:10px 8px;border-top:1px solid var(--line);vertical-align:top}.rm-tab tr:first-child th{border:0}
.rm-q{max-width:640px}.rm-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:14px}.rm-opts .btn{min-height:54px;padding:8px}.rm-fb{margin-top:14px}.rm-fb p{margin:0 0 12px}
@media (max-width:760px){.rm-duo{grid-template-columns:minmax(0,1fr)}}
</style>`;
const blocEcran=`<div class="rm-ecran"><div class="rm-num"><div class="p"><small>Crête cmH2O</small><b data-n="crete">—</b></div><div class="p"><small>Plateau cmH2O</small><b data-n="plat">—</b></div><div class="v"><small>Vte<br>ml</small><b data-n="vte">—</b></div><div class="f"><small>Fréq.<br>/min</small><b data-n="fr">—</b></div></div><div class="rm-al" data-n="al" role="status">Aucune alarme</div><canvas data-ec role="img" aria-label="Courbes de pression, de débit et de volume"></canvas></div>`;
const chiffres=(host,s)=>{const N=k=>host.querySelector(`[data-n="${k}"]`);let n=0;return ()=>{if(n++%12&&!calm.matches)return;const l=s.lire(),f=(x,a=1)=>x===null||x===undefined?"—":String(Math.round(x/a)*a);
  const set=(k,v)=>{const e=N(k);if(e&&e.textContent!==v)e.textContent=v};set("crete",f(l.crete));set("plat",f(l.plat));set("vte",f(l.vte,10));set("fr",f(l.fr));
  const a=N("al"),t=l.al.length?"Alarme : "+l.al.join(", ").toLowerCase():"Aucune alarme";if(a.textContent!==t){a.textContent=t;a.classList.toggle("on",!!l.al.length)}}};
function voir(b){
  const M=MODES[mode];if(!M.etats.includes(etat))etat="normal";
  b.innerHTML=`<p class="rm-lead">Choisis un mode, puis change l'état du patient et regarde ce qui bouge.</p>
  <div class="rm-modes" role="group" aria-label="Mode ventilatoire">${ORDRE.map(k=>`<button class="btn" data-mo="${k}" aria-pressed="${k===mode}">${MODES[k].n}</button>`).join("")}</div>
  <div class="rm-et" role="group" aria-label="État du patient">${M.etats.map(k=>`<button class="btn" data-et2="${k}" aria-pressed="${k===etat}">${k==="normal"&&M.fr?"Normal, sédaté":ETATS[k].n}</button>`).join("")}</div>
  <div class="rm-duo"><div>${blocEcran}${calm.matches?"":`<div class="btnrow" style="margin-top:10px"><button class="btn" data-pa2>${pause?"Reprendre":"Mettre en pause"}</button><button class="btn" data-le aria-pressed="${lent}">Ralenti</button></div>`}<p class="rm-cap">Ligne rouge : alarme de pression à 35. Ligne jaune pointillée : PEP. L'écran montre 10 secondes.</p></div>
  <div class="rm-box" style="--c:var(${M.c})"><canvas data-po role="img" aria-label="Respirateur relié à des poumons animés"></canvas><p class="rm-dit" aria-live="polite" data-dit>${M.dit[etat]}</p></div></div>
  <h2>3 questions pour chaque cycle</h2><p class="rm-lead">Elles s'allument au moment où ça se passe. Mets le ralenti pour bien les suivre.</p>
  <ol class="rm-3">${QUEST.map((q,i)=>`<li data-q3="${i}"><i>${i+1}</i><div><h3>${q}</h3><p>${TROIS[mode][i]}</p></div></li>`).join("")}</ol>
  <div class="rm-box" style="margin-top:14px"><span class="rm-tag">${M.type}</span><h3>${M.n} : ${M.long.toLowerCase()}</h3><p>${M.idee}</p><dl>
   <div><dt>On règle</dt><dd>${M.regle}</dd></div><div><dt>Ça varie</dt><dd>${M.varie}</dd></div><div><dt>On surveille</dt><dd>${M.surv}</dd></div><div><dt>La courbe</dt><dd>${M.courbe}</dd></div></dl></div>
  <h2>Les 4 modes côte à côte</h2><div class="rm-tab" tabindex="0" role="group" aria-label="Tableau comparatif, défile horizontalement"><table><tr><th>Mode</th><th>Qui commence ?</th><th>Garanti</th><th>S'arrête quand</th><th>Alarme gardienne</th><th>S'il ne respire plus</th></tr>
   <tr><th>VAC</th><td>La machine ou le patient</td><td>Le volume</td><td>Volume passé, pause finie</td><td>Pression haute</td><td>Toujours ventilé</td></tr><tr><th>VPC</th><td>La machine ou le patient</td><td>La pression</td><td>Temps inspiratoire écoulé</td><td>Volume bas</td><td>Toujours ventilé</td></tr>
   <tr><th>VS-AI</th><td>Le patient</td><td>La pression d'aide</td><td>Le débit retombe</td><td>Volume bas, apnée</td><td>Plus de cycle</td></tr><tr><th>CPAP</th><td>Le patient</td><td>Une pression continue</td><td>Le patient décide</td><td>Apnée, fréquence</td><td>Plus de ventilation</td></tr></table></div>
  <p class="note">Poumon simulé, hors patient, avec des réglages d'exemple. Les réglages et le choix du mode relèvent du médecin. Devant une alarme : regarder d'abord le patient, puis la sonde ou le masque, puis la machine.</p>`;
  const s=new Sim(mode,etat);
  const num=chiffres(b,s),li=[...b.querySelectorAll("[data-q3]")],h1=li[0].querySelector("h3");let av=-2;
  const maj=()=>{num();if(calm.matches)return;const e=s.etape();if(e===av)return;av=e;li.forEach((x,i)=>x.classList.toggle("on",i===e));if(e===0)h1.textContent=s.par_patient?"Qui commence ? Le patient":"Qui commence ? La machine"};
  lancer({s,ec:b.querySelector("[data-ec]"),po:b.querySelector("[data-po]"),maj});
  b.querySelectorAll("[data-mo]").forEach(x=>x.onclick=()=>{mode=x.dataset.mo;voir(b);b.querySelector(`[data-mo="${mode}"]`).focus({preventScroll:true})});
  b.querySelectorAll("[data-et2]").forEach(x=>x.onclick=()=>{etat=x.dataset.et2;b.querySelectorAll("[data-et2]").forEach(y=>y.setAttribute("aria-pressed",String(y===x)));b.querySelector("[data-dit]").textContent=M.dit[etat];
    if(calm.matches){s.reset(etat);rendu(0)}else{s.setEtat(etat);if(pause){pause=false;b.querySelector("[data-pa2]").textContent="Mettre en pause"}}});
  const p=b.querySelector("[data-pa2]"),l=b.querySelector("[data-le]");
  if(p)p.onclick=()=>{pause=!pause;p.textContent=pause?"Reprendre":"Mettre en pause"};
  if(l)l.onclick=()=>{lent=!lent;l.setAttribute("aria-pressed",String(lent))};
}
/* ---------- Quiz : reconnaître le mode, puis réagir ---------- */
const QS=[...ORDRE.map(m=>({m,e:"normal",q:"Quel est ce mode ?",o:ORDRE.map(k=>MODES[k].n),r:MODES[m].n,x:MODES[m].courbe})),
 {m:"vac",e:"broncho",q:"Patient en VAC. L'alarme de pression sonne, le plateau reste bas. Tu penses à quoi ?",o:["Un obstacle : bronchospasme, bouchon, sonde coudée","Un poumon devenu raide","Une fuite du circuit","Une apnée"],r:"Un obstacle : bronchospasme, bouchon, sonde coudée",x:"Crête haute et plateau normal : la résistance augmente. Aspirer, vérifier la sonde et le circuit, ausculter, alerter."},
 {m:"vac",e:"raide",q:"Patient en VAC. La crête et le plateau montent ensemble. Que se passe-t-il ?",o:["Le poumon se laisse moins gonfler","Les bronches sont serrées","Le masque fuit","Le patient déclenche trop"],r:"Le poumon se laisse moins gonfler",x:"SDRA, OAP, pneumothorax, intubation sélective : la compliance baisse. Ausculter les deux côtés et alerter."},
 {m:"vpc",e:"raide",q:"Patient en VPC. La pression est stable. Quel chiffre te met en alerte ?",o:["Le volume expiré (Vte)","La pression de crête","La PEP","La FiO2"],r:"Le volume expiré (Vte)",x:"En pression contrôlée, c'est le volume qui chute quand le poumon change. La PaCO2 monte."},
 {m:"vsai",e:"apnee",q:"Patient en VS-AI. Les courbes sont plates. Que fais-tu d'abord ?",o:["Regarder le patient et le ventiler s'il ne respire pas","Couper l'alarme","Augmenter la PEP","Attendre le prochain cycle"],r:"Regarder le patient et le ventiler s'il ne respire pas",x:"Sans effort, la VS-AI ne délivre rien. Conscience, pouls, ventilation au BAVU si besoin, et appel à l'aide."},
 {m:"vsai",e:"normal",q:"En VS-AI, qu'est-ce qui arrête l'aide de la machine ?",o:["Le débit qui retombe","Le temps réglé","Le volume atteint","L'alarme de pression"],r:"Le débit qui retombe",x:"Quand le patient a presque fini d'inspirer, le débit tombe à une fraction de son pic (souvent 25 %) et la machine passe à l'expiration."},
 {m:"vac",e:"effort",q:"En VAC, qui peut lancer un cycle ?",o:["La machine ou le patient","La machine seule","Le patient seul","Personne, le débit est continu"],r:"La machine ou le patient",x:"C'est le « A » de VAC : assistée. Regarde le petit creux de pression avant le cycle : c'est l'effort du patient."}];
const bat=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function vQuiz(b){
  if(!quiz)quiz={d:bat(QS),i:0,ok:0};
  if(quiz.i>=quiz.d.length){vue=null;b.innerHTML=`<div class="rm-q"><div class="rm-box"><h3>${quiz.ok} sur ${quiz.d.length}</h3><p>${quiz.ok===quiz.d.length?"Sans faute.":"Revois les modes manqués, puis recommence."}</p><button class="btn primary" data-re>Recommencer</button></div></div>`;b.querySelector("[data-re]").onclick=()=>{quiz=null;vQuiz(b)};return}
  const q=quiz.d[quiz.i];pause=false;lent=false;
  b.innerHTML=`<div class="rm-q"><p style="margin:0 0 2px">Question ${quiz.i+1} sur ${quiz.d.length}</p><h2 style="margin:0 0 12px">${q.q}</h2>${blocEcran}<div class="rm-opts">${bat(q.o).map(o=>`<button class="btn" data-o="${esc(o)}">${o}</button>`).join("")}</div><div class="rm-fb" aria-live="polite"></div></div>`;
  const s=new Sim(q.m,q.e);lancer({s,ec:b.querySelector("[data-ec]"),maj:chiffres(b,s)});
  b.querySelectorAll("[data-o]").forEach(x=>x.onclick=()=>{const bon=x.dataset.o===q.r;if(bon)quiz.ok++;
    b.querySelectorAll("[data-o]").forEach(y=>{y.disabled=true;if(y.dataset.o===q.r)y.classList.add("good");else if(y===x)y.classList.add("bad")});
    b.querySelector(".rm-fb").innerHTML=`<p><b>${bon?"Exact.":"Réponse : "+q.r+"."}</b> ${q.x}</p><button class="btn primary" data-su>${quiz.i+1<quiz.d.length?"Question suivante":"Voir le score"}</button>`;
    b.querySelector("[data-su]").onclick=()=>{quiz.i++;vQuiz(b);scrollTo(0,0)}});
}
window.renderRespModes=function(host){
  gsapPret();pause=false;
  host.innerHTML=`${CSS_}<div class="rm"><div class="btnrow" style="margin:0 0 14px"><button class="btn" data-on="voir">Voir les modes</button><button class="btn" data-on="quiz">Quiz</button></div><div data-corps></div></div>`;
  const b=host.querySelector("[data-corps]"),go2=()=>{host.querySelectorAll("[data-on]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.on===onglet)));onglet==="quiz"?vQuiz(b):voir(b)};
  host.querySelectorAll("[data-on]").forEach(x=>x.onclick=()=>{onglet=x.dataset.on;quiz=null;go2()});go2();
};
})();
