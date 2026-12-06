const sharedFooter = document.querySelector("[data-shared-footer]");

if (sharedFooter) {
  const year = new Date().getFullYear();
  sharedFooter.innerHTML = `
    <section class="footer-locations" id="locations">
      <div class="page-width footer-locations-inner">
        <button class="locations-card" id="locations-open" type="button" aria-haspopup="dialog" aria-controls="locations-dialog" aria-expanded="false">
          <span class="locations-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15m6-12v15"/></svg>
          </span>
          <span class="locations-card-copy"><strong>Kde nás nájdete?</strong></span>
          <svg class="locations-card-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
        </button>
        <dialog class="locations-dialog" id="locations-dialog" aria-labelledby="locations-title">
          <div class="locations-dialog-content">
            <header class="locations-dialog-heading">
              <h2 id="locations-title">Kde nás nájdete?</h2>
              <button class="locations-close-button" type="button" aria-label="Zatvoriť mapu">×</button>
            </header>
            <div class="locations-map-layout">
              <div class="locations-map" id="locations-map" role="region" aria-label="Interaktívna mapa lokalít No Limit Logistics" lang="sk" tabindex="0">
                <div class="map-tiles" aria-hidden="true"></div>
                <div class="map-markers">
                  <button class="map-marker is-active" type="button" data-location="headquarters" aria-label="Sídlo spoločnosti, Senecká cesta 2/A, Ivanka pri Dunaji" aria-pressed="true">
                    <span aria-hidden="true"></span>
                  </button>
                  <button class="map-marker" type="button" data-location="zilina" aria-label="Sklad Žilina, SNP 170, Strečno" aria-pressed="false">
                    <span aria-hidden="true"></span>
                  </button>
                  <button class="map-marker" type="button" data-location="banska-bystrica" aria-label="Sklad Banská Bystrica, Zvolenská cesta 23" aria-pressed="false">
                    <span aria-hidden="true"></span>
                  </button>
                  <button class="map-marker" type="button" data-location="kosice" aria-label="Logistické centrum Košice, Andreja Kvasa 1678/3" aria-pressed="false">
                    <span aria-hidden="true"></span>
                  </button>
                </div>
                <div class="map-controls" aria-label="Ovládanie mapy">
                  <button class="map-zoom-button" type="button" data-zoom="in" aria-label="Priblížiť mapu">+</button>
                  <button class="map-zoom-button" type="button" data-zoom="out" aria-label="Oddialiť mapu">−</button>
                </div>
                <a class="map-attribution" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© Prispievatelia OpenStreetMap</a>
              </div>
              <aside class="locations-detail" id="locations-detail" aria-live="polite">
                <h3 id="location-name">Sídlo spoločnosti</h3>
                <p id="location-address">Senecká cesta 2/A, Ivanka pri Dunaji</p>
              </aside>
            </div>
          </div>
        </dialog>
      </div>
    </section>
    <div class="page-width footer-content">
      <div class="footer-contact-grid" id="footer-contact" aria-label="Kontaktné informácie">
        <section class="footer-contact-card">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h3l2 5-2 2a15 15 0 0 0 4 4l2-2 5 2v3c0 1.1-.9 2-2 2C10 19 5 14 5 5c0-1.1.9-2 2-2Z"/></svg>
          <div><h2>Telefón</h2><p><a href="tel:+421111000111">+421 111 000 111</a></p></div>
        </section>
        <section class="footer-contact-card">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
          <div><h2>E-mail</h2><p><a href="mailto:nolimit.logistics.project@gmail.com">nolimit.logistics.project@gmail.com</a></p></div>
        </section>
        <section class="footer-contact-card">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
          <div><h2>Adresa</h2><p>Senecká cesta 2/A<br>900 28 Ivanka pri Dunaji</p></div>
        </section>
        <section class="footer-contact-card">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          <div><h2>Otváracie hodiny</h2><p>Utorok – piatok: 11:00 – 19:00<br>Sobota: 09:00 – 15:00<br>Nedeľa – pondelok: Zatvorené</p></div>
        </section>
      </div>
      <div class="footer-main">
        <div class="footer-identity">
          <a class="footer-brand" href="index.html">No Limit <span>Logistics</span></a>
        </div>
        <nav class="footer-navigation" aria-label="Navigácia v pätičke">
          <a href="index.html">Domov</a>
          <a href="sluzby.html">Služby a preprava</a>
          <a href="kalkulacka.html">Kalkulačka prepravy</a>
          <a href="index.html#tracking-form">Sledovanie zásielky</a>
          <a href="moje-no-limit.html">Môj No Limit</a>
          <a href="sluzby.html#objednanie-prepravy">Kontakt</a>
        </nav>
      </div>
      <p class="footer-data-note">Zobrazené zásielky, prepravy, kontakty a ceny sú ilustračné; sledovanie ani prepravy nie sú pripojené k živému logistickému systému. Fotografie sú ilustračné a vytvorené pomocou umelej inteligencie.</p>
      <div class="footer-bottom">
        <p>© ${year} · No Limit Logistics</p>
        <div>
          <a href="ochrana-udajov.html">Ochrana osobných údajov</a>
          <a href="obchodne-a-prepravne-podmienky.html">Obchodné a prepravné podmienky</a>
          <a href="#locations">Kde nás nájdete?</a>
          <a href="sluzby.html#objednanie-prepravy">Kontakt</a>
          <a class="back-to-top" href="#main">Naspäť hore ↑</a>
        </div>
      </div>
    </div>`;

  const locations = window.NoLimitCompanyLocations || {};

  const map = document.querySelector("#locations-map");
  const locationsDialog = document.querySelector("#locations-dialog");
  const locationsOpenButton = document.querySelector("#locations-open");
  const locationsCloseButton = locationsDialog?.querySelector(".locations-close-button");
  const tileLayer = map?.querySelector(".map-tiles");
  const locationName = document.querySelector("#location-name");
  const locationAddress = document.querySelector("#location-address");
  let locationsDialogScrollY = null;
  const tileSize = 256;
  const minZoom = 5;
  const maxZoom = 18;

  function project(lat, lon, zoom) {
    const scale = tileSize * 2 ** zoom;
    const boundedLat = Math.max(-85.05112878, Math.min(85.05112878, lat));
    const sinLat = Math.sin((boundedLat * Math.PI) / 180);
    return {
      x: ((lon + 180) / 360) * scale,
      y: (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale
    };
  }

  const initialCenter = project(48.75, 19.4, 7);
  const mapState = { zoom: 7, centerX: initialCenter.x, centerY: initialCenter.y };
  const tiles = new Map();
  let mapSize = { width: 0, height: 0 };
  let dragState = null;
  let renderRequested = false;
  let mapInitialized = false;
  let zoomAnimationFrame = null;

  function openLocationsDialog() {
    if (!locationsDialog || locationsDialog.open) return;
    locationsDialogScrollY = window.scrollY;
    locationsDialog.showModal();
    locationsOpenButton?.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => {
      scheduleRender();
      map?.focus({ preventScroll: true });
    });
  }

  function closeLocationsDialog() {
    if (locationsDialog?.open) locationsDialog.close();
  }

  locationsOpenButton?.addEventListener("click", openLocationsDialog);
  locationsCloseButton?.addEventListener("click", closeLocationsDialog);
  locationsDialog?.addEventListener("close", () => {
    locationsOpenButton?.setAttribute("aria-expanded", "false");
    locationsOpenButton?.focus({ preventScroll: true });
    if (locationsDialogScrollY !== null) {
      window.scrollTo({ top: locationsDialogScrollY, behavior: "instant" });
      locationsDialogScrollY = null;
    }
  });
  locationsDialog?.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeLocationsDialog();
  });
  locationsDialog?.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeLocationsDialog();
    }
  });
  locationsDialog?.addEventListener("click", (event) => {
    if (event.target === locationsDialog) closeLocationsDialog();
  });

  function renderMap() {
    renderRequested = false;
    if (!map || !tileLayer) return;
    const rect = map.getBoundingClientRect();
    mapSize = { width: rect.width, height: rect.height };
    if (!rect.width || !rect.height) return;
    if (!mapInitialized) {
      mapInitialized = true;
      if (rect.width < 500) {
        mapState.zoom = 6;
        const mobileCenter = project(48.75, 19.4, mapState.zoom);
        mapState.centerX = mobileCenter.x;
        mapState.centerY = mobileCenter.y;
      }
    }

    const tileZoom = Math.floor(mapState.zoom);
    const tileScale = 2 ** (mapState.zoom - tileZoom);
    const renderedTileSize = tileSize * tileScale;
    const left = mapState.centerX - rect.width / 2;
    const top = mapState.centerY - rect.height / 2;
    const tileCount = 2 ** tileZoom;
    const firstX = Math.floor(left / renderedTileSize);
    const lastX = Math.floor((left + rect.width) / renderedTileSize);
    const firstY = Math.max(0, Math.floor(top / renderedTileSize));
    const lastY = Math.min(tileCount - 1, Math.floor((top + rect.height) / renderedTileSize));
    const visibleTiles = new Set();

    for (let x = firstX; x <= lastX; x += 1) {
      for (let y = firstY; y <= lastY; y += 1) {
        const key = `${tileZoom}/${x}/${y}`;
        visibleTiles.add(key);
        let tile = tiles.get(key);
        if (!tile) {
          tile = document.createElement("img");
          tile.className = "map-tile";
          tile.alt = "";
          tile.draggable = false;
          tile.loading = "lazy";
          const wrappedX = ((x % tileCount) + tileCount) % tileCount;
          tile.src = `https://tile.openstreetmap.org/${tileZoom}/${wrappedX}/${y}.png`;
          tiles.set(key, tile);
          tileLayer.append(tile);
        }
        tile.style.width = `${renderedTileSize}px`;
        tile.style.height = `${renderedTileSize}px`;
        tile.style.left = `${x * renderedTileSize - left}px`;
        tile.style.top = `${y * renderedTileSize - top}px`;
      }
    }

    for (const [key, tile] of tiles) {
      if (!visibleTiles.has(key)) {
        tile.remove();
        tiles.delete(key);
      }
    }

    map.querySelectorAll(".map-marker").forEach((marker) => {
      const location = locations[marker.dataset.location];
      if (!location) return;
      const point = project(location.lat, location.lon, mapState.zoom);
      marker.style.left = `${point.x - left}px`;
      marker.style.top = `${point.y - top}px`;
    });
  }

  function scheduleRender() {
    if (renderRequested) return;
    renderRequested = true;
    requestAnimationFrame(renderMap);
  }

  function setZoom(zoom, anchorX = mapSize.width / 2, anchorY = mapSize.height / 2) {
    if (!map) return;
    const nextZoom = Math.max(minZoom, Math.min(maxZoom, zoom));
    if (nextZoom === mapState.zoom) return;
    if (zoomAnimationFrame !== null) cancelAnimationFrame(zoomAnimationFrame);
    const ratio = 2 ** (nextZoom - mapState.zoom);
    const offsetX = anchorX - mapSize.width / 2;
    const offsetY = anchorY - mapSize.height / 2;
    const worldX = mapState.centerX + offsetX;
    const worldY = mapState.centerY + offsetY;
    const start = {
      zoom: mapState.zoom,
      centerX: mapState.centerX,
      centerY: mapState.centerY
    };
    const target = {
      zoom: nextZoom,
      centerX: worldX * ratio - offsetX,
      centerY: worldY * ratio - offsetY
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      Object.assign(mapState, target);
      scheduleRender();
      return;
    }

    let startTime = null;
    const duration = 190;
    function animateZoom(timestamp) {
      startTime ??= timestamp;
      const progress = Math.min(1, (timestamp - startTime) / duration);
      const eased = 1 - (1 - progress) ** 3;
      mapState.zoom = start.zoom + (target.zoom - start.zoom) * eased;
      mapState.centerX = start.centerX + (target.centerX - start.centerX) * eased;
      mapState.centerY = start.centerY + (target.centerY - start.centerY) * eased;
      scheduleRender();
      if (progress < 1) {
        zoomAnimationFrame = requestAnimationFrame(animateZoom);
      } else {
        zoomAnimationFrame = null;
      }
    }
    zoomAnimationFrame = requestAnimationFrame(animateZoom);
  }

  document.querySelectorAll(".map-marker").forEach((marker) => {
    marker.addEventListener("click", () => {
      const location = locations[marker.dataset.location];
      if (!location || !locationName || !locationAddress) return;
      document.querySelectorAll(".map-marker").forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });
      marker.classList.add("is-active");
      marker.setAttribute("aria-pressed", "true");
      locationName.textContent = location.name;
      locationAddress.textContent = location.address;
    });
  });

  map?.querySelectorAll(".map-zoom-button").forEach((button) => {
    button.addEventListener("click", () => {
      setZoom(mapState.zoom + (button.dataset.zoom === "in" ? 0.5 : -0.5));
    });
  });

  map?.addEventListener("wheel", (event) => {
    event.preventDefault();
    const rect = map.getBoundingClientRect();
    const step = Math.max(0.06, Math.min(0.32, Math.abs(event.deltaY) * 0.001));
    setZoom(mapState.zoom + (event.deltaY < 0 ? step : -step), event.clientX - rect.left, event.clientY - rect.top);
  }, { passive: false });

  map?.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button, a")) return;
    dragState = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      centerX: mapState.centerX,
      centerY: mapState.centerY
    };
    map.setPointerCapture(event.pointerId);
    map.classList.add("is-dragging");
  });

  map?.addEventListener("pointermove", (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    mapState.centerX = dragState.centerX - (event.clientX - dragState.x);
    mapState.centerY = dragState.centerY - (event.clientY - dragState.y);
    scheduleRender();
  });

  function finishDrag(event) {
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    dragState = null;
    map?.classList.remove("is-dragging");
  }

  map?.addEventListener("pointerup", finishDrag);
  map?.addEventListener("pointercancel", finishDrag);
  map?.addEventListener("keydown", (event) => {
    if (event.target !== map) return;
    const panDistance = 80;
    if (event.key === "+" || event.key === "=") setZoom(mapState.zoom + 0.5);
    else if (event.key === "-") setZoom(mapState.zoom - 0.5);
    else if (event.key === "ArrowLeft") mapState.centerX -= panDistance;
    else if (event.key === "ArrowRight") mapState.centerX += panDistance;
    else if (event.key === "ArrowUp") mapState.centerY -= panDistance;
    else if (event.key === "ArrowDown") mapState.centerY += panDistance;
    else return;
    event.preventDefault();
    scheduleRender();
  });

  if (map && "ResizeObserver" in window) {
    new ResizeObserver(scheduleRender).observe(map);
  } else {
    window.addEventListener("resize", scheduleRender);
  }

  scheduleRender();
}

