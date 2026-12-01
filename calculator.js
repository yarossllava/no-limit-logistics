const calculatorForm = document.querySelector("#calculator-form");
const calculatorOrderForm = document.querySelector("#shipment-form");
const shipmentDraftKey = "nl-shipment-calculator";
const orderCompletionKey = "nl-order-completion";
const validPackaging = new Set([
  "Paleta",
  "Kartónová krabica",
  "Prepravka / box",
  "Debna",
  "Big bag",
  "Sud / kanister",
  "Bez obalu / voľný náklad",
  "Iné"
]);

function normalizedShipment(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const { origin, destination, pieces, weightKg, lengthCm, widthCm, heightCm, packaging, packagingOther, transport, hazard, roadDistanceKm } = value;
  if (typeof origin !== "string" || !origin.trim() || origin.length > 200 ||
      typeof destination !== "string" || !destination.trim() || destination.length > 200 ||
      !Number.isSafeInteger(pieces) || pieces <= 0 ||
      ![weightKg, lengthCm, widthCm, heightCm].every((number) => Number.isFinite(number) && number > 0) ||
      !validPackaging.has(packaging) ||
      (packaging === "Iné" && (typeof packagingOther !== "string" || !packagingOther.trim() || packagingOther.length > 200)) ||
      !["ltl", "ftl", "unsure"].includes(transport) ||
      !["no", "yes", "unknown"].includes(hazard) ||
      !(roadDistanceKm === null || (Number.isFinite(roadDistanceKm) && roadDistanceKm >= 0))) {
    return null;
  }
  const calculatedVolume = pieces * lengthCm * widthCm * heightCm / 1_000_000;
  if (!Number.isFinite(calculatedVolume) || calculatedVolume <= 0 ||
      !Number.isFinite(value.volumeM3) ||
      Math.abs(value.volumeM3 - calculatedVolume) > Math.max(1, calculatedVolume) * 1e-10) {
    return null;
  }
  return {
    origin: origin.trim(),
    destination: destination.trim(),
    pieces,
    weightKg,
    lengthCm,
    widthCm,
    heightCm,
    volumeM3: calculatedVolume,
    packaging,
    packagingOther: typeof packagingOther === "string" ? packagingOther.trim() : "",
    transport,
    hazard,
    roadDistanceKm
  };
}

