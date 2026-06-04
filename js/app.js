/* Huawei Cloud Sovereignty Dashboard — Leaflet logic */

const map = L.map("map", {
  worldCopyJump: true,
  minZoom: 2,
  maxZoom: 8,
  zoomControl: true,
  attributionControl: true
}).setView([20, 30], 2.4);

// Dark basemap (CartoDB dark matter)
L.tileLayer(
  "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a> | DC data: Huawei Cloud public sources',
    subdomains: "abcd"
  }
).addTo(map);

const markers = {};      // id -> L.marker
const itemEls = {};      // id -> sidebar element
let activeContinents = new Set(Object.keys(CONTINENT_COLORS));
let searchTerm = "";

function riskLabel(sev) {
  return { high: "High exposure", medium: "Elevated", low: "Local-law" }[sev];
}

function makeIcon(color) {
  return L.divIcon({
    className: "dc-marker",
    html: `<div class="ring" style="color:${color}"></div>
           <div class="core" style="background:${color}"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });
}

function popupHtml(d) {
  const color = CONTINENT_COLORS[d.continent];
  const sev = reachSeverity(d.operatorLawReach);
  return `
    <div class="pop-title">${d.name}</div>
    <div class="pop-sub">${d.city}, ${d.country} &middot; ${d.continent}</div>
    <div class="pop-grid">
      <span class="k">Region code</span><span>${d.codes[0]}</span>
      <span class="k">Availability Zones</span><span>${d.az}</span>
      <span class="k">Launched</span><span>${d.launched}</span>
      <span class="k">Coordinates</span><span>${d.lat.toFixed(3)}, ${d.lng.toFixed(3)}</span>
      <span class="k">Jurisdiction</span><span>${d.jurisdiction}</span>
    </div>
    <div class="pop-sov ${sev}"><b>Sovereignty:</b> ${d.operatorLawReach}</div>
    <div class="pop-note">${d.note}</div>`;
}

function addMarkers() {
  HUAWEI_DCS.forEach((d) => {
    const color = CONTINENT_COLORS[d.continent];
    const m = L.marker([d.lat, d.lng], { icon: makeIcon(color) })
      .bindPopup(popupHtml(d), { maxWidth: 320 })
      .addTo(map);
    m.on("click", () => highlightItem(d.id));
    markers[d.id] = m;
  });
}

/* ───────────── Sidebar ───────────── */
function buildStats() {
  const total = HUAWEI_DCS.length;
  const countries = new Set(HUAWEI_DCS.map((d) => d.country)).size;
  const azTotal = HUAWEI_DCS.reduce((s, d) => s + (Number(d.az) || 0), 0);
  document.getElementById("stat-regions").textContent = total;
  document.getElementById("stat-countries").textContent = countries;
  document.getElementById("stat-az").textContent = azTotal + "+";
}

function buildFilters() {
  const wrap = document.getElementById("filters");
  Object.entries(CONTINENT_COLORS).forEach(([cont, color]) => {
    const btn = document.createElement("button");
    btn.className = "chip active";
    btn.style.background = color + "22";
    btn.style.borderColor = color;
    btn.style.color = "#fff";
    btn.innerHTML = `<span class="dot" style="background:${color}"></span>${cont}`;
    btn.dataset.cont = cont;
    btn.onclick = () => {
      if (activeContinents.has(cont)) {
        activeContinents.delete(cont);
        btn.classList.remove("active");
        btn.style.background = "transparent";
        btn.style.color = "var(--muted)";
      } else {
        activeContinents.add(cont);
        btn.classList.add("active");
        btn.style.background = color + "22";
        btn.style.color = "#fff";
      }
      render();
    };
    wrap.appendChild(btn);
  });
}

function buildList() {
  const list = document.getElementById("region-list");
  list.innerHTML = "";
  // Group by continent in defined order
  Object.keys(CONTINENT_COLORS).forEach((cont) => {
    HUAWEI_DCS.filter((d) => d.continent === cont).forEach((d) => {
      const color = CONTINENT_COLORS[d.continent];
      const sev = reachSeverity(d.operatorLawReach);
      const el = document.createElement("div");
      el.className = "region-item";
      el.dataset.id = d.id;
      el.dataset.cont = d.continent;
      el.innerHTML = `
        <div class="ri-top">
          <span class="ri-dot" style="background:${color}"></span>
          <span class="ri-name">${d.name}</span>
        </div>
        <div class="ri-loc">${d.city}, ${d.country}</div>
        <div class="ri-meta">
          <span class="badge">${d.az} AZ</span>
          <span class="badge">${d.codes[0]}</span>
          <span class="badge risk-${sev}">${riskLabel(sev)}</span>
        </div>`;
      el.onclick = () => focusRegion(d.id);
      list.appendChild(el);
      itemEls[d.id] = el;
    });
  });
}

function focusRegion(id) {
  const d = HUAWEI_DCS.find((x) => x.id === id);
  map.flyTo([d.lat, d.lng], 5, { duration: 0.8 });
  markers[id].openPopup();
  highlightItem(id);
}

function highlightItem(id) {
  Object.values(itemEls).forEach((e) => (e.style.borderColor = ""));
  if (itemEls[id]) {
    itemEls[id].style.borderColor = "var(--accent-2)";
    itemEls[id].scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function render() {
  HUAWEI_DCS.forEach((d) => {
    const matchCont = activeContinents.has(d.continent);
    const hay = (d.name + d.city + d.country + d.jurisdiction).toLowerCase();
    const matchSearch = !searchTerm || hay.includes(searchTerm);
    const show = matchCont && matchSearch;

    // marker
    if (show) {
      if (!map.hasLayer(markers[d.id])) markers[d.id].addTo(map);
    } else if (map.hasLayer(markers[d.id])) {
      map.removeLayer(markers[d.id]);
    }
    // list item
    if (itemEls[d.id]) itemEls[d.id].style.display = show ? "" : "none";
  });
}

/* ───────────── Legend ───────────── */
function buildLegend() {
  const legend = L.control({ position: "bottomright" });
  legend.onAdd = function () {
    const div = L.DomUtil.create("div", "legend");
    let rows = '<b>Region by geography</b>';
    Object.entries(CONTINENT_COLORS).forEach(([c, col]) => {
      rows += `<div class="row"><span class="dot" style="background:${col}"></span>${c}</div>`;
    });
    div.innerHTML = rows;
    return div;
  };
  legend.addTo(map);
}

/* ───────────── Init ───────────── */
addMarkers();
buildStats();
buildFilters();
buildList();
buildLegend();

document.getElementById("search").addEventListener("input", (e) => {
  searchTerm = e.target.value.trim().toLowerCase();
  render();
});

document.getElementById("cdn-note").textContent = CDN_NOTE;