if (window === window.top && !document.querySelector("#assistant-launcher") && !document.querySelector("#assistant-dialog")) {
const assistantCategories = [
  {
    title: "Doručenie zásielky",
    questions: [
      { id: "parcel-location", title: "Kde je moja zásielka?" },
      { id: "parcel-eta", title: "Kedy bude doručená?" },
      { id: "delivery-change", title: "Ako zmením adresu, termín alebo spôsob doručenia?" },
      { id: "delivery-blocked", title: "Prečo nemôžem zmeniť doručenie?" },
      { id: "parcel-issue", title: "Čo robiť, ak zásielka mešká alebo sa nenašla?" },
      { id: "personal-pickup", title: "Ako si vyzdvihnem zásielku osobne?" }
    ]
  },
  {
    title: "Cena a objednanie prepravy",
    questions: [
      { id: "price-estimate", title: "Ako zistím cenu prepravy?" },
      { id: "book-transport", title: "Ako objednám prepravu?" },
      { id: "destinations", title: "Do ktorých krajín zabezpečujete prepravu?" },
      { id: "ltl-ftl", title: "Aký je rozdiel medzi LTL a FTL?" }
    ]
  },
  {
    title: "Môj No Limit",
    questions: [
      { id: "zone-for-whom", title: "Pre koho je zákaznícka zóna určená?", audiences: ["guest"] },
      { id: "sign-in", title: "Ako sa prihlásim?", audiences: ["guest"] },
      { id: "register", title: "Ako si vytvorím účet?", audiences: ["guest"] },
      { id: "my-shipments", title: "Kde nájdem svoje zásielky?", audiences: ["personal"] },
      { id: "shipment-history", title: "Kde nájdem históriu zásielok?", audiences: ["personal"] },
      { id: "addresses", title: "Ako spravujem adresy a preferencie doručenia?", audiences: ["personal"] },
      { id: "notifications", title: "Kde nájdem upozornenia?", audiences: ["personal"] },
      { id: "personal-profile", title: "Ako upravím svoje údaje?", audiences: ["personal"] },
      { id: "orders", title: "Kde nájdem svoje objednávky?", audiences: ["business"] },
      { id: "stock", title: "Ako skontrolujem svoje skladové zásoby?", audiences: ["business"] },
      { id: "minimum-stock", title: "Čo znamená minimálny limit zásob?", audiences: ["business"] },
      { id: "returns", title: "Kde nájdem vrátený tovar?", audiences: ["business"] },
      { id: "transports", title: "Kde nájdem svoje prepravy?", audiences: ["business"] },
      { id: "business-profile", title: "Ako upravím firemné údaje?", audiences: ["business"] }
    ]
  },
  {
    title: "Kontakt a pomoc",
    questions: [
      { id: "warehouse-map", title: "Kde sa nachádzajú vaše sklady?" },
      { id: "support", title: "Ako kontaktujem zákaznícku podporu?" }
    ]
  }
];

const assistantAnswers = {
  "parcel-location": {
    paragraphs: [
      "Najnovšiu zaznamenanú polohu zásielky nájdete po zadaní čísla do poľa „Číslo zásielky“ a stlačení „Sledovať“; vo výsledku hľadajte „Aktuálna poloha“.",
      "Ide o posledný údaj v zázname, nie živé GPS. Ak sa zásielka nenašla, skontrolujte číslo podľa potvrdenia od odosielateľa; pri dlhšie nezmenenom stave kontaktujte odosielateľa alebo uvedenú pobočku."
    ],
    actions: [{ label: "Otvoriť sledovanie zásielky", href: "index.html#tracking-form" }],
    followUps: ["parcel-eta", "parcel-issue"]
  },
  "parcel-eta": {
    paragraphs: [
      "ETA (odhadovaný čas príchodu) je predpokladaný, nie garantovaný termín doručenia. Po vyhľadaní zásielky cez „Číslo zásielky“ a „Sledovať“ skontrolujte „Predpokladané doručenie“ alebo „Aktualizovaný termín doručenia“; pri osobnom odbere čas pripravenia.",
      "Aktualizovaný termín sa môže zmeniť spolu so stavom zásielky. Ak termín v zázname chýba alebo je neaktuálny, zavolajte na pobočku uvedenú v detaile."
    ],
    actions: [{ label: "Skontrolovať zásielku", href: "index.html#tracking-form" }],
    followUps: ["parcel-location", "parcel-issue"]
  },
  "delivery-change": {
    paragraphs: [
      "Doručenie možno upraviť len pri stave „Prijatá“ alebo „V preprave“. Vyhľadajte zásielku v „Sledovanie zásielky“, stlačte „Upraviť doručenie“, zmeňte ponúknutý spôsob/adresu alebo termín a vyberte „Uložiť zmeny“.",
      "V tomto prototype sa zmena uloží iba v prehliadači a dopravcovi sa neodošle. Ak tlačidlo chýba, stav už úpravu nepovoľuje; kontaktujte pobočku alebo podporu."
    ],
    actions: [{ label: "Otvoriť sledovanie zásielky", href: "index.html#tracking-form" }],
    followUps: ["delivery-blocked", "parcel-issue"]
  },
  "delivery-blocked": {
    paragraphs: [
      "Tlačidlo „Upraviť doručenie“ sa zobrazuje iba pri stavoch „Prijatá“ a „V preprave“, keď je zmena v tomto prototype povolená.",
      "Pri „V doručovaní“ už zásielka smeruje na doručenie a pri „Doručená“ je proces ukončený, preto formulár zmenu neponúkne. Ak treba riešiť výnimku, kontaktujte pobočku z detailu a uveďte číslo zásielky."
    ],
    actions: [{ label: "Pozrieť stav zásielky", href: "index.html#tracking-form" }],
    followUps: ["delivery-change", "support"]
  },
  "parcel-issue": {
    paragraphs: [
      "Meškanie znamená, že záznam uvádza posunutý termín; samo osebe neznamená stratu zásielky. V „Sledovanie zásielky“ zadajte číslo, stlačte „Sledovať“ a porovnajte stav s „Aktualizovaným termínom doručenia“.",
      "Pri firemnej objednávke rozbaľte „Označený problém“: napríklad TEST-OBJ-002 uvádza nepotvrdenú pripravenosť príjemcu. Ak dôvod alebo nový termín chýba, kontaktujte odosielateľa či pobočku s číslom zásielky; všeobecnú príčinu si nevymýšľajte."
    ],
    actions: [
      { label: "Otvoriť sledovanie zásielky", href: "index.html#tracking-form" },
      { label: "Napísať na podporu", href: "mailto:nolimit.logistics.project@gmail.com" }
    ],
    followUps: ["parcel-location", "parcel-eta", "support"]
  },
  "personal-pickup": {
    paragraphs: [
      "Osobný odber je možný, keď detail zásielky uvádza stav „Pripravená na osobný odber“. Vyhľadajte ju cez „Číslo zásielky“ a „Sledovať“, potom skontrolujte výdajný sklad, adresu, otváracie hodiny a pokyny.",
      "V pokynoch ukážkového záznamu sa vyžaduje číslo zásielky a doklad totožnosti. Mapu otvoríte cez „Otvoriť mapu výdajného skladu“. Uloženie je dočasné na vyzdvihnutie, nie dlhodobé skladovanie zásob; tlačidlo „Simulovať prevzatie zásielky“ mení iba demo stav."
    ],
    actions: [
      { label: "Otvoriť sledovanie zásielky", href: "index.html#tracking-form" },
      { label: "Zobraziť mapu skladov", type: "map" },
      { label: "Zobraziť mapu skladu Žilina", type: "map", location: "zilina" }
    ],
    followUps: ["parcel-location", "warehouse-map"]
  },
  "price-estimate": {
    paragraphs: [
      "Orientačnú cenu vypočíta „Kalkulačka prepravy“ z cestnej vzdialenosti, objemu, hmotnosti a zvolenej preferencie LTL/FTL. Vyberte obe adresy z návrhov a zadajte počet kusov a rozmery vrátane obalu.",
      "Ilustračná sadzba LTL je max(50 €, 30 € + 0,60 €/km + 12 €/m³ + 0,03 €/kg); FTL je max(180 €, 110 € + 1,15 €/km + 5 €/m³ + 0,01 €/kg). Výsledok nezahŕňa DPH ani príplatky a nie je ponukou; bez vypočítanej trasy sa cena nezobrazí. Nebezpečný alebo neznámy náklad vyžaduje individuálne nacenenie."
    ],
    actions: [{ label: "Otvoriť kalkulačku", href: "kalkulacka.html#calculator-form" }],
    followUps: ["book-transport", "ltl-ftl"]
  },
  "book-transport": {
    paragraphs: [
      "Prepravu si vyžiadate vo formulári „Objednať prepravu“ na stránke „Služby a preprava“; jeho odoslanie je dopyt, nie prijatá ani rezervovaná preprava. Zvoľte balenie: Paleta, Krabica / kartón, Prepravka / box, Debna, Vrece / Big bag, Sud / kanister, Bez obalu alebo Iné.",
      "Pri „Iné“ povinne vyplňte „Spresnite typ balenia“. Pri „Bez obalu“ alebo neštandardnom balení je potrebné individuálne posúdenie. Zadajte slovenské miesto nakládky a povinný dátum nakládky; čas nakládky a dátum aj čas vykládky sú nepovinné. Ak termín vykládky zadáte, nesmie predchádzať dátumu nakládky; pri rovnakom dátume ani zadanému času nakládky. Termín vykládky bude upresnený po potvrdení prepravy. Názov firmy je pre hosťa voliteľný."
    ],
    actions: [{ label: "Otvoriť objednávkový formulár", href: "sluzby.html#objednanie-prepravy" }],
    followUps: ["price-estimate", "destinations", "ltl-ftl"]
  },
  destinations: {
    paragraphs: [
      "Kalkulačka a objednávkový formulár prijímajú prepravu iba medzi adresami na Slovensku. Vyhľadávanie aj kontrola ručného zadania sú obmedzené na slovenské výsledky.",
      "Ak zadáte Brno, Ostravu, Viedeň alebo Budapešť ako miesto prepravy, formulár ich odmietne; slovenská ulica či obec s podobným názvom zostane platná, ak ju API potvrdí na Slovensku. Pre trasu mimo SR tento web objednávku nepodporuje."
    ],
    actions: [
      { label: "Otvoriť objednávkový formulár", href: "sluzby.html#objednanie-prepravy" },
      { label: "Kontaktovať podporu", href: "mailto:nolimit.logistics.project@gmail.com" }
    ],
    followUps: ["book-transport", "price-estimate"]
  },
  "ltl-ftl": {
    paragraphs: [
      "LTL (zberná preprava) spája vašu zásielku s ďalšími zásielkami v jednom vozidle; FTL (celovozová preprava) je určená pre potrebu celého vozidla. Napríklad niekoľko krabíc môže byť vhodných na LTL, ak to rozmery a dostupnosť umožnia.",
      "V objednávke vyberte pole „Typ prepravy“. Ide o preferenciu, nie rezerváciu ani potvrdenie dostupnosti. Ak si nie ste istí, zvoľte „Neviem, poraďte mi“; konkrétny spôsob sa potvrdzuje až pri vybavení dopytu."
    ],
    actions: [{ label: "Vybrať preferenciu v objednávke", href: "sluzby.html#objednanie-prepravy" }],
    followUps: ["price-estimate", "book-transport"]
  },
  "zone-for-whom": {
    paragraphs: [
      "Osobný účet slúži na priradené zásielky, históriu, uložené adresy a upozornenia; firemný účet zobrazuje objednávky a prepravy a pri aktívnej službe aj sklad či vratky.",
      "Pri registrácii zvoľte „Osobný účet“ alebo „Firemný účet“. Bez účtu môžete použiť „Sledovanie zásielky“ aj „Objednať prepravu“; firemné prehľady bez prihlásenia dostupné nie sú."
    ],
    actions: [{ label: "Otvoriť Môj No Limit", href: "moje-no-limit.html" }],
    followUps: ["sign-in", "register"]
  },
  "sign-in": {
    paragraphs: [
      "Prihlásenie prebehne po zadaní e-mailu alebo používateľského mena a hesla do formulára „Prihlásenie“ na stránke „Môj No Limit“.",
      "V demonštrácii sú dostupné `demo.logistika`/`Demo123!`, `demo.osoba`/`Demo123!` a pripravený firemný účet `demologistics@gmail.com`/`12345`. Ide o lokálny prototyp bez backendovej autentifikácie; nepoužívajte svoje skutočné heslo. Ak účet nemáte, zvoľte „Registrovať sa“."
    ],
    actions: [{ label: "Otvoriť prihlásenie", href: "moje-no-limit.html" }],
    followUps: ["zone-for-whom", "register"]
  },
  register: {
    paragraphs: [
      "Účet vytvoríte na stránke „Registrácia“ výberom „Osobný účet“ alebo „Firemný účet“ a vyplnením povinných polí.",
      "IČO sa kontroluje modulo 11 a DIČ/IČ DPH iba podľa formátu; neoveruje sa existencia firmy v registri. Všeobecné demo účty používajú `Demo123!`; presný profil Demo Logistics s. r. o. používa `12345` a po odoslaní je označený ako pripravený demo účet. Nový účet sa ukladá iba v relácii prehliadača, nejde o skutočnú registráciu ani sa neposiela e-mail."
    ],
    actions: [{ label: "Otvoriť registráciu", href: "registracia.html" }],
    followUps: ["zone-for-whom", "sign-in"]
  },
  "my-shipments": {
    paragraphs: ["V osobnom účte nájdete svoje priradené zásielky v časti „Moje zásielky“; pri každej je stav, posledná zaznamenaná poloha a dostupný termín.", "Otvorte „Detail a zmena doručenia“ pri zásielke, ak chcete skontrolovať viac údajov. Úprava je dostupná len pri stavoch „Prijatá“ a „V preprave“; ukážkové záznamy nie sú živým sledovaním."],
    actions: [{ label: "Otvoriť moje zásielky", href: "osobny-ucet.html#moje-zasielky" }],
    followUps: ["shipment-history", "notifications", "delivery-change"]
  },
  "shipment-history": {
    paragraphs: ["Časť „História“ v osobnom účte obsahuje doručené alebo osobne prevzaté zásielky a ich odkazy na detail.", "Ak je história prázdna, k účtu zatiaľ nie je priradený dokončený záznam. V tomto prototype sa história automaticky nesynchronizuje so živým dopravcom."],
    actions: [{ label: "Otvoriť históriu", href: "osobny-ucet.html#historia" }],
    followUps: ["my-shipments", "addresses"]
  },
  addresses: {
    paragraphs: ["V osobnom účte otvorte „Moje adresy“ a vyplňte „Označenie adresy“ a „Adresa“; adresu vyberte z návrhov alebo ju zadajte ručne, potom stlačte „Uložiť adresu“.", "Pri uloženej adrese použite „Upraviť“, „Odstrániť“ alebo „Nastaviť ako predvolenú“. V časti „Preferencie doručenia“ uložte spôsob a odberné miesto tlačidlom „Uložiť preferencie“; preferovaný čas je iba požiadavka, nie garantovaný termín. Údaje sa ukladajú v tejto karte."],
    actions: [{ label: "Otvoriť moje adresy", href: "osobny-ucet.html#moje-adresy" }],
    followUps: ["personal-profile", "my-shipments"]
  },
  notifications: {
    paragraphs: ["Upozornenia otvoríte tlačidlom „Upozornenia“ v časti „Moje zásielky“; panel zobrazuje správy o priradených zásielkach, termínoch alebo osobnom odbere.", "Tlačidlom „Označiť všetky ako prečítané“ zmeníte ich stav. Ide o upozornenia v prototype, nie o push správy od dopravcu."],
    actions: [{ label: "Otvoriť moje zásielky", href: "osobny-ucet.html#moje-zasielky" }],
    followUps: ["my-shipments", "shipment-history"]
  },
  "personal-profile": {
    paragraphs: ["Osobné meno, priezvisko, e-mail a telefón upravíte v časti „Môj účet“ a uložíte tlačidlom „Uložiť údaje“.", "Polia sa kontrolujú na formát; zmena sa uloží iba do relácie tejto karty a neaktualizuje žiadny externý účet."],
    actions: [{ label: "Otvoriť môj účet", href: "osobny-ucet.html#moj-ucet" }],
    followUps: ["addresses", "my-shipments"]
  },
  orders: {
    paragraphs: [
      "Firemné objednávky nájdete v sekcii „Objednávky“. Do „Vyhľadať podľa čísla“ zadajte číslo objednávky, v „Filter podľa stavu“ vyberte stav a cez „Zobraziť“ otvorte detail.",
      "Ak riadok nesie označenie „Označený problém“, rozbaľte ho: detail uvádza konkrétnu príčinu, možný vplyv na termín a odporúčaný krok. Ak zoznam záznam neobsahuje, k účtu nie je priradený; zobrazené údaje sú ukážkové."
    ],
    actions: [{ label: "Otvoriť objednávky", href: "objednavky.html" }],
    followUps: ["stock", "returns", "transports"]
  },
  stock: {
    paragraphs: [
      "Skladové položky otvoríte vo firemnej zóne cez „Sklad“; každá ukazuje kód, názov, aktuálne množstvo a minimálny limit.",
      "Názov alebo kód zadajte do „Vyhľadať podľa názvu alebo kódu“ a stav pod limitom zobrazíte vo filtri „Filtrovať zásoby“ → „Nízke zásoby“. Prehľad sa zobrazí len účtu s aktívnou skladovacou službou; čísla na tejto stránke sú ukážkové, nie živý skladový systém."
    ],
    actions: [{ label: "Otvoriť skladové zásoby", href: "sklad.html" }],
    followUps: ["minimum-stock", "orders", "transports"]
  },
  "minimum-stock": {
    paragraphs: [
      "Minimálny limit zásob je hranica, pod ktorou sa položka označí ako „Nízke zásoby“; porovnáva sa aktuálne množstvo s limitom.",
      "Napríklad ukážková Krabica má 85 ks pri minime 100 ks, preto sa zobrazí medzi nízkymi zásobami. V „Sklad“ zvoľte „Filtrovať zásoby“ → „Nízke zásoby“. Upozornenie nevytvorí objednávku ani zásoby automaticky nedoplní."
    ],
    actions: [{ label: "Otvoriť skladové zásoby", href: "sklad.html" }],
    followUps: ["stock", "orders"]
  },
  returns: {
    paragraphs: [
      "V sekcii „Vratky“ nájdete evidované vratky s číslom vratky, súvisiacou objednávkou, vrátenou položkou a stavom spracovania.",
      "Stránka je len prehľad a neobsahuje tlačidlo na založenie novej vratky. Ak potrebujete vrátenie začať alebo záznam chýba, otvorte súvisiacu objednávku v „Objednávky“ a kontaktujte podporu s jej číslom a názvom položky."
    ],
    actions: [{ label: "Otvoriť vratky", href: "vratky.html" }],
    followUps: ["orders", "transports", "support"]
  },
  transports: {
    paragraphs: ["Firemné prepravy nájdete v časti „Prepravy“; karta uvádza číslo, stav, poslednú zaznamenanú polohu, pôvodný alebo aktualizovaný termín a kontakt.", "Meškanie je rozdiel oproti pôvodnému termínu; nový termín sa zobrazuje iba vtedy, ak je v zázname. Údaje sú v tomto prototype ukážkové a nie sú živou telemetriou dopravcu."],
    actions: [{ label: "Otvoriť prepravy", href: "prepravy.html" }],
    followUps: ["orders", "book-transport", "support"]
  },
  "business-profile": {
    paragraphs: ["Firemné údaje upravíte v časti „Účet“ a uložíte tlačidlom „Uložiť firemné údaje“; obchodné meno a e-mail sa potom predvyplnia v objednávke.", "IČO sa kontroluje modulo 11 a DIČ/IČ DPH iba podľa formátu, nie v registri spoločností. Údaje sa ukladajú do localStorage tohto prehliadača a neodosielajú sa do firemnej databázy."],
    actions: [{ label: "Otvoriť firemný účet", href: "ucet.html" }],
    followUps: ["orders", "transports"]
  },
  "warehouse-map": {
    paragraphs: [
      "Interaktívnu mapu otvoríte kartou „Kde nás nájdete?“ v pätičke a kliknutím na značku vyberiete lokalitu; zobrazí sa jej názov a adresa.",
      "Mapa obsahuje sídlo na Seneckej ceste 2/A v Ivanke pri Dunaji, Sklad Žilina na SNP 170 v Strečne, sklad v Banskej Bystrici na Zvolenskej ceste 23 a Logistické centrum Košice na Andreja Kvasa 1678/3. Pri osobnom odbere otvorte v detaile zásielky „Otvoriť mapu výdajného skladu“."
    ],
    actions: [{ label: "Otvoriť interaktívnu mapu", type: "map" }],
    followUps: ["support", "personal-pickup"]
  },
  support: {
    paragraphs: [
      "Podporu kontaktujete cez telefón +421 111 000 111 alebo e-mail nolimit.logistics.project@gmail.com v pätičke; uveďte číslo zásielky/objednávky a stručne opíšte problém.",
      "Zverejnené otváracie hodiny sú utorok–piatok 11:00–19:00 a sobota 09:00–15:00; v nedeľu a pondelok je zatvorené. Pri dopyte na prepravu doplňte adresy nakládky a vykládky."
    ],
    actions: [
      { label: "Otvoriť kontakty", href: "index.html#footer-contact" },
      { label: "Zavolať na uvedené číslo", href: "tel:+421111000111" },
      { label: "Napísať e-mail", href: "mailto:nolimit.logistics.project@gmail.com" }
    ],
    followUps: ["parcel-issue", "warehouse-map", "book-transport"]
  }
};

document.body.insertAdjacentHTML("beforeend", `
  <button class="assistant-launcher" id="assistant-launcher" type="button" aria-label="Otvoriť No Limit asistenta" aria-haspopup="dialog" aria-controls="assistant-dialog" aria-expanded="false">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6a7.5 7.5 0 1 1 17-3.5Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/></svg>
  </button>
  <dialog class="assistant-dialog" id="assistant-dialog" aria-labelledby="assistant-title">
    <div class="assistant-shell">
      <header class="assistant-heading">
        <div class="assistant-heading-copy"><p>Pomoc online</p><h2 id="assistant-title">No Limit asistent</h2></div>
        <button class="assistant-close" type="button" aria-label="Zatvoriť asistenta">×</button>
      </header>
      <div class="assistant-content" id="assistant-content" role="log" aria-live="polite" aria-relevant="additions text" tabindex="0"></div>
      <p class="assistant-visually-hidden" id="assistant-live-status" role="status" aria-live="polite" aria-atomic="true"></p>
      <nav class="assistant-navigation" aria-label="Navigácia asistenta">
        <button type="button" id="assistant-back">← Späť</button>
        <button type="button" id="assistant-new">Nová konverzácia</button>
        <button type="button" id="assistant-home">Hlavné menu</button>
      </nav>
    </div>
  </dialog>
`);

const assistantLauncher = document.querySelector("#assistant-launcher");
const assistantDialog = document.querySelector("#assistant-dialog");
const assistantCloseButton = assistantDialog?.querySelector(".assistant-close");
const assistantContent = document.querySelector("#assistant-content");
const assistantLiveStatus = document.querySelector("#assistant-live-status");
const assistantBackButton = document.querySelector("#assistant-back");
const assistantNewButton = document.querySelector("#assistant-new");
const assistantHomeButton = document.querySelector("#assistant-home");
const assistantStorageKey = "no-limit-assistant-conversation-v1";
const assistantOpenKey = "no-limit-assistant-open";
if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  sessionStorage.removeItem(assistantStorageKey);
  sessionStorage.removeItem(assistantOpenKey);
}
let assistantTranscript = [];
let assistantHistory = [{ type: "home" }];
let assistantStarted = false;
let assistantTypingRun = null;
let assistantStatusFrame = 0;
let assistantAccountType = readAssistantAccountType();

