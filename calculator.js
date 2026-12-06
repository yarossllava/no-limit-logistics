const calculatorForm = document.querySelector("#calculator-form");
const calculatorOrderForm = document.querySelector("#shipment-form");
const shipmentTransferKey = "nl-calculator-order-handoff";
const fromCalculator = new URLSearchParams(window.location.search).get("fromCalculator") === "1";
const calculatorEmbed = new URLSearchParams(window.location.search).get("embed") === "1";
if (calculatorEmbed) {
  document.body.dataset.calculatorEmbed = "true";
  const calculatorMain = document.querySelector("main");
  const notifyCalculatorHeight = () => {
    const mainBottom = calculatorMain?.getBoundingClientRect().bottom;
    const height = Number.isFinite(mainBottom)
      ? Math.ceil(mainBottom + window.scrollY)
      : Math.max(document.documentElement.scrollHeight, document.body.scrollHeight, document.body.offsetHeight);
    window.parent.postMessage({ type: "no-limit-calculator-height", height }, window.location.origin);
  };
  if ("ResizeObserver" in window) {
    const calculatorResizeObserver = new ResizeObserver(notifyCalculatorHeight);
    calculatorResizeObserver.observe(document.documentElement);
    calculatorResizeObserver.observe(document.body);
    if (calculatorMain) calculatorResizeObserver.observe(calculatorMain);
  }
  window.addEventListener("load", notifyCalculatorHeight);
  window.addEventListener("resize", notifyCalculatorHeight);
}
let storageCleanupFailed = false;
try {
  sessionStorage.removeItem("nl-shipment-calculator");
  sessionStorage.removeItem("nl-order-completion");
  if (!fromCalculator) sessionStorage.removeItem(shipmentTransferKey);
} catch {
  storageCleanupFailed = true;
}
const validPackaging = new Set([
  "Paleta",
  "Krabica / kartón",
  "Prepravka / box",
  "Debna",
  "Vrece / Big bag",
  "Sud / kanister",
  "Bez obalu",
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
  const selectedCities = Object.fromEntries(["calculator-origin", "calculator-destination"].map((fieldId) => {
    const city = value.selectedCities?.[fieldId];
    if (!city || typeof city.name !== "string" || !city.name.trim() ||
        !Number.isFinite(city.latitude) || city.latitude < -90 || city.latitude > 90 ||
        !Number.isFinite(city.longitude) || city.longitude < -180 || city.longitude > 180) {
      return [fieldId, null];
    }
    return [fieldId, { name: city.name.trim(), latitude: city.latitude, longitude: city.longitude, isPlace: city.isPlace === true }];
  }));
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
    roadDistanceKm,
    selectedCities
  };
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
  window.NoLimitFormValidation?.bind(calculatorForm, { validateOnSubmit: false });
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
  const draftMessage = document.querySelector("#calculator-draft-message");
  const inputStep = document.querySelector("#calculator-input-step");
  const resultStep = document.querySelector("#calculator-result-step");
  const stepOne = document.querySelector("#calculator-step-one");
  const stepTwo = document.querySelector("#calculator-step-two");
  const resultHeading = document.querySelector("#calculator-summary-title");
  const editButton = document.querySelector("#calculator-edit");
  const continueButton = document.querySelector("#calculator-continue");
  const cityFields = [
    { input: originInput, selected: null },
    { input: destinationInput, selected: null }
  ];
  const distinctAddresses = window.NoLimitAddressPair.bind(calculatorForm, originInput, destinationInput);
  let routeController;
  let routeRequest = 0;
  let roadDistanceKm = null;
  if (storageCleanupFailed) {
    draftMessage.textContent = "Dočasné údaje nemožno vymazať z úložiska prehliadača. Výpočet je dostupný, prenos do objednávky môže byť obmedzený.";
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
    if (packaging === "Bez obalu" || packaging === "Iné") {
      warnings.push("Bez obalu alebo neštandardné balenie vyžaduje individuálne posúdenie prepravy.");
    }
    warning.hidden = warnings.length === 0;
    warning.textContent = warnings.join(" ");
    const packagingAssessment = document.querySelector("#calculator-packaging-assessment");
    if (packagingAssessment) {
      const needsAssessment = packaging === "Bez obalu" || packaging === "Iné";
      packagingAssessment.hidden = !needsAssessment;
      packagingAssessment.textContent = needsAssessment
        ? "Bez obalu alebo neštandardné balenie vyžaduje individuálne posúdenie prepravy."
        : "";
    }

    const unusuallyLarge = (weight !== null && weight >= 10_000) ||
      [length, width, height].some((dimension) => dimension !== null && dimension >= 1_000) ||
      (volume !== null && volume >= 100);
    sizeWarning.hidden = !unusuallyLarge;
  }

  function updateSelectedCity(field) {
    field.selected = null;
    routeController?.abort();
    routeController = undefined;
    routeRequest += 1;
    roadDistanceKm = null;
    routeStatus.textContent = field.input.value.trim().length >= 2
      ? "Vyberte mesto alebo adresu z návrhov, prípadne zadajte ju ručne."
      : "Zadajte mestá a vyberte ich z návrhov pre orientačnú vzdialenosť.";
    updateSummary();
  }

  cityFields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.selected?.name !== field.input.value.trim()) updateSelectedCity(field);
    });
    field.input.addEventListener("locationselected", (event) => {
      const { label, latitude, longitude } = event.detail;
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
        updateSelectedCity(field);
        routeStatus.textContent = "Vybranej adrese chýbajú overené súradnice; cestnú vzdialenosť nemožno vypočítať.";
        return;
      }
      field.selected = {
        name: label,
        latitude,
        longitude,
        isPlace: Boolean(event.detail.isCity || event.detail.isDivision || event.detail.isLocality ||
          event.detail.isPostcode || (event.detail.source === "geocoder" && !event.detail.hasStreetAddress))
      };
      updateSummary();
      updateRoadDistance();
    });
  });

  async function updateRoadDistance() {
    const [origin, destination] = cityFields.map((field) => field.selected);
    routeController?.abort();
    routeController = undefined;
    roadDistanceKm = null;
    updateSummary();
    if (!origin || !destination) {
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
  }

  packagingSelect.addEventListener("change", () => {
    const other = packagingSelect.value === "Iné";
    packagingOtherField.hidden = !other;
    packagingOtherInput.required = other;
    if (!other) packagingOtherInput.value = "";
    updateSummary();
  });

  calculatorForm.addEventListener("input", () => {
    updateSummary();
  });
  calculatorForm.addEventListener("change", () => {
    updateSummary();
  });
  updateSummary();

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
        "Spresnite typ balenia."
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
    const panelTop = panel.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: Math.max(0, panelTop - 118),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  }

  calculatorForm.addEventListener("change", (event) => {
    if (event.target === packagingSelect && packagingOtherField.hidden) {
      window.NoLimitFormValidation.clearFieldError(packagingOtherInput);
    }
  });

  calculatorForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!distinctAddresses.validate()) return;
    if (!await window.NoLimitLocationSearch.validateRestrictedAddresses(calculatorForm)) return;
    if (!validateCalculator()) return;
    updateSummary();
    showStep(2);
    window.NoLimitFormFeedback.showSuccess(
      message,
      calculatorForm.querySelector('button[type="submit"]'),
      "Výpočet bol dokončený. Cena je orientačná.",
      "Vypočítané"
    );
  });

  editButton.addEventListener("click", () => showStep(1));

  continueButton.addEventListener("click", async () => {
    if (!distinctAddresses.validate()) {
      showStep(1);
      return;
    }
    if (!await window.NoLimitLocationSearch.validateRestrictedAddresses(calculatorForm)) {
      showStep(1);
      return;
    }
    const shipment = validateCalculator();
    if (!shipment) {
      showStep(1);
      return;
    }
    shipment.selectedCities = Object.fromEntries(cityFields.map((field) => [
      field.input.id,
      field.selected
        ? { name: field.selected.name, latitude: field.selected.latitude, longitude: field.selected.longitude, isPlace: field.selected.isPlace }
        : null
    ]));

    try {
      sessionStorage.setItem(shipmentTransferKey, JSON.stringify(shipment));
      window.top.location.href = "sluzby.html?fromCalculator=1";
    } catch {
      message.textContent = "Údaje sa nepodarilo pripraviť na prenos do objednávky. Skúste to znova.";
    }
  });

  window.addEventListener("pagehide", () => {
    calculatorForm.reset();
    const showOtherPackaging = packagingSelect.value === "Iné";
    packagingOtherField.hidden = !showOtherPackaging;
    packagingOtherInput.required = showOtherPackaging;
    cityFields.forEach((field) => {
      field.selected = null;
      field.input.dispatchEvent(new Event("locationreset"));
    });
    routeController?.abort();
    routeRequest += 1;
    roadDistanceKm = null;
    routeStatus.textContent = "Zadajte mestá a vyberte ich z návrhov pre orientačnú vzdialenosť.";
    updateSummary();
    clearValidationErrors();
    inputStep.hidden = false;
    resultStep.hidden = true;
    stepOne.classList.add("is-current");
    stepOne.setAttribute("aria-current", "step");
    stepTwo.classList.remove("is-current");
    stepTwo.removeAttribute("aria-current");
    message.textContent = "";
  });
}

