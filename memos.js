/* Soignote : « Mémos vivants ».
   Un mémo = une liste d'éléments, chacun avec une petite scène SVG animée, une fonction à retenir et l'essentiel infirmier.
   Pour ajouter un mémo : une entrée de plus dans MEMOS, puis un bouton sur l'accueil (index.html).
   Dessins originaux en SVG, aucune image. GSAP (copie locale) anime les scènes ; sans lui, elles restent fixes. */
(function(){
/* ---------- Pièces de dessin (repère des scènes : 320 x 150) ---------- */
const R="#d8392f",R2="#8f2330",O2="#2f8fe0",VI="#8a5bd6",NU="#5a2f8f",GR="#3f9a4a";
const at=(x,y,s,cls="")=>`<g transform="translate(${x} ${y})"><g class="${cls}">${s}</g></g>`;
const rbc=(r=17)=>`<ellipse class="rb" rx="${r}" ry="${r*.72}" fill="${R}"/><ellipse rx="${r*.48}" ry="${r*.3}" fill="#000" opacity=".2"/>`;
const wbc=(r,fill,edge,inner)=>`<circle r="${r}" fill="${fill}" stroke="${edge}" stroke-width="2"/>${inner}`;
const grains=(r,n,col,s)=>Array.from({length:n},(_,i)=>{const a=i*2.4,d=r*.86*Math.sqrt((i+.5)/n);return `<circle cx="${(d*Math.cos(a)).toFixed(1)}" cy="${(d*Math.sin(a)).toFixed(1)}" r="${s}" fill="${col}"/>`}).join("");
const neutro=r=>wbc(r,"#f3e3ee","#c79ab8",grains(r,16,"#dcb0cc",r*.05)+`<path d="M${-r*.45} ${-r*.3}Q0 ${-r*.05} ${r*.4} ${-r*.35}M${r*.4} ${-r*.35}Q${r*.45} ${r*.2} ${-r*.05} ${r*.45}" fill="none" stroke="${NU}" stroke-width="${r*.12}"/><circle cx="${-r*.45}" cy="${-r*.3}" r="${r*.25}" fill="${NU}"/><circle cx="${r*.4}" cy="${-r*.35}" r="${r*.27}" fill="${NU}"/><circle cx="${-r*.05}" cy="${r*.45}" r="${r*.27}" fill="${NU}"/>`);
const lympho=r=>wbc(r,"#cfe0f7","#86a8d6",`<circle cx="${-r*.06}" r="${r*.78}" fill="${NU}"/>`);
const mono=r=>wbc(r,"#dfe3ee","#9aa3bd",`<path d="M${-r*.6} ${-r*.2}C${-r*.5} ${-r*.8} ${r*.6} ${-r*.8} ${r*.62} ${-r*.05}C${r*.62} ${r*.35} ${r*.2} ${r*.4} ${r*.1} ${r*.1}C0 ${-r*.12} ${-r*.2} ${-r*.05} ${-r*.25} ${r*.1}C${-r*.35} ${r*.35} ${-r*.65} ${r*.2} ${-r*.6} ${-r*.2}Z" fill="${NU}"/>`);
const eosino=r=>wbc(r,"#ffe6d2","#e39a63",grains(r,30,"#f0762b",r*.09)+`<path d="M${-r*.3} 0H${r*.3}" stroke="${NU}" stroke-width="${r*.12}"/><circle cx="${-r*.36}" r="${r*.32}" fill="${NU}"/><circle cx="${r*.36}" r="${r*.32}" fill="${NU}"/>`);
const baso=r=>wbc(r,"#e6e0f5","#9e8fd0",`<ellipse rx="${r*.55}" ry="${r*.42}" fill="${NU}" opacity=".55"/>`+grains(r,20,"#2b2470",r*.13));
const plq=(r=9)=>`<path d="M0 ${-r}L${r*.35} ${-r*.4}L${r} ${-r*.45}L${r*.6} ${r*.15}L${r*.75} ${r*.85}L0 ${r*.55}L${-r*.75} ${r*.85}L${-r*.6} ${r*.15}L${-r} ${-r*.45}L${-r*.35} ${-r*.4}Z" fill="${VI}" stroke="${VI}" stroke-width="3" stroke-linejoin="round"/>`;
const bact=`<rect x="-13" y="-6" width="26" height="12" rx="6" fill="${GR}"/><path d="M13 0q5-5 9 0t8 0" fill="none" stroke="${GR}" stroke-width="2"/>`;
const virus=(r=11)=>Array.from({length:8},(_,i)=>`<path d="M0 ${-r}V${-r-5}" stroke="#c4691a" stroke-width="3" stroke-linecap="round" transform="rotate(${i*45})"/>`).join("")+`<circle r="${r}" fill="#ef9135"/>`;
const vessel=(y,h)=>`<rect x="-4" y="${y}" width="328" height="${h}" fill="${R}" opacity=".13"/><path d="M-4 ${y}H324M-4 ${y+h}H324" stroke="${R2}" stroke-width="5" opacity=".55"/>`;
const word=(x,y,t,a="middle")=>`<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;

/* ---------- Scènes : svg + anim(q) qui renvoie des animations GSAP en boucle ; still = instant figé si animations réduites ---------- */
const S={
 gr:{still:.45,
  svg:vessel(48,54)+`<g fill="#f2a5a0"><circle cx="58" cy="17" r="16"/><circle cx="84" cy="13" r="17"/><circle cx="110" cy="18" r="16"/></g>`+`<text x="84" y="20" text-anchor="middle" style="fill:#10241e">Poumon</text>`
   +`<g fill="#e3b26f"><rect x="198" y="113" width="34" height="30" rx="8"/><rect x="235" y="113" width="34" height="30" rx="8"/><rect x="272" y="113" width="34" height="30" rx="8"/></g>`+word(192,133,"Organes","end")
   +[0,1,2,3].map(()=>at(-30,75,rbc()+[[-9,-5],[8,-6],[-7,6],[9,5]].map(p=>at(p[0],p[1],`<circle r="4.6" fill="${O2}" stroke="#fff" stroke-width="1.2"/>`,"o2")).join(""),"rc")).join(""),
  anim(q){return q(".rc").map((c,i)=>{const o=c.querySelectorAll(".o2"),b=c.querySelector(".rb"),t=gsap.timeline({repeat:-1});
    t.fromTo(c,{x:0},{x:385,duration:8,ease:"none"},0).fromTo(b,{fill:R2},{fill:R,duration:.6},2.1)
     .fromTo(o,{y:-46,scale:0,opacity:0},{y:0,scale:1,opacity:1,duration:.7,stagger:.1,ease:"power2.in"},1.6)
     .to(o,{y:58,opacity:0,duration:.9,stagger:.12,ease:"power1.in"},5.1).to(b,{fill:R2,duration:.8},5.4);
    return [t,i*2]})}},
 gb:{still:.3,
  svg:[[34,neutro],[97,lympho],[160,mono],[223,eosino],[286,baso]].map((a,i)=>at(a[0],82,a[1]([24,20,27,24,22][i]),"wb")).join("")
   +["Neutro","Lympho","Mono","Éosino","Baso"].map((t,i)=>word(34+63*i,136,t)).join("")
   +[34,97,160,223,286].map((x,i)=>at(x,14,i%2?virus(7):`<g transform="scale(.7)">${bact}</g>`,"mi")).join(""),
  anim(q){const m=q(".mi"),w=q(".wb"),t=gsap.timeline({repeat:-1,repeatDelay:.6});
    m.forEach((e,i)=>{t.fromTo(e,{y:-26,opacity:0},{y:30,opacity:1,duration:1.1,ease:"power1.in"},i*.7)
      .to(w[i],{y:-7,scale:1.1,duration:.22,yoyo:true,repeat:1,ease:"power2.out"},i*.7+.95).to(e,{scale:0,opacity:0,duration:.25},i*.7+1.1)});return [[t,0]]}},
 plq:{still:.72,
  svg:vessel(26,66)+`<rect class="gap" x="140" y="86" width="44" height="11" fill="var(--paper)"/>`
   +[0,1,2,3,4].map(i=>at(150+i*6,92,`<path d="M0-7C5 0 6 3 6 6a6 6 0 0 1-12 0C-6 3-5 0 0-7Z" fill="${R}"/>`,"dr")).join("")
   +[[60,45],[120,66],[205,44],[262,68]].map(p=>at(p[0],p[1],rbc(13),"rr")).join("")
   +`<path class="fi" d="M134 86L190 100M134 100L190 85M138 93H186" stroke="#b98a2c" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
   +[[146,90],[162,92],[178,90],[154,99],[170,99]].map(p=>at(p[0],p[1],plq(8),"pl")).join("")+word(162,138,"Brèche dans le vaisseau"),
  anim(q){const d=q(".dr"),p=q(".pl"),t=gsap.timeline({repeat:-1,repeatDelay:1.8});
    t.set(q(".fi"),{opacity:0},0).fromTo(q(".rr"),{x:-8},{x:8,duration:1.6,yoyo:true,repeat:3,ease:"sine.inOut",stagger:.12},0);
    d.forEach((e,i)=>t.fromTo(e,{y:0,opacity:0,scale:.4},{y:24,opacity:1,scale:1,duration:.6,ease:"power1.in"},i*.42).to(e,{opacity:0,duration:.15},i*.42+.55));
    p.forEach((e,i)=>t.fromTo(e,{x:-190-i*18,y:-34+(i%3)*8,rotation:-200},{x:0,y:0,rotation:0,duration:1.3,ease:"power2.out"},1+i*.32));
    t.to(q(".fi"),{opacity:1,duration:.5},3.7).to(p,{scale:1.18,transformOrigin:"50% 50%",duration:.25,yoyo:true,repeat:1},3.9);return [[t,0]]}},
 pla:{still:.5,
  svg:`<rect x="-4" y="14" width="328" height="122" fill="#f3c63f" opacity=".3"/><path d="M-4 14H324M-4 136H324" stroke="#c79312" stroke-width="5" opacity=".7"/>`
   +[["Glucose","#a5570a",34],["Albumine","#0b5e4f",62],["Hormones","#8a3f8f",90],["Ions","#1f63ad",118],["Urée","#5d5a33",34],["Anticorps","#4b4fb0",90]].map(a=>at(-60,a[2],`<rect x="${-a[0].length*4.6-9}" y="-12" width="${a[0].length*9.2+18}" height="24" rx="12" fill="${a[1]}"/><text y="5" text-anchor="middle" style="fill:#fff">${a[0]}</text>`,"it")).join("")
   +at(-60,62,rbc(14),"it")+at(-60,118,rbc(14),"it"),
  anim(q){return q(".it").map((e,i)=>[gsap.fromTo(e,{x:0},{x:440,duration:[9,11,10,8,9,10,11,8][i],ease:"none",repeat:-1}),[2.2,4.2,1.8,3.4,6.6,6.6,8.8,6.8][i]])}},
 neu:{still:.62,
  svg:[[222,42],[262,82],[214,112]].map((p,i)=>at(p[0],p[1],`<g transform="rotate(${[20,-25,8][i]})">${bact}</g>`,"ba")).join("")+at(70,75,neutro(36),"ce"),
  anim(q){const c=q(".ce"),b=q(".ba"),t=gsap.timeline({repeat:-1,repeatDelay:1});
    t.fromTo(c,{x:0,y:0},{x:112,y:-28,duration:1.3,ease:"power1.inOut"},.3);
    [[112,-28],[148,4],[108,32]].forEach((p,i)=>{const s=.3+i*1.7;if(i)t.to(c,{x:p[0],y:p[1],duration:1,ease:"power1.inOut"},s);
      const e=s+(i?.8:1.1);t.to(b[i],{x:70+p[0]-[222,262,214][i],y:75+p[1]-[42,82,112][i],scale:.35,opacity:0,duration:.6,ease:"power2.in"},e).to(c,{scale:1.1,transformOrigin:"50% 50%",duration:.2,yoyo:true,repeat:1},e+.4)});
    t.to(c,{x:0,y:0,duration:1.4,ease:"power1.inOut"},5.6).fromTo(b,{opacity:0},{opacity:1,scale:1,x:0,y:0,duration:.6,immediateRender:false},6.6);return [[t,0]]}},
 lym:{still:.6,
  svg:at(64,75,lympho(32),"ce")+[[240,36],[276,82],[228,116]].map(p=>at(p[0],p[1],virus(12),"vi")).join("")
   +[[214,40],[250,86],[202,112]].map(p=>at(p[0],p[1],`<path d="M-11 0H0M0 0L9-8M0 0L9 8" stroke="#1f63ad" stroke-width="4.5" stroke-linecap="round" fill="none"/>`,"ac")).join("")+word(150,142,"Anticorps"),
  anim(q){const a=q(".ac"),v=q(".vi"),t=gsap.timeline({repeat:-1,repeatDelay:1.2}),P=[[214,40],[250,86],[202,112]];
    t.to(q(".ce"),{scale:1.08,transformOrigin:"50% 50%",duration:.4,yoyo:true,repeat:5,ease:"sine.inOut"},0);
    a.forEach((e,i)=>t.fromTo(e,{x:80-P[i][0],y:75-P[i][1],opacity:0},{x:0,y:0,opacity:1,duration:1.3,ease:"power2.out"},.5+i*.6)
      .to(v[i],{x:4,duration:.08,yoyo:true,repeat:5},1.7+i*.6).to(v[i],{opacity:.3,scale:.8,transformOrigin:"50% 50%",duration:.6},2.2+i*.6));return [[t,0]]}},
 mon:{still:.7,
  svg:vessel(-6,44)+at(70,17,mono(17),"mo")
   +at(70,95,`<path d="M-44-6C-52-30-24-28-18-34C-4-48 10-28 26-34C46-38 34-14 46-4C54 10 34 14 30 26C18 42 2 28-12 34C-34 40-32 18-44 14C-52 8-46 2-44-6Z" fill="#dfe3ee" stroke="#9aa3bd" stroke-width="2"/><ellipse cx="-4" cy="-4" rx="17" ry="12" fill="${NU}"/>`,"ma")
   +[[190,72],[222,98],[206,128],[252,70],[266,120],[284,92]].map((p,i)=>at(p[0],p[1],`<path d="M-8-4L-1-9L8-5L6 5L-3 8L-9 3Z" fill="#8c7b6b" transform="rotate(${i*50})"/>`,"de")).join("")+word(316,22,"Sang","end")+word(316,57,"Tissu","end"),
  anim(q){const o=q(".mo"),m=q(".ma"),d=q(".de"),t=gsap.timeline({repeat:-1,repeatDelay:1}),P=[[190,72],[222,98],[206,128],[252,70],[266,120],[284,92]];
    t.fromTo(o,{x:-90,y:0,opacity:1},{x:0,duration:1,ease:"power1.out"},0).to(o,{y:72,duration:.9,ease:"power1.inOut"},1).to(o,{opacity:0,duration:.3},1.8)
     .fromTo(m,{scale:.35,opacity:0,x:0},{scale:1,opacity:1,duration:.7,transformOrigin:"50% 50%",ease:"back.out(1.6)"},1.7).to(m,{x:150,duration:2.8,ease:"none"},2.6);
    d.forEach((e,i)=>t.fromTo(e,{x:0,y:0,opacity:1,scale:1},{x:70+Math.min(150,(P[i][0]-110))-P[i][0]+10,y:95-P[i][1],scale:.3,opacity:0,duration:.6,ease:"power2.in",immediateRender:false},2.9+i*.42));return [[t,0]]}},
 eos:{still:.55,
  svg:at(66,75,eosino(34),"ce")+at(236,75,`<path d="M-52 12C-40-26-22-26-10 4S18 34 30 2S52-18 56-6" fill="none" stroke="#c98f7c" stroke-width="15" stroke-linecap="round"/><path d="M-52 12C-40-26-22-26-10 4S18 34 30 2S52-18 56-6" fill="none" stroke="#8a5546" stroke-width="13" stroke-linecap="butt" stroke-dasharray="1.5 8" opacity=".5"/>`,"wo")
   +[0,1,2,3,4,5,6,7].map(()=>at(98,75,`<circle r="4.5" fill="#f0762b"/>`,"gr")).join("")+word(236,138,"Parasite"),
  anim(q){const g=q(".gr"),w=q(".wo"),t=gsap.timeline({repeat:-1,repeatDelay:1.2});
    t.fromTo(w,{rotation:-5,opacity:1},{rotation:5,transformOrigin:"50% 50%",duration:.45,yoyo:true,repeat:7,ease:"sine.inOut"},0);
    g.forEach((e,i)=>t.fromTo(e,{x:-14,y:0,opacity:0},{x:[90,104,124,140,154,170,112,184][i],y:[8,-18,4,16,20,0,-10,-8][i],opacity:1,duration:.9,ease:"power1.out"},.6+i*.24).to(e,{opacity:0,duration:.4},2.4+i*.2));
    t.to(w,{opacity:.35,rotation:0,duration:.8},3.4);return [[t,0]]}},
 bas:{still:.6,
  svg:at(66,75,baso(33),"ce")+`<g transform="translate(236 75)"><g class="ve"><rect x="-26" y="-90" width="52" height="180" fill="${R}" opacity=".2"/><path d="M-26-90V90M26-90V90" stroke="${R2}" stroke-width="5" opacity=".6"/></g></g>`
   +[0,1,2,3,4,5,6].map(()=>at(98,75,`<circle r="4.5" fill="#4a3fb5"/>`,"gr")).join("")+word(150,140,"Histamine")+at(236,40,rbc(11))+at(236,112,rbc(11)),
  anim(q){const g=q(".gr"),t=gsap.timeline({repeat:-1,repeatDelay:.8});
    g.forEach((e,i)=>t.fromTo(e,{x:-14,y:0,opacity:0},{x:96+i%3*8,y:(i-3)*16,opacity:1,duration:1.1,ease:"power1.out"},.3+i*.18).to(e,{opacity:0,duration:.4},2+i*.1));
    t.fromTo(q(".ve"),{scaleX:1},{scaleX:1.6,transformOrigin:"50% 50%",duration:1.2,ease:"sine.inOut"},1.5).to(q(".ve"),{scaleX:1,duration:1.2,ease:"sine.inOut"},4);return [[t,0]]}}
};