function readAssistantAccountType() {
  const stored = sessionStorage.getItem("nl-current-account");
  if (!stored) return "guest";
  try {
    const account = JSON.parse(stored);
    if (!account || typeof account.login !== "string") return "guest";
    return account.type === "personal" ? "personal" : "business";
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    console.warn("Stav účtu asistenta sa nepodarilo načítať.", error);
    return "guest";
  }
}

function findAssistantQuestion(id) {
  return assistantCategories.flatMap((category) => category.questions).find((question) => question.id === id);
}

function isAssistantQuestionAvailable(question) {
  return Boolean(question && (!question.audiences || question.audiences.includes(assistantAccountType)));
}

function assistantElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function saveAssistantConversation() {
  sessionStorage.setItem(assistantStorageKey, JSON.stringify({
    version: 1,
    transcript: assistantTranscript,
    history: assistantHistory
  }));
}

function isStoredChoice(choice) {
  if (!choice || typeof choice.title !== "string") return false;
  if (choice.type === "category") {
    return Number.isInteger(choice.index) &&
      assistantCategories[choice.index]?.title === choice.title;
  }
  if (choice.type === "question") {
    const question = assistantCategories.flatMap((category) => category.questions)
      .find((item) => item.id === choice.id);
    return question?.title === choice.title;
  }
  return false;
}

