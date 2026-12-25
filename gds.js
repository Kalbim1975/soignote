/* Soignote : lecteur de gaz du sang (interprétation acido-basique).
   Règles : trouble primaire selon pH/PaCO2/HCO3, compensation attendue (Winter, règles aiguë/chronique),
   trou anionique (corrigé par l'albumine), delta ratio, critères d'acidocétose et d'hyperosmolarité, PaO2/FiO2. */
const GDS_PRESETS=[
  ["Acidocétose",{ph:"7.12",pco2:"22",hco3:"7",na:"132",cl:"94",alb:"40",glu:"4.8",gluu:"g",ket:"5.2",lac:"1.8"}],
  ["BPCO hypercapnique",{ph:"7.28",pco2:"68",hco3:"31",na:"139",cl:"96",pao2:"55",fio2:"28"}],
  ["Choc septique",{ph:"7.21",pco2:"30",hco3:"12",na:"138",cl:"100",alb:"28",lac:"6.5"}],
  ["Hyperventilation",{ph:"7.52",pco2:"26",hco3:"21"}],
  ["Vomissements",{ph:"7.50",pco2:"47",hco3:"36",na:"136",cl:"88"}],
  ["Diarrhée",{ph:"7.30",pco2:"32",hco3:"15",na:"138",cl:"113"}]
];
function renderGds(host){
  host.innerHTML=`<section class="news2 gds">
  <h1>Gaz du sang</h1>
  <p class="lead">Saisis au minimum pH, PaCO2 et HCO3. Ajoute Na, Cl, albumine, glycémie, cétonémie et lactates pour le trou anionique et l’orientation diabétique. L’interprétation se met à jour à chaque saisie.</p>
  <div class="gds-presets"><span>Exemples :</span>${GDS_PRESETS.map((p,i)=>`<button class="btn" data-gp="${i}">${p[0]}</button>`).join("")}<button class="btn" data-gp="clear">Effacer</button></div>
  <div class="news2-grid">
    <section class="news2-card"><h2>Gaz du sang</h2>
      <div class="news2-row"><label for="g-ph">pH<small>Normal 7,35 à 7,45</small></label><input id="g-ph" data-g="ph" inputmode="decimal" placeholder="ex. 7,40"></div>
      <div class="news2-row"><label for="g-pco2">PaCO2<small>Normal 35 à 45 mmHg (4,7 à 6 kPa)</small></label><div class="gds-u"><input id="g-pco2" data-g="pco2" inputmode="decimal" placeholder="ex. 40"><select data-g="pco2u" aria-label="Unité PaCO2"><option value="mmHg">mmHg</option><option value="kPa">kPa</option></select></div></div>
      <div class="news2-row"><label for="g-hco3">HCO3−<small>Normal 22 à 26 mmol/l</small></label><input id="g-hco3" data-g="hco3" inputmode="decimal" placeholder="ex. 24"></div>
      <div class="news2-row"><label for="g-pao2">PaO2 (facultatif)<small>Normal 80 à 100 mmHg</small></label><div class="gds-u"><input id="g-pao2" data-g="pao2" inputmode="decimal" placeholder="ex. 90"><span>même unité</span></div></div>
      <div class="news2-row"><label for="g-fio2">FiO2 (facultatif)<small>En %, 21 à l’air</small></label><input id="g-fio2" data-g="fio2" inputmode="decimal" placeholder="ex. 21"></div>
    </section>
    <section class="news2-card"><h2>Ionogramme et contexte</h2>
      <div class="news2-row"><label for="g-na">Na+<small>mmol/l</small></label><input id="g-na" data-g="na" inputmode="decimal" placeholder="ex. 140"></div>
      <div class="news2-row"><label for="g-cl">Cl−<small>mmol/l</small></label><input id="g-cl" data-g="cl" inputmode="decimal" placeholder="ex. 104"></div>
      <div class="news2-row"><label for="g-alb">Albumine<small>g/l, corrige le trou anionique</small></label><input id="g-alb" data-g="alb" inputmode="decimal" placeholder="ex. 40"></div>
      <div class="news2-row"><label for="g-glu">Glycémie</label><div class="gds-u"><input id="g-glu" data-g="glu" inputmode="decimal" placeholder="ex. 1,0"><select data-g="gluu" aria-label="Unité glycémie"><option value="g">g/l</option><option value="mmol">mmol/l</option></select></div></div>
      <div class="news2-row"><label for="g-ket">Cétonémie<small>mmol/l (capillaire)</small></label><input id="g-ket" data-g="ket" inputmode="decimal" placeholder="ex. 0,3"></div>
      <div class="news2-row"><label for="g-lac">Lactates<small>mmol/l, normal < 2</small></label><input id="g-lac" data-g="lac" inputmode="decimal" placeholder="ex. 1,2"></div>
    </section>
  </div>
  <section class="news2-summary gds-out" aria-live="polite"><div id="gds-res"></div></section>
  ${gdsTables()}
  <p class="news2-note">Aide à l’interprétation pour la révision : elle ne remplace pas l’analyse médicale du contexte clinique. Les règles de compensation sont des approximations (± 2 mmHg pour la formule de Winter).</p>
  </section>`;
  const root=host.querySelector(".gds");
  root.querySelectorAll("[data-gp]").forEach(b=>b.onclick=()=>{
    const v=b.dataset.gp;root.querySelectorAll("[data-g]").forEach(el=>{if(el.tagName==="SELECT")el.selectedIndex=0;else el.value=""});
    if(v!=="clear"){const p=GDS_PRESETS[+v][1];Object.entries(p).forEach(([k,val])=>{const el=root.querySelector(`[data-g="${k}"]`);if(el)el.value=val})}
    gdsRun(root);
  });
  root.querySelectorAll("[data-g]").forEach(el=>{el.addEventListener("input",()=>gdsRun(root));el.addEventListener("change",()=>gdsRun(root))});
  gdsRun(root);
}
function gdsRun(root){
  const v={};root.querySelectorAll("[data-g]").forEach(el=>v[el.dataset.g]=saisie(el));
  const out=root.querySelector("#gds-res");
  if(refus(root)){out.innerHTML=`<div class="news2-alert">${BLOQUE}</div>`;return}
  const n=k=>readNum(v[k]);
  const ph=n("ph"),hco3=n("hco3");let pco2=n("pco2"),pao2=n("pao2");
  if(v.pco2u==="kPa"){if(pco2!==null)pco2*=7.5;if(pao2!==null)pao2*=7.5}
  if(ph===null||pco2===null||hco3===null){out.innerHTML=`<div class="news2-total"><span>Interprétation</span><strong>—</strong></div><p class="news2-note">Renseigne pH, PaCO2 et HCO3 (ou choisis un exemple).</p>`;return}
  if(ph<6.5||ph>8||pco2>200||hco3>80){out.innerHTML=`<div class="news2-alert">Valeurs hors des limites physiologiques : vérifie la saisie et les unités.</div>`;return}
  const f=(x,d=1)=>x.toLocaleString("fr-FR",{maximumFractionDigits:d});
  const L=[],A=[],links=new Set();let main="",level="";
  /* Cohérence Henderson-Hasselbalch */
  const phCalc=6.1+Math.log10(hco3/(0.03*pco2));
  if(Math.abs(phCalc-ph)>0.05)A.push(["warn",`Valeurs peu cohérentes entre elles (pH calculé ${f(phCalc,2)}) : vérifier le prélèvement ou la saisie.`]);
  const acidem=ph<7.35,alcalem=ph>7.45;
  const respAcid=pco2>45,respAlc=pco2<35,metAcid=hco3<22,metAlc=hco3>26;
  let primary=null;
  if(acidem){
    if(respAcid&&metAcid){primary="mixte-acide";main="Acidose mixte (respiratoire + métabolique)";}
    else if(respAcid){primary="acid-resp";main="Acidose respiratoire";}
    else if(metAcid){primary="acid-met";main="Acidose métabolique";}
    else main="Acidémie sans anomalie nette de PaCO2 ou HCO3";
    level="high";
  }else if(alcalem){
    if(respAlc&&metAlc){primary="mixte-alc";main="Alcalose mixte (respiratoire + métabolique)";}
    else if(respAlc){primary="alc-resp";main="Alcalose respiratoire";}
    else if(metAlc){primary="alc-met";main="Alcalose métabolique";}
    else main="Alcalémie sans anomalie nette de PaCO2 ou HCO3";
    level="medium";
  }else{
    if(respAcid&&metAlc){primary=ph<7.40?"acid-resp":"alc-met";main=ph<7.40?"Acidose respiratoire compensée (ou associée à une alcalose métabolique)":"Alcalose métabolique compensée (ou associée à une acidose respiratoire)";level="medium";}
    else if(respAlc&&metAcid){primary=ph<7.40?"acid-met":"alc-resp";main=ph<7.40?"Acidose métabolique compensée (ou associée à une alcalose respiratoire)":"Alcalose respiratoire compensée (ou associée à une acidose métabolique)";level="medium";}
    else if(respAcid||respAlc||metAcid||metAlc){main="pH normal avec une anomalie isolée : trouble mixte possible, à interpréter avec le contexte";level="medium";}
    else{main="Équilibre acido-basique normal";level="low";}
  }
  /* Compensation */
  if(primary==="acid-met"||primary==="mixte-acide"){
    const exp=1.5*hco3+8;
    L.push(`Compensation attendue (Winter) : PaCO2 ≈ 1,5 × ${f(hco3)} + 8 = ${f(exp)} ± 2 mmHg ; mesurée ${f(pco2)} mmHg`);
    if(primary==="acid-met"){
      if(pco2>exp+2)A.push(["bad","PaCO2 plus haute qu’attendu : acidose respiratoire associée (épuisement, hypoventilation) → surveillance rapprochée, discuter la ventilation"]);
      else if(pco2<exp-2)A.push(["warn","PaCO2 plus basse qu’attendu : alcalose respiratoire associée (sepsis, intoxication salicylée, anxiété…)"]);
      else L.push("Compensation respiratoire adaptée");
    }
  }
  if(primary==="alc-met"){
    const exp=0.7*hco3+21;
    L.push(`Compensation attendue : PaCO2 ≈ 0,7 × ${f(hco3)} + 21 = ${f(exp)} ± 2 mmHg ; mesurée ${f(pco2)} mmHg`);
    if(pco2>exp+2)A.push(["warn","PaCO2 plus haute qu’attendu : acidose respiratoire associée"]);
    else if(pco2<exp-2)A.push(["warn","PaCO2 plus basse qu’attendu : alcalose respiratoire associée"]);
    else L.push("Compensation respiratoire adaptée");
  }
  if(primary==="acid-resp"){
    const d=(pco2-40)/10,ai=24+d,ch=24+3.5*d;
    L.push(`HCO3 attendu : ${f(ai)} si aiguë, ${f(ch)} si chronique ; mesuré ${f(hco3)} mmol/l`);
    if(hco3<ai-2)A.push(["bad","HCO3 plus bas qu’attendu : acidose métabolique associée"]);
    else if(hco3<=ai+2)L.push("Profil d’acidose respiratoire aiguë (pas encore compensée par le rein)");
    else if(hco3<=ch+2)L.push("Profil d’acidose respiratoire chronique compensée (BPCO, hypoventilation chronique)");
    else A.push(["warn","HCO3 plus haut qu’attendu : alcalose métabolique associée (diurétiques, vomissements…)"]);
    links.add("bpco");
  }
  if(primary==="alc-resp"){
    const d=(40-pco2)/10,ai=24-2*d,ch=24-5*d;
    L.push(`HCO3 attendu : ${f(ai)} si aiguë, ${f(ch)} si chronique ; mesuré ${f(hco3)} mmol/l`);
    if(hco3>ai+2)A.push(["warn","HCO3 plus haut qu’attendu : alcalose métabolique associée"]);
    else if(hco3>=ai-2)L.push("Profil d’alcalose respiratoire aiguë");
    else if(hco3>=ch-2)L.push("Profil d’alcalose respiratoire chronique compensée");
    else A.push(["warn","HCO3 plus bas qu’attendu : acidose métabolique associée"]);
  }
  /* Trou anionique */
  const na=n("na"),cl=n("cl"),alb=n("alb");let ta=null;
  if(na!==null&&cl!==null){
    ta=na-(cl+hco3);let tac=ta;
    let txt=`Trou anionique = Na − (Cl + HCO3) = ${f(na)} − (${f(cl)} + ${f(hco3)}) = ${f(ta)} mmol/l (normal 12 ± 4)`;
    if(alb!==null){tac=ta+0.25*(40-alb);txt+=` ; corrigé par l’albumine : ${f(tac)}`}
    L.push(txt);
    if(primary==="acid-met"||primary==="mixte-acide"||metAcid){
      if(tac>16){
        main+=" à trou anionique augmenté";
        const dr=(tac-12)/(24-hco3);
        if(isFinite(dr)&&hco3<24){L.push(`Delta ratio = (TA − 12) ÷ (24 − HCO3) = ${f(dr,2)}`);
          if(dr<0.4)A.push(["warn","Delta ratio < 0,4 : acidose hyperchlorémique associée"]);
          else if(dr<1)A.push(["warn","Delta ratio 0,4 à 1 : acidose mixte (TA augmenté + hyperchlorémique)"]);
          else if(dr>2)A.push(["warn","Delta ratio > 2 : alcalose métabolique associée (vomissements…)"]);}
        A.push(["plain","Causes d’acidose à TA augmenté (moyen mnémotechnique KUSMAL) : cétose (diabétique, alcoolique, jeûne), urémie (insuffisance rénale), salicylés, méthanol, acidose lactique (choc, sepsis, metformine), éthylène-glycol"]);
      }else{
        main+=" à trou anionique normal (hyperchlorémique)";
        A.push(["plain","Causes d’acidose à TA normal : diarrhée, fistule digestive, acidose tubulaire rénale, remplissage massif au NaCl 0,9 %, acétazolamide"]);
      }
    }
  }else if(primary==="acid-met"||primary==="mixte-acide"){
    A.push(["plain","Ajoute Na et Cl pour calculer le trou anionique et orienter la cause"]);
  }
  /* Glycémie, cétonémie, lactates */
  let glu=n("glu");const ket=n("ket"),lac=n("lac");
  let gluMmol=null;if(glu!==null)gluMmol=v.gluu==="mmol"?glu:glu*5.55;
  if(gluMmol!==null){L.push(`Glycémie : ${f(gluMmol)} mmol/l (${f(gluMmol/5.55,2)} g/l)`)}
  if(ket!==null&&ket>=3&&(primary==="acid-met"||primary==="mixte-acide"||ph<7.3)){
    const dka=gluMmol===null||gluMmol>=13.9;
    if(dka){
      const sev=ph<7?"sévère":ph<7.25?"modérée":"légère";
      A.push(["bad",`Critères d’acidocétose diabétique (cétonémie ${f(ket)} mmol/l, pH ${f(ph,2)}, HCO3 ${f(hco3)}) : forme ${sev}. Protocole acidocétose : réhydratation, potassium dès le 2e litre, insuline IVSE ; appel du réanimateur si pH < 7, K < 4 ou troubles de conscience`]);
      links.add("acidocetose");main=main.replace(/^Acidose/,"Acidose")+" — évoque une acidocétose";
    }else A.push(["warn","Cétose sans hyperglycémie : cétose de jeûne, cétoacidose alcoolique ou euglycémique (iSGLT2) à évoquer"]);
  }else if(ket!==null&&ket>=0.6&&ket<3){A.push(["warn",`Cétonémie ${f(ket)} mmol/l : cétose sans critère d’acidocétose ; protocole cétonémie (insuline SC) si diabétique hyperglycémique`])}
  if(gluMmol!==null&&na!==null){
    const osmE=2*na+gluMmol;L.push(`Osmolarité efficace = 2 × Na + glycémie = ${f(osmE)} mOsm/l`);
    if(osmE>320&&(ket===null||ket<3)&&ph>=7.3){A.push(["bad","Hyperosmolarité > 320 sans acidocétose : évoque un état hyperglycémique hyperosmolaire (DT2, sujet âgé) → réhydratation prudente, insuline faible débit"]);links.add("dt2")}
    const naC=na+(gluMmol-5)/3.5;if(gluMmol>15)L.push(`Na corrigé selon la glycémie ≈ ${f(naC)} mmol/l`);
  }
  if(lac!==null){
    if(lac>4)A.push(["bad",`Lactates ${f(lac)} mmol/l : hypoperfusion sévère probable (choc, sepsis) ou cause toxique (metformine)`]);
    else if(lac>2)A.push(["warn",`Lactates ${f(lac)} mmol/l : hyperlactatémie, rechercher une hypoperfusion`]);
    if(lac>2)links.add("sepsis");
  }
  /* Oxygénation */
  const fio2=n("fio2");
  if(pao2!==null){
    if(pao2<60)A.push(["bad",`PaO2 ${f(pao2)} mmHg : hypoxémie sévère (insuffisance respiratoire si < 60)`]);
    else if(pao2<80)A.push(["warn",`PaO2 ${f(pao2)} mmHg : hypoxémie`]);
    if(respAcid&&pao2<60){main+=" avec insuffisance respiratoire hypercapnique";links.add("bpco")}
    if(fio2!==null&&fio2>=21&&fio2<=100){const pf=pao2/(fio2/100);L.push(`PaO2/FiO2 = ${f(pf,0)} mmHg`);
      if(pf<=100)A.push(["bad","PaO2/FiO2 ≤ 100 : hypoxémie très sévère (critère de SDRA sévère si contexte compatible)"]);
      else if(pf<=200)A.push(["warn","PaO2/FiO2 ≤ 200 : hypoxémie modérée à sévère"]);
      else if(pf<=300)A.push(["warn","PaO2/FiO2 ≤ 300 : hypoxémie légère"]);
      if(pf<=300)links.add("sdra");}
  }
  if(primary==="alc-met")A.push(["plain","Causes d’alcalose métabolique : vomissements, aspiration gastrique, diurétiques, hypokaliémie, hyperaldostéronisme ; doser le chlore urinaire"]);
  if(primary==="alc-resp")A.push(["plain","Causes d’alcalose respiratoire : douleur, anxiété, hypoxémie, EP, sepsis débutant, fièvre, salicylés, ventilation excessive"]);
  if(primary==="acid-resp")A.push(["plain","Causes d’acidose respiratoire : BPCO, épuisement respiratoire, dépression centrale (opioïdes, sédatifs), maladie neuromusculaire, obstacle des voies aériennes"]);
  if(primary==="acid-met"&&ta===null&&lac===null&&ket===null)A.push(["plain","Bilan d’orientation : ionogramme (trou anionique), lactates, cétonémie, créatinine, glycémie"]);
  if(ph<7.2||ph>7.6)A.unshift(["bad",`pH ${f(ph,2)} : trouble sévère, avis médical urgent`]);
  const fiches=[...links].map(id=>F.find(x=>x.id===id)).filter(Boolean);
  out.innerHTML=`<div class="news2-total"><span>Interprétation</span><span class="news2-level ${level}">${esc(main)}</span></div>
    <ul class="gds-lines">${L.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
    <div class="alerts" style="display:flex;flex-direction:column;gap:8px;margin-top:10px">${A.map(([k,t])=>`<div class="gds-a ${k}">${esc(t)}</div>`).join("")}</div>
    ${fiches.length?`<div class="smur-links">${fiches.map(x=>`<a class="chip" style="--c:${col(x.cat)};text-decoration:none" href="#${x.id}">Fiche : ${esc(x.t)}</a>`).join("")}</div>`:""}`;
}
function gdsTables(){
  return `<div class="gds-tables">
  <section class="news2-card"><h2>Valeurs normales (sang artériel)</h2>
    <table class="gds-t"><tbody>
      <tr><th>pH</th><td>7,35 – 7,45</td></tr><tr><th>PaCO2</th><td>35 – 45 mmHg (4,7 – 6 kPa)</td></tr>
      <tr><th>HCO3−</th><td>22 – 26 mmol/l</td></tr><tr><th>PaO2</th><td>80 – 100 mmHg (10,7 – 13,3 kPa)</td></tr>
      <tr><th>SaO2</th><td>95 – 100 %</td></tr><tr><th>Lactates</th><td>&lt; 2 mmol/l</td></tr>
      <tr><th>Trou anionique</th><td>12 ± 4 mmol/l</td></tr><tr><th>Conversion</th><td>1 kPa = 7,5 mmHg</td></tr>
    </tbody></table></section>
  <section class="news2-card"><h2>Identifier le trouble primaire</h2>
    <table class="gds-t"><thead><tr><th>Trouble</th><th>pH</th><th>Primaire</th><th>Compensation</th></tr></thead><tbody>
      <tr><th>Acidose métabolique</th><td>↓</td><td>HCO3 ↓</td><td>PaCO2 ↓</td></tr>
      <tr><th>Alcalose métabolique</th><td>↑</td><td>HCO3 ↑</td><td>PaCO2 ↑</td></tr>
      <tr><th>Acidose respiratoire</th><td>↓</td><td>PaCO2 ↑</td><td>HCO3 ↑</td></tr>
      <tr><th>Alcalose respiratoire</th><td>↑</td><td>PaCO2 ↓</td><td>HCO3 ↓</td></tr>
    </tbody></table>
    <p class="news2-note">PaCO2 et HCO3 varient dans le même sens : trouble simple compensé. En sens inverse : trouble mixte.</p></section>
  <section class="news2-card"><h2>Compensations attendues</h2>
    <table class="gds-t"><tbody>
      <tr><th>Acidose métabolique</th><td>PaCO2 = 1,5 × HCO3 + 8 (± 2) — formule de Winter</td></tr>
      <tr><th>Alcalose métabolique</th><td>PaCO2 = 0,7 × HCO3 + 21 (± 2)</td></tr>
      <tr><th>Acidose respiratoire aiguë</th><td>HCO3 + 1 pour 10 mmHg de PaCO2 au-dessus de 40</td></tr>
      <tr><th>Acidose respiratoire chronique</th><td>HCO3 + 3,5 pour 10 mmHg</td></tr>
      <tr><th>Alcalose respiratoire aiguë</th><td>HCO3 − 2 pour 10 mmHg sous 40</td></tr>
      <tr><th>Alcalose respiratoire chronique</th><td>HCO3 − 5 pour 10 mmHg</td></tr>
    </tbody></table></section>
  <section class="news2-card"><h2>Acidose métabolique : orientation</h2>
    <table class="gds-t"><tbody>
      <tr><th>TA augmenté (> 16)</th><td>Acidocétose (diabétique, alcoolique, jeûne), acidose lactique (choc, sepsis, metformine), insuffisance rénale, salicylés, méthanol, éthylène-glycol</td></tr>
      <tr><th>TA normal</th><td>Diarrhée, fistule digestive, acidose tubulaire, remplissage massif au NaCl 0,9 %</td></tr>
      <tr><th>Corriger le TA</th><td>TA + 0,25 × (40 − albumine en g/l)</td></tr>
      <tr><th>Delta ratio</th><td>(TA − 12) ÷ (24 − HCO3) : &lt; 0,4 hyperchlorémique ; 1 à 2 TA pur ; &gt; 2 alcalose associée</td></tr>
    </tbody></table></section>
  <section class="news2-card"><h2>Urgences diabétiques</h2>
    <table class="gds-t"><thead><tr><th></th><th>Acidocétose</th><th>Hyperosmolaire</th></tr></thead><tbody>
      <tr><th>Glycémie</th><td>&gt; 2,5 g/l (13,9 mmol/l)</td><td>&gt; 6 g/l (33 mmol/l)</td></tr>
      <tr><th>Cétonémie</th><td>≥ 3 mmol/l</td><td>&lt; 3 mmol/l</td></tr>
      <tr><th>pH / HCO3</th><td>&lt; 7,30 / &lt; 18</td><td>&gt; 7,30 / &gt; 18</td></tr>
      <tr><th>Osmolarité</th><td>variable</td><td>&gt; 320 mOsm/l</td></tr>
      <tr><th>Gravité</th><td>pH &lt; 7 ou HCO3 &lt; 10 : sévère</td><td>Troubles de conscience</td></tr>
    </tbody></table></section>
  <section class="news2-card"><h2>Oxygénation</h2>
    <table class="gds-t"><tbody>
      <tr><th>Hypoxémie</th><td>PaO2 &lt; 80 mmHg ; insuffisance respiratoire si &lt; 60</td></tr>
      <tr><th>Hypercapnie</th><td>PaCO2 &gt; 45 mmHg</td></tr>
      <tr><th>PaO2/FiO2</th><td>≤ 300 léger, ≤ 200 modéré, ≤ 100 sévère (SDRA, Berlin)</td></tr>
    </tbody></table></section>
  </div>`;
}
