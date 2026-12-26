(() => {
  const KEY="travelPlanner.v1";
  const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const db=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{trips:[]}}catch{return{trips:[]}}};
  const days=d=>{if(!d)return null;const a=new Date();a.setHours(0,0,0,0);return Math.ceil((new Date(d+"T00:00:00")-a)/86400000)};
  const date=d=>d?new Date(d+"T12:00:00").toLocaleDateString("pt-BR",{day:"2-digit",month:"short",year:"numeric"}):"Data a definir";
  const range=t=>t.start&&t.end?date(t.start)+" — "+date(t.end):date(t.start||t.end);
  function init(){
    const home=document.getElementById("view-home"),list=document.getElementById("tripList");
    if(!home||!list||document.getElementById("tpWelcome"))return;
    const old=home.querySelector(".hero"),section=home.querySelector(".section-head");
    const welcome=document.createElement("section");welcome.id="tpWelcome";welcome.className="welcome-panel";
    welcome.innerHTML=`<div class="welcome-copy"><div class="eyebrow">SEU ESPAÇO DE VIAGENS</div><h1>O mundo espera<br><span>por você.</span></h1><p>Seus destinos, roteiros e reservas organizados em um só lugar.</p><button class="primary-btn" id="tpCreateTrip">＋ Planejar viagem</button></div><div class="welcome-art" aria-hidden="true"><span>✈</span><i>✦</i><b>✧</b></div>`;
    if(old)old.replaceWith(welcome);else home.prepend(welcome);
    document.getElementById("tpCreateTrip").onclick=()=>document.getElementById("newTripTop")?.click();
    const summary=document.createElement("div");summary.id="tpSummary";summary.className="dashboard-summary";welcome.after(summary);
    const feature=document.createElement("section");feature.id="tpNextTrip";feature.className="next-trip-section";feature.hidden=true;feature.innerHTML=`<div class="section-kicker">EM DESTAQUE</div><div id="tpNextTripCard"></div>`;summary.after(feature);
    if(section){const e=section.querySelector(".eyebrow");if(e)e.textContent="SUA COLEÇÃO";}
    function update(){
      const trips=Array.isArray(db().trips)?db().trips:[],places=trips.reduce((n,t)=>n+(t.places||[]).length,0),stays=trips.reduce((n,t)=>n+(t.stays||[]).length,0);
      summary.innerHTML=`<div class="summary-cell"><strong>${trips.length}</strong><span>viagens</span></div><div class="summary-cell"><strong>${places}</strong><span>lugares salvos</span></div><div class="summary-cell"><strong>${stays}</strong><span>hospedagens</span></div>`;
      const next=[...trips].filter(t=>t.start&&days(t.start)>=0).sort((a,b)=>a.start.localeCompare(b.start))[0];feature.hidden=!next;
      if(next){const n=days(next.start);document.getElementById("tpNextTripCard").innerHTML=`<button class="feature-trip" id="tpOpenNext"><div class="feature-top"><span class="feature-tag">PRÓXIMA AVENTURA</span><span class="feature-count">${n===0?"É hoje!":n+" dias"}</span></div><div class="feature-destination">${esc(next.destination||next.name)}</div><div class="feature-meta">${esc(next.name)} · ${esc(range(next))}</div><div class="feature-bottom"><span>Ver planejamento</span><b>↗</b></div></button>`;document.getElementById("tpOpenNext").onclick=()=>{const card=[...list.querySelectorAll(".trip-card")].find(el=>el.textContent.includes(next.name));if(card)card.click()};}
    }
    update();new MutationObserver(update).observe(list,{childList:true,subtree:true});window.addEventListener("storage",update);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();