function isStoredAction(action) {
  if (!action || typeof action.label !== "string") return false;
  if (action.type === "map") return action.location === undefined || typeof action.location === "string";
  if (typeof action.href !== "string") return false;
  return /^[a-z0-9-]+\.html(?:#[a-z0-9-]+)?$/i.test(action.href) ||
    /^(?:mailto:[^\s@]+@[^\s@]+|tel:\+?[0-9]+)$/i.test(action.href);
}

function isStoredTranscriptEntry(entry) {
  if (!entry || typeof entry !== "object") return false;
  if (entry.type === "user") return typeof entry.text === "string";
  return entry.type === "assistant" &&
    Array.isArray(entry.paragraphs) &&
    entry.paragraphs.every((paragraph) => typeof paragraph === "string") &&
    Array.isArray(entry.actions) &&
    entry.actions.every(isStoredAction) &&
    Array.isArray(entry.quickReplies) &&
    entry.quickReplies.every(isStoredChoice) &&
    typeof entry.quickReplyLabel === "string";
}

function readAssistantConversation() {
  const serialized = sessionStorage.getItem(assistantStorageKey);
  if (!serialized) return null;
  let saved;
  try {
    saved = JSON.parse(serialized);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    sessionStorage.removeItem(assistantStorageKey);
    return null;
  }
  const validHistory = Array.isArray(saved?.history) && saved.history.length > 0 &&
    saved.history.every((item) =>
      item?.type === "home" ||
      (item?.type === "category" && Number.isInteger(item.index) && Boolean(assistantCategories[item.index])) ||
      (item?.type === "answer" && Boolean(assistantAnswers[item.id]))
    );
  const validTranscript = Array.isArray(saved?.transcript) &&
    saved.transcript.every(isStoredTranscriptEntry);
  if (saved?.version !== 1 || !validHistory || !validTranscript) {
    sessionStorage.removeItem(assistantStorageKey);
    return null;
  }
  return saved;
}

function scrollAssistantToLatest(focusChoice = false, preservePosition = false) {
  requestAnimationFrame(() => {
    if (!assistantContent || !assistantDialog?.open || preservePosition || assistantTypingRun?.manuallyScrolled) return;
    assistantContent.scrollTop = assistantContent.scrollHeight;
    if (focusChoice) {
      assistantContent.querySelector(".assistant-message:last-child [data-assistant-category], .assistant-message:last-child [data-assistant-question]")?.focus({ preventScroll: true });
    }
  });
}

function announceAssistantStatus(text) {
  if (!assistantLiveStatus) return;
  if (assistantStatusFrame) window.cancelAnimationFrame(assistantStatusFrame);
  assistantLiveStatus.textContent = "";
  assistantStatusFrame = window.requestAnimationFrame(() => {
    assistantLiveStatus.textContent = text;
    assistantStatusFrame = 0;
  });
}

function clearAssistantStatus() {
  if (assistantStatusFrame) window.cancelAnimationFrame(assistantStatusFrame);
  assistantStatusFrame = 0;
  if (assistantLiveStatus) assistantLiveStatus.textContent = "";
}

function createAssistantChoices(choices) {
  const list = assistantElement("div", "assistant-choice-list");
  choices.forEach((choice) => {
    const button = assistantElement("button", "assistant-choice", choice.title);
    button.type = "button";
    if (choice.type === "category") button.dataset.assistantCategory = String(choice.index);
    else button.dataset.assistantQuestion = choice.id;
    list.append(button);
  });
  return list;
}

function addUserMessage(text, { persist = true } = {}) {
  if (persist) {
    assistantTranscript.push({ type: "user", text });
    saveAssistantConversation();
  }
  const message = assistantElement("article", "assistant-message assistant-message-user");
  message.setAttribute("aria-label", "Vaša otázka");
  const bubble = assistantElement("div", "assistant-bubble");
  bubble.append(assistantElement("span", "assistant-sender", "Vy"));
  bubble.append(assistantElement("p", "assistant-message-text", text));
  message.append(bubble);
  assistantContent?.append(message);
  scrollAssistantToLatest();
}

function appendAssistantOptions(bubble, actions, quickReplies, quickReplyLabel) {
  if (actions.length) {
    const actionList = assistantElement("div", "assistant-actions");
    actions.forEach((action) => {
      if (action.type === "map") {
        const button = assistantElement("button", "assistant-action", action.label);
        button.type = "button";
        button.dataset.assistantMap = "";
        if (action.location) button.dataset.location = action.location;
        actionList.append(button);
      } else {
        const link = assistantElement("a", "assistant-action", action.label);
        link.href = action.href;
        actionList.append(link);
      }
    });
    bubble.append(actionList);
  }

  if (quickReplies.length) {
    if (quickReplyLabel) bubble.append(assistantElement("span", "assistant-reply-label", quickReplyLabel));
    bubble.append(createAssistantChoices(quickReplies));
  }
}

function typeAssistantResponse(bubble, paragraphs, options) {
  const { actions, quickReplies, quickReplyLabel } = options;
  const typingIndicator = assistantElement("span", "assistant-typing");
  typingIndicator.setAttribute("role", "status");
  typingIndicator.setAttribute("aria-label", "No Limit asistent píše");
  for (let index = 0; index < 3; index += 1) {
    const dot = assistantElement("span");
    dot.setAttribute("aria-hidden", "true");
    typingIndicator.append(dot);
  }
  bubble.append(typingIndicator);
  bubble.dataset.assistantReveal = "";
  bubble.setAttribute("role", "button");
  bubble.setAttribute("tabindex", "0");
  bubble.setAttribute("aria-label", "Kliknite alebo stlačte Enter, aby ste zobrazili celú odpoveď");
  announceAssistantStatus("No Limit asistent píše");

  const previousLiveValue = assistantContent?.getAttribute("aria-live") || "polite";
  assistantContent?.setAttribute("aria-live", "off");
  assistantContent?.setAttribute("aria-busy", "true");
  const activeElement = document.activeElement;
  const outputParagraphs = [];
  const typingInterval = 24;
  const typingStartDelay = 360;
  const charactersPerTick = Math.max(2, Math.ceil(paragraphs.join("").length / 110));
  let paragraphIndex = 0;
  let characterIndex = 0;
  let currentParagraph = null;
  let timeoutId = null;
  let finished = false;

  function finish(announce = true) {
    if (finished) return;
    finished = true;
    const preservePosition = assistantTypingRun?.manuallyScrolled ?? false;
    if (timeoutId !== null) window.clearTimeout(timeoutId);
    typingIndicator.remove();
    delete bubble.dataset.assistantReveal;
    bubble.removeAttribute("role");
    bubble.removeAttribute("tabindex");
    bubble.removeAttribute("aria-label");
    paragraphs.forEach((text, index) => {
      let output = outputParagraphs[index];
      if (!output) {
        output = assistantElement("p", "assistant-message-text");
        bubble.append(output);
        outputParagraphs[index] = output;
      }
      output.setAttribute("aria-live", "off");
      output.textContent = text;
    });
    appendAssistantOptions(bubble, actions, quickReplies, quickReplyLabel);
    assistantContent?.setAttribute("aria-busy", "false");
    assistantContent?.setAttribute("aria-live", previousLiveValue);
    if (announce) announceAssistantStatus(`No Limit asistent: ${paragraphs.join(" ")}`);
    else clearAssistantStatus();
    assistantTypingRun = null;
    const focusReply = announce && quickReplies.length > 0 &&
      (document.activeElement === bubble ||
        (assistantContent?.contains(activeElement) && document.activeElement === activeElement));
    scrollAssistantToLatest(Boolean(focusReply), preservePosition);
  }

  assistantTypingRun = { finish, bubble, manuallyScrolled: false };

  function typeNextCharacter() {
    if (finished) return;
    while (paragraphIndex < paragraphs.length && paragraphs[paragraphIndex].length === 0) {
      paragraphIndex += 1;
    }
    if (paragraphIndex >= paragraphs.length) {
      finish();
      return;
    }

    if (!currentParagraph) {
      typingIndicator.remove();
      currentParagraph = assistantElement("p", "assistant-message-text");
      currentParagraph.setAttribute("aria-live", "off");
      bubble.append(currentParagraph);
      outputParagraphs[paragraphIndex] = currentParagraph;
    }
    characterIndex += charactersPerTick;
    currentParagraph.textContent = paragraphs[paragraphIndex].slice(0, characterIndex);
    scrollAssistantToLatest();

    if (characterIndex >= paragraphs[paragraphIndex].length) {
      paragraphIndex += 1;
      characterIndex = 0;
      currentParagraph = null;
    }
    if (paragraphIndex >= paragraphs.length) {
      finish();
      return;
    }
    timeoutId = window.setTimeout(typeNextCharacter, typingInterval);
  }

  timeoutId = window.setTimeout(typeNextCharacter, typingStartDelay);
}

function addAssistantMessage(paragraphs, {
  actions = [],
  quickReplies = [],
  quickReplyLabel = "",
  typing = false,
  persist = true,
  view = null
} = {}) {
  // Keep the original numbered text in storage and display each step on its own line.
  const displayParagraphs = paragraphs.map((paragraph) => paragraph.startsWith("1. ")
    ? paragraph.replace(/ (?=\d+\. )/g, "\n")
    : paragraph);
  if (persist) {
    assistantTranscript.push({
      type: "assistant",
      paragraphs: [...paragraphs],
      actions: actions.map((action) => ({ ...action })),
      quickReplies: quickReplies.map((choice) => ({ ...choice })),
      quickReplyLabel,
      view
    });
    saveAssistantConversation();
  }
  const message = assistantElement("article", "assistant-message assistant-message-assistant");
  message.setAttribute("aria-label", "Správa No Limit asistenta");
  const bubble = assistantElement("div", "assistant-bubble");
  bubble.append(assistantElement("span", "assistant-sender", "No Limit asistent"));
  message.append(bubble);
  assistantContent?.append(message);

  if (typing && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typeAssistantResponse(bubble, displayParagraphs, { actions, quickReplies, quickReplyLabel });
    scrollAssistantToLatest();
    return;
  }

  displayParagraphs.forEach((paragraph) => {
    bubble.append(assistantElement("p", "assistant-message-text", paragraph));
  });
  appendAssistantOptions(bubble, actions, quickReplies, quickReplyLabel);
  if (typing) announceAssistantStatus(`No Limit asistent: ${paragraphs.join(" ")}`);
  scrollAssistantToLatest(quickReplies.length > 0);
}

function categoryChoices() {
  return assistantCategories.map((category, index) => ({
    type: "category",
    index,
    title: category.title
  }));
}

function questionChoices(ids) {
  return ids.map((id) => {
    const question = findAssistantQuestion(id);
    return isAssistantQuestionAvailable(question) ? { type: "question", id, title: question.title } : null;
  }).filter(Boolean);
}

function assistantViewMessage(view) {
  if (view?.type === "home") {
    return {
      paragraphs: ["Dobrý deň, som No Limit asistent. Vyberte si tému a pomôžem vám s konkrétnym postupom."],
      quickReplies: categoryChoices(),
      quickReplyLabel: "Témy"
    };
  }
  if (view?.type === "category" && assistantCategories[view.index]) {
    const category = assistantCategories[view.index];
    return {
      paragraphs: [`Čo vás zaujíma v téme „${category.title}“?`],
      quickReplies: questionChoices(category.questions.map((question) => question.id))
    };
  }
  if ((view?.type === "answer" || view?.type === "followups") && assistantAnswers[view.id]) {
    const answer = assistantAnswers[view.id];
    if (!isAssistantQuestionAvailable(findAssistantQuestion(view.id))) {
      return { paragraphs: ["Táto téma nie je pre aktuálny účet dostupná. Vyberte si inú otázku v hlavnom menu."] };
    }
    if (view.type === "followups") {
      return { paragraphs: ["K tejto téme môžete pokračovať:"], quickReplies: questionChoices(answer.followUps) };
    }
    const personalShipment = assistantAccountType === "personal" &&
      ["parcel-location", "parcel-eta", "delivery-change", "personal-pickup"].includes(view.id);
    return {
      paragraphs: personalShipment
        ? answer.paragraphs
        : answer.paragraphs,
      actions: personalShipment
        ? [{ label: "Otvoriť moje zásielky", href: "osobny-ucet.html#moje-zasielky" }, ...answer.actions]
        : answer.actions,
      quickReplies: questionChoices(personalShipment ? ["my-shipments", ...answer.followUps] : answer.followUps),
      quickReplyLabel: "Môžem pomôcť aj s týmto"
    };
  }
  return { paragraphs: ["Predchádzajúca odpoveď už nie je aktuálna. Vyberte si otázku v hlavnom menu."] };
}

function appendAssistantView(view, typing = false) {
  const { paragraphs, ...options } = assistantViewMessage(view);
  addAssistantMessage(paragraphs, { ...options, typing, view });
}

function appendHomePrompt() {
  assistantStarted = true;
  appendAssistantView({ type: "home" });
}

function appendCategoryPrompt(index) {
  if (assistantCategories[index]) appendAssistantView({ type: "category", index });
}

function appendQuestionAnswer(id) {
  if (isAssistantQuestionAvailable(findAssistantQuestion(id)) && assistantAnswers[id]) {
    appendAssistantView({ type: "answer", id }, true);
  }
}

function finishAssistantTyping(announce = true) {
  assistantTypingRun?.finish(announce);
}

function replayAssistantView(view) {
  if (view.type === "home") {
    appendHomePrompt();
  } else if (view.type === "category") {
    appendCategoryPrompt(view.index);
  } else {
    appendAssistantView({ type: "followups", id: view.id });
  }
}

function updateAssistantNavigation() {
  if (assistantBackButton) assistantBackButton.disabled = assistantHistory.length <= 1;
}

function restoreAssistantConversation() {
  const saved = readAssistantConversation();
  finishAssistantTyping(false);
  assistantContent?.replaceChildren();
  assistantTranscript = saved?.transcript ?? [];
  assistantHistory = saved?.history ?? [{ type: "home" }];
  assistantStarted = assistantTranscript.length > 0;
  const isOpen = assistantStarted && sessionStorage.getItem(assistantOpenKey) === "true";
  assistantDialog?.toggleAttribute("open", isOpen);
  assistantLauncher?.setAttribute("aria-expanded", String(isOpen));
  let lastUserText = "";
  assistantTranscript = assistantTranscript.map((entry) => {
    if (entry.type === "user") {
      lastUserText = entry.text;
      addUserMessage(entry.text, { persist: false });
      return entry;
    }
    let view = entry.view;
    if (!view) {
      if (entry.paragraphs[0]?.startsWith("Dobrý deň, som No Limit asistent.")) {
        view = { type: "home" };
      } else if (entry.paragraphs[0]?.startsWith("Čo vás zaujíma v téme")) {
        view = { type: "category", index: assistantCategories.findIndex((category) =>
          entry.paragraphs[0].includes(`„${category.title}“`)) };
      } else if (!entry.paragraphs[0]?.startsWith("K tejto téme môžete pokračovať:")) {
        const question = assistantCategories.flatMap((category) => category.questions)
          .find((item) => item.title === lastUserText);
        if (question) view = { type: "answer", id: question.id };
      }
    }
    if (!view) view = { type: "unavailable" };
    const { paragraphs, actions = [], quickReplies = [], quickReplyLabel = "" } = assistantViewMessage(view);
    addAssistantMessage(paragraphs, { actions, quickReplies, quickReplyLabel, persist: false });
    return { type: "assistant", paragraphs, actions, quickReplies, quickReplyLabel, view };
  });
  if (saved) saveAssistantConversation();
  updateAssistantNavigation();
  scrollAssistantToLatest();
}

function syncAssistantAccount() {
  const accountType = readAssistantAccountType();
  if (accountType === assistantAccountType) return false;
  assistantAccountType = accountType;
  restoreAssistantConversation();
  return true;
}

assistantLauncher?.addEventListener("click", () => {
  syncAssistantAccount();
  if (!assistantDialog || assistantDialog.open) return;
  if (!assistantStarted) appendHomePrompt();
  assistantDialog.show();
  sessionStorage.setItem(assistantOpenKey, "true");
  assistantLauncher.setAttribute("aria-expanded", "true");
  scrollAssistantToLatest(true);
});
function closeAssistant({ restoreFocus = true } = {}) {
  finishAssistantTyping(false);
  assistantDialog?.close();
  sessionStorage.removeItem(assistantOpenKey);
  assistantLauncher?.setAttribute("aria-expanded", "false");
  if (restoreFocus) assistantLauncher?.focus({ preventScroll: true });
}

assistantCloseButton?.addEventListener("click", () => closeAssistant());
assistantBackButton?.addEventListener("click", () => {
  finishAssistantTyping(false);
  if (assistantHistory.length <= 1) return;
  assistantHistory.pop();
  updateAssistantNavigation();
  replayAssistantView(assistantHistory[assistantHistory.length - 1]);
});
assistantNewButton?.addEventListener("click", () => {
  finishAssistantTyping(false);
  sessionStorage.removeItem(assistantStorageKey);
  assistantTranscript = [];
  assistantHistory = [{ type: "home" }];
  assistantStarted = false;
  assistantContent?.replaceChildren();
  clearAssistantStatus();
  updateAssistantNavigation();
  appendHomePrompt();
});
assistantHomeButton?.addEventListener("click", () => {
  finishAssistantTyping(false);
  assistantHistory = [{ type: "home" }];
  updateAssistantNavigation();
  appendHomePrompt();
});
assistantDialog?.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  event.preventDefault();
  closeAssistant();
});
assistantDialog?.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeAssistant();
});
assistantContent?.addEventListener("click", (event) => {
  if (syncAssistantAccount()) return;
  if (!(event.target instanceof Element)) return;
  if (assistantTypingRun?.bubble.contains(event.target)) {
    finishAssistantTyping();
    return;
  }
  finishAssistantTyping(false);
  const categoryChoice = event.target.closest("[data-assistant-category]");
  if (categoryChoice) {
    const index = Number(categoryChoice.dataset.assistantCategory);
    if (!Number.isInteger(index) || !assistantCategories[index]) return;
    assistantHistory.push({ type: "category", index });
    addUserMessage(assistantCategories[index].title);
    updateAssistantNavigation();
    appendCategoryPrompt(index);
    return;
  }

  const questionChoice = event.target.closest("[data-assistant-question]");
  if (questionChoice) {
    const id = questionChoice.dataset.assistantQuestion;
    const question = findAssistantQuestion(id);
    if (!isAssistantQuestionAvailable(question) || !assistantAnswers[id]) return;
    assistantHistory.push({ type: "answer", id });
    addUserMessage(question.title);
    updateAssistantNavigation();
    appendQuestionAnswer(id);
    return;
  }

  const mapAction = event.target.closest("[data-assistant-map]");
  if (mapAction) {
    const locationId = mapAction.dataset.location;
    closeAssistant({ restoreFocus: false });
    requestAnimationFrame(() => {
      document.querySelector("#locations-open")?.click();
      if (locationId) {
        Array.from(document.querySelectorAll(".map-marker"))
          .find((marker) => marker.dataset.location === locationId)
          ?.click();
      }
    });
    return;
  }
});

assistantContent?.addEventListener("keydown", (event) => {
  if (!(event.target instanceof Element)) return;
  if (assistantTypingRun && ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(event.key)) {
    assistantTypingRun.manuallyScrolled = true;
  }
  if (!["Enter", " "].includes(event.key) || !event.target.closest("[data-assistant-reveal]")) return;
  event.preventDefault();
  finishAssistantTyping();
});
assistantContent?.addEventListener("wheel", () => {
  if (assistantTypingRun) assistantTypingRun.manuallyScrolled = true;
}, { passive: true });
assistantContent?.addEventListener("touchmove", () => {
  if (assistantTypingRun) assistantTypingRun.manuallyScrolled = true;
}, { passive: true });

restoreAssistantConversation();
window.addEventListener("nl-account-changed", syncAssistantAccount);
window.addEventListener("storage", (event) => {
  if (event.storageArea === sessionStorage && event.key === "nl-current-account") syncAssistantAccount();
});
window.addEventListener("focus", syncAssistantAccount);
window.addEventListener("pageshow", (event) => {
  if (!syncAssistantAccount() && event.persisted) restoreAssistantConversation();
});
}
