/* Soignote : démarrage. Hors ligne, et refus de s'afficher dans le cadre d'un autre site. */
/* L'accueil affiche si l'application est prête sans réseau : sinon, rien ne dit qu'il faut la laisser ouverte. */
(function(){
  let etat={c:"wait",t:"Enregistrement pour l'usage sans réseau… garde Soignote ouverte."};
  let vide=false; // un script manque : l'application n'a rien affiché
  window.peindreEtat=()=>{const n=document.getElementById("offl");if(!n)return;n.className="offl "+etat.c;n.textContent=etat.t;
    if(etat.c==="bad"&&etat.r){const b=document.createElement("button");b.className="btn";b.textContent="Réessayer";b.onclick=lancer;n.append(b)}};
  const dire=(c,t,r)=>{etat={c,t,r};
    if(vide&&c==="ok"&&!sessionStorage.getItem("soignote-repare")){sessionStorage.setItem("soignote-repare","1");location.reload();return}
    window.peindreEtat()};
  addEventListener("load",()=>{const a=document.getElementById("app");if(!a)return;
    if(a.childElementCount){sessionStorage.removeItem("soignote-repare");return}
    vide=true;a.innerHTML='<h1 style="font-size:1.6rem;margin-top:24px">Soignote est incomplète</h1><p id="offl" class="offl" role="status"></p>';
    if(etat.c==="ok")dire("ok",etat.t);else window.peindreEtat()});
  const demander=w=>new Promise(ok=>{const m=new MessageChannel(),x=setTimeout(ok,20000,null);m.port1.onmessage=e=>{clearTimeout(x);ok(e.data)};w.postMessage("etat",[m.port2])});
  async function verifier(){
    const r=await navigator.serviceWorker.getRegistration();if(!r||!r.active)return;
    const e=await demander(r.active);if(!e)return;
    if(e.manque)dire("bad",`Pas encore prête sans réseau : ${e.manque} fichier${e.manque>1?"s":""} à enregistrer. Connecte-toi, puis`,true);
    else{dire("ok","Prête sans réseau ("+e.version.split("-")[1]+")");if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
  }
  async function lancer(){
    dire("wait","Enregistrement pour l'usage sans réseau… garde Soignote ouverte.");
    try{
      const r=await navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}),w=r.installing;
      if(w)w.addEventListener("statechange",()=>{if(w.state==="activated")verifier();else if(w.state==="redundant"&&!r.active)dire("bad","L'enregistrement a échoué. Vérifie ta connexion, puis",true)});
      if(r.active)await verifier();
    }catch(e){
      const r=await navigator.serviceWorker.getRegistration().catch(()=>null);
      if(r&&r.active)await verifier();else dire("bad","Enregistrement impossible ("+(e&&e.name||"erreur")+"). Vérifie ta connexion, puis",true);
    }
  }
  if(!window.isSecureContext||self!==top)return;
  if(!("serviceWorker" in navigator)){dire("bad","Usage sans réseau impossible ici. Ouvre Soignote dans Safari, hors navigation privée.");return}
  navigator.serviceWorker.addEventListener("controllerchange",verifier);
  addEventListener("DOMContentLoaded",lancer);
})();
if(self!==top){
  document.documentElement.style.visibility="hidden";
  addEventListener("DOMContentLoaded",()=>{
    const a=document.createElement("a");a.href=location.href;a.target="_blank";a.rel="noopener";a.textContent="Ouvrir Soignote dans son propre onglet";
    a.style.cssText="display:block;padding:24px;font:700 18px system-ui";document.body.replaceChildren(a);document.documentElement.style.visibility="";
  });
}
