(() => {
  const KEY = "travelPlanner.v1";
  const readDB = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {trips:[]}; } catch { return {trips:[]}; } };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const daysUntil = date => {
    if (!date) return null;
    const today = new Date(); today.setHours(0,0,0,0);
    const target = new Date(date + "T00:00:00");
    return Math.ceil((target - today) / 86400000);
  };
  const fmtDate = date => date ? new Date(date+"T12:00:00").toLocaleDateString("pt-BR",{day:"2-digit",month:"short",year:"numeric"}) : "Data a definir";
  const range = t => t.start && t.end ? `${fmtDate(t.start)} — ${fmtDate(t.end)}` : fmtDate(t.start || t.end);
  function init() {
    const home = document.getElementById("view-home");
    const list = document.getElementById("tripList");
    if (!home || !list || document.getElementById("tpWelcome")) return;
    const oldHero = home.querySelector(".hero");
    const section = home.querySelector(".section-head");
    const welcome = document.createElement("section");
    welcome.id = "tpWelcome";
    welcome.className = "welcome-panel";
    welcome.innerHTML = `<div class="welcome-copy">
      <div class="eyebrow">SEU ESPAÇO DE VIAGENS</div>
      <h1>O mundo espera<br><span>por você.</span></h1>
      <p>Seus destinos, roteiros e reservas organizados em um só lugar.</p>
      <button class="primary-btn" id="tpCreateTrip">＋ Planejar viagem</button>
    </div><div class="welcome-art" aria-hidden="true"><span>✈</span><i>✦</i><b>✧</b></div>`;
    if (oldHero) oldHero.replaceWith(welcome); else home.prepend(welcome);
    document.getElementById("tpCreateTrip").addEventListener("click", () => document.getElementById("newTripTop")?.click());
    const summary = document.createElement("div"); summary.id="tpSummary"; summary.className="dashboard-summary";
    welcome.after(summary);
    const feature = document.createElement("section"); feature.id="tpNextTrip"; feature.className="next-trip-section"; feature.hidden=true;
    feature.innerHTML=`<div class="section-kicker">EM DESTAQUE</div><div id="tpNextTripCard"></div>`;
    summary.after(feature);
    if (section) section.querySelector(".eyebrow").textContent = "SUA COLEÇÃO";
    function update() {
      const db=readDB(), trips=Array.isArray(db.trips)?db.trips:[];
      const places=trips.reduce((n,t)=>n+(t.places||[]).length,0);
      const stays=trips.reduce((n,t)=>n+(t.stays||[]).length,0);
      summary.innerHTML=`<div class="summary-cell"><strong>${trips.length}</strong><span>viagens</span></div><div class="summary-cell"><strong>${places}</strong><span>lugares salvos</span></div><div class="summary-cell"><strong>${stays}</strong><span>hospedagens</span></div>`;
      const next=[...trips].filter(t=>t.start && daysUntil(t.start)>=0).sort((a,b)=>a.start.localeCompare(b.start))[0];
      feature.hidden=!next;
      if(next) {
        const remaining=daysUntil(next.start);
        document.getElementById("tpNextTripCard").innerHTML=`<button class="feature-trip" id="tpOpenNext">
          <div class="feature-top"><span class="feature-tag">PRÓXIMA AVENTURA</span><span class="feature-count">${remaining===0?"É hoje!":remaining+" dias"}</span></div>
          <div class="feature-destination">${esc(next.destination||next.name)}</div>
          <div class="feature-meta">${esc(next.name)} <span>·</span> ${esc(range(next))}</div>
          <div class="feature-bottom"><span>Ver planejamento</span><b>↗</b></div></button>`;
        document.getElementById("tpOpenNext").onclick=()=>{
          const card=[...list.querySelectorAll(".trip-card")].find(el=>el.textContent.includes(next.name));
          if(card) card.click();
        };
      }
    }
    update();
    new MutationObserver(update).observe(list,{childList:true,subtree:true});
    window.addEventListener("storage",update);
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();