/* ---------- Contenu ---------- */
const MEMOS={sang:{t:"Les cellules du sang",lead:"Qui fait quoi dans le sang. Regarde la scène, retiens la fonction, puis cache les réponses pour te tester.",
 groupes:[["Les grands composants",["gr","gb","plq","pla"]],["Les cinq globules blancs",["neu","lym","mon","eos","bas"]]],
 items:{
 gr:{n:"Globules rouges",f:"Transportent l'oxygène",d:"L'hémoglobine se charge en oxygène aux poumons et le libère dans les organes. Durée de vie : environ 120 jours.",
  norme:"Hémoglobine : homme 13 à 18 g/dl, femme 12 à 16 g/dl",haut:"Polyglobulie : le sang s'épaissit, risque de thrombose.",bas:"Anémie : pâleur, essoufflement, tachycardie, fatigue.",
  role:["Repérer la mauvaise tolérance : dyspnée, douleur thoracique, malaise","Transfusion : contrôle ultime au lit du patient, puis surveillance rapprochée au début"],lien:["anemie","Voir la fiche Anémie et transfusion"],
  q:"Patient pâle, essoufflé, tachycarde. Quelle lignée est sans doute trop basse ?"},
 gb:{n:"Globules blancs",f:"Défendent contre les infections",d:"Une famille de cinq cellules, chacune avec sa spécialité. La formule leucocytaire les compte une par une.",
  norme:"Leucocytes : 4 à 10 G/L",haut:"Infection, inflammation, corticoïdes, parfois hémopathie.",bas:"Leucopénie : regarder surtout les neutrophiles.",
  role:["Lire la formule en valeur absolue (G/L), pas en pourcentage","Rapprocher le résultat de la température et de l'état du patient"]},
 plq:{n:"Plaquettes",f:"Arrêtent le saignement",d:"Elles se collent sur la brèche et forment le clou plaquettaire, que la fibrine vient renforcer. Durée de vie : 7 à 10 jours.",
  norme:"150 à 450 G/L",haut:"Thrombocytose : inflammation, carence en fer, parfois hémopathie.",bas:"Thrombopénie : pétéchies, purpura, saignements.",
  role:["Taux bas : éviter les injections IM, comprimer plus longtemps","Sous héparine : une chute des plaquettes doit alerter (TIH)","Chercher saignements des gencives, du nez, des urines, des selles"],
  q:"Pétéchies aux jambes et gencives qui saignent. Quel élément manque sans doute ?"},
 pla:{n:"Plasma",f:"Transporte tout le reste",d:"Ce n'est pas une cellule : c'est le liquide, un peu plus de la moitié du sang. Il porte les cellules, l'eau, les ions, le glucose, les hormones, les protéines et les déchets.",
  norme:"Environ 55 % du volume sanguin",
  role:["C'est sur lui (ou sur le sérum) qu'on dose ionogramme, urée, créatinine","Bien remplir et retourner le tube citraté : sinon la coagulation est faussée"],
  q:"Je ne suis pas une cellule, mais je transporte l'albumine, les ions et les hormones. Qui suis-je ?"},
 neu:{n:"Neutrophiles",f:"Mangent les bactéries",d:"Les plus nombreux et les premiers sur place. Ils avalent la bactérie et la détruisent : c'est la phagocytose. Noyau en plusieurs lobes.",
  norme:"1,5 à 7 G/L",haut:"Infection bactérienne, inflammation, corticoïdes, tabac.",bas:"Neutropénie. Sous 0,5 G/L : agranulocytose, risque infectieux majeur.",
  role:["Fièvre et neutropénie : urgence, alerter tout de suite","Hémocultures et antibiotique sans retard, selon prescription","Précautions de protection du patient, hygiène des mains stricte"],
  q:"Patient sous chimiothérapie, fièvre à 38,5 °C. Quelle cellule regardes-tu en premier sur la NFS ?"},
 lym:{n:"Lymphocytes",f:"Défense ciblée et mémoire",d:"Les B donnent les anticorps, les T pilotent la réponse et tuent les cellules infectées. Certains gardent la mémoire du microbe. Gros noyau rond.",
  norme:"1,5 à 4 G/L",haut:"Infections virales, coqueluche, certaines hémopathies.",bas:"Corticoïdes, VIH, infection sévère, immunosuppresseurs.",
  role:["Lymphopénie marquée : penser au risque d'infections opportunistes","C'est leur mémoire qui explique l'effet des vaccins"],
  q:"Quelle cellule garde la mémoire d'un vaccin et mène à la production d'anticorps ?"},
 mon:{n:"Monocytes",f:"Nettoient les débris",d:"Ils quittent le sang, deviennent des macrophages dans les tissus et avalent débris, cellules mortes et microbes. Noyau en haricot.",
  norme:"0,1 à 1 G/L",haut:"Infections prolongées (tuberculose, endocardite), phase de récupération, parfois hémopathie.",
  role:["Une monocytose qui dure doit être signalée et explorée"],
  q:"Quelle cellule sort du sang pour devenir un macrophage ?"},
 eos:{n:"Éosinophiles",f:"Combattent les parasites",d:"Leurs granules orangés libèrent des substances toxiques pour les vers. Ils participent aussi à l'allergie et à l'asthme.",
  norme:"0,05 à 0,5 G/L",haut:"Allergie, parasitose, médicament.",
  role:["Demander : voyage récent, nouveau médicament, terrain allergique","Éruption et fièvre après un nouveau traitement : alerter (DRESS possible)"],
  q:"Retour de voyage, démangeaisons, suspicion de parasitose à vers. Quelle cellule monte ?"},
 bas:{n:"Basophiles",f:"Libèrent l'histamine",d:"Les plus rares. Leurs gros granules contiennent de l'histamine, qui dilate les vaisseaux : ils participent à la réaction allergique, avec les mastocytes des tissus.",
  norme:"0,01 à 0,05 G/L",haut:"Rare. Si elle persiste, chercher une hémopathie.",
  role:["Allergie : guetter urticaire, œdème, gêne respiratoire, chute de tension","Anaphylaxie : appeler à l'aide, adrénaline IM selon protocole"],
  q:"La plus rare des cellules de la formule, pleine de gros granules d'histamine. Laquelle ?"}
 },
 src:"Normes de l'adulte : La Revue du Praticien, « Hémogramme normal ». Elles varient selon le laboratoire. Dessins simplifiés, tailles non à l'échelle."}};

