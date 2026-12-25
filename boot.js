/* Soignote : démarrage. Hors ligne, et refus de s'afficher dans le cadre d'un autre site. */
if("serviceWorker" in navigator&&location.protocol==="https:")
  addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
if(self!==top){
  document.documentElement.style.visibility="hidden";
  addEventListener("DOMContentLoaded",()=>{
    const a=document.createElement("a");a.href=location.href;a.target="_blank";a.rel="noopener";a.textContent="Ouvrir Soignote dans son propre onglet";
    a.style.cssText="display:block;padding:24px;font:700 18px system-ui";document.body.replaceChildren(a);document.documentElement.style.visibility="";
  });
}