function parseStoredObject(key) {
  try {
    const stored = sessionStorage.getItem(key);
    if (!stored) return null;
    const value = JSON.parse(stored);
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

const illustrativeTariffs = {
  ltl: { label: "LTL", base: 30, perKm: 0.6, perM3: 12, perKg: 0.03, minimum: 50 },
  ftl: { label: "FTL", base: 110, perKm: 1.15, perM3: 5, perKg: 0.01, minimum: 180 }
};
const priceFormat = new Intl.NumberFormat("sk-SK", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2
});

function indicativePriceLabel(shipment) {
  if (shipment.hazard !== "no") {
    return "Cena nebezpečného alebo neznámeho nákladu vyžaduje individuálne posúdenie.";
  }
  if (!Number.isFinite(shipment.roadDistanceKm) ||
      !Number.isFinite(shipment.volumeM3) ||
      !Number.isFinite(shipment.weightKg)) {
    return "Orientačnú cenu nemožno vypočítať bez cestnej vzdialenosti.";
  }

  const modes = shipment.transport === "unsure" ? ["ltl", "ftl"] : [shipment.transport];
  if (!modes.every((mode) => Object.prototype.hasOwnProperty.call(illustrativeTariffs, mode))) {
    return "Vyberte preferovaný typ prepravy alebo požiadajte o porovnanie možností.";
  }

  const amounts = modes.map((mode) => {
    const tariff = illustrativeTariffs[mode];
    const calculated = tariff.base +
      shipment.roadDistanceKm * tariff.perKm +
      shipment.volumeM3 * tariff.perM3 +
      shipment.weightKg * tariff.perKg;
    return Math.max(tariff.minimum, calculated);
  });
  if (!amounts.every(Number.isFinite)) {
    return "Orientačnú cenu nemožno vypočítať pre zadaný rozsah údajov.";
  }
  const estimates = modes.map((mode, index) =>
    `${illustrativeTariffs[mode].label}: ${priceFormat.format(amounts[index])}`
  );
  const heading = modes.length > 1 ? "Orientačné ceny podľa ilustračných taríf" : "Orientačná cena podľa ilustračnej tarify";
  return `${heading} (bez DPH a príplatkov): ${estimates.join("; ")}.`;
}

if (calculatorForm) {
  const numberFormat = new Intl.NumberFormat("sk-SK", { maximumFractionDigits: 3 });
  const originInput = document.querySelector("#calculator-origin");
  const destinationInput = document.querySelector("#calculator-destination");
  const routeStatus = document.querySelector("#calculator-route-status");
  const distanceOutput = document.querySelector("#result-distance");
  const packagingSelect = document.querySelector("#calculator-packaging");
  const packagingOtherField = document.querySelector("#calculator-packaging-other-field");
  const packagingOtherInput = document.querySelector("#calculator-packaging-other");
  const warning = document.querySelector("#calculator-warning");
  const sizeWarning = document.querySelector("#calculator-size-warning");
  const message = document.querySelector("#calculator-message");
  const inputStep = document.querySelector("#calculator-input-step");
  const resultStep = document.querySelector("#calculator-result-step");
  const stepOne = document.querySelector("#calculator-step-one");
  const stepTwo = document.querySelector("#calculator-step-two");
  const workspace = document.querySelector(".calculator-workspace");
  const resultHeading = document.querySelector("#calculator-summary-title");
  const editButton = document.querySelector("#calculator-edit");
  const continueButton = document.querySelector("#calculator-continue");
  const cityFields = [
    { input: originInput, list: document.querySelector("#calculator-origin-options"), locations: new Map() },
    { input: destinationInput, list: document.querySelector("#calculator-destination-options"), locations: new Map() }
  ];
  const lookupControllers = new Map();
  const lookupTimers = new Map();
  const draftMessage = document.querySelector("#calculator-draft-message");
  let routeController;
  let routeRequest = 0;
  let roadDistanceKm = null;

  function restoreCalculatorDraft() {
    const draft = parseStoredObject(shipmentDraftKey);
    if (!draft) return;
    const stringFields = {
      "#calculator-origin": "origin",
      "#calculator-destination": "destination",
      "#calculator-pieces": "pieces",
      "#calculator-weight": "weightKg",
      "#calculator-length": "lengthCm",
      "#calculator-width": "widthCm",
      "#calculator-height": "heightCm",
      "#calculator-packaging-other": "packagingOther"
    };
    Object.entries(stringFields).forEach(([selector, key]) => {
      const value = draft[key];
      if (typeof value === "string" || typeof value === "number") {
        document.querySelector(selector).value = String(value).slice(0, 200);
      }
    });
    if (validPackaging.has(draft.packaging)) packagingSelect.value = draft.packaging;
    const isOther = packagingSelect.value === "Iné";
    packagingOtherField.hidden = !isOther;
    packagingOtherInput.required = isOther;
    if (["ltl", "ftl", "unsure"].includes(draft.transport)) {
      document.querySelector("#calculator-transport").value = draft.transport;
    }
    if (["no", "yes", "unknown"].includes(draft.hazard)) {
      document.querySelector("#calculator-hazard").value = draft.hazard;
    }
    cityFields.forEach((field) => {
      const saved = draft.selectedCities?.[field.input.id];
      if (saved && saved.name === field.input.value.trim() &&
          Number.isFinite(saved.latitude) && saved.latitude >= -90 && saved.latitude <= 90 &&
          Number.isFinite(saved.longitude) && saved.longitude >= -180 && saved.longitude <= 180) {
        field.selected = {
          name: saved.name,
          latitude: saved.latitude,
          longitude: saved.longitude
        };
        field.locations.set(saved.name, field.selected);
      }
    });
    roadDistanceKm = cityFields.every((field) => field.selected) &&
      Number.isFinite(draft.roadDistanceKm) && draft.roadDistanceKm >= 0
      ? draft.roadDistanceKm
      : null;
    if (roadDistanceKm === null) {
      routeStatus.textContent = "Údaje sú zachované. Orientačná cestná vzdialenosť nie je dostupná.";
    } else {
      routeStatus.textContent = "Zachovaný orientačný výsledok cestnej vzdialenosti.";
    }
    updateSummary();
  }

  function saveCalculatorDraft() {
    const selectedCities = Object.fromEntries(cityFields.map((field) => [
      field.input.id,
      field.selected
        ? { name: field.selected.name, latitude: field.selected.latitude, longitude: field.selected.longitude }
        : null
    ]));
    const draft = {
      origin: originInput.value,
      destination: destinationInput.value,
      pieces: document.querySelector("#calculator-pieces").value,
      weightKg: document.querySelector("#calculator-weight").value,
      lengthCm: document.querySelector("#calculator-length").value,
      widthCm: document.querySelector("#calculator-width").value,
      heightCm: document.querySelector("#calculator-height").value,
      packaging: packagingSelect.value,
      packagingOther: packagingOtherInput.value,
      transport: document.querySelector("#calculator-transport").value,
      hazard: document.querySelector("#calculator-hazard").value,
      roadDistanceKm,
      selectedCities
    };
    try {
      sessionStorage.setItem(shipmentDraftKey, JSON.stringify(draft));
      draftMessage.textContent = "";
    } catch {
      draftMessage.textContent = "Údaje sa nepodarilo dočasne zachovať v tejto karte. Pred obnovením stránky ich skopírujte.";
    }
  }

  function positiveNumber(id) {
    const input = document.querySelector(id);
    const value = Number(input.value);
    return input.value !== "" && input.validity.valid && Number.isFinite(value) && value > 0
      ? value
      : null;
  }

  function calculateVolume(pieces, length, width, height) {
    const volume = pieces * length * width * height / 1_000_000;
    return Number.isFinite(volume) && volume > 0 ? volume : null;
  }

  function formatNumber(value) {
    return numberFormat.format(value);
  }

  function transportLabel(value) {
    return {
      ltl: "Zberná preprava (LTL) – preferencia, dostupnosť na potvrdenie",
      ftl: "Celovozová preprava (FTL) – preferencia, dostupnosť na potvrdenie",
      unsure: "Neviem, poraďte mi"
    }[value] || "—";
  }

  function hazardLabel(value) {
    return {
      no: "Nie, nejde o nebezpečný náklad",
      yes: "Áno – vyžaduje individuálne posúdenie",
      unknown: "Nie je známe – vyžaduje preverenie"
    }[value] || "—";
  }

  function updateSummary() {
    const pieces = positiveNumber("#calculator-pieces");
    const weight = positiveNumber("#calculator-weight");
    const length = positiveNumber("#calculator-length");
    const width = positiveNumber("#calculator-width");
    const height = positiveNumber("#calculator-height");
    const volume = pieces && length && width && height
      ? calculateVolume(pieces, length, width, height)
      : null;
    const packaging = packagingSelect.value;
    const packagingLabel = packaging === "Iné" && packagingOtherInput.value.trim()
      ? `Iné – ${packagingOtherInput.value.trim()}`
      : packaging || "—";
    const mode = document.querySelector("#calculator-transport").value;
    const hazard = document.querySelector("#calculator-hazard").value;

    document.querySelector("#result-origin").textContent = originInput.value.trim() || "—";
    document.querySelector("#result-destination").textContent = destinationInput.value.trim() || "—";
    document.querySelector("#result-pieces").textContent = pieces ? formatNumber(pieces) : "—";
    document.querySelector("#result-weight").textContent = weight ? `${formatNumber(weight)} kg` : "—";
    document.querySelector("#result-dimensions").textContent = length && width && height
      ? `${formatNumber(length)} × ${formatNumber(width)} × ${formatNumber(height)} cm`
      : "—";
    document.querySelector("#result-volume").textContent = volume ? `${formatNumber(volume)} m³` : "—";
    document.querySelector("#result-packaging").textContent = packagingLabel;
    document.querySelector("#result-transport").textContent = transportLabel(mode);
    document.querySelector("#result-hazard").textContent = hazardLabel(hazard);
    distanceOutput.textContent = roadDistanceKm === null
      ? "Zatiaľ nedostupná"
      : `${formatNumber(roadDistanceKm)} km (orientačne)`;
    document.querySelector("#result-price").textContent = indicativePriceLabel({
      transport: mode,
      hazard,
      roadDistanceKm,
      volumeM3: volume,
      weightKg: weight
    });

    const warnings = [];
    if (hazard === "yes" || hazard === "unknown") {
      warnings.push("Nebezpečný alebo neznámy náklad nie je touto kalkulačkou schválený na prepravu a vyžaduje individuálne posúdenie.");
    }
    if (packaging === "Bez obalu / voľný náklad" || packaging === "Iné") {
      warnings.push("Tento typ balenia alebo voľný náklad vyžaduje individuálne posúdenie pred potvrdením prepravy.");
    }
    warning.hidden = warnings.length === 0;
    warning.textContent = warnings.join(" ");

    const unusuallyLarge = (weight !== null && weight >= 10_000) ||
      [length, width, height].some((dimension) => dimension !== null && dimension >= 1_000) ||
      (volume !== null && volume >= 100);
    sizeWarning.hidden = !unusuallyLarge;
  }

  async function searchCities(field, query) {
    lookupControllers.get(field.input)?.abort();
    const controller = new AbortController();
    lookupControllers.set(field.input, controller);
    field.locations.clear();
    field.list.replaceChildren();

    const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
    url.search = new URLSearchParams({
      name: query,
      count: "5",
      language: "sk",
      format: "json"
    }).toString();

    try {
      const response = await fetch(url, { signal: controller.signal, headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(`Geokódovanie vrátilo HTTP ${response.status}.`);
      const data = await response.json();
      const results = Array.isArray(data.results) ? data.results : [];
      results.forEach((result) => {
        if (!Number.isFinite(result.latitude) || !Number.isFinite(result.longitude) || !result.name) return;
        const label = [result.name, result.admin1, result.country].filter(Boolean).join(", ");
        const option = document.createElement("option");
        option.value = label;
        field.list.append(option);
        field.locations.set(label, {
          name: label,
          latitude: result.latitude,
          longitude: result.longitude
        });
      });

      if (field.locations.size) {
        routeStatus.textContent = `Vyberte mesto z návrhov pre pole ${field.input.labels[0].textContent}.`;
      } else {
        routeStatus.textContent = "Pre zadaný názov sa mesto nenašlo. Skúste presnejší názov.";
      }
    } catch (error) {
      if (error.name === "AbortError") return;
      routeStatus.textContent = "Návrhy miest sa nepodarilo načítať. Mesto môžete zadať aj ručne; vzdialenosť nebude dostupná.";
    }
  }

  function updateSelectedCity(field) {
    const selected = field.locations.get(field.input.value.trim());
    if (!selected) {
      field.selected = undefined;
      lookupControllers.get(field.input)?.abort();
      field.locations.clear();
      field.list.replaceChildren();
      routeController?.abort();
      routeController = undefined;
      routeRequest += 1;
      roadDistanceKm = null;
      if (field.input.value.trim().length >= 2) {
        routeStatus.textContent = "Vyberte mesto z návrhov alebo pokračujte bez výpočtu vzdialenosti.";
      } else {
        routeStatus.textContent = "Zadajte mestá a vyberte ich z návrhov pre orientačnú vzdialenosť.";
      }
      updateSummary();
      saveCalculatorDraft();
      return;
    }
    field.selected = selected;
    updateSummary();
    saveCalculatorDraft();
    updateRoadDistance();
  }

  cityFields.forEach((field) => {
    field.input.addEventListener("input", () => {
      updateSelectedCity(field);
      clearTimeout(lookupTimers.get(field.input));
      const query = field.input.value.trim();
      if (field.locations.has(query) || query.length < 2) return;
      lookupTimers.set(field.input, setTimeout(() => searchCities(field, query), 350));
    });
    field.input.addEventListener("change", () => updateSelectedCity(field));
  });

  async function updateRoadDistance() {
    const [origin, destination] = cityFields.map((field) => field.selected);
    routeController?.abort();
    routeController = undefined;
    roadDistanceKm = null;
    updateSummary();
    if (!origin || !destination) {
      saveCalculatorDraft();
      return;
    }

    const requestId = ++routeRequest;
    const controller = new AbortController();
    routeController = controller;
    routeStatus.textContent = "Počítam orientačnú cestnú vzdialenosť…";
    distanceOutput.textContent = "Počítavam…";
    const coordinates = `${origin.longitude},${origin.latitude};${destination.longitude},${destination.latitude}`;
    const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=false`;

    try {
      const response = await fetch(url, { signal: controller.signal, headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(`Trasovacia služba vrátila HTTP ${response.status}.`);
      const result = await response.json();
      const distance = result.code === "Ok" ? result.routes?.[0]?.distance : null;
      if (!Number.isFinite(distance) || distance < 0) {
        throw new Error("Pre zadané mestá sa nepodarilo zostaviť cestnú trasu.");
      }
      if (requestId !== routeRequest) return;
      roadDistanceKm = distance / 1000;
      routeStatus.textContent = "Orientačná trasa je vypočítaná podľa cestnej siete; bez údajov o aktuálnej doprave.";
    } catch (error) {
      if (error.name === "AbortError") return;
      if (requestId !== routeRequest) return;
      roadDistanceKm = null;
      routeStatus.textContent = "Cestnú vzdialenosť sa nepodarilo spoľahlivo určiť; kilometre preto neuvádzame.";
    }
    updateSummary();
    saveCalculatorDraft();
  }

  packagingSelect.addEventListener("change", () => {
    const other = packagingSelect.value === "Iné";
    packagingOtherField.hidden = !other;
    packagingOtherInput.required = other;
    if (!other) packagingOtherInput.value = "";
    updateSummary();
    saveCalculatorDraft();
  });

  calculatorForm.addEventListener("input", () => {
    updateSummary();
    saveCalculatorDraft();
  });
  calculatorForm.addEventListener("change", () => {
    updateSummary();
    saveCalculatorDraft();
  });
  restoreCalculatorDraft();
  updateSummary();
  saveCalculatorDraft();

  const fieldsToValidate = [
    { selector: "#calculator-origin", error: "#calculator-origin-error", kind: "text" },
    { selector: "#calculator-destination", error: "#calculator-destination-error", kind: "text" },
    { selector: "#calculator-pieces", error: "#calculator-pieces-error", kind: "pieces" },
    { selector: "#calculator-weight", error: "#calculator-weight-error", kind: "number" },
    { selector: "#calculator-length", error: "#calculator-length-error", kind: "number" },
    { selector: "#calculator-width", error: "#calculator-width-error", kind: "number" },
    { selector: "#calculator-height", error: "#calculator-height-error", kind: "number" },
    { selector: "#calculator-packaging", error: "#calculator-packaging-error", kind: "text" },
    { selector: "#calculator-transport", error: "#calculator-transport-error", kind: "text" },
    { selector: "#calculator-hazard", error: "#calculator-hazard-error", kind: "text" }
  ];

  function clearValidationErrors() {
    fieldsToValidate.forEach(({ selector, error }) => {
      document.querySelector(selector).removeAttribute("aria-invalid");
      document.querySelector(error).textContent = "";
    });
    packagingOtherInput.removeAttribute("aria-invalid");
    document.querySelector("#calculator-packaging-other-error").textContent = "";
  }

  function setFieldError(selector, errorSelector, text) {
    const input = document.querySelector(selector);
    input.setAttribute("aria-invalid", "true");
    document.querySelector(errorSelector).textContent = text;
  }

  function validateCalculator() {
    clearValidationErrors();
    let firstInvalid;

    fieldsToValidate.forEach(({ selector, error, kind }) => {
      const input = document.querySelector(selector);
      const value = input.value.trim();
      let errorText = "";

      if (!value) {
        errorText = kind === "text"
          ? "Vyplňte toto povinné pole."
          : input.validity.badInput
            ? "Zadajte platné konečné číslo."
            : "Zadajte kladnú hodnotu.";
      } else if (kind !== "text") {
        const numericValue = Number(value);
        if (!Number.isFinite(numericValue) || numericValue <= 0) {
          errorText = "Zadajte konečné číslo väčšie ako nula.";
        } else if (kind === "pieces" && !Number.isSafeInteger(numericValue)) {
          errorText = "Počet kusov musí byť presne reprezentovateľné celé číslo.";
        } else if (!input.validity.valid) {
          errorText = "Skontrolujte platnosť zadanej hodnoty.";
        }
      }

      if (errorText) {
        setFieldError(selector, error, errorText);
        firstInvalid ||= input;
      }
    });

    if (packagingSelect.value === "Iné" && !packagingOtherInput.value.trim()) {
      setFieldError(
        "#calculator-packaging-other",
        "#calculator-packaging-other-error",
        "Špecifikujte balenie."
      );
      firstInvalid ||= packagingOtherInput;
    }

    const pieces = positiveNumber("#calculator-pieces");
    const weight = positiveNumber("#calculator-weight");
    const length = positiveNumber("#calculator-length");
    const width = positiveNumber("#calculator-width");
    const height = positiveNumber("#calculator-height");
    const volume = pieces && length && width && height
      ? calculateVolume(pieces, length, width, height)
      : null;

    if (pieces && length && width && height && volume === null) {
      const volumeError = "Kombinácia rozmerov a počtu kusov je mimo rozsahu platného výpočtu objemu.";
      ["#calculator-pieces", "#calculator-length", "#calculator-width", "#calculator-height"].forEach((selector) => {
        const input = document.querySelector(selector);
        const error = `${selector}-error`;
        setFieldError(selector, error, volumeError);
        firstInvalid ||= input;
      });
    }

    if (firstInvalid || !Number.isSafeInteger(pieces) || !weight || !length || !width || !height || volume === null) {
      firstInvalid?.focus();
      return null;
    }

    return {
      origin: originInput.value.trim(),
      destination: destinationInput.value.trim(),
      pieces,
      weightKg: weight,
      lengthCm: length,
      widthCm: width,
      heightCm: height,
      volumeM3: volume,
      packaging: packagingSelect.value,
      packagingOther: packagingOtherInput.value.trim(),
      transport: document.querySelector("#calculator-transport").value,
      hazard: document.querySelector("#calculator-hazard").value,
      roadDistanceKm
    };
  }

  function showStep(step) {
    const showingResult = step === 2;
    inputStep.hidden = showingResult;
    resultStep.hidden = !showingResult;
    stepOne.classList.toggle("is-current", !showingResult);
    stepTwo.classList.toggle("is-current", showingResult);
    if (showingResult) {
      stepOne.removeAttribute("aria-current");
      stepTwo.setAttribute("aria-current", "step");
    } else {
      stepTwo.removeAttribute("aria-current");
      stepOne.setAttribute("aria-current", "step");
    }
    message.textContent = "";
    const panel = showingResult ? resultStep : inputStep;
    panel.classList.remove("is-entering");
    void panel.offsetWidth;
    panel.classList.add("is-entering");

    const heading = showingResult ? resultHeading : document.querySelector("#calculator-fields-title");
    heading.focus({ preventScroll: true });
    workspace.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  }

  calculatorForm.addEventListener("input", (event) => {
    clearValidationErrors();
  });
  calculatorForm.addEventListener("change", clearValidationErrors);

  calculatorForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateCalculator()) return;
    updateSummary();
    showStep(2);
  });

  editButton.addEventListener("click", () => showStep(1));

  continueButton.addEventListener("click", () => {
    const shipment = validateCalculator();
    if (!shipment) {
      showStep(1);
      return;
    }
    shipment.selectedCities = Object.fromEntries(cityFields.map((field) => [
      field.input.id,
      field.selected
        ? { name: field.selected.name, latitude: field.selected.latitude, longitude: field.selected.longitude }
        : null
    ]));

    try {
      sessionStorage.setItem(shipmentDraftKey, JSON.stringify(shipment));
      window.location.href = "sluzby.html?fromCalculator=1#shipment-form";
    } catch {
      message.textContent = "Údaje sa nepodarilo pripraviť na prenos do objednávky. Skúste to znova.";
    }
  });
}

if (calculatorOrderForm) {
  const summary = document.querySelector("#calculator-order-summary");
  const formMessage = document.querySelector("#shipment-message");
  const isCalculatorFlow = new URLSearchParams(window.location.search).get("fromCalculator") === "1";
  const completionFields = {
    type: document.querySelector("#shipment-type"),
    loadingPlace: document.querySelector("#loading-place"),
    loadingTime: document.querySelector("#loading-time"),
    deliveryPlace: document.querySelector("#delivery-place"),
    deliveryTime: document.querySelector("#delivery-time"),
    pieces: document.querySelector("#pieces")
  };
  const numberFormat = new Intl.NumberFormat("sk-SK", { maximumFractionDigits: 3 });
  let shipment;

  function restoreCompletionDraft() {
    const draft = parseStoredObject(orderCompletionKey);
    if (!draft) return;
    if (isCalculatorFlow &&
        (!shipment || draft.loadingPlace !== shipment.origin ||
          draft.deliveryPlace !== shipment.destination ||
          draft.pieces !== String(shipment.pieces))) {
      return;
    }
    Object.entries(completionFields).forEach(([key, input]) => {
      if (typeof draft[key] === "string" && draft[key].length <= 200) {
        input.value = draft[key];
      }
    });
  }

  function saveCompletionDraft() {
    const draft = Object.fromEntries(Object.entries(completionFields).map(([key, input]) => [
      key,
      input.value.slice(0, 200)
    ]));
    try {
      sessionStorage.setItem(orderCompletionKey, JSON.stringify(draft));
    } catch {
      formMessage.textContent = "Doplnené údaje sa nepodarilo dočasne zachovať v tejto karte.";
      formMessage.classList.remove("is-success");
    }
  }

  if (isCalculatorFlow) {
    shipment = normalizedShipment(parseStoredObject(shipmentDraftKey));
  }
  restoreCompletionDraft();

  if (isCalculatorFlow) {
    if (!shipment) {
      formMessage.textContent = "Prenesené parametre sa nepodarilo overiť. Vyplňte objednávku ručne alebo sa vráťte do kalkulačky.";
      formMessage.classList.remove("is-success");
    } else {
      const dimensions = `${shipment.lengthCm} × ${shipment.widthCm} × ${shipment.heightCm} cm`;
      const packaging = shipment.packaging === "Iné"
        ? `Iné – ${shipment.packagingOther}`
        : shipment.packaging;
      const transport = {
        ltl: "Zberná preprava (LTL) – preferencia, dostupnosť na potvrdenie",
        ftl: "Celovozová preprava (FTL) – preferencia, dostupnosť na potvrdenie",
        unsure: "Neviem, poraďte mi"
      }[shipment.transport];
      const hazard = {
        no: "Nie, nejde o nebezpečný náklad",
        yes: "Áno – vyžaduje individuálne posúdenie",
        unknown: "Nie je známe – vyžaduje preverenie"
      }[shipment.hazard];
      const distance = shipment.roadDistanceKm === null
        ? "Údaj nie je k dispozícii"
        : `${numberFormat.format(shipment.roadDistanceKm)} km (orientačne)`;
      const price = indicativePriceLabel(shipment);
      const summaryValues = {
        origin: shipment.origin,
        destination: shipment.destination,
        pieces: String(shipment.pieces),
        weight: `${numberFormat.format(shipment.weightKg)} kg`,
        volume: `${numberFormat.format(shipment.volumeM3)} m³`,
        dimensions,
        packaging,
        transport,
        distance,
        price,
        hazard
      };

      Object.entries(summaryValues).forEach(([key, value]) => {
        summary.querySelector(`[data-order-summary="${key}"]`).textContent = value;
      });

      const assessment = summary.querySelector('[data-order-summary="assessment"]');
      const assessments = [];
      if (shipment.hazard !== "no") {
        assessments.push("Nebezpečný alebo neznámy náklad vyžaduje individuálne posúdenie; kalkulačka ho neschvaľuje na prepravu.");
      }
      if (shipment.packaging === "Bez obalu / voľný náklad" || shipment.packaging === "Iné") {
        assessments.push("Zvolený typ balenia vyžaduje individuálne posúdenie.");
      }
      assessment.hidden = assessments.length === 0;
      assessment.textContent = assessments.join(" ");

      const hiddenValues = {
        "#calculator-order-origin": shipment.origin,
        "#calculator-order-destination": shipment.destination,
        "#calculator-order-weight": String(shipment.weightKg),
        "#calculator-order-volume": String(shipment.volumeM3),
        "#calculator-order-dimensions": dimensions,
        "#calculator-order-packaging": shipment.packaging,
        "#calculator-order-packaging-other": shipment.packagingOther,
        "#calculator-order-transport": transport,
        "#calculator-order-distance": shipment.roadDistanceKm === null ? "" : String(shipment.roadDistanceKm),
        "#calculator-order-price": price,
        "#calculator-order-hazard": hazard
      };
      Object.entries(hiddenValues).forEach(([selector, value]) => {
        document.querySelector(selector).value = value;
      });

      completionFields.loadingPlace.value = shipment.origin;
      completionFields.deliveryPlace.value = shipment.destination;
      completionFields.pieces.value = String(shipment.pieces);
      document.querySelectorAll(".shipment-prefilled-field").forEach((field) => {
        field.hidden = true;
      });
      calculatorOrderForm.dataset.calculatorPrefilled = "true";
      summary.hidden = false;
      document.querySelector("#order-step-indicator").hidden = false;
      document.querySelector("#calculator-order-summary-title").focus({ preventScroll: true });
    }
  }

  calculatorOrderForm.addEventListener("input", saveCompletionDraft);
  calculatorOrderForm.addEventListener("change", saveCompletionDraft);
}