/* ---------- Animation ---------- */
const calm=matchMedia("(prefers-reduced-motion: reduce)");
let live=[],io=null,paused=false,tab="voir",hide=false,quiz=null,M=null;
let gsapP=null;
const loadGsap=()=>window.gsap?Promise.resolve():gsapP||(gsapP=new Promise(ok=>{const s=document.createElement("script");s.src="gsap.min.js";s.onload=s.onerror=ok;document.head.appendChild(s)}));
const run=(s,on)=>s.list.forEach(a=>on?a.resume():a.pause());
function stop(){live.forEach(s=>s.list.forEach(a=>a.kill()));live=[];if(io){io.disconnect();io=null}}
function mount(root){
  stop();
  loadGsap().then(()=>{
    if(!window.gsap||!root.isConnected)return;
    stop();
    live=[...root.querySelectorAll("svg[data-mv]")].map(el=>{
      const sc=S[el.dataset.mv],pairs=sc.anim(c=>[...el.querySelectorAll(c)]);
      pairs.forEach(([a,t0])=>{a.pause();calm.matches?(pairs.length>1?a.time((t0+a.duration()*sc.still)%a.duration()):a.time(a.duration()*sc.still)):a.time(t0)});
      return {el,list:pairs.map(p=>p[0]),seen:false};
    });
    if(calm.matches)return;
    io=new IntersectionObserver(es=>es.forEach(e=>{const s=live.find(x=>x.el===e.target);if(s){s.seen=e.isIntersecting;run(s,s.seen&&!paused)}}));
    live.forEach(s=>io.observe(s.el));
  });
}
window.addEventListener("hashchange",()=>{if(!location.hash.startsWith("#memo-"))stop()});

