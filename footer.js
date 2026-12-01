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
          <span class="locations-card-copy"><strong>Kde nás nájdete?</strong><small>Štyri lokality na interaktívnej mape</small></span>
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
      <p class="footer-data-note">Zobrazené zásielky, prepravy, kontakty a ceny sú ilustračné; sledovanie ani prepravy nie sú pripojené k živému logistickému systému.</p>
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

  const locations = {
    headquarters: {
      name: "Sídlo spoločnosti",
      address: "Senecká cesta 2/A, Ivanka pri Dunaji",
      lat: 48.1890932,
      lon: 17.2262322
    },
    zilina: {
      name: "Sklad Žilina",
      address: "SNP 170, Strečno",
      lat: 49.1849395,
      lon: 18.8545447
    },
    "banska-bystrica": {
      name: "Sklad Banská Bystrica",
      address: "Zvolenská cesta 23",
      lat: 48.7072288,
      lon: 19.1396832
    },
    kosice: {
      name: "Logistické centrum Košice",
      address: "Andreja Kvasa 1678/3",
      lat: 48.675357,
      lon: 21.225941
    }
  };

  const map = document.querySelector("#locations-map");
  const locationsDialog = document.querySelector("#locations-dialog");
  const locationsOpenButton = document.querySelector("#locations-open");
  const locationsCloseButton = locationsDialog?.querySelector(".locations-close-button");
  const tileLayer = map?.querySelector(".map-tiles");
  const locationName = document.querySelector("#location-name");
  const locationAddress = document.querySelector("#location-address");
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
    locationsOpenButton?.focus();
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
