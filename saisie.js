/* Soignote : lecture et contrôle des nombres saisis dans tous les calculateurs.
   Règle de sécurité : un nombre ambigu (« 5.000 ») ou impossible (SpO2 960) n'est jamais interprété.
   Le champ est signalé et le calcul est bloqué. */
const lireNombre=v=>{
  if(v===null||v===undefined)return {x:null};
  const s=String(v).replace(/\s/g,"");
  if(s==="")return {x:null};
  if(!/^\d+([.,]\d+)*$/.test(s))return {x:null,err:"Écris seulement un nombre, sans unité ni signe."};
  const ent=s.replace(/[.,]/g,"");
  if(/^[1-9]\d{0,2}(\.\d{3})+$/.test(s)||/^[1-9]\d{0,2},\d\d0$/.test(s)){
    const dec=s.replace(".",",").replace(/0+$/,"").replace(/,$/,"");
    return {x:null,err:/[.,].*[.,]/.test(s)?`Nombre ambigu : écris ${ent} sans point.`:`Nombre ambigu : écris ${ent} ou ${dec}.`};
  }
  if(/[.,].*[.,]/.test(s))return {x:null,err:"Une seule virgule, et pas de séparateur de milliers."};
  const x=Number(s.replace(",","."));
  return Number.isFinite(x)?{x}:{x:null,err:"Nombre illisible."};
};
/* Limites larges : elles arrêtent les fautes de frappe, pas les valeurs graves. */
const LIMITES={
  "news2-rr":[1,80,"/min"],"news2-spo2":[30,100,"%"],"news2-sbp":[30,300,"mmHg"],"news2-pulse":[10,300,"/min"],"news2-temp":[20,45,"°C"],
  "cg-age":[15,120,"ans"],"cg-weight":[20,350,"kg"],"cg-creat":r=>r.querySelector("#cg-unit").value==="mg"?[.1,35,"mg/dL"]:[10,3000,"µmol/L"],
  "bmi-weight":[.4,400,"kg"],"bmi-height":[25,250,"cm"],
  "rd-crcl":[1,250,"mL/min"],"rd-interval":[.25,336,"heures"],"rd-reduction":[0,100,"%"],"rd-factor":[.1,20,""],
  "w":[25,300,"kg"],
  "c1-vol":[.1,5000,"mL"],"c2-vmed":[0,5000,"mL"],"c2-vfin":[.1,5000,"mL"],"c3-poids":[.4,350,"kg"],"c3-vol":[.5,1000,"mL"],
  "c4-vol":[.1,20000,"mL"],"c4-h":[0,240,"h"],"c4-min":[0,1440,"min"],"c6-bar":[1,300,"bar"],"c6-deb":[.1,100,"L/min"],
  "g-ph":[6.5,8,""],"g-pco2":r=>kpa(r)?[.7,27,"kPa"]:[5,200,"mmHg"],"g-hco3":[1,80,"mmol/l"],"g-pao2":r=>kpa(r)?[1.3,93,"kPa"]:[10,700,"mmHg"],
  "g-fio2":[21,100,"%"],"g-na":[90,200,"mmol/l"],"g-cl":[50,170,"mmol/l"],"g-alb":[5,70,"g/l"],
  "g-glu":r=>r.querySelector('[data-g="gluu"]').value==="mmol"?[.5,110,"mmol/l"]:[.1,20,"g/l"],"g-ket":[0,30,"mmol/l"],"g-lac":[0,40,"mmol/l"],
  "r-ph":[6.5,8,""],"r-pco2":[5,200,"mmHg"],"r-hco3":[1,80,"mmol/l"],"r-pao2":[10,700,"mmHg"],"r-lac":[0,40,"mmol/l"],"r-prev":[5,200,"mmHg"],
  "r-taille":[120,230,"cm"],"r-fio2":[21,100,"%"],"r-pep":[0,30,"cmH2O"],"r-vt":[50,1500,"ml"],"r-fr":[4,60,"/min"],"r-pplat":[5,80,"cmH2O"],"r-ai":[0,40,"cmH2O"]
};
const kpa=r=>r.querySelector('[data-g="pco2u"]').value==="kPa";
const BLOQUE="Corrige la valeur signalée en rouge : le calcul est bloqué.";
/* Lit un champ, affiche ou retire son message. Renvoie la valeur, ou « ? » (illisible) si elle est refusée. */
function saisie(el){
  if(el.tagName!=="INPUT"||el.type==="range"||el.type==="checkbox")return el.value;
  /* Un champ masqué (poids quand la posologie n'est pas en /kg, par exemple) ne compte pas. */
  const masque=!el.offsetParent&&el.isConnected;
  const root=el.getRootNode(),{x,err}=masque?{x:null}:lireNombre(el.value);let msg=err||"",bas=false;
  if(!msg&&x!==null){
    let l=LIMITES[el.id];if(typeof l==="function")l=l(root);
    if(l&&(x<l[0]||x>l[1])){bas=x<l[0];const n=k=>k.toLocaleString("fr-FR");msg=`Valeur impossible ici : attendu entre ${n(l[0])} et ${n(l[1])}${l[2]?" "+l[2]:""}.`}
  }
  if(!el.dataset.suivi){el.dataset.suivi="1";el.dataset.aide=el.getAttribute("aria-describedby")||"";el.addEventListener("blur",()=>el.dispatchEvent(new Event("input",{bubbles:true})))}
  const id=el.id+"-err";let box=root.getElementById(id);
  /* Trop petit pendant la frappe : on bloque déjà, mais on attend la sortie du champ pour le dire (« 1 » avant « 175 »). */
  const muet=bas&&root.activeElement===el;
  el.toggleAttribute("data-refus",!!msg);
  if(msg&&!muet){
    if(!box){box=document.createElement("p");box.id=id;box.className="saisie-err";box.setAttribute("role","alert");
      box.style.cssText="grid-column:1/-1;margin:6px 0 10px;color:var(--danger,#b3261e);font-weight:700;font-size:.95rem;line-height:1.35";
      (el.closest(".news2-row")||el.closest(".row")||el.parentElement).after(box)}
    if(box.textContent!==msg)box.textContent=msg;
    el.setAttribute("aria-invalid","true");el.setAttribute("aria-describedby",id);el.style.outline="3px solid var(--danger,#b3261e)";
  }else{if(box)box.remove();el.removeAttribute("aria-invalid");el.dataset.aide?el.setAttribute("aria-describedby",el.dataset.aide):el.removeAttribute("aria-describedby");el.style.outline=""}
  return msg?"?":masque?"":el.value;
}
const refus=root=>!!root.querySelector("[data-refus]");