/* ---------- Affichage ---------- */
const STYLE=`<style>
.mv{padding-block:22px 44px}.mv h1{font-size:clamp(1.7rem,4.5vw,2.4rem);line-height:1.1}
.mv .lead{color:var(--muted);max-width:60ch;margin:10px 0 0}
.mv-bar{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 0}
.mv h2{font-size:1.35rem;margin:28px 0 12px}
.mv-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}
.mv-card{background:var(--surface);border-radius:var(--r);padding:14px;min-width:0}
.mv-card h3{font-size:1.2rem}.mv-card .f{margin:2px 0 10px;font-weight:700;color:var(--ct)}
.mv-sc{position:relative}.mv svg[data-mv]{display:block;width:100%;height:auto;border-radius:12px;background:var(--paper)}
.mv svg text{font:700 13px var(--f-body);fill:var(--ink)}
.mv-cover{width:100%;min-height:150px;border:0;border-radius:12px;background:var(--c);color:#fff;font:700 1.15rem/1.3 var(--f-display);cursor:pointer;margin-top:10px;padding:14px}
.mv-cover small{display:block;font:400 .95rem var(--f-body);margin-top:4px}
.mv-cover:focus-visible,.mv-card summary:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.mv-card details{margin-top:6px}.mv-card summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700;color:var(--accent);list-style:none;border-radius:8px}
.mv-card summary::-webkit-details-marker{display:none}.mv-card summary::after{content:"+";margin-left:auto;font-size:1.4rem;line-height:1}.mv-card details[open] summary::after{content:"−"}
.mv-card h4{margin:12px 0 4px;font:700 .95rem var(--f-body)}.mv-card ul{margin:0;padding-left:20px}.mv-card li{margin:3px 0}
.mv-card details p{margin:6px 0}.mv-card a{display:flex;align-items:center;min-height:44px;color:var(--accent);font-weight:700}
.mv-note{color:var(--muted);font-size:.88rem;max-width:70ch;margin-top:22px}
.mv-quiz{max-width:640px;margin-top:14px}.mv-quiz .mv-card>p{margin:4px 0 0}.mv-quiz h3{margin-top:6px}
.mv-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:14px}.mv-opts .btn{min-height:52px;padding:8px}
.mv-fb{margin-top:14px}.mv-fb p{margin:0 0 12px}.mv-fb svg{margin-bottom:12px}
@media (max-width:720px){.mv-grid{grid-template-columns:minmax(0,1fr)}}
</style>`;
const scene=k=>`<svg data-mv="${k}" viewBox="0 0 320 150" role="img" aria-label="${M.items[k].n} : ${M.items[k].f.toLowerCase()}">${S[k].svg}</svg>`;
const answer=k=>{const d=M.items[k];return `<p class="f">${d.f}</p>${scene(k)}<details><summary>À savoir et rôle infirmier</summary><p>${d.d}</p><p><b>Repère.</b> ${d.norme}</p>${d.haut?`<p><b>Trop haut.</b> ${d.haut}</p>`:""}${d.bas?`<p><b>Trop bas.</b> ${d.bas}</p>`:""}<h4>Rôle infirmier</h4><ul>${d.role.map(x=>`<li>${x}</li>`).join("")}</ul>${d.lien?`<a href="#${d.lien[0]}">${d.lien[1]}</a>`:""}</details>`};
const cover=k=>`<button class="mv-cover" data-show="${k}">Quelle est sa fonction ?<small>Touche pour voir la réponse</small></button>`;
function view(host){
  const body=host.querySelector("#mv-body");
  if(tab==="quiz")return viewQuiz(body);
  body.innerHTML=`<div class="mv-bar"><button class="btn" id="mv-hide" aria-pressed="${hide}">Cacher les réponses</button>${calm.matches?"":`<button class="btn" id="mv-pause">${paused?"Reprendre":"Mettre en pause"}</button>`}</div>
  ${M.groupes.map(([t,ks])=>`<h2>${t}</h2><div class="mv-grid">${ks.map(k=>`<article class="mv-card"><h3>${M.items[k].n}</h3><div data-slot="${k}">${hide?cover(k):answer(k)}</div></article>`).join("")}</div>`).join("")}
  <p class="mv-note">${M.src}</p>`;
  mount(body);
  body.querySelector("#mv-hide").onclick=()=>{hide=!hide;view(host);host.querySelector("#mv-hide").focus({preventScroll:true})};
  const p=body.querySelector("#mv-pause");if(p)p.onclick=()=>{paused=!paused;p.textContent=paused?"Reprendre":"Mettre en pause";live.forEach(s=>run(s,s.seen&&!paused))};
  body.querySelectorAll("[data-show]").forEach(b=>b.onclick=()=>{const s=b.parentElement;s.innerHTML=answer(b.dataset.show);s.querySelector("summary").focus({preventScroll:true});mount(body)});
}
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function viewQuiz(body){
  const ks=Object.keys(M.items);
  if(!quiz)quiz={i:0,ok:0,deck:mix([...ks.filter(k=>k!=="gb").map(k=>({k,q:`« ${M.items[k].f} » : qui est-ce ?`})),...ks.filter(k=>M.items[k].q).map(k=>({k,q:M.items[k].q}))]).slice(0,10)};
  stop();
  if(quiz.i>=quiz.deck.length){
    body.innerHTML=`<div class="mv-quiz"><div class="mv-card"><h3>${quiz.ok} sur ${quiz.deck.length}</h3><p>${quiz.ok===quiz.deck.length?"Sans faute.":"Revois les scènes manquées, puis recommence."}</p><button class="btn primary" id="mv-again" style="margin-top:14px">Recommencer</button></div></div>`;
    body.querySelector("#mv-again").onclick=()=>{quiz=null;viewQuiz(body)};return}
  /* « Globules blancs » n'est jamais proposé : il engloberait la bonne réponse. */
  const {k,q}=quiz.deck[quiz.i],opts=mix([k,...mix(ks.filter(x=>x!==k&&x!=="gb")).slice(0,3)]);
  body.innerHTML=`<div class="mv-quiz"><div class="mv-card"><p>Question ${quiz.i+1} sur ${quiz.deck.length}</p><h3>${q}</h3>
  <div class="mv-opts">${opts.map(o=>`<button class="btn" data-o="${o}">${M.items[o].n}</button>`).join("")}</div><div class="mv-fb" aria-live="polite"></div></div></div>`;
  body.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{
    const good=b.dataset.o===k;if(good)quiz.ok++;
    body.querySelectorAll("[data-o]").forEach(x=>{x.disabled=true;if(x.dataset.o===k)x.classList.add("good");else if(x===b)x.classList.add("bad")});
    body.querySelector(".mv-fb").innerHTML=`<p><b>${good?"Exact.":"C'était : "+M.items[k].n+"."}</b> ${M.items[k].d}</p>${scene(k)}<button class="btn primary" id="mv-next">${quiz.i+1<quiz.deck.length?"Question suivante":"Voir le score"}</button>`;
    paused=false;mount(body);
    body.querySelector("#mv-next").onclick=()=>{quiz.i++;viewQuiz(body)};
  });
}
window.hasMemo=id=>Object.hasOwn(MEMOS,id);
window.renderMemo=function(host,id){
  M=MEMOS[id];tab="voir";quiz=null;hide=false;paused=false;
  host.innerHTML=`${STYLE}<section class="mv" style="--c:var(--c-hemato)"><h1>${M.t}</h1><p class="lead">${M.lead}</p>
  <nav class="subtabs" aria-label="${M.t}"><button class="tab" data-mt="voir">Mémo</button><button class="tab" data-mt="quiz">Quiz</button></nav><div id="mv-body"></div></section>`;
  const paint=()=>host.querySelectorAll("[data-mt]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mt===tab)));
  host.querySelectorAll("[data-mt]").forEach(b=>b.onclick=()=>{tab=b.dataset.mt;paint();view(host)});
  paint();view(host);
};
/* Vignette de l'accueil */
window.memoStrip=()=>`<svg class="hm-cells" viewBox="0 0 350 90" aria-hidden="true">${[[30,58,rbc(24)],[88,34,plq(11)],[128,58,neutro(25)],[186,38,rbc(19)],[232,62,lympho(20)],[284,42,eosino(24)],[332,66,rbc(20)]].map((a,i)=>`<g transform="translate(${a[0]} ${a[1]})"><g style="animation-delay:${-i*.7}s">${a[2]}</g></g>`).join("")}</svg>`;
})();
