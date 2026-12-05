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
      "1. V sekcii „Sledovanie zásielky“ zadajte číslo do poľa „Číslo zásielky“. 2. Stlačte „Sledovať“.",
      "Ak sa záznam nezobrazí, porovnajte číslo s potvrdením od odosielateľa alebo kontaktujte podporu."
    ],
    actions: [{ label: "Otvoriť sledovanie zásielky", href: "index.html#tracking-form" }],
    followUps: ["parcel-eta", "parcel-issue"]
  },
  "parcel-eta": {
    paragraphs: [
      "1. V sekcii „Sledovanie zásielky“ zadajte „Číslo zásielky“ a stlačte „Sledovať“. 2. Vo výsledku skontrolujte „Predpokladané doručenie“ alebo „Aktualizovaný termín doručenia“. Pri osobnom odbere si pozrite čas pripravenia.",
      "Termín sa zobrazí iba vtedy, ak ho obsahuje záznam. Pri chýbajúcom alebo neaktuálnom termíne kontaktujte uvedenú pobočku."
    ],
    actions: [{ label: "Skontrolovať zásielku", href: "index.html#tracking-form" }],
    followUps: ["parcel-location", "parcel-issue"]
  },
  "delivery-change": {
    paragraphs: [
      "1. V „Sledovanie zásielky“ zadajte číslo a stlačte „Sledovať“. 2. Pri stave „Prijatá“ alebo „V preprave“ stlačte „Upraviť doručenie“. 3. Upravte dostupné údaje a stlačte „Uložiť zmeny“.",
      "Ak tlačidlo chýba, stav zásielky úpravu nepovoľuje. Zmenu si potvrďte s dopravcom alebo pobočkou."
    ],
    actions: [{ label: "Otvoriť sledovanie zásielky", href: "index.html#tracking-form" }],
    followUps: ["delivery-blocked", "parcel-issue"]
  },
  "delivery-blocked": {
    paragraphs: [
      "1. V „Sledovanie zásielky“ zadajte číslo a stlačte „Sledovať“. 2. Skontrolujte stav. Tlačidlo „Upraviť doručenie“ je dostupné pri stavoch „Prijatá“ a „V preprave“.",
      "Pri stavoch „V doručovaní“ a „Doručená“ zmena nie je dostupná. Kontaktujte pobočku z detailu alebo podporu a uveďte číslo zásielky."
    ],
    actions: [{ label: "Pozrieť stav zásielky", href: "index.html#tracking-form" }],
    followUps: ["delivery-change", "support"]
  },
  "parcel-issue": {
    paragraphs: [
      "1. Vyhľadajte zásielku cez „Číslo zásielky“ a „Sledovať“. 2. Pri meškaní skontrolujte posledný stav a aktualizovaný termín. Ak sa nenašla, porovnajte číslo s potvrdením od odosielateľa.",
      "Ak problém trvá, kontaktujte odosielateľa alebo pobočku pri zásielke; podpore uveďte číslo zásielky a stručný opis problému."
    ],
    actions: [
      { label: "Otvoriť sledovanie zásielky", href: "index.html#tracking-form" },
      { label: "Napísať na podporu", href: "mailto:nolimit.logistics.project@gmail.com" }
    ],
    followUps: ["parcel-location", "parcel-eta", "support"]
  },
  "personal-pickup": {
    paragraphs: [
      "1. V „Sledovanie zásielky“ vyhľadajte svoju zásielku. 2. V detaile skontrolujte výdajný sklad, adresu, otváracie hodiny a pokyny na prevzatie. 3. Mapu otvoríte tlačidlom „Otvoriť mapu výdajného skladu“.",
      "Ak sa údaje nezobrazia, overte číslo zásielky alebo kontaktujte podporu."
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
      "1. Otvorte „Kalkulačka prepravy“. 2. Vyplňte „Mesto nakládky“, „Mesto vykládky“ a parametre zásielky; pre vzdialenosť vyberte adresy z návrhov. 3. Stlačte „Vypočítať prepravu“.",
      "Výsledok je orientačný, podľa ilustračných sadzieb, bez DPH a príplatkov. Pri nebezpečnom alebo neznámom náklade výpočet nestačí; vyžiadajte si individuálne nacenenie."
    ],
    actions: [{ label: "Otvoriť kalkulačku", href: "kalkulacka.html#calculator-form" }],
    followUps: ["book-transport", "ltl-ftl"]
  },
  "book-transport": {
    paragraphs: [
      "1. Na „Služby a preprava“ otvorte „Objednať prepravu“. 2. Vyplňte „Typ zásielky“, adresy a časy nakládky/vykládky, počet kusov, hmotnosť, rozmery, „Typ prepravy“ a „Kontaktný e-mail“. 3. Stlačte „Odoslať“; názov firmy je voliteľný.",
      "Počet kusov musí byť kladné celé číslo a vykládka nesmie predchádzať nakládke. Pokračovanie z kalkulačky predvyplní parametre zásielky. Ak formulár hlási chybu, skontrolujte povinné polia a časy; odoslanie je dopyt, nie potvrdená preprava."
    ],
    actions: [{ label: "Otvoriť objednávkový formulár", href: "sluzby.html#objednanie-prepravy" }],
    followUps: ["price-estimate", "destinations", "ltl-ftl"]
  },
  destinations: {
    paragraphs: [
      "1. Pred vyplnením objednávky si overte, či je vaša trasa obsluhovaná. 2. Pri otázke podpore uveďte presné miesto nakládky aj vykládky.",
      "Web neobsahuje úplný potvrdený zoznam krajín. Návrh adresy v európskom vyhľadávaní neznamená dostupnú prepravnú službu; pred odoslaním dopytu si trasu potvrďte."
    ],
    actions: [
      { label: "Otvoriť objednávkový formulár", href: "sluzby.html#objednanie-prepravy" },
      { label: "Kontaktovať podporu", href: "mailto:nolimit.logistics.project@gmail.com" }
    ],
    followUps: ["book-transport", "price-estimate"]
  },
  "ltl-ftl": {
    paragraphs: [
      "1. V poli „Typ prepravy“ vyberte „Zberná preprava (LTL)“, ak sa náklad delí o vozidlo s ďalšími zásielkami. 2. Vyberte „Celovozová preprava (FTL)“, ak má vozidlo slúžiť jednej preprave.",
      "Výber je iba preferencia, nie potvrdenie dostupnosti ani rezervácia. Ak si nie ste istí, zvoľte „Neviem, poraďte mi“ a odošlite dopyt."
    ],
    actions: [{ label: "Vybrať preferenciu v objednávke", href: "sluzby.html#objednanie-prepravy" }],
    followUps: ["price-estimate", "book-transport"]
  },
  "zone-for-whom": {
    paragraphs: [
      "Osobný účet ponúka prehľad priradených zásielok, históriu, adresy a upozornenia. Firemný účet poskytuje objednávky, prepravy a podľa využívaných služieb aj sklad a vratky.",
      "Pri registrácii si vyberte typ účtu. Sledovanie zásielky aj objednanie prepravy zostávajú dostupné bez registrácie."
    ],
    actions: [{ label: "Otvoriť Môj No Limit", href: "moje-no-limit.html" }],
    followUps: ["sign-in", "register"]
  },
  "sign-in": {
    paragraphs: [
      "1. Otvorte „Môj No Limit“. 2. Zadajte prihlasovacie údaje. 3. Stlačte „Prihlásiť sa“. Podľa typu účtu sa otvorí osobná alebo firemná zóna.",
      "Ak účet ešte nemáte, môžete si ho vytvoriť cez registráciu."
    ],
    actions: [{ label: "Otvoriť prihlásenie", href: "moje-no-limit.html" }],
    followUps: ["zone-for-whom", "register"]
  },
  register: {
    paragraphs: [
      "1. Otvorte registráciu. 2. Vyberte osobný alebo firemný účet. 3. Vyplňte požadované údaje a potvrďte registráciu.",
      "Po vytvorení účtu pokračujte na prihlasovaciu stránku."
    ],
    actions: [{ label: "Otvoriť registráciu", href: "registracia.html" }],
    followUps: ["zone-for-whom", "sign-in"]
  },
  "my-shipments": {
    paragraphs: ["V osobnom účte otvorte „Moje zásielky“. Nájdete tam priradené zásielky, ich stav, polohu a dostupný termín. Z detailu môžete podľa stavu upraviť doručenie alebo pozrieť informácie o osobnom odbere."],
    actions: [{ label: "Otvoriť moje zásielky", href: "osobny-ucet.html#moje-zasielky" }],
    followUps: ["shipment-history", "notifications", "delivery-change"]
  },
  "shipment-history": {
    paragraphs: ["V osobnom účte otvorte „História“. Nájdete tam doručené a prevzaté zásielky aj odkazy na ich detail."],
    actions: [{ label: "Otvoriť históriu", href: "osobny-ucet.html#historia" }],
    followUps: ["my-shipments", "addresses"]
  },
  addresses: {
    paragraphs: ["V osobnom účte otvorte „Moje adresy“. Môžete pridať, upraviť alebo odstrániť adresu a nastaviť predvolenú adresu, spôsob doručenia, preferovaný čas a odberné miesto. Preferovaný čas nie je garantovaný."],
    actions: [{ label: "Otvoriť moje adresy", href: "osobny-ucet.html#moje-adresy" }],
    followUps: ["personal-profile", "my-shipments"]
  },
  notifications: {
    paragraphs: ["V časti „Moje zásielky“ otvorte tlačidlo „Upozornenia“. Nájdete tam správy súvisiace so zásielkami a môžete ich označiť ako prečítané."],
    actions: [{ label: "Otvoriť moje zásielky", href: "osobny-ucet.html#moje-zasielky" }],
    followUps: ["my-shipments", "shipment-history"]
  },
  "personal-profile": {
    paragraphs: ["V osobnom účte otvorte „Môj účet“, upravte osobné alebo kontaktné údaje a stlačte „Uložiť údaje“."],
    actions: [{ label: "Otvoriť môj účet", href: "osobny-ucet.html#moj-ucet" }],
    followUps: ["addresses", "my-shipments"]
  },
  orders: {
    paragraphs: [
      "1. Vo firemnej zóne otvorte „Objednávky“. 2. Vyhľadajte číslo alebo zvoľte filter stavu. 3. Kliknite na „Označený problém“, ak chcete zobraziť príčinu a odporúčaný postup."
    ],
    actions: [{ label: "Otvoriť objednávky", href: "objednavky.html" }],
    followUps: ["stock", "returns", "transports"]
  },
  stock: {
    paragraphs: [
      "1. Vo firemnej zóne otvorte „Sklad“ — nadpis stránky je „Moje skladové zásoby“. 2. Vyhľadajte názov alebo kód, prípadne vo filtri „Filtrovať zásoby“ zvoľte „Nízke zásoby“.",
      "Zásoby predstavujú tovar vašej firmy a zobrazujú sa pri aktívnej skladovacej službe."
    ],
    actions: [{ label: "Otvoriť skladové zásoby", href: "sklad.html" }],
    followUps: ["minimum-stock", "orders", "transports"]
  },
  "minimum-stock": {
    paragraphs: [
      "1. V sekcii „Sklad“ skontrolujte pri položke „Minimálny limit“. 2. Ak zásoba klesne pod túto hranicu, položka sa označí ako nízka a nájdete ju cez „Filtrovať zásoby“ → „Nízke zásoby“.",
      "Limit je upozornenie, nie automatické doobjednanie ani doplnenie tovaru. Ak položku nevidíte, skontrolujte filter a aktívnu skladovaciu službu."
    ],
    actions: [{ label: "Otvoriť skladové zásoby", href: "sklad.html" }],
    followUps: ["stock", "orders"]
  },
  returns: {
    paragraphs: [
      "1. Vo firemnej zóne otvorte „Vratky“. 2. Skontrolujte číslo vratky, súvisiacu objednávku a stav spracovania.",
      "„Vratky“ je prehľad, nie formulár na založenie vratky. Ak záznam chýba, overte objednávku v sekcii „Objednávky“ a kontaktujte podporu."
    ],
    actions: [{ label: "Otvoriť vratky", href: "vratky.html" }],
    followUps: ["orders", "transports", "support"]
  },
  transports: {
    paragraphs: ["Vo firemnej zóne otvorte „Prepravy“. Pri každej preprave nájdete dostupný stav, polohu, termín a kontakt."],
    actions: [{ label: "Otvoriť prepravy", href: "prepravy.html" }],
    followUps: ["orders", "book-transport", "support"]
  },
  "business-profile": {
    paragraphs: ["Vo firemnej zóne otvorte „Účet“, upravte firemné a kontaktné údaje a uložte zmeny. Názov firmy a e-mail sa predvyplnia pri objednávaní prepravy."],
    actions: [{ label: "Otvoriť firemný účet", href: "ucet.html" }],
    followUps: ["orders", "transports"]
  },
  "warehouse-map": {
    paragraphs: [
      "1. V pätičke stlačte kartu „Kde nás nájdete?“. 2. V modálnom okne vyberte značku lokality. Adresy: sídlo — Senecká cesta 2/A, Ivanka pri Dunaji; Sklad Žilina — SNP 170, Strečno; Sklad Banská Bystrica — Zvolenská cesta 23; Logistické centrum Košice — Andreja Kvasa 1678/3.",
      "Ak mapa nie je otvorená, povoľte jej okno tlačidlom v pätičke; pri osobnom odbere použite „Otvoriť mapu výdajného skladu“ v detaile zásielky. Adresy a značky sa zobrazia po výbere lokality."
    ],
    actions: [{ label: "Otvoriť interaktívnu mapu", type: "map" }],
    followUps: ["support", "personal-pickup"]
  },
  support: {
    paragraphs: [
      "1. V pätičke nájdite sekciu „Telefón“ alebo „E-mail“ a kliknite na číslo alebo adresu. 2. Pri zásielke či objednávke uveďte číslo a stručný opis problému. Zverejnené hodiny sú utorok – piatok 11:00–19:00 a sobota 09:00–15:00; nedeľa a pondelok sú zatvorené.",
      "Ak potrebujete pomoc so zásielkou, priložte jej číslo; pri preprave uveďte trasu nakládky a vykládky."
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
        ? [...answer.paragraphs, "Priradené zásielky nájdete aj v osobnom účte v časti „Moje zásielky“."]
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