if (calculatorOrderForm) {
  const summary = document.querySelector("#calculator-order-summary");
  const formMessage = document.querySelector("#shipment-message");
  const isCalculatorFlow = fromCalculator;
  const completionFields = {
    type: document.querySelector("#shipment-type"),
    loadingPlace: document.querySelector("#loading-place"),
    loadingTime: document.querySelector("#loading-time"),
    deliveryPlace: document.querySelector("#delivery-place"),
    deliveryTime: document.querySelector("#delivery-time"),
    pieces: document.querySelector("#pieces"),
    weight: document.querySelector("#shipment-weight"),
    length: document.querySelector("#shipment-length"),
    width: document.querySelector("#shipment-width"),
    height: document.querySelector("#shipment-height"),
    packagingOther: document.querySelector("#shipment-type-other"),
    transport: document.querySelector("#shipment-transport")
  };
  const numberFormat = new Intl.NumberFormat("sk-SK", { maximumFractionDigits: 3 });
  let shipment;

  let transfer = null;
  if (isCalculatorFlow) {
    try {
      transfer = JSON.parse(sessionStorage.getItem(shipmentTransferKey));
    } catch {
      transfer = null;
    }
    sessionStorage.removeItem(shipmentTransferKey);
    shipment = normalizedShipment(transfer);
  } else {
    sessionStorage.removeItem(shipmentTransferKey);
  }

  if (isCalculatorFlow) {
    if (!shipment) {
      formMessage.textContent = "";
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
      if (shipment.packaging === "Bez obalu" || shipment.packaging === "Iné") {
        assessments.push("Bez obalu alebo neštandardné balenie vyžaduje individuálne posúdenie prepravy.");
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
      completionFields.type.value = shipment.packaging;
      completionFields.pieces.value = String(shipment.pieces);
      completionFields.weight.value = String(shipment.weightKg);
      completionFields.length.value = String(shipment.lengthCm);
      completionFields.width.value = String(shipment.widthCm);
      completionFields.height.value = String(shipment.heightCm);
      completionFields.packagingOther.value = shipment.packagingOther;
      completionFields.type.dispatchEvent(new Event("change", { bubbles: true }));
      completionFields.transport.value = shipment.transport;
      window.NoLimitSavedAddresses?.selectFor("loading-place", shipment.origin);
      window.NoLimitSavedAddresses?.selectFor("delivery-place", shipment.destination);
      const selectedOrigin = shipment.selectedCities?.["calculator-origin"];
      const selectedDestination = shipment.selectedCities?.["calculator-destination"];
      for (const [field, selected] of [[completionFields.loadingPlace, selectedOrigin], [completionFields.deliveryPlace, selectedDestination]]) {
        if (selected?.isPlace || !window.NoLimitLocationSearch.hasValidPostcode(field, field.value)) {
          field.dataset.addressIncomplete = "true";
          const autocomplete = field.closest(".location-autocomplete");
          const hint = autocomplete?.querySelector(".location-autocomplete-hint");
          if (hint) hint.textContent = "Doplňte presnú adresu vrátane platného slovenského PSČ.";
        }
      }
      if (selectedOrigin) {
        document.querySelector("#loading-place-latitude").value = String(selectedOrigin.latitude);
        document.querySelector("#loading-place-longitude").value = String(selectedOrigin.longitude);
        document.querySelector("#calculator-order-origin-latitude").value = String(selectedOrigin.latitude);
        document.querySelector("#calculator-order-origin-longitude").value = String(selectedOrigin.longitude);
      }
      if (selectedDestination) {
        document.querySelector("#delivery-place-latitude").value = String(selectedDestination.latitude);
        document.querySelector("#delivery-place-longitude").value = String(selectedDestination.longitude);
        document.querySelector("#calculator-order-destination-latitude").value = String(selectedDestination.latitude);
        document.querySelector("#calculator-order-destination-longitude").value = String(selectedDestination.longitude);
      }
      const typeField = calculatorOrderForm.querySelector(".shipment-type-field");
      if (typeField) typeField.hidden = true;
      const piecesField = document.querySelector(".shipment-prefilled-field");
      if (piecesField) piecesField.hidden = true;
      calculatorOrderForm.dataset.calculatorPrefilled = "true";
      summary.hidden = false;
      document.querySelector("#order-step-indicator").hidden = false;
      const orderDisclosure = calculatorOrderForm.closest(".transport-disclosure");
      if (orderDisclosure) {
        orderDisclosure.open = true;
        orderDisclosure.closest(".transport-disclosure-grid")?.classList.add("has-open-disclosure");
      }
      document.querySelector("#calculator-order-summary-title").focus({ preventScroll: true });
      calculatorOrderForm.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
    }
  }

  window.addEventListener("pagehide", () => {
    const companyInput = calculatorOrderForm.querySelector("#company-name");
    const emailInput = calculatorOrderForm.querySelector("#contact-email");
    const company = companyInput?.dataset.profilePrefill || "";
    const email = emailInput?.dataset.profilePrefill || "";
    calculatorOrderForm.reset();
    completionFields.type.dispatchEvent(new Event("change", { bubbles: true }));
    if (companyInput) companyInput.value = company;
    if (emailInput) emailInput.value = email;
    calculatorOrderForm.dataset.calculatorPrefilled = "false";
    const piecesField = calculatorOrderForm.querySelector(".shipment-prefilled-field");
    if (piecesField) piecesField.hidden = false;
    const typeField = calculatorOrderForm.querySelector(".shipment-type-field");
    if (typeField) typeField.hidden = false;
    calculatorOrderForm.querySelectorAll("[data-location-autocomplete]").forEach((input) => {
      input.dispatchEvent(new Event("locationreset"));
    });
    if (summary) summary.hidden = true;
    const stepIndicator = document.querySelector("#order-step-indicator");
    const message = document.querySelector("#shipment-message");
    if (stepIndicator) stepIndicator.hidden = true;
    if (message) {
      message.textContent = "";
      message.classList.remove("is-success");
    }
  });
}
