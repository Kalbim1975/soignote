/* Soignote : score de Glasgow (outil). Aucun item coché d'avance : un score n'apparaît que si les trois réponses sont cotées. */
(function(){
const ITEMS=[
 {k:"Y",t:"Ouverture des yeux",nt:"Paupières gonflées, bandage",o:[[4,"Spontanée","Yeux ouverts sans stimulation"],[3,"À la voix","Ouvre quand on lui parle"],[2,"À la douleur","Ouvre après une pression"],[1,"Aucune","Rien, malgré la douleur"]]},
 {k:"V",t:"Réponse verbale",nt:"Intubé, trachéotomisé",o:[[5,"Orientée","Nom, lieu, date corrects"],[4,"Confuse","Fait des phrases, mais se trompe ou répète"],[3,"Inappropriée","Mots isolés, sans conversation"],[2,"Incompréhensible","Gémissements, grognements"],[1,"Aucune","Pas un son"]]},
 {k:"M",t:"Réponse motrice",nt:"Curarisé, paralysé",o:[[6,"Aux ordres","Serre et relâche la main à la demande"],[5,"Orientée","La main va chercher la douleur"],[4,"Évitement","Retire le membre, sans viser la douleur"],[3,"Flexion stéréotypée","Flexion lente des bras (décortication)"],[2,"Extension","Bras en extension, enroulés (décérébration)"],[1,"Aucune","Aucun mouvement"]]}];
const CSS_=`<style>
.gl .gl-i{background:var(--surface);border:0;border-radius:var(--r);padding:16px;margin:14px 0 0;min-width:0}.gl legend{float:left;width:100%;font:700 1.2rem/1.2 var(--f-display);padding:0;margin:0 0 10px}.gl legend+*{clear:both}
.gl-o{display:grid;gap:8px}.gl-o button{display:grid;grid-template-columns:40px minmax(0,1fr);gap:12px;align-items:center;text-align:left;border:0;border-radius:14px;background:var(--paper);color:var(--ink);font:inherit;padding:9px 12px;min-height:56px;cursor:pointer}
.gl-o b{font:700 1.25rem var(--f-display);width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--soft)}.gl-o strong{display:block}.gl-o small{display:block;color:var(--muted);font-size:.9rem;line-height:1.3}
.gl-o button[aria-pressed="true"]{background:var(--accent);color:var(--accent-ink)}.gl-o button[aria-pressed="true"] small{color:inherit}.gl-o button[aria-pressed="true"] b{background:var(--accent-ink);color:var(--accent)}
.gl-o button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.gl-r{position:sticky;bottom:calc(76px + env(safe-area-inset-bottom));z-index:4;background:var(--field);color:#fff;border-radius:var(--r);padding:12px 16px;margin-top:14px;display:flex;flex-wrap:wrap;gap:2px 14px;align-items:center;box-shadow:var(--shadow)}
.gl-r strong{font:700 2rem/1.1 var(--f-display)}.gl-r span{font-weight:700}.gl-r p{flex-basis:100%;margin:2px 0 0;font-size:.95rem}.gl-r.grave{background:#b3261e}
.gl ol,.gl ul{margin:0;padding-left:20px}.gl li{margin:4px 0}.gl .news2-card{margin-top:14px}
@media (min-width:900px){.gl-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:start}.gl-r{bottom:14px}}
</style>`;
window.renderGlasgow=function(host){
  const c={};
  host.innerHTML=`${CSS_}<section class="news2 gl"><h1>Score de Glasgow</h1>
  <p class="lead">Touche la meilleure réponse obtenue pour chaque item. Le total s'affiche quand les trois sont cotés.</p>
  <div class="gl-g">${ITEMS.map(I=>`<fieldset class="gl-i"><legend>${I.k} · ${I.t}</legend><div class="gl-o">${I.o.map(([n,t,d])=>`<button type="button" data-i="${I.k}" data-n="${n}" aria-pressed="false"><b>${n}</b><span><strong>${t}</strong><small>${d}</small></span></button>`).join("")}<button type="button" data-i="${I.k}" data-n="NT" aria-pressed="false"><b>NT</b><span><strong>Non testable</strong><small>${I.nt}</small></span></button></div></fieldset>`).join("")}</div>
  <div class="gl-r" role="status"><strong id="gl-t">— / 15</strong><span id="gl-d">Y? V? M?</span><p id="gl-m">Cote les trois réponses.</p></div>
  <section class="news2-card"><h2>Comparer au score précédent</h2><div class="news2-row"><label for="gl-prev">Glasgow précédent<small>Facultatif, de 3 à 15</small></label><input id="gl-prev" inputmode="numeric" autocomplete="off" placeholder="ex. 14"></div><p id="gl-e" class="news2-note" aria-live="polite" style="margin-top:8px"></p><div class="btnrow"><button class="btn" id="gl-z">Effacer</button></div></section>
  <section class="news2-card"><h2>Comment le mesurer</h2><ol><li><b>Observer</b> : yeux ouverts, mouvements, matériel qui gêne la réponse.</li><li><b>Parler</b> : se présenter, demander le nom, le lieu, la date, puis « serrez ma main, relâchez ».</li><li><b>Stimuler</b> seulement si besoin : pression sur l'ongle, le trapèze ou au-dessus de l'orbite.</li><li><b>Coter la meilleure réponse</b>, du meilleur côté pour la motricité. Noter toute asymétrie.</li></ol></section>
  <section class="news2-card"><h2>Les pièges</h2><ul><li>Un patient qui répète la même question a V4 : son Glasgow est à 14, pas à 15.</li><li>Patient intubé : ne pas mettre V1. Noter « NT » et transmettre Y et M.</li><li>Transmettre le détail (Y3 V4 M6) : deux scores de 13 peuvent décrire deux patients différents.</li><li>Alcool, sédatifs, hypoglycémie, hypoxie et surdité faussent le score : glycémie capillaire devant tout trouble de conscience.</li><li>Toujours regarder les pupilles en même temps.</li></ul></section>
  <p class="news2-note">Outil d'aide à la cotation, adulte et grand enfant. Le Glasgow décrit la conscience : il ne remplace pas les constantes (FR, SpO2, PA, FC, température), qui peuvent se dégrader avant lui. <a href="#smur-scores-conscience">Autres scores de conscience (AVPU, Liège)</a></p></section>`;
  const $=id=>host.querySelector("#"+id),r=host.querySelector(".gl-r"),prev=$("gl-prev");
  const maj=()=>{
    const v=["Y","V","M"].map(k=>c[k]),d=["Y","V","M"].map((k,i)=>k+(v[i]===undefined?"?":v[i]==="NT"?" NT":v[i])).join(" "),fini=v.every(x=>x!==undefined),nt=v.includes("NT");
    let t=null,m="Cote les trois réponses.";
    if(fini&&nt)m="Total non calculable : transmettre le détail de chaque item.";
    else if(fini){t=v.reduce((a,b)=>a+ +b,0);m=t<=8?"8 ou moins : coma. Voies aériennes en danger, appel médical immédiat.":t<=12?"9 à 12 : altération modérée. Avis médical, surveillance rapprochée.":t<15?"13 ou 14 : altération légère. Rechercher la cause et surveiller.":"15 : conscience normale. Un Glasgow à 15 n'élimine pas une lésion."}
    $("gl-t").textContent=(t??(fini?"NT":"—"))+(fini&&nt?"":" / 15");$("gl-d").textContent=d;$("gl-m").textContent=m;r.classList.toggle("grave",t!==null&&t<=8);
    const p=lireNombre(saisie(prev)).x,e=$("gl-e");let x="";
    if(refus(host))x="";else if(p!==null&&!Number.isInteger(p))x="Le score est un nombre entier.";
    else if(p!==null&&t!==null){const b=p-t;x=b>=2?`Baisse de ${b} points : alerter le médecin immédiatement, pupilles et glycémie.`:b===1?"Baisse de 1 point : recontrôler tout de suite et prévenir.":b===0?"Score stable.":`Amélioration de ${-b} point${b<-1?"s":""}.`}
    else if(p!==null)x="Cote les trois réponses pour comparer.";
    e.textContent=x;e.style.cssText="margin-top:8px;"+(/^Baisse/.test(x)?"color:var(--danger);font-weight:700;font-size:1rem":"font-size:1rem");
  };
  host.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const k=b.dataset.i;c[k]=c[k]===b.dataset.n?undefined:b.dataset.n;host.querySelectorAll(`[data-i="${k}"]`).forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.n===c[k])));maj()});
  prev.addEventListener("input",maj);
  $("gl-z").onclick=()=>{for(const k in c)delete c[k];prev.value="";host.querySelectorAll("[data-i]").forEach(x=>x.setAttribute("aria-pressed","false"));maj();scrollTo(0,0)};
  maj();
};
})();
