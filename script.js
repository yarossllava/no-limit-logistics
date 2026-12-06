const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const menuLabel = document.querySelector(".menu-toggle-label");

function closeMenu(returnFocus = false) {
  if (!menuButton) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Otvoriť navigačné menu");
  navigation.classList.remove("is-open");
  if (menuLabel) menuLabel.textContent = "Menu";
  if (returnFocus) menuButton.focus();
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    navigation.classList.toggle("is-open", !open);
    menuButton.setAttribute("aria-label", open ? "Otvoriť navigačné menu" : "Zavrieť navigačné menu");
    if (menuLabel) menuLabel.textContent = open ? "Menu" : "Zavrieť";
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") closeMenu(true);
  });
}

const transportDisclosureGrid = document.querySelector(".transport-disclosure-grid");
const transportDisclosures = [
  document.querySelector("#calculator-disclosure"),
  document.querySelector("#objednanie-prepravy")
].filter(Boolean);
if (transportDisclosureGrid && transportDisclosures.length) {
  transportDisclosures.forEach((disclosure) => {
    disclosure.open = false;
    disclosure.querySelector("summary")?.addEventListener("click", () => {
      if (!disclosure.open) {
        transportDisclosures.forEach((other) => {
          if (other !== disclosure) other.open = false;
        });
        transportDisclosureGrid.classList.add("has-open-disclosure");
      }
    });
    disclosure.addEventListener("toggle", () => {
      transportDisclosureGrid.classList.toggle(
        "has-open-disclosure",
        transportDisclosures.some((item) => item.open)
      );
    });
  });
  transportDisclosureGrid.classList.remove("has-open-disclosure");
}

const calculatorFrame = document.querySelector(".calculator-frame");
if (calculatorFrame) {
  window.addEventListener("message", (event) => {
    if (event.origin !== window.location.origin || event.source !== calculatorFrame.contentWindow ||
        event.data?.type !== "no-limit-calculator-height" || !Number.isFinite(event.data.height)) return;
    calculatorFrame.style.height = `${Math.max(1, Math.ceil(event.data.height))}px`;
  });
}

const reviewsCarousel = document.querySelector("#reviews-carousel");
const reviewsPosition = document.querySelector("#reviews-position");
const reviewsPositionFill = reviewsPosition?.querySelector("span");
const reviewsReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (reviewsCarousel) {
  const ratings = Array.from(reviewsCarousel.querySelectorAll("[data-rating]"))
    .map((card) => Number(card.dataset.rating))
    .filter((rating) => Number.isFinite(rating) && rating >= 1 && rating <= 5);
  const averageElement = document.querySelector("#reviews-average");
  const countElement = document.querySelector("#reviews-count");
  const summaryElement = document.querySelector("#reviews-summary");

  if (ratings.length) {
    const average = ratings.reduce((total, rating) => total + rating, 0) / ratings.length;
    const formattedAverage = average.toLocaleString("sk-SK", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    });
    if (averageElement) averageElement.textContent = formattedAverage;
    if (countElement) countElement.textContent = ratings.length.toLocaleString("sk-SK");
    if (summaryElement) {
      summaryElement.setAttribute(
        "aria-label",
        `Priemerné hodnotenie ${formattedAverage} z 5 na základe ${ratings.length} hodnotení`
      );
    }
  }

  const updateReviewsPosition = () => {
    if (!reviewsPositionFill || !reviewsPosition) return;
    const maxScroll = reviewsCarousel.scrollWidth - reviewsCarousel.clientWidth;
    const progress = maxScroll > 0 ? Math.round((reviewsCarousel.scrollLeft / maxScroll) * 100) : 100;
    reviewsPositionFill.style.width = `${progress}%`;
    reviewsPosition.setAttribute("aria-valuenow", String(progress));
  };

  let pointerDirection = 0;
  let animationFrame = 0;
  let reviewsPausedByClick = false;
  let reviewDragStartX = 0;
  let reviewDragStartScroll = 0;
  let isReviewDragging = false;
  const stopReviewsAutoScroll = () => {
    pointerDirection = 0;
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  };

  const scrollReviewsAtPointer = () => {
    if (!pointerDirection || reviewsPausedByClick) return;
    const maxScroll = reviewsCarousel.scrollWidth - reviewsCarousel.clientWidth;
    const nextPosition = reviewsCarousel.scrollLeft + pointerDirection * 1.5;
    if (maxScroll <= 0 || nextPosition <= 0 || nextPosition >= maxScroll) {
      reviewsCarousel.scrollLeft = Math.max(0, Math.min(maxScroll, nextPosition));
      stopReviewsAutoScroll();
      return;
    }
    reviewsCarousel.scrollLeft = nextPosition;
    animationFrame = window.requestAnimationFrame(scrollReviewsAtPointer);
  };

  reviewsCarousel.addEventListener("pointermove", (event) => {
    if (isReviewDragging && event.pointerType === "mouse") {
      event.preventDefault();
      const distance = event.clientX - reviewDragStartX;
      reviewsCarousel.scrollLeft = reviewDragStartScroll - distance;
      return;
    }
    if (reviewsPausedByClick) {
      stopReviewsAutoScroll();
      return;
    }
    if (event.pointerType === "touch" || reviewsReducedMotion.matches) {
      stopReviewsAutoScroll();
      return;
    }
    const bounds = reviewsCarousel.getBoundingClientRect();
    const edgeSize = bounds.width * 0.2;
    const nextDirection = event.clientX <= bounds.left + edgeSize
      ? -1
      : event.clientX >= bounds.right - edgeSize ? 1 : 0;
    if (nextDirection === pointerDirection) return;
    stopReviewsAutoScroll();
    pointerDirection = nextDirection;
    if (pointerDirection) animationFrame = window.requestAnimationFrame(scrollReviewsAtPointer);
  });
  reviewsCarousel.addEventListener("pointerleave", () => {
    stopReviewsAutoScroll();
    isReviewDragging = false;
    reviewsPausedByClick = false;
  });
  reviewsCarousel.addEventListener("pointerdown", (event) => {
    stopReviewsAutoScroll();
    reviewsPausedByClick = true;
    if (event.pointerType === "mouse") {
      isReviewDragging = true;
      reviewDragStartX = event.clientX;
      reviewDragStartScroll = reviewsCarousel.scrollLeft;
      reviewsCarousel.setPointerCapture?.(event.pointerId);
    }
  });
  reviewsCarousel.addEventListener("pointerup", (event) => {
    if (event.pointerType === "mouse") isReviewDragging = false;
  });
  reviewsCarousel.addEventListener("pointercancel", () => {
    isReviewDragging = false;
  });
  reviewsCarousel.querySelectorAll(".review-card").forEach((card) => {
    card.addEventListener("click", () => {
      reviewsPausedByClick = true;
      stopReviewsAutoScroll();
    });
  });
  reviewsCarousel.addEventListener("scroll", updateReviewsPosition, { passive: true });
  reviewsCarousel.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    reviewsCarousel.scrollBy({
      left: (event.key === "ArrowRight" ? 1 : -1) * Math.max(120, reviewsCarousel.clientWidth * 0.8),
      behavior: reviewsReducedMotion.matches ? "auto" : "smooth"
    });
  });
  window.addEventListener("resize", updateReviewsPosition);
  updateReviewsPosition();
}

function normalizeLocationText(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

const formValidationBound = new WeakSet();
const formValidationErrors = new WeakMap();
const addressPairValidators = new WeakMap();
const formRequiredMessage = "Toto pole je povinné.";
const standardEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u;
const humanNamePattern = /^\p{L}+(?:[ '\u2019-]\p{L}+)*$/u;
const dedicatedDemoBusiness = Object.freeze({
  type: "business",
  login: "demologistics@gmail.com",
  company: "Demo Logistics s. r. o.",
  ico: "12345678",
  dic: "1234567891",
  icDph: "SK1234567891",
  address: "SNP 170, 013 24 Strečno",
  contact: "Yaroslava Triasoruk",
  phone: "+421 111 000 111",
  email: "demologistics@gmail.com",
  password: "12345",
  hasStorageService: true
});

function matchesDedicatedDemoBusinessProfile(form) {
  if (!form || form.id !== "register-form" || form.elements.accountType?.value !== "business") return false;
  return ["company", "ico", "dic", "icDph", "address", "contact", "phone", "email"]
    .every((name) => String(form.elements[name]?.value || "").trim() === dedicatedDemoBusiness[name]);
}

function matchesDedicatedDemoBusinessRegistration(form) {
  return matchesDedicatedDemoBusinessProfile(form) &&
    form.elements.password?.value === dedicatedDemoBusiness.password &&
    form.elements.confirm?.value === dedicatedDemoBusiness.password;
}

const postalCodePatterns = {
  AL: /\b\d{4}\b/,
  AD: /\bAD\s?\d{3}\b/i,
  SK: /\b\d{3}\s?\d{2}\b/,
  CZ: /\b\d{3}\s?\d{2}\b/,
  AT: /\b\d{4}\b/,
  BE: /\b\d{4}\b/,
  BY: /\b\d{6}\b/,
  BA: /\b\d{5}\b/,
  BG: /\b\d{4}\b/,
  HR: /\b\d{5}\b/,
  CY: /\b\d{4}\b/,
  DK: /\b\d{4}\b/,
  EE: /\b\d{5}\b/,
  FI: /\b\d{5}\b/,
  FR: /\b\d{5}\b/,
  DE: /\b\d{5}\b/,
  GR: /\b\d{3}\s?\d{2}\b/,
  HU: /\b\d{4}\b/,
  IS: /\b\d{3}\b/,
  IE: /\b[A-Z]\d{2}\s?[A-Z0-9]{4}\b/i,
  IT: /\b\d{5}\b/,
  LI: /\b\d{4}\b/,
  LV: /\bLV-\d{4}\b/i,
  LT: /\bLT-\d{5}\b/i,
  LU: /\bL-\d{4}\b/i,
  MT: /\b[A-Z]{3}\s?\d{4}\b/i,
  MD: /\bMD-\d{4}\b/i,
  MC: /\b980\d{2}\b/,
  ME: /\b\d{5}\b/,
  MK: /\b\d{4}\b/,
  NL: /\b\d{4}\s?[A-Z]{2}\b/i,
  NO: /\b\d{4}\b/,
  PL: /\b\d{2}-\d{3}\b/,
  PT: /\b\d{4}-\d{3}\b/,
  RO: /\b\d{6}\b/,
  SM: /\b4789\d\b/,
  RS: /\b\d{5}\b/,
  SI: /\b\d{4}\b/,
  ES: /\b\d{5}\b/,
  SE: /\b\d{3}\s?\d{2}\b/,
  CH: /\b\d{4}\b/,
  UA: /\b\d{5}\b/,
  GB: /\b(?:GIR\s?0AA|(?:[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}))\b/i,
  GE: /\b\d{4}\b/,
  AM: /\b\d{4}\b/,
  AZ: /\bAZ\s?\d{4}\b/i,
  TR: /\b\d{5}\b/,
  VA: /\b00120\b/,
  XK: /\b\d{5}\b/
};
const addressCountryNames = new Map([
  ["slovensko", "SK"], ["slovakia", "SK"],
  ["albania", "AL"], ["shqiperia", "AL"],
  ["andorra", "AD"],
  ["cesko", "CZ"], ["cr", "CZ"], ["cz", "CZ"], ["ceska republika", "CZ"], ["czechia", "CZ"], ["czech republic", "CZ"],
  ["deutschland", "DE"], ["germany", "DE"],
  ["greece", "GR"], ["grecko", "GR"], ["hellas", "GR"],
  ["belarus", "BY"], ["belgicko", "BE"], ["belgium", "BE"],
  ["bosnia and herzegovina", "BA"], ["bosna a hercegovina", "BA"],
  ["bulgaria", "BG"], ["bulharsko", "BG"], ["croatia", "HR"], ["chorvatsko", "HR"],
  ["cyprus", "CY"], ["estonia", "EE"], ["estonsko", "EE"],
  ["polska", "PL"], ["poland", "PL"],
  ["osterreich", "AT"], ["austria", "AT"],
  ["madarsko", "HU"], ["hungary", "HU"],
  ["francuzsko", "FR"], ["france", "FR"],
  ["taliansko", "IT"], ["italy", "IT"],
  ["spanielsko", "ES"], ["spain", "ES"],
  ["holandsko", "NL"], ["netherlands", "NL"], ["nederland", "NL"],
  ["svajciarsko", "CH"], ["switzerland", "CH"],
  ["dansko", "DK"], ["denmark", "DK"],
  ["norsko", "NO"], ["norway", "NO"],
  ["svedsko", "SE"], ["sweden", "SE"],
  ["finsko", "FI"], ["finland", "FI"],
  ["portugalsko", "PT"], ["portugal", "PT"],
  ["irsko", "IE"], ["ireland", "IE"],
  ["united kingdom", "GB"], ["uk", "GB"], ["velka britania", "GB"],
  ["latvia", "LV"], ["lotyssko", "LV"], ["lithuania", "LT"], ["litva", "LT"],
  ["liechtenstein", "LI"], ["lichtensteinsko", "LI"],
  ["luxembourg", "LU"], ["luxembursko", "LU"], ["malta", "MT"],
  ["moldova", "MD"], ["monaco", "MC"], ["montenegro", "ME"],
  ["north macedonia", "MK"], ["macedonia", "MK"], ["rumunsko", "RO"], ["romania", "RO"],
  ["san marino", "SM"], ["serbia", "RS"], ["srbsko", "RS"],
  ["slovenia", "SI"], ["slovinsko", "SI"], ["spain", "ES"], ["spanielsko", "ES"],
  ["ukraine", "UA"], ["ukrajina", "UA"], ["vatican city", "VA"],
  ["kosovo", "XK"], ["georgia", "GE"], ["gruzinsko", "GE"],
  ["armenia", "AM"], ["azerbaijan", "AZ"], ["azerbajdzan", "AZ"],
  ["turkey", "TR"], ["turecko", "TR"], ["iceland", "IS"], ["island", "IS"]
]);

const knownForeignAddressMarkers = [
  "hradec kralove", "praha", "prague", "brno", "ostrava", "ceska republika", "czech republic", "czechia", "cesko",
  "wien", "vienna", "budapest", "budapesta", "krakow", "warszawa", "warsaw", "berlin", "muenchen", "munich"
];

function isForeignShippingAddress(value) {
  const address = String(value || "").trim();
  if (!address) return false;
  const explicitCountry = explicitAddressCountryCode(address);
  if (explicitCountry && explicitCountry !== "SK") return true;
  const normalized = normalizeLocationText(address);
  return knownForeignAddressMarkers.some((marker) => normalized.includes(marker));
}

function explicitAddressCountryCode(value) {
  const countryName = normalizeLocationText(value.split(",").at(-1) || "");
  return addressCountryNames.get(countryName) || "";
}

function addressCountryCode(field, value) {
  if (field.dataset.countryCode && postalCodePatterns[field.dataset.countryCode]) {
    return field.dataset.countryCode;
  }
  return explicitAddressCountryCode(value) || field.dataset.countryRestriction?.toUpperCase() || "SK";
}

function addressHasValidPostcode(field, value) {
  const pattern = postalCodePatterns[addressCountryCode(field, value)];
  return Boolean(pattern && pattern.test(value));
}

function addressRequiresPostcode(field) {
  return field.hasAttribute("data-postal-code") && field.form?.id !== "calculator-form";
}

function validSlovakIco(value) {
  if (!/^\d{8}$/.test(value)) return false;
  const weights = [8, 7, 6, 5, 4, 3, 2];
  const sum = Array.from(value.slice(0, 7), Number)
    .reduce((total, digit, index) => total + digit * weights[index], 0);
  const calculated = (11 - sum % 11) % 11;
  const checkDigit = calculated === 10 ? 0 : calculated;
  return checkDigit === Number(value[7]);
}

function validInternationalPhone(value, countryCode = "SK") {
  let normalized = value.replace(/[\s().-]/g, "");
  if (normalized.startsWith("00")) normalized = `+${normalized.slice(2)}`;
  if (/^\+[1-9]\d{6,14}$/.test(normalized)) {
    return countryCode !== "SK" || !normalized.startsWith("+421") || /^\+421\d{9}$/.test(normalized);
  }
  return countryCode === "SK" ? /^0\d{9}$/.test(normalized) : /^0\d{8,14}$/.test(normalized);
}

function formFieldGroup(field) {
  if (!field.form || !["radio", "checkbox"].includes(field.type) || !field.name) return [field];
  return Array.from(field.form.elements).filter((candidate) =>
    candidate.type === field.type && candidate.name === field.name
  );
}

const validTimeEntryPattern = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

function formattedTimeEntry(value) {
  const digits = String(value || "").replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits.length === 2 ? `${digits}:` : digits;
  return `${digits.slice(0, 2)}:${digits.slice(2)}`;
}

function deleteTimeEntryCharacter(input, inputType) {
  const value = input.value;
  const selectionStart = input.selectionStart ?? value.length;
  const selectionEnd = input.selectionEnd ?? selectionStart;
  let start = selectionStart;
  let end = selectionEnd;
  if (start === end) {
    if (inputType === "deleteContentBackward") {
      if (start === 0) return false;
      start -= 1;
    } else {
      if (start >= value.length) return false;
      end += 1;
    }
  }
  input.value = `${value.slice(0, start)}${value.slice(end)}`;
  input.setSelectionRange(start, start);
  input.dispatchEvent(new InputEvent("input", {
    bubbles: true,
    inputType,
    data: null
  }));
  return true;
}

function shipmentScheduleError(form) {
  const loadingDate = form.elements["loading-date"]?.value || "";
  const loadingTime = form.elements["loading-time"]?.value || "";
  const deliveryDate = form.elements["delivery-date"]?.value || "";
  const deliveryTime = form.elements["delivery-time"]?.value || "";
  if (loadingDate && deliveryDate && deliveryDate < loadingDate) {
    return "Dátum vykládky nemôže predchádzať dátumu nakládky.";
  }
  if (loadingDate && deliveryDate === loadingDate && loadingTime && deliveryTime && deliveryTime < loadingTime) {
    return "Čas vykládky v rovnaký deň nemôže predchádzať času nakládky.";
  }
  return "";
}

function formFieldMessage(field) {
  if (!field || field.disabled || field.closest("[hidden]")) return "";
  const value = String(field.value ?? "").trim();
  if (["radio", "checkbox"].includes(field.type)) {
    const group = formFieldGroup(field);
    return group.some((candidate) => candidate.checked)
      ? ""
      : group.some((candidate) => candidate.required) ? formRequiredMessage : "";
  }
  if (!value) return field.required ? formRequiredMessage : "";
  if (field.dataset.timeInput === "true" && !validTimeEntryPattern.test(value)) {
    return "Zadajte čas v 24-hodinovom formáte HH:MM (00:00 až 23:59).";
  }

  if (field.name === "ico") {
    if (!/^\d{8}$/.test(value)) return "IČO musí obsahovať 8 číslic.";
    if (!validSlovakIco(value) &&
        !(value === dedicatedDemoBusiness.ico && matchesDedicatedDemoBusinessProfile(field.form))) {
      return "Zadané IČO nemá platnú kontrolnú číslicu.";
    }
  }
  if (field.name === "dic" && !/^\d{10}$/.test(value)) {
    return "DIČ musí obsahovať 10 číslic.";
  }
  if (field.name === "icDph" && !/^SK\d{10}$/i.test(value)) {
    return "IČ DPH musí obsahovať prefix SK a 10 číslic.";
  }
  if (field.hasAttribute("data-postal-code")) {
    const restrictedCountry = field.dataset.countryRestriction?.toUpperCase();
    const explicitCountry = explicitAddressCountryCode(value);
    if (restrictedCountry && explicitCountry && explicitCountry !== restrictedCountry) {
      return "Preprava je dostupná iba na území Slovenska.";
    }
    if (addressRequiresPostcode(field) &&
      (field.dataset.addressIncomplete === "true" || !addressHasValidPostcode(field, value))) {
      return "Doplňte presnú adresu vrátane platného slovenského PSČ.";
    }
  }
  if (["firstName", "lastName", "contact"].includes(field.name) && !humanNamePattern.test(value)) {
    return "Zadajte platné meno bez číslic.";
  }
  if (field.type === "email" && !standardEmailPattern.test(value)) {
    return "Zadajte e-mail v správnom formáte, napr. meno@example.com.";
  }
  if (field.type === "tel" && !validInternationalPhone(value, field.dataset.countryCode || "SK")) {
    return "Zadajte platné telefónne číslo, napr. +421 9XX XXX XXX.";
  }
  if (field.name === "login" && field.form?.id === "login-form") {
    if (value.includes("@") && !standardEmailPattern.test(value)) {
      return "Zadajte e-mail v správnom formáte, napr. meno@example.com.";
    }
    if (!value.includes("@") && !/^demo\.(?:osoba|logistika)$/i.test(value)) {
      return "Zadajte e-mail alebo platný demo login.";
    }
  }
  if (field.name === "password" && ["login-form", "register-form"].includes(field.form?.id) &&
      value !== "Demo123!" &&
      !(value === dedicatedDemoBusiness.password && (
        matchesDedicatedDemoBusinessProfile(field.form) ||
        (field.form.id === "login-form" && field.form.elements.login?.value.trim().toLowerCase() === dedicatedDemoBusiness.login)
      ))) {
    return "Heslo nespĺňa požadované podmienky.";
  }
  if (field.name === "confirm" && field.form?.elements.password?.value !== field.value) {
    return "Zadané heslá sa nezhodujú.";
  }
  if (field.form?.id === "shipment-form" && field.name === "delivery-date") {
    const loadingDate = field.form.elements["loading-date"]?.value || "";
    if (loadingDate && value < loadingDate) return "Dátum vykládky nemôže predchádzať dátumu nakládky.";
  }
  if (field.form?.id === "shipment-form" && field.name === "delivery-time") {
    const loadingDate = field.form.elements["loading-date"]?.value || "";
    const deliveryDate = field.form.elements["delivery-date"]?.value || "";
    const loadingTime = field.form.elements["loading-time"]?.value || "";
    if (loadingDate && deliveryDate === loadingDate && loadingTime && value < loadingTime) {
      return "Čas vykládky v rovnaký deň nemôže predchádzať času nakládky.";
    }
  }
  if (field.type === "number") {
    const number = field.valueAsNumber;
    if (!Number.isFinite(number) || field.validity.badInput) return "Zadajte platné číslo.";
    if (field.min !== "" && number < Number(field.min)) {
      return field.name === "pieces" ? "Počet kusov musí byť kladné celé číslo." : "Zadajte číslo väčšie ako nula.";
    }
    if (number <= 0) return "Zadajte číslo väčšie ako nula.";
    if (field.validity.stepMismatch) return "Zadajte číslo v povolenom kroku.";
    if (field.max !== "" && number > Number(field.max)) return `Hodnota nesmie prekročiť ${field.max}.`;
  }
  if (field.validity.badInput) return "Zadajte hodnotu v správnom formáte.";
  if (field.validity.tooLong) return "Zadaná hodnota je príliš dlhá.";
  if (field.validity.patternMismatch) return "Skontrolujte požadovaný formát zadanej hodnoty.";
  return "";
}

function formFieldErrorNode(field) {
  const describedBy = (field.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
  const existing = describedBy.map((id) => document.getElementById(id)).find((node) =>
    node?.classList.contains("calculator-field-error") || node?.classList.contains("form-field-error")
  );
  if (existing) {
    existing.classList.add("form-field-error");
    formValidationErrors.set(field, existing);
    return existing;
  }

  const cached = formValidationErrors.get(field);
  if (cached) return cached;
  const formId = field.form?.id || "form";
  const fieldId = field.id || field.name || "field";
  let errorId = `${formId}-${fieldId}-error`.replace(/[^a-zA-Z0-9_-]/g, "-");
  let suffix = 2;
  while (document.getElementById(errorId)) errorId = `${formId}-${fieldId}-error-${suffix++}`.replace(/[^a-zA-Z0-9_-]/g, "-");

  const node = document.createElement("span");
  node.id = errorId;
  node.className = "form-field-error";
  node.setAttribute("role", "alert");
  node.setAttribute("aria-live", "polite");
  const anchor = ["radio", "checkbox"].includes(field.type)
    ? field.closest("fieldset") || field.closest("label") || field
    : field.closest(".password-control") || field;
  anchor.insertAdjacentElement("afterend", node);
  formValidationErrors.set(field, node);
  return node;
}

function showFormFieldError(field, message) {
  const group = formFieldGroup(field);
  const node = formFieldErrorNode(field);
  node.textContent = message;
  group.forEach((candidate) => {
    candidate.setAttribute("aria-invalid", "true");
    const ids = (candidate.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    if (!ids.includes(node.id)) candidate.setAttribute("aria-describedby", [...ids, node.id].join(" "));
  });
}

function clearFormFieldError(field) {
  const group = formFieldGroup(field);
  const describedBy = (field.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
  const node = formValidationErrors.get(field) || describedBy
    .map((id) => document.getElementById(id))
    .find((candidate) => candidate?.classList.contains("calculator-field-error") || candidate?.classList.contains("form-field-error"));
  if (node?.classList.contains("calculator-field-error")) node.textContent = "";
  else {
    node?.remove();
    formValidationErrors.delete(field);
  }
  if (node?.classList.contains("calculator-field-error")) formValidationErrors.set(field, node);
  group.forEach((candidate) => {
    candidate.removeAttribute("aria-invalid");
    const ids = (candidate.getAttribute("aria-describedby") || "").split(/\s+/)
      .filter((id) => id && (!node || id !== node.id));
    if (ids.length) candidate.setAttribute("aria-describedby", ids.join(" "));
    else candidate.removeAttribute("aria-describedby");
  });
}

function validateFormField(field) {
  if (!field || field.disabled || field.closest("[hidden]")) return true;
  const message = formFieldMessage(field);
  if (message) showFormFieldError(field, message);
  else clearFormFieldError(field);
  return !message;
}

function validateRestrictedAddressField(field) {
  if (!field?.dataset.countryRestriction || !String(field.value || "").trim()) return;
  const value = field.value.trim();
  window.NoLimitLocationSearch?.validateRestrictedAddress(field).then((result) => {
    if (field.value.trim() !== value) return;
    if (addressPairValidators.get(field.form)?.validate() === false) return;
    if (result.valid) {
      if (result.location) {
        field.dataset.countryCode = result.location.countrycode;
        field.dataset.latitude = String(result.location.latitude);
        field.dataset.longitude = String(result.location.longitude);
      }
      clearFormFieldError(field);
    } else showFormFieldError(field, result.message);
  });
}

function validateWholeForm(form, focusFirst = true) {
  let firstInvalid = null;
  const checkedGroups = new Set();
  Array.from(form.elements).forEach((field) => {
    if (!field.matches("input, select, textarea") || ["hidden", "submit", "button", "reset"].includes(field.type)) return;
    if (["radio", "checkbox"].includes(field.type)) {
      const key = `${field.type}:${field.name}`;
      if (checkedGroups.has(key)) return;
      checkedGroups.add(key);
    }
    if (!validateFormField(field)) firstInvalid ||= field;
  });
  if (firstInvalid && focusFirst) {
    firstInvalid.focus();
    requestAnimationFrame(() => {
      if (firstInvalid.isConnected && !firstInvalid.disabled && !firstInvalid.closest("[hidden]")) firstInvalid.focus();
    });
  }
  return !firstInvalid;
}

function bindFormValidation(form, { validateOnSubmit = true } = {}) {
  if (!form || formValidationBound.has(form)) return;
  formValidationBound.add(form);
  form.noValidate = true;
  form.addEventListener("focusout", (event) => {
    const field = event.target;
    if (!field.matches?.("input, select, textarea") || ["radio", "checkbox"].includes(field.type)) return;
    if (String(field.value ?? "").trim()) {
      validateFormField(field);
      validateRestrictedAddressField(field);
    }
  }, true);
  form.addEventListener("input", (event) => {
    const field = event.target;
    if (!field.matches?.("input, select, textarea")) return;
    if (field.getAttribute("aria-invalid") === "true") {
      const message = formFieldMessage(field);
      if (message) showFormFieldError(field, message);
      else clearFormFieldError(field);
    }
    if (field.name === "password") {
      const confirmation = field.form?.elements.confirm;
      if (confirmation?.getAttribute("aria-invalid") === "true") validateFormField(confirmation);
    }
    if (["loading-date", "loading-time", "delivery-date"].includes(field.name)) {
      for (const name of ["delivery-date", "delivery-time"]) {
        const dependentField = field.form?.elements[name];
        if (dependentField?.value || dependentField?.getAttribute("aria-invalid") === "true") {
          validateFormField(dependentField);
        }
      }
    }
    if (field.form?.id === "register-form") {
      Array.from(field.form.elements).forEach((candidate) => {
        if (candidate !== field && candidate.getAttribute?.("aria-invalid") === "true") {
          validateFormField(candidate);
        }
      });
    }
  }, true);
  form.addEventListener("change", (event) => {
    const field = event.target;
    if (!field.matches?.("input, select, textarea")) return;
    if (["radio", "checkbox"].includes(field.type) || field.getAttribute("aria-invalid") === "true") {
      validateFormField(field);
    }
  }, true);
  if (validateOnSubmit) {
    form.addEventListener("submit", (event) => {
      if (validateWholeForm(form)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    }, true);
  }
}

window.NoLimitFormValidation = Object.freeze({
  bind: bindFormValidation,
  validateForm: validateWholeForm,
  validateField: validateFormField,
  showFieldError: showFormFieldError,
  clearFieldError: clearFormFieldError,
  getFieldMessage: formFieldMessage
});

document.addEventListener("beforeinput", (event) => {
  const field = event.target;
  if (!(field instanceof HTMLInputElement) || field.dataset.timeInput !== "true" || !event.inputType?.startsWith("delete")) return;
  if (!event.cancelable) return;
  event.preventDefault();
  deleteTimeEntryCharacter(field, event.inputType);
}, true);

document.addEventListener("input", (event) => {
  const field = event.target;
  if (!(field instanceof HTMLInputElement) || field.dataset.timeInput !== "true") return;
  if (event.inputType?.startsWith("delete")) return;
  const value = field.value;
  const selectionStart = field.selectionStart ?? value.length;
  const digitsBeforeCaret = value.slice(0, selectionStart).replace(/\D/g, "").length;
  const formatted = formattedTimeEntry(value);
  if (formatted === value) return;
  field.value = formatted;
  const caret = Math.min(formatted.length, digitsBeforeCaret + (digitsBeforeCaret >= 2 ? 1 : 0));
  field.setSelectionRange(caret, caret);
}, true);

const formButtonFeedback = new WeakMap();
window.NoLimitFormFeedback = Object.freeze({
  clear(message, button) {
    if (message) {
      message.textContent = "";
      message.classList.remove("is-success");
    }
    const state = button && formButtonFeedback.get(button);
    if (state) {
      clearTimeout(state.timer);
      button.textContent = state.original;
      formButtonFeedback.delete(button);
    }
  },
  showSuccess(message, button, text, buttonText = "Uložené") {
    if (message) {
      message.textContent = text;
      message.classList.add("is-success");
    }
    if (!button) return;
    const previous = formButtonFeedback.get(button);
    if (previous) clearTimeout(previous.timer);
    const original = previous?.original || button.textContent;
    button.textContent = buttonText;
    const timer = window.setTimeout(() => {
      button.textContent = original;
      formButtonFeedback.delete(button);
    }, 2400);
    formButtonFeedback.set(button, { original, timer });
  }
});

const clientRequestStorageKey = "no-limit-client-requests-v1";
function readClientRequestStore() {
  const serialized = localStorage.getItem(clientRequestStorageKey);
  if (!serialized) return {};
  const store = JSON.parse(serialized);
  if (!store || typeof store !== "object" || Array.isArray(store)) {
    throw new TypeError("Uložené dopyty nemajú platný formát.");
  }
  return store;
}

function normalizedSavedAddressKey(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[\s,./-]+/g, " ")
    .trim();
}

function normalizePersonalAddresses(addresses) {
  const unique = [];
  for (const candidate of Array.isArray(addresses) ? addresses : []) {
    if (!candidate || typeof candidate !== "object" || typeof candidate.address !== "string" ||
        !candidate.address.trim()) continue;
    const key = normalizedSavedAddressKey(candidate.address);
    const existingIndex = unique.findIndex((address) => normalizedSavedAddressKey(address.address) === key);
    if (existingIndex < 0) {
      unique.push({ ...candidate, id: candidate.id || `address-${unique.length + 1}` });
      continue;
    }
    const existing = unique[existingIndex];
    if (candidate.default && !existing.default) {
      unique[existingIndex] = {
        ...candidate,
        ...existing,
        id: existing.id || candidate.id || `address-${existingIndex + 1}`,
        default: true,
        location: existing.location || candidate.location || null
      };
    } else if (!existing.location && candidate.location) {
      unique[existingIndex] = { ...existing, location: candidate.location };
    }
  }
  const defaultIndex = unique.findIndex((address) => address.default);
  return unique.map((address, index) => ({ ...address, default: index === (defaultIndex < 0 && unique.length ? 0 : defaultIndex) }));
}

function readPersonalStateFor(login) {
  if (typeof login !== "string" || !login) return null;
  try {
    const key = `nl-personal:${login}`;
    const stored = localStorage.getItem(key) || sessionStorage.getItem(key);
    if (!stored) return null;
    const state = JSON.parse(stored);
    if (!state || typeof state !== "object" || Array.isArray(state)) return null;
    const normalized = { ...state, addresses: normalizePersonalAddresses(state.addresses) };
    if (JSON.stringify(normalized) !== JSON.stringify(state)) localStorage.setItem(key, JSON.stringify(normalized));
    sessionStorage.removeItem(key);
    return normalized;
  } catch {
    return null;
  }
}

window.NoLimitPersonalState = Object.freeze({
  read: readPersonalStateFor,
  normalizeAddresses: normalizePersonalAddresses
});
window.NoLimitClientRequests = Object.freeze({
  read(login) {
    if (typeof login !== "string" || !login) return [];
    try {
      const records = readClientRequestStore()[login];
      return Array.isArray(records)
        ? records.filter((record) => record && record.accountLogin === login &&
          typeof record.number === "string" && typeof record.createdAt === "string" &&
          typeof record.status === "string")
        : [];
    } catch {
      return [];
    }
  },
  findDuplicate(login, fingerprint) {
    if (!fingerprint) return null;
    return this.read(login).find((record) => record.fingerprint === fingerprint) || null;
  },
  save(login, record) {
    if (typeof login !== "string" || !login || record?.accountLogin !== login ||
        typeof record.number !== "string" || typeof record.fingerprint !== "string") {
      throw new TypeError("Dopyt nie je priradený k platnému účtu.");
    }
    const store = readClientRequestStore();
    const records = Array.isArray(store[login]) ? store[login] : [];
    const duplicate = records.find((item) => item?.fingerprint === record.fingerprint);
    if (duplicate) return { record: duplicate, duplicate: true };
    store[login] = [record, ...records];
    localStorage.setItem(clientRequestStorageKey, JSON.stringify(store));
    return { record, duplicate: false };
  }
});

document.querySelectorAll("form:not(#calculator-form)").forEach((form) => {
  bindFormValidation(form);
});

const companyLocations = Object.freeze({
  headquarters: Object.freeze({
    name: "Sídlo spoločnosti",
    address: "Senecká cesta 2/A, Ivanka pri Dunaji",
    postcode: "900 28",
    settlement: "Ivanka pri Dunaji",
    country: "Slovensko",
    lat: 48.1890932,
    lon: 17.2262322
  }),
  zilina: Object.freeze({
    name: "Sklad Žilina",
    address: "SNP 170, Strečno",
    postcode: "013 24",
    settlement: "Strečno",
    country: "Slovensko",
    lat: 49.1849395,
    lon: 18.8545447
  }),
  "banska-bystrica": Object.freeze({
    name: "Sklad Banská Bystrica",
    address: "Zvolenská cesta 23",
    postcode: "974 05",
    settlement: "Banská Bystrica",
    country: "Slovensko",
    lat: 48.7072288,
    lon: 19.1396832
  }),
  kosice: Object.freeze({
    name: "Logistické centrum Košice",
    address: "Andreja Kvasa 1678/3",
    postcode: "040 17",
    settlement: "Košice",
    country: "Slovensko",
    lat: 48.675357,
    lon: 21.225941
  })
});
window.NoLimitCompanyLocations = companyLocations;
const pickupLocations = Object.freeze(["zilina", "banska-bystrica", "kosice", "headquarters"].map((id) =>
  Object.freeze({ id, ...companyLocations[id] })
));
function pickupLocationLabel(location) {
  const street = location.address.split(",")[0].trim();
  return `${location.name} – ${street}, ${location.postcode} ${location.settlement}`;
}
function findPickupLocation(value) {
  const normalized = normalizeLocationText(String(value || ""));
  if (normalized === normalizeLocationText("Sklad Žilina – Strečno")) return pickupLocations[0];
  return pickupLocations.find((location) => [
    location.id,
    location.name,
    location.address,
    pickupLocationLabel(location)
  ].some((candidate) => normalizeLocationText(candidate) === normalized)) || null;
}
window.NoLimitPickupLocations = pickupLocations;
window.NoLimitPickupLocationFor = findPickupLocation;
window.NoLimitPickupLocationLabel = pickupLocationLabel;

const companyLocationSuggestions = Object.entries(companyLocations).map(([id, location]) => {
  const locationLine = [
    [location.postcode, location.settlement].filter(Boolean).join(" "),
    location.country
  ].filter(Boolean).join(", ");
  const streetLine = location.address.split(",")[0].trim();
  const label = [streetLine, locationLine].join(", ");
  return {
    ...location,
    id,
    label,
    streetLine,
    locationLine,
    companyName: location.name,
    searchText: `${location.name} ${label}`,
    latitude: location.lat,
    longitude: location.lon,
    source: "company",
    countrycode: "SK",
    exact: false
  };
});

function coordinatesForKnownCompanyAddress(address) {
  const normalized = normalizeLocationText(String(address || ""));
  const match = companyLocationSuggestions.find((location) => [
    location.label,
    `${location.streetLine}, ${location.postcode} ${location.settlement}`
  ].some((candidate) => normalizeLocationText(candidate) === normalized));
  return match ? {
    latitude: match.latitude,
    longitude: match.longitude,
    countrycode: "SK"
  } : null;
}

const supportedEuropeanCountryCodes = new Set([
  "AL", "AD", "AT", "BY", "BE", "BA", "BG", "HR", "CY", "CZ", "DK", "EE",
  "FI", "FR", "DE", "GR", "HU", "IS", "IE", "IT", "LV", "LI", "LT", "LU",
  "MT", "MD", "MC", "ME", "NL", "MK", "NO", "PL", "PT", "RO", "SM", "RS",
  "SK", "SI", "ES", "SE", "CH", "UA", "GB", "VA", "XK", "GE", "AM", "AZ", "TR"
]);

const placeKinds = new Set([
  "city", "town", "village", "hamlet", "suburb", "quarter", "neighbourhood",
  "locality", "municipality", "isolated_dwelling", "borough", "district"
]);
const cityKinds = new Set(["city", "town", "village", "hamlet", "municipality"]);
const cityDivisionKinds = new Set(["borough", "suburb", "district"]);
const cityLocalityKinds = new Set(["quarter", "neighbourhood", "locality"]);

function isSupportedEuropeanFeature(feature) {
  const code = String(feature?.properties?.countrycode || "").toUpperCase();
  return code !== "RU" && supportedEuropeanCountryCodes.has(code);
}

function photonFeatureFields(feature) {
  const properties = feature?.properties || {};
  const kind = String(properties.osm_value || "").toLowerCase();
  const isPostcode = properties.osm_key === "place" && kind === "postcode";
  const isPlace = properties.osm_key === "place" && placeKinds.has(kind);
  const isCity = properties.osm_key === "place" && cityKinds.has(kind);
  const isAdministrativeDistrict = properties.osm_key === "place" && kind === "district" &&
    /^okres(?:\s|$)/i.test(properties.name || "");
  const isDivision = properties.osm_key === "place" && cityDivisionKinds.has(kind) && !isAdministrativeDistrict;
  const isLocality = properties.osm_key === "place" && cityLocalityKinds.has(kind);
  const isStreet = properties.type === "street" || properties.osm_key === "highway";
  const placeName = isPlace ? properties.name || "" : "";
  const settlement = properties.city || properties.town || properties.village || (isCity ? placeName : "");
  const district = properties.district && !/^okres(?:\s|$)/i.test(properties.district) &&
    normalizeLocationText(properties.district) !== normalizeLocationText(settlement)
    ? properties.district
    : "";
  return {
    street: properties.street || (isStreet ? properties.name : "") || "",
    houseNumber: properties.housenumber || "",
    postcode: properties.postcode || (isPostcode ? properties.name : "") || "",
    settlement,
    country: properties.country || "",
    district,
    locality: properties.locality || "",
    placeName,
    placeKind: isPlace ? kind : "",
    isPostcode,
    isCity,
    isDivision,
    isLocality,
    isAdministrativeDistrict
  };
}

function formatPhotonFeature(feature, parentCity = "") {
  const fields = photonFeatureFields(feature);
  const streetLine = fields.street
    ? [fields.street, fields.houseNumber].filter(Boolean).join(" ")
    : fields.houseNumber
      ? `č. ${fields.houseNumber}`
      : fields.placeName || fields.settlement || parentCity;
  const settlement = fields.settlement || parentCity;
  const subdivision = fields.district || fields.locality;
  const settlementLine = settlement && subdivision &&
    normalizeLocationText(settlement) !== normalizeLocationText(subdivision)
    ? `${settlement} – ${subdivision}`
    : settlement || subdivision;
  const locationParts = [];
  [fields.postcode, settlementLine, fields.country].forEach((value) => {
    if (typeof value !== "string" || !value.trim()) return;
    const text = value.trim();
    const duplicateStreetLine = normalizeLocationText(text) === normalizeLocationText(streetLine) &&
      !(fields.isPostcode && normalizeLocationText(text) === normalizeLocationText(settlement));
    if (duplicateStreetLine ||
        locationParts.some((part) => normalizeLocationText(part) === normalizeLocationText(text))) return;
    locationParts.push(text);
  });
  const locationLine = locationParts.join(", ");
  const hasStreetAddress = Boolean(fields.street || fields.houseNumber);
  const hasSeparatePlaceName = fields.isCity || fields.isPostcode || (fields.isDivision && fields.placeName &&
    normalizeLocationText(fields.placeName) !== normalizeLocationText(settlementLine));
  return {
    label: hasStreetAddress || hasSeparatePlaceName
      ? [streetLine, locationLine].filter(Boolean).join(", ")
      : locationLine || streetLine,
    streetLine,
    locationLine
  };
}

function locationTextTokens(value) {
  if (typeof value !== "string" || !value.trim()) return [];
  return normalizeLocationText(value).match(/[a-z0-9]+/g) || [];
}

function locationMatchScore(query, fields) {
  const queryTokens = locationTextTokens(query);
  if (!queryTokens.length) return null;

  const weightedFields = [
    { key: "street", weight: 6 },
    { key: "houseNumber", weight: 11 },
    { key: "postcode", weight: 9 },
    { key: "settlement", weight: 8 },
    { key: "district", weight: 7 },
    { key: "locality", weight: 6 },
    { key: "country", weight: 4 },
    { key: "placeName", weight: 8 },
    { key: "companyName", weight: 5 }
  ].map((field) => ({ ...field, tokens: locationTextTokens(fields[field.key]) }));
  const numberTokens = queryTokens.filter((token) => /^\d+$/.test(token));
  const addressNumberFields = weightedFields.filter((field) =>
    ["street", "houseNumber", "postcode"].includes(field.key)
  );
  if (numberTokens.some((token) => !addressNumberFields.some((field) => field.tokens.includes(token)))) return null;

  let score = 0;
  for (const queryToken of queryTokens) {
    const numeric = /^\d+$/.test(queryToken);
    const tokenScore = Math.max(0, ...weightedFields.map(({ tokens, weight }) => {
      if (tokens.includes(queryToken)) return weight;
      if (!numeric && queryToken.length >= 2 && tokens.some((token) => token.startsWith(queryToken))) {
        return Math.max(1, weight - 2);
      }
      return 0;
    }));
    if (!tokenScore) return null;
    score += tokenScore;
  }

  const streetTokens = weightedFields.find((field) => field.key === "street").tokens;
  const settlementTokens = weightedFields.find((field) => field.key === "settlement").tokens;
  if (queryTokens.every((token) => streetTokens.includes(token))) score += 12;
  if (queryTokens.every((token) => settlementTokens.includes(token))) score += 14;
  if (queryTokens.some((token) => streetTokens.includes(token)) &&
      queryTokens.some((token) => settlementTokens.includes(token))) score += 10;
  if (numberTokens.length && numberTokens.every((token) =>
    weightedFields.find((field) => field.key === "houseNumber").tokens.includes(token))) score += 12;

  return score;
}

function cityFeatureMatchesQuery(query, feature) {
  const fields = photonFeatureFields(feature);
  const cityTokens = locationTextTokens(fields.placeName || fields.settlement);
  const queryTokens = locationTextTokens(query);
  return fields.isCity && cityTokens.length > 0 && cityTokens.every((token) => queryTokens.includes(token));
}

function photonApiUrl(query, { layer, countrycode } = {}) {
  const parameters = new URLSearchParams({
    q: query,
    limit: "50",
    lat: "48.7",
    lon: "19.7"
  });
  (Array.isArray(layer) ? layer : layer ? [layer] : []).forEach((value) => parameters.append("layer", value));
  const countryCodes = countrycode ? [countrycode] : supportedEuropeanCountryCodes;
  countryCodes.forEach((code) => parameters.append("countrycode", code));
  const url = new URL("https://photon.komoot.io/api/");
  url.search = parameters.toString();
  return url;
}

async function photonApiFeatures(query, options, signal) {
  const response = await fetch(photonApiUrl(query, options), {
    signal,
    headers: { Accept: "application/json" }
  });
  if (!response.ok) throw new Error(`Geokódovanie vrátilo HTTP ${response.status}.`);
  const data = await response.json();
  return Array.isArray(data.features) ? data.features : [];
}

async function validateRestrictedAddress(field) {
  const restriction = field?.dataset.countryRestriction?.toUpperCase();
  const value = String(field?.value || "").trim();
  if (!restriction || !value) return { valid: true };

  if (isForeignShippingAddress(value)) {
    return { valid: false, message: "Preprava je dostupná iba na území Slovenska." };
  }

  const explicitCountry = explicitAddressCountryCode(value);
  if (explicitCountry && explicitCountry !== restriction) {
    return { valid: false, message: "Preprava je dostupná iba na území Slovenska." };
  }
  if (addressRequiresPostcode(field) &&
      (field.dataset.addressIncomplete === "true" || !addressHasValidPostcode(field, value))) {
    return { valid: false, message: "Doplňte presnú adresu vrátane platného slovenského PSČ." };
  }
  if (field.dataset.countryCode === restriction) {
    const latitude = Number(field.dataset.latitude);
    const longitude = Number(field.dataset.longitude);
    if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
      return { valid: true, location: { latitude, longitude, countrycode: restriction } };
    }
    delete field.dataset.countryCode;
  }
  if (field.dataset.countryCode && field.dataset.countryCode !== restriction) {
    return { valid: false, message: "Preprava je dostupná iba na území Slovenska." };
  }
  const companyMatch = companyLocationSuggestions.find((location) =>
    location.countrycode === restriction && locationMatchScore(value, {
      street: location.streetLine,
      postcode: location.postcode,
      settlement: location.settlement,
      country: location.country,
      companyName: location.companyName
    }) !== null
  );
  if (companyMatch) {
    field.dataset.countryCode = restriction;
    field.dataset.latitude = String(companyMatch.latitude);
    field.dataset.longitude = String(companyMatch.longitude);
    return {
      valid: true,
      location: { latitude: companyMatch.latitude, longitude: companyMatch.longitude, countrycode: restriction }
    };
  }

  try {
    const features = await photonApiFeatures(value, { countrycode: restriction }, new AbortController().signal);
    if (String(field.value || "").trim() !== value) {
      return { valid: false, message: "Adresa sa zmenila počas overovania. Skontrolujte ju a skúste znova." };
    }
    const queryTokens = locationTextTokens(value);
    const strictSingleName = queryTokens.length === 1 && !/^\d+$/.test(queryTokens[0]);
    const match = features.map((feature, index) => {
      if (!isSupportedEuropeanFeature(feature) ||
          String(feature.properties?.countrycode || "").toUpperCase() !== restriction ||
          !Array.isArray(feature.geometry?.coordinates) ||
          feature.geometry.coordinates.length < 2 ||
        !feature.geometry.coordinates.every(Number.isFinite)) return null;
      const fields = photonFeatureFields(feature);
      if (strictSingleName && ![
        fields.placeName,
        fields.settlement,
        fields.street,
        fields.district,
        fields.locality
      ].some((candidate) => candidate && normalizeLocationText(candidate) === normalizeLocationText(value))) {
        return null;
      }
      const suggestion = geocoderSuggestion(feature, index, value);
      return suggestion && suggestion.relevance !== null ? suggestion : null;
    }).find(Boolean);
    if (!match) return { valid: false, message: "Preprava je dostupná iba na území Slovenska." };
    field.dataset.countryCode = restriction;
    field.dataset.latitude = String(match.latitude);
    field.dataset.longitude = String(match.longitude);
    return {
      valid: true,
      location: { latitude: match.latitude, longitude: match.longitude, countrycode: restriction }
    };
  } catch (error) {
    return {
      valid: false,
      message: error.name === "AbortError"
        ? "Adresu sa nepodarilo overiť. Skúste to znova."
        : "Adresu sa nepodarilo overiť. Skúste to znova."
    };
  }
}

async function validateRestrictedAddresses(form) {
  const pairValidator = addressPairValidators.get(form);
  if (pairValidator && !pairValidator.validate()) return false;
  const fields = Array.from(form?.querySelectorAll("[data-country-restriction]") || []);
  let firstInvalid = null;
  for (const field of fields) {
    if (field.disabled || field.closest("[hidden]") || !field.value.trim()) continue;
    const result = await validateRestrictedAddress(field);
    if (result.valid) {
      if (result.location) {
        field.dataset.latitude = String(result.location.latitude);
        field.dataset.longitude = String(result.location.longitude);
        const latitudeTarget = field.dataset.latitudeTarget && document.querySelector(field.dataset.latitudeTarget);
        const longitudeTarget = field.dataset.longitudeTarget && document.querySelector(field.dataset.longitudeTarget);
        if (latitudeTarget) latitudeTarget.value = String(result.location.latitude);
        if (longitudeTarget) longitudeTarget.value = String(result.location.longitude);
      }
      if (field.getAttribute("aria-invalid") === "true") clearFormFieldError(field);
      continue;
    }
    showFormFieldError(field, result.message);
    firstInvalid ||= field;
  }
  if (pairValidator && !pairValidator.validate()) return false;
  if (firstInvalid) firstInvalid.focus();
  return !firstInvalid;
}

function geocoderSuggestion(feature, index, query, parentCity = "") {
  const properties = feature.properties || {};
  const fields = photonFeatureFields(feature);
  if (fields.isAdministrativeDistrict) return null;
  const isStreetFeature = properties.type === "street" || properties.osm_key === "highway";
  const hasAddress = Boolean(fields.houseNumber || isStreetFeature || (fields.street && fields.houseNumber));
  if (!fields.isCity && !fields.isDivision && !fields.isLocality && !fields.isPostcode && !hasAddress) return null;
  const [longitude, latitude] = feature.geometry.coordinates;
  const placeParentCity = fields.isDivision || fields.isLocality ? parentCity : "";
  const settlement = fields.settlement || placeParentCity;
  const relevance = locationMatchScore(query, { ...fields, settlement });
  if (relevance === null) return null;

  const duplicateCompany = companyLocationSuggestions.some((location) =>
    Math.hypot(
      location.latitude - latitude,
      (location.longitude - longitude) * Math.cos(latitude * Math.PI / 180)
    ) < 0.0004
  );
  const exactValues = [
    fields.street,
    fields.houseNumber,
    fields.postcode,
    fields.settlement,
    fields.district,
    fields.placeName,
    [fields.street, fields.houseNumber].filter(Boolean).join(" "),
    [fields.street, fields.houseNumber, fields.settlement].filter(Boolean).join(" "),
    [fields.placeName, fields.settlement].filter(Boolean).join(" "),
    [fields.postcode, fields.settlement].filter(Boolean).join(" ")
  ];
  return {
    ...formatPhotonFeature(feature, placeParentCity),
    postcode: fields.postcode,
    latitude,
    longitude,
    source: "geocoder",
    countrycode: String(properties.countrycode || "").toUpperCase(),
    relevance,
    exact: exactValues.some((value) => value && normalizeLocationText(value) === normalizeLocationText(query)),
    priority: fields.isCity ? 1 : fields.isDivision ? 2 : fields.isLocality || fields.isPostcode ? 3 :
      fields.street || fields.houseNumber ? 4 : 5,
    placeName: fields.placeName,
    placeKind: fields.placeKind,
    isPostcode: fields.isPostcode,
    isCity: fields.isCity,
    isDivision: fields.isDivision,
    isLocality: fields.isLocality,
    hasStreetAddress: Boolean(fields.street && fields.houseNumber),
    settlement,
    parentCityName: placeParentCity || (fields.isCity ? fields.placeName : ""),
    district: fields.district,
    locality: fields.locality,
    completeness: [fields.street, fields.houseNumber, fields.postcode, fields.settlement,
      fields.district, fields.locality, fields.country].filter(Boolean).length,
    index,
    duplicateCompany
  };
}

function locationSuggestionKey(suggestion) {
  if (!suggestion.placeName) return normalizeLocationText(suggestion.label);
  if (suggestion.isCity) {
    return [
      "city",
      normalizeLocationText(suggestion.placeName),
      suggestion.countrycode,
      Math.round(suggestion.latitude * 10_000),
      Math.round(suggestion.longitude * 10_000)
    ].join("|");
  }
  if (suggestion.isDivision || suggestion.isLocality) {
    const parent = suggestion.parentCityName || suggestion.settlement;
    return [
      "place",
      normalizeLocationText(suggestion.placeName),
      suggestion.countrycode,
      normalizeLocationText(parent || `${suggestion.latitude.toFixed(4)}:${suggestion.longitude.toFixed(4)}`)
    ].join("|");
  }
  return [
    "place",
    normalizeLocationText(suggestion.placeName),
    suggestion.countrycode,
    Math.round(suggestion.latitude * 10_000),
    Math.round(suggestion.longitude * 10_000)
  ].join("|");
}

let locationListId = 0;

function setupLocationAutocomplete(input) {
  if (!input) return;
  if (input.dataset.locationAutocomplete === "address") {
    input.dataset.countryRestriction = "SK";
  }

  const wrapper = document.createElement("span");
  wrapper.className = "location-autocomplete";
  input.before(wrapper);
  wrapper.append(input);

  const list = document.createElement("div");
  list.className = "location-suggestions";
  list.setAttribute("role", "listbox");
  list.id = `location-suggestions-${++locationListId}`;
  list.hidden = true;
  wrapper.append(list);
  input.setAttribute("role", "combobox");
  input.setAttribute("aria-autocomplete", "list");
  input.setAttribute("aria-expanded", "false");
  input.setAttribute("aria-controls", list.id);

  const status = document.createElement("span");
  status.className = "location-autocomplete-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  wrapper.append(status);

  if (input.dataset.locationAutocomplete === "address") {
    const hint = document.createElement("small");
    hint.className = "location-autocomplete-hint";
    hint.textContent = "Doplňte ulicu, číslo domu a PSČ; presnú adresu môžete zadať aj ručne.";
    wrapper.append(hint);
  }

  let suggestions = [];
  let activeIndex = -1;
  let timer = null;
  let controller = null;
  let searchPending = false;
  let searchGeneration = 0;
  let suppressSearch = false;

  function closeSuggestions() {
    list.replaceChildren();
    list.hidden = true;
    activeIndex = -1;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
  }

  function setActive(index) {
    activeIndex = index;
    Array.from(list.querySelectorAll("[role=\"option\"]")).forEach((option, optionIndex) => {
      const active = optionIndex === index;
      option.classList.toggle("is-active", active);
      option.setAttribute("aria-selected", String(active));
    });
    const activeOption = list.children[index];
    if (activeOption) input.setAttribute("aria-activedescendant", activeOption.id);
  }

  function chooseSuggestion(suggestion) {
    clearTimeout(timer);
    controller?.abort();
    input.value = suggestion.label;
    if (suggestion.countrycode) input.dataset.countryCode = suggestion.countrycode;
    else delete input.dataset.countryCode;
    if (Number.isFinite(suggestion.latitude) && Number.isFinite(suggestion.longitude)) {
      input.dataset.latitude = String(suggestion.latitude);
      input.dataset.longitude = String(suggestion.longitude);
    } else {
      delete input.dataset.latitude;
      delete input.dataset.longitude;
    }
    suppressSearch = true;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    input.dispatchEvent(new CustomEvent("locationselected", {
      bubbles: true,
      detail: suggestion
    }));
    closeSuggestions();
    status.textContent = `${suggestion.label} bolo vybrané.`;
  }

  function renderSuggestions(results) {
    list.replaceChildren();
    suggestions = addressRequiresPostcode(input)
      ? results.filter((suggestion) => suggestion.countrycode === "SK" &&
        /^\d{3}\s?\d{2}$/.test(suggestion.postcode || "") &&
        addressHasValidPostcode(input, suggestion.label))
      : results;
    activeIndex = -1;
    if (!suggestions.length) {
      list.hidden = true;
      input.setAttribute("aria-expanded", "false");
      status.textContent = addressRequiresPostcode(input)
        ? "Nenašiel sa slovenský návrh s PSČ. Presnú adresu môžete doplniť ručne."
        : input.dataset.countryRestriction?.toUpperCase() === "SK"
        ? "Preprava je dostupná iba na území Slovenska."
        : "Pre zadaný názov sa nenašiel návrh. Adresu môžete doplniť ručne.";
      return;
    }

    suggestions.forEach((suggestion, index) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "location-suggestion";
      option.id = `${list.id}-option-${index}`;
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", "false");
      const streetLine = document.createElement("span");
      streetLine.className = "location-suggestion-street";
      if (suggestion.companyName) {
        const companyName = document.createElement("strong");
        companyName.textContent = `${suggestion.companyName} · `;
        streetLine.append(companyName);
      }
      streetLine.append(document.createTextNode(suggestion.streetLine || suggestion.label));
      option.append(streetLine);
      if (suggestion.locationLine) {
        const locationLine = document.createElement("span");
        locationLine.className = "location-suggestion-location";
        locationLine.textContent = suggestion.locationLine;
        option.append(locationLine);
      }
      option.addEventListener("mousedown", (event) => event.preventDefault());
      option.addEventListener("click", () => chooseSuggestion(suggestion));
      option.addEventListener("mouseenter", () => setActive(index));
      list.append(option);
    });
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    status.textContent = `${suggestions.length} návrhov miest alebo adres.`;
  }

  async function searchLocations(query) {
    controller?.abort();
    controller = new AbortController();
    const signal = controller.signal;
    const companyMatches = companyLocationSuggestions
      .map((location) => ({
        ...location,
        relevance: locationMatchScore(query, {
          street: location.streetLine,
          postcode: location.postcode,
          settlement: location.settlement,
          companyName: location.companyName
        })
      }))
      .filter((location) => location.relevance !== null);
    if (companyMatches.length) {
      renderSuggestions(companyMatches);
      status.textContent = `${companyMatches.length} lokalít spoločnosti; načítavam ďalšie návrhy…`;
    } else {
      status.textContent = "Vyhľadávam adresy a mestá…";
    }

    try {
      const countryRestriction = input.dataset.countryRestriction?.toUpperCase();
      const generalFeatures = await photonApiFeatures(
        query,
        countryRestriction ? { countrycode: countryRestriction } : {},
        signal
      );
      if (signal.aborted) return;

      const supportedGeneralFeatures = generalFeatures.filter((feature) =>
        isSupportedEuropeanFeature(feature) &&
        Array.isArray(feature.geometry?.coordinates) &&
        feature.geometry.coordinates.length >= 2 &&
        feature.geometry.coordinates.every(Number.isFinite)
      );
      const cityFeatures = supportedGeneralFeatures.filter((feature) => photonFeatureFields(feature).isCity);
      const cityCandidates = cityFeatures
        .filter((feature) => cityFeatureMatchesQuery(query, feature))
        .map((feature, index) => {
          const fields = photonFeatureFields(feature);
          return {
            feature,
            fields,
            index,
            countrycode: String(feature.properties?.countrycode || "").toUpperCase(),
            relevance: locationMatchScore(query, fields),
            exact: normalizeLocationText(fields.placeName) === normalizeLocationText(query),
            nameTokens: locationTextTokens(fields.placeName)
          };
        });
      cityCandidates.sort((first, second) => {
        if ((first.countrycode === "SK") !== (second.countrycode === "SK")) {
          return first.countrycode === "SK" ? -1 : 1;
        }
        if (first.exact !== second.exact) return Number(second.exact) - Number(first.exact);
        return (second.relevance || 0) - (first.relevance || 0) || first.index - second.index;
      });

      let cityDivisionFeatures = [];
      let cityLocalityFeatures = [];
      const primaryCity = cityCandidates[0];
      if (primaryCity) {
        const parentCity = primaryCity.fields.placeName;
        const countrycode = primaryCity.countrycode;
        status.textContent = "Načítavam mestské časti a lokality…";
        let cityAreaFeatures = [];
        try {
          cityAreaFeatures = await photonApiFeatures(parentCity, {
            layer: ["district", "locality"],
            countrycode
          }, signal);
        } catch (error) {
          if (error.name === "AbortError" || signal.aborted) return;
        }
        if (signal.aborted) return;

        const validCityAreaFeatures = cityAreaFeatures.filter((feature) =>
          isSupportedEuropeanFeature(feature) &&
          String(feature.properties?.countrycode || "").toUpperCase() === countrycode &&
          Array.isArray(feature.geometry?.coordinates) &&
          feature.geometry.coordinates.length >= 2 &&
          feature.geometry.coordinates.every(Number.isFinite)
        );
        const districtNames = new Set();
        cityDivisionFeatures = validCityAreaFeatures.filter((feature) => {
          const fields = photonFeatureFields(feature);
          const belongsToCity = !fields.settlement ||
            normalizeLocationText(fields.settlement) === normalizeLocationText(parentCity);
          const isNotCityDuplicate = normalizeLocationText(fields.placeName) !== normalizeLocationText(parentCity);
          if (!fields.isDivision || !fields.placeName || !belongsToCity || !isNotCityDuplicate) {
            return false;
          }
          districtNames.add(normalizeLocationText(fields.placeName));
          return true;
        });

        cityLocalityFeatures = validCityAreaFeatures.filter((feature) => {
          const fields = photonFeatureFields(feature);
            if ((!fields.isDivision && !fields.isLocality) || !fields.placeName ||
              normalizeLocationText(fields.placeName) === normalizeLocationText(parentCity)) return false;
          if (fields.settlement) {
            return normalizeLocationText(fields.settlement) === normalizeLocationText(parentCity);
          }
          return Boolean(fields.district && districtNames.has(normalizeLocationText(fields.district)));
        });
      }

      const citySuggestions = cityFeatures
        .map((feature, index) => geocoderSuggestion(feature, index, query))
        .filter((suggestion) => suggestion && suggestion.relevance !== null)
        .map((suggestion) => primaryCity && suggestion.countrycode !== primaryCity.countrycode
          ? { ...suggestion, priority: 5 }
          : suggestion);
      const citySuggestionKeys = new Set(citySuggestions
        .filter((suggestion) => suggestion.isCity)
        .map((suggestion) => `${normalizeLocationText(suggestion.placeName)}|${suggestion.countrycode}`));
      const divisionSuggestions = cityDivisionFeatures
        .map((feature, index) => geocoderSuggestion(feature, index, query, primaryCity.fields.placeName))
        .filter((suggestion) => suggestion && suggestion.relevance !== null &&
          !citySuggestionKeys.has(`${normalizeLocationText(suggestion.placeName)}|${suggestion.countrycode}`));
      const localitySuggestions = cityLocalityFeatures
        .map((feature, index) => geocoderSuggestion(feature, index, query, primaryCity.fields.placeName))
        .filter((suggestion) => suggestion && suggestion.relevance !== null &&
          !citySuggestionKeys.has(`${normalizeLocationText(suggestion.placeName)}|${suggestion.countrycode}`));
      const generalSuggestions = generalFeatures
        .map((feature, index) => geocoderSuggestion(feature, index, query, primaryCity?.fields.placeName || ""))
        .filter((suggestion) => suggestion && suggestion.relevance !== null && !suggestion.duplicateCompany &&
          !(suggestion.isDivision && citySuggestionKeys.has(`${normalizeLocationText(suggestion.placeName)}|${suggestion.countrycode}`)))
        .map((suggestion) => primaryCity && suggestion.countrycode !== primaryCity.countrycode
          ? { ...suggestion, priority: 5 }
          : suggestion)
        .filter((suggestion) => primaryCity?.countrycode !== "SK" || suggestion.countrycode !== "SK" ||
          suggestion.isCity || !suggestion.settlement ||
          normalizeLocationText(suggestion.settlement) === normalizeLocationText(primaryCity.fields.placeName));
      const results = [...companyMatches, ...citySuggestions, ...divisionSuggestions, ...localitySuggestions, ...generalSuggestions];

      results.sort((first, second) => {
        if (first.source === "company" || second.source === "company") {
          return first.source === "company" ? -1 : 1;
        }
        const prioritizeSlovakia = primaryCity?.countrycode !== "SK";
        if (prioritizeSlovakia && (first.countrycode === "SK") !== (second.countrycode === "SK")) {
          return first.countrycode === "SK" ? -1 : 1;
        }
        const firstGroup = first.source === "company" ? 0 : first.priority;
        const secondGroup = second.source === "company" ? 0 : second.priority;
        if (firstGroup !== secondGroup) return firstGroup - secondGroup;
        if (!prioritizeSlovakia && (first.countrycode === "SK") !== (second.countrycode === "SK")) {
          return first.countrycode === "SK" ? -1 : 1;
        }
        if (Boolean(first.exact) !== Boolean(second.exact)) return Number(second.exact) - Number(first.exact);
        if (first.relevance !== second.relevance) return second.relevance - first.relevance;
        if (first.completeness !== second.completeness) return second.completeness - first.completeness;
        if (first.source === "company") return 0;
        return first.index - second.index;
      });

      const seenLabels = new Set();
      const seenDisplayRows = new Set();
      const seenLocations = new Set();
      const uniqueResults = results.filter((result) => {
        const labelKey = normalizeLocationText(result.label);
        const displayKey = normalizeLocationText(`${result.streetLine} ${result.locationLine}`);
        const locationKey = locationSuggestionKey(result);
        if (seenLabels.has(labelKey) || seenDisplayRows.has(displayKey) || seenLocations.has(locationKey)) return false;
        seenLabels.add(labelKey);
        seenDisplayRows.add(displayKey);
        seenLocations.add(locationKey);
        return true;
      });
      renderSuggestions(uniqueResults);
    } catch (error) {
      if (error.name === "AbortError" || signal.aborted) return;
      if (companyMatches.length) {
        renderSuggestions(companyMatches);
        status.textContent = `${companyMatches.length} lokalít spoločnosti; ostatné návrhy nie sú dostupné.`;
        return;
      }
      closeSuggestions();
      status.textContent = "Návrhy sa nepodarilo načítať. Názov môžete doplniť ručne.";
    }
  }

  function clearIncompleteAddress() {
    if (input.dataset.addressIncomplete === "true") {
      const hint = input.closest(".location-autocomplete")?.querySelector(".location-autocomplete-hint");
      if (hint) hint.textContent = "Doplňte ulicu, číslo domu a PSČ; presnú adresu môžete zadať aj ručne.";
    }
    delete input.dataset.addressIncomplete;
  }

  input.addEventListener("input", () => {
    clearIncompleteAddress();
    clearTimeout(timer);
    controller?.abort();
    searchPending = false;
    searchGeneration += 1;
    if (suppressSearch) {
      suppressSearch = false;
      closeSuggestions();
      return;
    }
    delete input.dataset.countryCode;
    delete input.dataset.latitude;
    delete input.dataset.longitude;
    const query = input.value.trim();
    if (query.length < 2) {
      controller?.abort();
      closeSuggestions();
      status.textContent = "";
      return;
    }
    closeSuggestions();
    status.textContent = "Vyhľadávam adresy a mestá…";
    timer = setTimeout(() => {
      timer = null;
      searchPending = true;
      const generation = ++searchGeneration;
      searchLocations(query).finally(() => {
        if (generation === searchGeneration) searchPending = false;
      });
    }, 120);
  });

  input.addEventListener("locationreset", () => {
    clearIncompleteAddress();
    clearTimeout(timer);
    controller?.abort();
    timer = null;
    searchPending = false;
    searchGeneration += 1;
    closeSuggestions();
    status.textContent = "";
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (!list.hidden && suggestions.length) {
        chooseSuggestion(suggestions[activeIndex >= 0 ? activeIndex : 0]);
      } else {
        status.textContent = timer !== null || searchPending
          ? "Počkajte na dokončenie vyhľadávania adries."
          : "Na odoslanie formulára použite tlačidlo.";
      }
      return;
    }
    if (list.hidden) {
      if (event.key === "Enter" && (timer !== null || searchPending)) {
        event.preventDefault();
        status.textContent = "Počkajte na dokončenie vyhľadávania adries.";
        return;
      }
      if (event.key === "Escape") {
        controller?.abort();
        closeSuggestions();
      }
      return;
    }
    const options = Array.from(list.querySelectorAll("[role=\"option\"]"));
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive(Math.min(activeIndex + 1, options.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(Math.max(activeIndex - 1, 0));
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      chooseSuggestion(suggestions[activeIndex]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      controller?.abort();
      closeSuggestions();
    }
  });

  input.addEventListener("blur", () => {
    setTimeout(() => {
      controller?.abort();
      closeSuggestions();
    }, 120);
  });
}

window.NoLimitLocationSearch = Object.freeze({
  setup: setupLocationAutocomplete,
  hasValidPostcode: addressHasValidPostcode,
  validateRestrictedAddress,
  validateRestrictedAddresses
});
document.querySelectorAll("[data-location-autocomplete]").forEach(setupLocationAutocomplete);

function normalizedCompleteAddress(value) {
  return normalizeLocationText(value)
    .replace(/([a-z])([0-9])/g, "$1 $2")
    .replace(/([0-9])([a-z])/g, "$1 $2")
    .replace(/\b(?:slovensko|slovakia|sk)\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b(\d{3})\s+(\d{2})\b/g, "$1$2");
}

window.NoLimitAddressPair = Object.freeze({
  bind(form, loadingField, deliveryField) {
    if (!form || !loadingField || !deliveryField) return { validate: () => true };
    const fields = [loadingField, deliveryField];
    let duplicate = false;
    const message = "Miesto nakládky a vykládky nesmie byť rovnaké.";
    const update = () => {
      const loading = normalizedCompleteAddress(loadingField.value);
      const delivery = normalizedCompleteAddress(deliveryField.value);
      const sameAddress = Boolean(loading && delivery && loading === delivery);
      if (sameAddress) {
        duplicate = true;
        fields.forEach((field) => window.NoLimitFormValidation.showFieldError(field, message));
        return false;
      }
      if (duplicate) {
        duplicate = false;
        fields.forEach((field) => {
          window.NoLimitFormValidation.clearFieldError(field);
          if (field.value.trim()) {
            window.NoLimitFormValidation.validateField(field);
            validateRestrictedAddressField(field);
          }
        });
      }
      return true;
    };
    const updateChangedAddress = (event) => {
      if (event.target === loadingField || event.target === deliveryField) update();
    };
    for (const eventName of ["input", "change", "locationselected", "locationreset"]) {
      form.addEventListener(eventName, updateChangedAddress, true);
    }
    update();
    const validator = Object.freeze({ validate: update });
    addressPairValidators.set(form, validator);
    return validator;
  }
});

function savedAddressesForCurrentAccount() {
  let account = null;
  try { account = JSON.parse(sessionStorage.getItem("nl-current-account") || "null"); } catch { account = null; }
  if (!account || typeof account.login !== "string") return [];
  if (account.type === "personal") {
    const state = readPersonalStateFor(account.login);
    return (Array.isArray(state?.addresses) ? state.addresses : [])
      .filter((address) => typeof address?.address === "string" && address.address.trim() &&
        !isForeignShippingAddress(address.address))
      .map((address) => ({
        ...address,
        location: address.location || coordinatesForKnownCompanyAddress(address.address)
      }))
      .sort((first, second) => Number(Boolean(second.default)) - Number(Boolean(first.default)));
  }
  if (account.type === "business") {
    try {
      const savedProfile = JSON.parse(localStorage.getItem(`nl-company-profile:${account.login}`) || "null");
      const address = savedProfile?.address || account.address || "";
      return address && !isForeignShippingAddress(address)
        ? [{ id: `company-${account.login}`, label: "Sídlo firmy", address, default: true,
          location: savedProfile?.addressLocation || account.addressLocation || coordinatesForKnownCompanyAddress(address) }]
        : [];
    } catch { return []; }
  }
  return [];
}

function setupSavedAddressPickers() {
  const addresses = savedAddressesForCurrentAccount();
  document.querySelectorAll("[data-saved-address-for]").forEach((picker) => {
    const input = document.getElementById(picker.dataset.savedAddressFor);
    const fieldLabel = picker.closest("label");
    if (!input || !fieldLabel) return;
    const availableAddresses = addressRequiresPostcode(input)
      ? addresses.filter((address) => addressHasValidPostcode(input, address.address))
      : addresses;
    picker.replaceChildren(new Option("Vybrať uloženú adresu", ""));
    fieldLabel.hidden = availableAddresses.length === 0;
    availableAddresses.forEach((address, index) => {
      const label = `${address.default ? "Predvolená · " : ""}${address.label}: ${address.address}`;
      const option = new Option(label, String(index));
      option.dataset.address = address.address;
      if (Number.isFinite(address.location?.latitude)) option.dataset.latitude = String(address.location.latitude);
      if (Number.isFinite(address.location?.longitude)) option.dataset.longitude = String(address.location.longitude);
      picker.add(option);
    });

    const writeCoordinates = (location) => {
      const latitudeTarget = input.dataset.latitudeTarget && document.querySelector(input.dataset.latitudeTarget);
      const longitudeTarget = input.dataset.longitudeTarget && document.querySelector(input.dataset.longitudeTarget);
      if (latitudeTarget) latitudeTarget.value = Number.isFinite(location?.latitude) ? String(location.latitude) : "";
      if (longitudeTarget) longitudeTarget.value = Number.isFinite(location?.longitude) ? String(location.longitude) : "";
    };
    let applyingSavedAddress = false;
    input.addEventListener("input", () => {
      if (applyingSavedAddress) return;
      picker.value = "";
      writeCoordinates(null);
    });
    input.addEventListener("locationreset", () => writeCoordinates(null));
    input.addEventListener("locationselected", (event) => {
      const location = event.detail || {};
      if (location.source !== "saved-address") picker.value = "";
      writeCoordinates(location);
    });
    picker.addEventListener("change", () => {
      const address = availableAddresses[Number(picker.value)];
      if (!address) return;
      applyingSavedAddress = true;
      input.value = address.address;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("locationreset"));
      input.dataset.countryCode = "SK";
      if (Number.isFinite(address.location?.latitude) && Number.isFinite(address.location?.longitude)) {
        input.dataset.latitude = String(address.location.latitude);
        input.dataset.longitude = String(address.location.longitude);
      } else {
        delete input.dataset.latitude;
        delete input.dataset.longitude;
      }
      input.dispatchEvent(new CustomEvent("locationselected", {
        bubbles: true,
        detail: {
          label: address.address,
          latitude: address.location?.latitude,
          longitude: address.location?.longitude,
          countrycode: "SK",
          source: "saved-address"
        }
      }));
      picker.value = String(availableAddresses.indexOf(address));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      applyingSavedAddress = false;
    });
  });
}

window.NoLimitSavedAddresses = Object.freeze({
  list: savedAddressesForCurrentAccount,
  selectFor(inputId, address) {
    const picker = Array.from(document.querySelectorAll("[data-saved-address-for]"))
      .find((candidate) => candidate.dataset.savedAddressFor === inputId.replace(/^#/, ""));
    if (!picker) return false;
    const option = Array.from(picker.options).find((candidate) => candidate.dataset.address === address);
    if (!option) return false;
    picker.value = option.value;
    picker.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }
});
setupSavedAddressPickers();

document.querySelectorAll(".password-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.parentElement.querySelector("input");
    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    button.setAttribute("aria-pressed", String(!showing));
    const label = button.getAttribute("aria-label") || "";
    if (label.includes("potvrdenie")) {
      button.setAttribute("aria-label", showing ? "Zobraziť potvrdenie hesla" : "Skryť potvrdenie hesla");
    } else {
      button.setAttribute("aria-label", showing ? "Zobraziť heslo" : "Skryť heslo");
    }
    button.textContent = showing ? "Zobraziť" : "Skryť";
  });
});

const trackingData = {
  "101": {
    status: "Prijatá",
    currentLocation: "Sklad – Bratislava",
    deliveryAddress: "Hlavná 1, Košice",
    deliveryMethod: "address",
    estimatedDelivery: "2026-12-10T14:30",
    deliveredAt: null,
    branch: {
      name: "Pobočka Bratislava",
      pickupAddress: "Pobočka Bratislava",
      email: "bratislava@example.test"
    },
    editable: true
  },
  "102": {
    status: "V preprave",
    currentLocation: "Preprava medzi skladmi – Bratislava",
    deliveryAddress: "Karpatská 8, Bratislava",
    deliveryMethod: "address",
    estimatedDelivery: "2026-12-12T12:00",
    deliveredAt: null,
    delayed: true,
    branch: {
      name: "Pobočka Bratislava",
      pickupAddress: "Pobočka Bratislava",
      email: "bratislava@example.test"
    },
    editable: true
  },
  "103": {
    status: "Doručená",
    currentLocation: "Miesto doručenia – Košice",
    deliveryAddress: "Trieda SNP 88, Košice",
    deliveryMethod: "address",
    estimatedDelivery: null,
    deliveredAt: "2026-12-01T10:20",
    branch: {
      name: "Pobočka Košice",
      pickupAddress: "Pobočka Košice",
      email: "kosice@example.test"
    },
    editable: false
  },
  "TEST-ZAS-001": {
    status: "Doručená",
    currentLocation: "Miesto doručenia – Košice",
    deliveryAddress: "Hlavná 1, Košice",
    deliveryMethod: "address",
    estimatedDelivery: null,
    deliveredAt: "2026-11-20",
    branch: {
      name: "Pobočka Košice",
      pickupAddress: "Pobočka Košice",
      email: "kosice@example.test"
    },
    editable: false
  },
  "TEST-001": {
    status: "Prijatá",
    currentLocation: "Sklad – Bratislava",
    deliveryAddress: "Dunajská 5, Bratislava",
    deliveryMethod: "address",
    estimatedDelivery: "2026-12-11T14:30",
    deliveredAt: null,
    branch: {
      name: "Pobočka Bratislava",
      pickupAddress: "Pobočka Bratislava",
      email: "bratislava@example.test"
    },
    editable: true
  },
  "TEST-002": {
    status: "V preprave",
    currentLocation: "Preprava medzi skladmi – Bratislava",
    deliveryAddress: "Staromestská 3, Bratislava",
    deliveryMethod: "address",
    estimatedDelivery: "2026-12-14T12:00",
    deliveredAt: null,
    delayed: true,
    branch: {
      name: "Pobočka Bratislava",
      pickupAddress: "Pobočka Bratislava",
      email: "bratislava@example.test"
    },
    editable: true
  },
  "TEST-003": {
    status: "V doručovaní",
    currentLocation: "Rozvoz kuriérom – Žilina",
    deliveryAddress: "Mariánske námestie 1, Žilina",
    deliveryMethod: "address",
    estimatedDelivery: "2026-12-10T16:45",
    deliveredAt: null,
    branch: {
      name: "Pobočka Žilina",
      pickupAddress: "Pobočka Žilina",
      email: "zilina@example.test"
    },
    editable: false
  },
  "TEST-004": {
    status: "Doručená",
    currentLocation: "Miesto doručenia – Košice",
    deliveryAddress: "Trieda SNP 88, Košice",
    deliveryMethod: "address",
    estimatedDelivery: null,
    deliveredAt: "2026-12-01T10:20",
    branch: {
      name: "Pobočka Košice",
      pickupAddress: "Pobočka Košice",
      email: "kosice@example.test"
    },
    editable: false
  },
  "TEST-ODBER-001": {
    status: "Pripravená na osobný odber",
    currentLocation: "Sklad Žilina – Strečno",
    deliveryAddress: "SNP 170, Strečno",
    deliveryMethod: "branch",
    estimatedDelivery: null,
    deliveredAt: null,
    branch: {
      name: "Sklad Žilina",
      pickupAddress: "SNP 170, Strečno",
      email: "zilina@example.test"
    },
    pickup: {
      warehouseName: "Sklad Žilina",
      address: "SNP 170, Strečno",
      hours: "Utorok – piatok 11:00 – 19:00; sobota 09:00 – 15:00; nedeľa a pondelok zatvorené.",
      instructions: "Pri prevzatí uveďte číslo zásielky a predložte doklad totožnosti. Zásielku vám vydá pracovník skladu.",
      readyAt: "2026-12-10T11:00",
      locationId: "zilina"
    },
    editable: false
  }
};

const slovakFallbackAddress = `${companyLocations.headquarters.address.split(",")[0].trim()}, ${companyLocations.headquarters.postcode} ${companyLocations.headquarters.settlement}, Slovensko`;

function sanitizePersonalAddressState(state) {
  if (!state || typeof state !== "object" || Array.isArray(state)) return state;
  const addresses = Array.isArray(state.addresses)
    ? state.addresses.filter((entry) => !isForeignShippingAddress(entry?.address))
    : [];
  if (addresses.length && !addresses.some((entry) => entry.default)) addresses[0].default = true;
  const preferences = { ...(state.preferences || {}) };
  if (isForeignShippingAddress(preferences.address)) {
    preferences.address = addresses.find((entry) => entry.default)?.address || "";
  }
  if (preferences.time && !validTimeEntryPattern.test(String(preferences.time))) {
    preferences.time = "";
  }
  const pickup = findPickupLocation(preferences.pickup);
  preferences.pickup = pickup?.id || "";
  return { ...state, addresses, preferences };
}

function migrateStoredSlovakAddresses() {
  try {
    for (const key of Object.keys(localStorage)) {
      try {
        const stored = JSON.parse(localStorage.getItem(key));
        if (key.startsWith("nl-personal:") && stored && typeof stored === "object") {
          const cleaned = sanitizePersonalAddressState(stored);
          if (JSON.stringify(cleaned) !== JSON.stringify(stored)) {
            localStorage.setItem(key, JSON.stringify(cleaned));
          }
        } else if (key.startsWith("nl-company-profile:") &&
            stored && typeof stored.address === "string" && isForeignShippingAddress(stored.address)) {
          localStorage.setItem(key, JSON.stringify({ ...stored, address: slovakFallbackAddress }));
        }
      } catch {
        // Keep unrelated or unreadable site data intact.
      }
    }

    for (const key of Object.keys(sessionStorage)) {
      if (!key.startsWith("nl-personal:")) continue;
      try {
        if (localStorage.getItem(key)) {
          sessionStorage.removeItem(key);
          continue;
        }
        const legacyState = JSON.parse(sessionStorage.getItem(key));
        const cleaned = sanitizePersonalAddressState(legacyState);
        localStorage.setItem(key, JSON.stringify(cleaned));
        sessionStorage.removeItem(key);
      } catch {
        // Keep legacy state in place if migration cannot be completed.
      }
    }

    const savedDeliveriesKey = "no-limit-logistics-delivery-changes";
    const savedDeliveriesText = localStorage.getItem(savedDeliveriesKey);
    if (savedDeliveriesText) {
      try {
        const savedDeliveries = JSON.parse(savedDeliveriesText);
        let changed = false;
        for (const [number, delivery] of Object.entries(savedDeliveries)) {
          if (!delivery || typeof delivery !== "object") continue;
          if (delivery.method === "branch") {
            const pickup = findPickupLocation(delivery.pickup) || pickupLocations[0];
            const pickupAddress = pickupLocationLabel(pickup);
            if (delivery.pickup !== pickup.id || delivery.address !== pickupAddress) {
              savedDeliveries[number] = { ...delivery, pickup: pickup.id, address: pickupAddress };
              changed = true;
            }
          } else if (isForeignShippingAddress(delivery.address)) {
            const fallback = trackingData[number]?.deliveryAddress || slovakFallbackAddress;
            savedDeliveries[number] = { ...delivery, address: fallback, pickup: "" };
            changed = true;
          }
        }
        if (changed) localStorage.setItem(savedDeliveriesKey, JSON.stringify(savedDeliveries));
      } catch {
        // Do not discard other delivery records if a legacy value is malformed.
      }
    }

    try {
      const requestStore = readClientRequestStore();
      let changed = false;
      for (const [login, records] of Object.entries(requestStore)) {
        if (!Array.isArray(records)) continue;
        const cleanRecords = records.filter((record) =>
          !isForeignShippingAddress(record?.loadingPlace) &&
          !isForeignShippingAddress(record?.deliveryPlace)
        );
        if (cleanRecords.length !== records.length) {
          requestStore[login] = cleanRecords;
          changed = true;
        }
      }
      if (changed) localStorage.setItem(clientRequestStorageKey, JSON.stringify(requestStore));
    } catch {
      // Leave malformed request storage untouched so it can be recovered separately.
    }
  } catch {
    // Storage may be disabled; normal in-memory demo behavior should still work.
  }

  for (const key of ["nl-accounts", "nl-current-account"]) {
    try {
      const value = sessionStorage.getItem(key);
      if (!value) continue;
      const parsed = JSON.parse(value);
      const sanitizeAccount = (account) => account && typeof account === "object" &&
        isForeignShippingAddress(account.address)
        ? { ...account, address: slovakFallbackAddress }
        : account;
      const cleaned = Array.isArray(parsed) ? parsed.map(sanitizeAccount) : sanitizeAccount(parsed);
      if (JSON.stringify(cleaned) !== JSON.stringify(parsed)) {
        sessionStorage.setItem(key, JSON.stringify(cleaned));
      }
    } catch {
      // Preserve valid session data even if an unrelated account entry is malformed.
    }
  }

  for (const handoffKey of ["nl-calculator-order-handoff", "nl-shipment-calculator", "nl-order-completion"]) {
    try {
      const handoff = JSON.parse(sessionStorage.getItem(handoffKey) || "null");
      const addresses = [handoff?.origin, handoff?.destination, handoff?.loadingPlace, handoff?.deliveryPlace];
      if (addresses.some(isForeignShippingAddress)) sessionStorage.removeItem(handoffKey);
    } catch {
      sessionStorage.removeItem(handoffKey);
    }
  }
}

migrateStoredSlovakAddresses();

const demoPickup = sessionStorage.getItem("nl-demo-pickup-at");
if (demoPickup) {
  trackingData["TEST-ODBER-001"].status = "Prevzatá zákazníkom";
  trackingData["TEST-ODBER-001"].currentLocation = "Prevzatá zákazníkom – Sklad Žilina";
  trackingData["TEST-ODBER-001"].pickup.pickedUpAt = demoPickup;
}

function addPersonalNotification(number, message) {
  try {
    const account = JSON.parse(sessionStorage.getItem("nl-current-account") || "null");
    if (account?.type !== "personal" || account.login !== "demo.osoba" ||
        !["TEST-001", "TEST-002", "TEST-004", "TEST-ODBER-001"].includes(number)) return true;
    const key = `nl-personal-notifications:${account.login}`;
    const notifications = JSON.parse(sessionStorage.getItem(key) || "[]");
    notifications.push({ text: `${number}: ${message}`, read: false });
    sessionStorage.setItem(key, JSON.stringify(notifications));
    return true;
  } catch (error) {
    console.error("Upozornenie sa nepodarilo uložiť.", error);
    return false;
  }
}

const trackingForm = document.querySelector("#tracking-form");
if (trackingForm) {
  const trackingInput = document.querySelector("#tracking-number");
  const trackingResult = document.querySelector("#tracking-result");
  const trackingContent = document.querySelector("#tracking-content");
  const trackingEmpty = document.querySelector("#tracking-empty");
  const trackingMessage = document.querySelector("#tracking-message");
  const trackingCardLabel = document.querySelector("#tracking-card-label");
  const deliveryForm = document.querySelector("#delivery-form");
  const deliveryMessage = document.querySelector("#delivery-message");
  const deliveryAddressField = document.querySelector("#delivery-address");
  const deliveryAddressLabel = document.querySelector("#delivery-address-label");
  const deliverySavedAddressField = document.querySelector("#delivery-saved-address-field");
  const deliverySavedAddressPicker = document.querySelector("#delivery-saved-address");
  const deliveryPickupField = document.querySelector("#delivery-pickup-field");
  const deliveryPickup = document.querySelector("#delivery-pickup");
  const deliveryMethodField = document.querySelector("#delivery-method");
  const deliveryDateField = document.querySelector("#delivery-date");
  deliveryPickup.replaceChildren(new Option("Vyberte odberné miesto", ""));
  pickupLocations.forEach((location) => deliveryPickup.add(new Option(pickupLocationLabel(location), location.id)));
  const deliverySlotOptions = Array.from(deliveryDateField.options)
    .filter((option) => option.value)
    .map((option) => ({ value: option.value, label: option.textContent }));
  const deliveryMethods = {
    address: "Doručenie na adresu",
    branch: "Osobný odber na pobočke"
  };
  const availableDeliveryDates = new Set(deliverySlotOptions.map((option) => option.value));
  const publishedPickupHours = Object.freeze({ weekdays: [2, 3, 4, 5], weekdayStart: 11 * 60, weekdayEnd: 19 * 60, saturdayStart: 9 * 60, saturdayEnd: 15 * 60 });
  const pickupHoursByLocation = new Map(pickupLocations.map((location) => [location.id, publishedPickupHours]));
  const deliveryStorageKey = "no-limit-logistics-delivery-changes";
  const savedDeliveries = Object.create(null);
  let deliveryStorageError = "";
  let activeTrackingNumber = "";
  let addressBeforeBranch = "";
  let previousDeliveryMethod = "address";

  try {
    const stored = localStorage.getItem(deliveryStorageKey);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new TypeError("Invalid saved delivery data");
      }
      for (const [number, delivery] of Object.entries(parsed)) {
        if (!Object.hasOwn(trackingData, number)) continue;
        if (
          !delivery ||
          typeof delivery.address !== "string" ||
          typeof delivery.date !== "string" ||
          !Object.hasOwn(deliveryMethods, delivery.method)
        ) {
          throw new TypeError("Invalid saved delivery entry");
        }
        const result = trackingData[number];
        savedDeliveries[number] = {
          address: delivery.address,
          pickup: pickupLocations.some((location) => location.id === delivery.pickup) ? delivery.pickup : "",
          date: availableDeliveryDates.has(delivery.date)
            ? delivery.date
            : result.estimatedDelivery?.slice(0, 16) || result.deliveredAt?.slice(0, 16) || "",
          method: delivery.method
        };
      }
    }
  } catch (_error) {
    deliveryStorageError = "Uložené zmeny doručenia sa nepodarilo načítať z tohto prehliadača.";
  }

  function showTrackingResult() {
    trackingResult.hidden = false;
    trackingResult.focus({ preventScroll: true });
    trackingResult.scrollIntoView({
      block: "nearest",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  }

  function dateLabel(value) {
    if (!value) return "Údaj nie je k dispozícii";
    const date = new Date(value.length === 10 ? `${value}T12:00:00` : value);
    if (Number.isNaN(date.getTime())) return "Údaj nie je k dispozícii";
    return new Intl.DateTimeFormat("sk-SK", {
      dateStyle: "long",
      ...(value.length > 10 ? { timeStyle: "short" } : {})
    }).format(date);
  }

  function clearDeliveryMessage() {
    window.NoLimitFormFeedback.clear(deliveryMessage, deliveryForm.querySelector('button[type="submit"]'));
  }

  function renderTracking(number, result, revealResult = true) {
    const saved = savedDeliveries[number] || {};
    const method = saved.method || result.deliveryMethod;
    const branchPickup = method === "branch";
    const branch = result.branch;
    const pickup = result.pickup;
    const routeLabels = branchPickup
      ? ["Prijatá", "V preprave", "Pripravená na osobný odber", "Prevzatá zákazníkom"]
      : ["Prijatá", "V preprave", "V doručovaní", "Doručená"];
    const statusIndex = routeLabels.indexOf(result.status);
    document.querySelector("#tracking-number-value").textContent = number;
    document.querySelector("#tracking-status").textContent = result.status;
    document.querySelector("#tracking-location").textContent =
      result.currentLocation || "Údaj nie je k dispozícii";
    document.querySelector("#tracking-method").textContent =
      deliveryMethods[method] || "Údaj nie je k dispozícii";
    document.querySelector("#tracking-address-label").textContent =
      branchPickup ? "Miesto odberu" : "Adresa doručenia";
    document.querySelector("#tracking-address").textContent =
      saved.address || (branchPickup ? branch.pickupAddress : result.deliveryAddress) || "Údaj nie je k dispozícii";
    document.querySelector("#tracking-address-detail").hidden = Boolean(pickup);
    document.querySelector("#tracking-time-label").textContent =
      pickup
        ? result.status === "Prevzatá zákazníkom" ? "Prevzaté" : "Pripravená na odber od"
        : branchPickup
        ? "Zvolený termín osobného odberu"
        : result.status === "Doručená"
        ? "Doručené"
        : result.delayed
          ? "Aktualizovaný termín doručenia"
          : "Predpokladané doručenie";
    document.querySelector("#tracking-time").textContent =
      dateLabel(
        pickup
          ? pickup.pickedUpAt || pickup.readyAt
          : saved.date || (result.status === "Doručená" ? result.deliveredAt : result.estimatedDelivery)
      );
    const delayNotice = document.querySelector("#tracking-delay");
    delayNotice.hidden = !result.delayed;
    delayNotice.textContent = result.delayed
      ? "Zásielka má meškanie. Predpokladaný termín doručenia bol aktualizovaný."
      : "";

    document.querySelector("#tracking-branch-name").textContent = branch.name;
    document.querySelector("#tracking-branch-contact").hidden = Boolean(pickup);
    const branchEmail = document.querySelector("#tracking-branch-email");
    branchEmail.href = `mailto:${branch.email}`;
    branchEmail.textContent = branch.email;

    const pickupDetails = document.querySelector("#tracking-pickup-details");
    pickupDetails.hidden = !pickup;
    if (pickup) {
      document.querySelector("#pickup-warehouse").textContent = pickup.warehouseName;
      document.querySelector("#pickup-address").textContent = pickup.address;
      document.querySelector("#pickup-hours").textContent = pickup.hours;
      document.querySelector("#pickup-instructions").textContent = pickup.instructions;
      document.querySelector("#simulate-pickup").hidden = result.status !== "Pripravená na osobný odber";
      document.querySelector("#pickup-message").textContent =
        result.status === "Prevzatá zákazníkom"
          ? "Ukážková zásielka bola označená ako prevzatá zákazníkom."
          : "";
    }

    document.querySelectorAll("#tracking-route .route-step").forEach((step, index) => {
      step.textContent = routeLabels[index];
      step.classList.toggle("is-complete", index < statusIndex);
      step.classList.toggle("is-current", index === statusIndex);
      if (index === statusIndex) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
    document.querySelector("#tracking-route").style.setProperty(
      "--progress-width",
      `${Math.max(0, statusIndex) / 3 * 75}%`
    );
    document.querySelector("#open-delivery-edit").hidden = !result.editable;
    trackingCardLabel.textContent = "Prehľad zásielky";
    trackingEmpty.hidden = true;
    trackingMessage.hidden = true;
    trackingContent.hidden = false;
    if (revealResult) showTrackingResult();
  }

  function restoreDeliveryForm() {
    const result = trackingData[activeTrackingNumber];
    const saved = savedDeliveries[activeTrackingNumber] || {};
    const account = JSON.parse(sessionStorage.getItem("nl-current-account") || "null");
    const state = account?.type === "personal" ? window.NoLimitPersonalState.read(account.login) : null;
    const preferredAddress = state?.preferences?.address || state?.addresses?.find((item) => item.default)?.address;
    const method = saved.method || state?.preferences?.method || result.deliveryMethod;
    const pickup = findPickupLocation(saved.pickup || state?.preferences?.pickup || result.pickup?.locationId) || pickupLocations[0];
    deliveryMethodField.value = method;
    deliveryAddressField.value = saved.method === "address"
      ? saved.address || preferredAddress || result.deliveryAddress || ""
      : preferredAddress || result.deliveryAddress || "";
    deliveryPickup.value = pickup.id;
    syncDeliveryMethodFields();
    deliveryDateField.value =
      saved.date || result.estimatedDelivery?.slice(0, 16) || "";
    addressBeforeBranch = deliveryAddressField.value;
    previousDeliveryMethod = method;
    const preferenceNote = document.querySelector("#delivery-preference-note");
    const preferredTime = state?.preferences?.time;
    preferenceNote.hidden = !preferredTime;
    preferenceNote.textContent = preferredTime ? `Preferovaný čas: ${preferredTime}. Nie je garantovaným termínom.` : "";
  }

  function pickupSlotIsOpen(slotValue, locationId) {
    const hours = pickupHoursByLocation.get(locationId);
    const match = slotValue.match(/^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})$/);
    if (!hours || !match) return false;
    const weekday = new Date(`${match[1]}T12:00:00`).getDay();
    const minutes = Number(match[2]) * 60 + Number(match[3]);
    if (hours.weekdays.includes(weekday)) return minutes >= hours.weekdayStart && minutes < hours.weekdayEnd;
    return weekday === 6 && minutes >= hours.saturdayStart && minutes < hours.saturdayEnd;
  }

  function updateDeliverySlotOptions() {
    const selectedValue = deliveryDateField.value;
    const isPickup = deliveryMethodField.value === "branch";
    const options = deliverySlotOptions.filter((option) =>
      !isPickup || pickupSlotIsOpen(option.value, deliveryPickup.value)
    );
    deliveryDateField.replaceChildren(new Option("Vyberte termín", ""), ...options.map((option) => new Option(option.label, option.value)));
    deliveryDateField.value = options.some((option) => option.value === selectedValue) ? selectedValue : "";
    const note = document.querySelector("#delivery-slot-note");
    if (isPickup) {
      const location = pickupLocations.find((item) => item.id === deliveryPickup.value);
      note.textContent = `Pre ${location?.name || "odberné miesto"} sú dostupné len uvedené termíny počas otváracích hodín: utorok – piatok 11:00 – 19:00, sobota 09:00 – 15:00.`;
    } else {
      note.textContent = "Vyberte jeden z dostupných intervalov doručenia na adresu.";
    }
  }

  function syncDeliveryMethodFields() {
    const isPickup = deliveryMethodField.value === "branch";
    deliveryAddressLabel.hidden = isPickup;
    deliverySavedAddressField.hidden = isPickup || deliverySavedAddressPicker.options.length <= 1;
    deliveryAddressField.disabled = isPickup;
    deliveryAddressField.required = !isPickup;
    deliveryPickupField.hidden = !isPickup;
    deliveryPickup.disabled = !isPickup;
    deliveryPickup.required = isPickup;
    if (isPickup) deliveryAddressField.dispatchEvent(new Event("locationreset"));
    updateDeliverySlotOptions();
  }

  trackingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const number = trackingInput.value.trim().toUpperCase();
    if (!number) {
      activeTrackingNumber = "";
      trackingContent.hidden = true;
      trackingCardLabel.textContent = "Prehľad zásielky";
      trackingEmpty.hidden = true;
      trackingMessage.textContent = "Zadajte číslo zásielky.";
      trackingMessage.hidden = false;
      showTrackingResult();
      return;
    }

    const result = trackingData[number];
    if (!result) {
      activeTrackingNumber = "";
      trackingContent.hidden = true;
      trackingCardLabel.textContent = "Prehľad zásielky";
      trackingEmpty.hidden = true;
      trackingMessage.textContent = "Zásielka s týmto číslom sa nenašla.";
      trackingMessage.hidden = false;
      showTrackingResult();
      return;
    }

    activeTrackingNumber = number;
    renderTracking(number, result);
  });

  const requestedTrackingNumber = new URLSearchParams(location.search).get("tracking");
  if (requestedTrackingNumber && Object.hasOwn(trackingData, requestedTrackingNumber)) {
    trackingInput.value = requestedTrackingNumber;
    trackingForm.requestSubmit();
  }

  trackingInput.addEventListener("input", () => {
    activeTrackingNumber = "";
    trackingContent.hidden = true;
    trackingCardLabel.textContent = "Prehľad zásielky";
    trackingEmpty.textContent = "Po vyhľadaní sa tu zobrazia dostupné informácie o zásielke.";
    trackingEmpty.hidden = false;
    trackingMessage.hidden = true;
    document.querySelector("#delivery-form").hidden = true;
    clearDeliveryMessage();
  });

  document.querySelector("#open-delivery-edit").addEventListener("click", () => {
    restoreDeliveryForm();
    clearDeliveryMessage();
    deliveryForm.hidden = false;
    if (deliveryStorageError) {
      deliveryMessage.textContent = deliveryStorageError;
    }
  });

  document.querySelector("#simulate-pickup").addEventListener("click", () => {
    const result = trackingData[activeTrackingNumber];
    if (!result?.pickup || result.status !== "Pripravená na osobný odber") return;
    result.status = "Prevzatá zákazníkom";
    result.currentLocation = `${result.status} – ${result.pickup.warehouseName}`;
    result.pickup.pickedUpAt = new Date().toISOString();
    sessionStorage.setItem("nl-demo-pickup-at", result.pickup.pickedUpAt);
    const notified = addPersonalNotification(activeTrackingNumber, "Zásielka bola v ukážke označená ako prevzatá.");
    renderTracking(activeTrackingNumber, result, false);
    window.NoLimitFormFeedback.showSuccess(
      document.querySelector("#pickup-message"),
      document.querySelector("#simulate-pickup"),
      `Zásielka bola označená ako prevzatá zákazníkom.${notified ? "" : " Upozornenie sa nepodarilo uložiť."}`,
      "Prevzaté"
    );
  });

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-locations-map]");
    if (!trigger) return;
    document.querySelector("#locations-open")?.click();
    const marker = document.querySelector(`.map-marker[data-location="${trigger.dataset.location}"]`);
    marker?.click();
  });

  document.querySelector("#cancel-delivery").addEventListener("click", () => {
    restoreDeliveryForm();
    deliveryForm.hidden = true;
    clearDeliveryMessage();
  });

  deliveryForm.addEventListener("input", clearDeliveryMessage);
  deliveryForm.addEventListener("change", clearDeliveryMessage);
  deliveryAddressField.addEventListener("input", (event) => {
    if (document.querySelector("#delivery-method").value === "address") {
      addressBeforeBranch = event.currentTarget.value;
    }
  });
  deliveryMethodField.addEventListener("change", (event) => {
    const result = trackingData[activeTrackingNumber];
    const method = event.currentTarget.value;
    if (method === "branch" && previousDeliveryMethod !== "branch") {
      addressBeforeBranch = deliveryAddressField.value;
      const account = JSON.parse(sessionStorage.getItem("nl-current-account") || "null");
      const state = account?.type === "personal" ? window.NoLimitPersonalState.read(account.login) : null;
      deliveryPickup.value = findPickupLocation(state?.preferences?.pickup || result.pickup?.locationId)?.id || pickupLocations[0].id;
    } else if (method === "address" && previousDeliveryMethod === "branch") {
      deliveryAddressField.value = addressBeforeBranch || result.deliveryAddress || "";
    }
    previousDeliveryMethod = method;
    syncDeliveryMethodFields();
  });
  deliveryPickup.addEventListener("change", updateDeliverySlotOptions);
  deliveryForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearDeliveryMessage();
    if (!await window.NoLimitLocationSearch.validateRestrictedAddresses(deliveryForm)) return;
    if (!deliveryForm.reportValidity()) return;

    const method = deliveryMethodField.value;
    const selectedPickup = pickupLocations.find((location) => location.id === deliveryPickup.value);
    const updatedDelivery = {
      address: method === "branch" && selectedPickup
        ? pickupLocationLabel(selectedPickup)
        : deliveryAddressField.value.trim(),
      pickup: method === "branch" ? selectedPickup?.id || "" : "",
      date: document.querySelector("#delivery-date").value,
      method
    };
    const nextDeliveries = { ...savedDeliveries, [activeTrackingNumber]: updatedDelivery };
    try {
      localStorage.setItem(deliveryStorageKey, JSON.stringify(nextDeliveries));
    } catch (_error) {
      deliveryMessage.classList.remove("is-success");
      deliveryMessage.textContent = "Zmeny sa nepodarilo uložiť v tomto prehliadači. Skúste to znova.";
      return;
    }
    savedDeliveries[activeTrackingNumber] = updatedDelivery;
    const notified = addPersonalNotification(activeTrackingNumber, "Zmena doručenia bola uložená v tomto prehliadači.");
    deliveryStorageError = "";
    renderTracking(activeTrackingNumber, trackingData[activeTrackingNumber]);
    deliveryForm.hidden = false;
    clearDeliveryMessage();
    window.NoLimitFormFeedback.showSuccess(
      deliveryMessage,
      deliveryForm.querySelector('button[type="submit"]'),
      `Zmeny boli uložené v tomto prehliadači; dopravcovi sa neodoslali.${notified ? "" : " Upozornenie sa nepodarilo uložiť."}`
    );
  });
}

function getAccounts() {
  const demo = [{
    login: "demo.logistika",
    type: "business",
    company: "Logistika Partner s.r.o.",
    email: "demo@example.test",
    ico: "12345679",
    dic: "1234567890",
    icDph: "SK1234567890",
    address: "Senecká cesta 2/A, 900 28 Ivanka pri Dunaji",
    contact: "Demo Kontaktná Osoba",
    phone: "+421 900 000 001",
    hasStorageService: true
  }, {
    ...dedicatedDemoBusiness
  }, {
    login: "demo.osoba",
    type: "personal",
    firstName: "Demo",
    lastName: "Zákazník",
    email: "osoba@example.test",
    phone: "+421 900 000 002"
  }];
  const saved = sessionStorage.getItem("nl-accounts");
  let registered = [];
  if (saved) {
    try {
      registered = JSON.parse(saved);
    } catch (_error) {
      registered = [];
    }
  }
  return demo.concat(registered);
}

const loginForm = document.querySelector("#login-form");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(loginForm);
    const login = data.get("login").trim().toLowerCase();
    const account = getAccounts().find((item) => (item.login.toLowerCase() === login || item.email.toLowerCase() === login) &&
      (item.password ? item.password === data.get("password") : data.get("password") === "Demo123!"));
    const message = document.querySelector("#login-message");
    if (!account) {
      message.textContent = "Zadaný e-mail alebo heslo nie je správne.";
      message.classList.remove("is-success");
      return;
    }
    const { password, ...currentAccount } = account;
    sessionStorage.setItem("nl-current-account", JSON.stringify(currentAccount));
    window.dispatchEvent(new Event("nl-account-changed"));
    window.location.href = account.type === "personal" ? "osobny-ucet.html" : "objednavky.html";
  });
}

const registerForm = document.querySelector("#register-form");
if (registerForm) {
  const fields = document.querySelector("#registration-fields");
  const passwordHint = document.querySelector("#register-password-help");
  const confirmationHint = document.querySelector("#register-confirm-help");
  function updateDemoPasswordHints() {
    const isDedicatedDemo = matchesDedicatedDemoBusinessProfile(registerForm);
    const examplePassword = isDedicatedDemo ? dedicatedDemoBusiness.password : "Demo123!";
    registerForm.elements.password.placeholder = examplePassword;
    if (passwordHint) passwordHint.textContent = isDedicatedDemo
      ? "Pre tento demo firemný účet použite heslo 12345."
      : "V tomto režime použite heslo Demo123!.";
    if (confirmationHint) confirmationHint.textContent = `Zopakujte heslo ${examplePassword}.`;
  }
  function updateRegistrationType() {
    const type = registerForm.elements.accountType.value;
    fields.hidden = !type;
    registerForm.elements.email.placeholder = type === "business" ? "firma@example.com" : "meno@example.com";
    registerForm.querySelectorAll("[data-account-field]").forEach((label) => {
      const input = label.querySelector("input");
      const active = label.dataset.accountField === type;
      label.hidden = !active;
      input.disabled = !active;
      input.required = active && input.name !== "icDph";
      if (!active) window.NoLimitFormValidation.clearFieldError(input);
    });
    updateDemoPasswordHints();
  }
  registerForm.addEventListener("change", updateRegistrationType);
  registerForm.addEventListener("input", () => {
    updateDemoPasswordHints();
    window.NoLimitFormFeedback.clear(
      document.querySelector("#register-message"),
      registerForm.querySelector('button[type="submit"]')
    );
  });
  updateRegistrationType();
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(registerForm);
    const message = document.querySelector("#register-message");
    const submitButton = registerForm.querySelector('button[type="submit"]');
    window.NoLimitFormFeedback.clear(message, submitButton);
    const email = data.get("email").trim().toLowerCase();
    const login = email;
    if (!window.NoLimitFormValidation.validateForm(registerForm)) return;
    if (!await window.NoLimitLocationSearch.validateRestrictedAddresses(registerForm)) return;
    const dedicatedDemoRegistration = matchesDedicatedDemoBusinessRegistration(registerForm);
    if (getAccounts().some((account) => account.login.toLowerCase() === login || account.email.toLowerCase() === email) &&
        !dedicatedDemoRegistration) {
      window.NoLimitFormValidation.showFieldError(registerForm.elements.email, "Tento e-mail už používa existujúci účet.");
      message.textContent = "";
      message.classList.remove("is-success");
      return;
    }
    if (dedicatedDemoRegistration) {
      window.NoLimitFormFeedback.showSuccess(
        message,
        submitButton,
        "Demo firemný účet je pripravený. Prihláste sa pomocou uvedených údajov.",
        "Pripravené"
      );
      return;
    }
    const saved = sessionStorage.getItem("nl-accounts");
    let accounts = [];
    if (saved) {
      try {
        accounts = JSON.parse(saved);
      } catch (_error) {
        accounts = [];
      }
    }
    const account = Object.fromEntries(data.entries());
    const registrationAddress = registerForm.elements.address;
    if (registrationAddress?.dataset.countryCode === "SK" &&
        Number.isFinite(Number(registrationAddress.dataset.latitude)) &&
        Number.isFinite(Number(registrationAddress.dataset.longitude))) {
      account.addressLocation = {
        latitude: Number(registrationAddress.dataset.latitude),
        longitude: Number(registrationAddress.dataset.longitude),
        countrycode: "SK"
      };
    }
    delete account.password;
    delete account.confirm;
    delete account.accountType;
    accounts.push({ ...account, login, email, type: data.get("accountType"), hasStorageService: false });
    sessionStorage.setItem("nl-accounts", JSON.stringify(accounts));
    window.NoLimitFormFeedback.showSuccess(message, submitButton, "Účet bol vytvorený. Prejdite na prihlásenie.", "Vytvorené");
  });
}

if (document.body.dataset.page === "client") {
  const storedClient = sessionStorage.getItem("nl-current-account");
  const client = storedClient ? JSON.parse(storedClient) : null;
  const accountRequests = client?.login ? window.NoLimitClientRequests.read(client.login) : [];
  const businessDemo = ["demo.logistika", dedicatedDemoBusiness.login].includes(client?.login);
  if (document.body.dataset.tab === "objednavky" && client?.type === "business") {
    const ordersBody = document.querySelector("#orders-body");
    accountRequests.forEach((request) => {
      const row = document.createElement("tr");
      row.dataset.clientRequest = "true";
      row.dataset.status = request.status;
      const numberCell = document.createElement("td");
      numberCell.textContent = request.number;
      const createdCell = document.createElement("td");
      const createdAt = new Date(request.createdAt);
      createdCell.textContent = Number.isNaN(createdAt.getTime()) ? request.createdAt :
        new Intl.DateTimeFormat("sk-SK", { dateStyle: "medium", timeStyle: "short" }).format(createdAt);
      const statusCell = document.createElement("td");
      const statusBadge = document.createElement("span");
      statusBadge.className = "badge badge-status";
      statusBadge.textContent = request.status;
      statusCell.append(statusBadge);
      const noteCell = document.createElement("td");
      noteCell.textContent = "Odoslaný dopyt; preprava ešte nie je potvrdená.";
      const detailCell = document.createElement("td");
      const details = document.createElement("details");
      details.className = "order-detail";
      const summary = document.createElement("summary");
      summary.textContent = "Zobraziť dopyt";
      summary.setAttribute("aria-label", `Zobraziť dopyt ${request.number}`);
      const detailFields = document.createElement("dl");
      detailFields.className = "order-detail-fields";
      const shipment = request.shipment || {};
      const formatRequestSchedule = (date, time) => {
        if (!date) return "Bude upresnený po potvrdení prepravy.";
        const parsedDate = new Date(`${date}T12:00:00`);
        const dateLabel = Number.isNaN(parsedDate.getTime()) ? date :
          new Intl.DateTimeFormat("sk-SK", { dateStyle: "long" }).format(parsedDate);
        return time ? `${dateLabel} o ${time}` : `${dateLabel}; čas bude upresnený.`;
      };
      const appendDetailField = (label, value) => {
        const field = document.createElement("div");
        const term = document.createElement("dt");
        term.textContent = label;
        const description = document.createElement("dd");
        description.textContent = value || "Údaj nie je k dispozícii";
        field.append(term, description);
        detailFields.append(field);
      };
      appendDetailField("Stav", "Čaká na potvrdenie; nejde o potvrdenú prepravu.");
      appendDetailField("Nakládka", `${request.loadingPlace} · ${formatRequestSchedule(request.loadingDate, request.loadingTime)}`);
      appendDetailField("Vykládka", `${request.deliveryPlace} · ${formatRequestSchedule(request.deliveryDate, request.deliveryTime)}`);
      appendDetailField("Typ zásielky", shipment.type);
      appendDetailField("Počet kusov", String(shipment.pieces || ""));
      appendDetailField("Hmotnosť", shipment.weightKg ? `${shipment.weightKg} kg` : "");
      appendDetailField("Rozmery jedného kusa", [shipment.lengthCm, shipment.widthCm, shipment.heightCm].every(Boolean)
        ? `${shipment.lengthCm} × ${shipment.widthCm} × ${shipment.heightCm} cm`
        : "");
      appendDetailField("Balenie", shipment.packagingOther ? `${shipment.packaging} – ${shipment.packagingOther}` : shipment.packaging);
      const transportLabel = {
        ltl: "Zberná preprava (LTL)",
        ftl: "Celovozová preprava (FTL)",
        unsure: "Neviem, poraďte mi"
      }[shipment.transport] || shipment.transport;
      appendDetailField("Preferovaný typ prepravy", transportLabel);
      appendDetailField("Kontaktný e-mail", request.email);
      details.append(summary, detailFields);
      detailCell.append(details);
      row.append(numberCell, createdCell, statusCell, noteCell, detailCell);
      ordersBody?.append(row);
    });
  }
  if (!businessDemo && ["objednavky", "prepravy", "vratky"].includes(document.body.dataset.tab)) {
    const dataCard = document.querySelector("main .data-card");
    if (document.body.dataset.tab === "objednavky" && dataCard) {
      document.querySelectorAll("#orders-body tr:not([data-client-request])").forEach((row) => row.remove());
      const hasRequests = accountRequests.length > 0;
      document.querySelector(".filter-tools").hidden = !hasRequests;
      document.querySelector(".table-wrap").hidden = !hasRequests;
      if (!hasRequests) {
        const notice = document.createElement("p");
        notice.textContent = "K účtu zatiaľ nie sú priradené žiadne objednávky ani dopyty.";
        dataCard.append(notice);
      }
    } else {
      const demoData = document.querySelector(
        document.body.dataset.tab === "vratky" ? ".table-wrap" : ".transport-card-grid"
      );
      if (demoData && dataCard) {
        demoData.hidden = true;
        const notice = document.createElement("p");
        notice.textContent = "K účtu nie sú priradené žiadne záznamy.";
        dataCard.append(notice);
      }
    }
  }
  const accountMessage = document.querySelector("#account-unavailable");
  let currentAccount = null;
  if (accountMessage) {
    try {
      const current = sessionStorage.getItem("nl-current-account");
      const account = current ? JSON.parse(current) : null;
      if (!account || typeof account.company !== "string" ||
          typeof account.email !== "string" || typeof account.login !== "string") {
        throw new TypeError("Prihlásené firemné údaje nie sú platné.");
      }
      currentAccount = account;
      document.querySelector("#account-company").textContent = account.company;
      document.querySelector("#account-email").textContent = account.email;
      document.querySelector("#account-login").textContent = account.login;
      accountMessage.hidden = true;
    } catch {
      accountMessage.hidden = false;
      accountMessage.textContent = "Údaje o účte sa nepodarilo načítať. Skúste sa prihlásiť znova.";
    }
  }

  const profileForm = document.querySelector("#company-profile-form");
  if (profileForm) {
    const companyInput = document.querySelector("#profile-company");
    const emailInput = document.querySelector("#profile-email");
    const profileMessage = document.querySelector("#company-profile-message");
    let profileAddressLocation = currentAccount?.addressLocation || null;
    let profileStorageKey = "";

    const profileFields = [
      { name: "company", required: true, placeholder: "napr. ABC Logistics s. r. o.", maxLength: 200 },
      { name: "email", required: true, placeholder: "firma@example.com", maxLength: 254 },
      { name: "ico", required: true, placeholder: "XXXXXXXX", pattern: "[0-9]{8}", maxLength: 8, inputMode: "numeric" },
      { name: "dic", required: true, placeholder: "XXXXXXXXXX", pattern: "[0-9]{10}", maxLength: 10, inputMode: "numeric" },
      { name: "icDph", required: false, placeholder: "SKXXXXXXXXXX", pattern: "[Ss][Kk][0-9]{10}", maxLength: 12 },
      { name: "address", required: true, placeholder: "Ulica, číslo, PSČ, mesto", maxLength: 200 },
      { name: "contact", required: true, placeholder: "Meno a priezvisko", maxLength: 200 },
      { name: "phone", required: true, placeholder: "+421 9XX XXX XXX", maxLength: 40, inputMode: "tel" }
    ];
    profileFields.forEach((settings) => {
      const input = profileForm.elements[settings.name];
      if (!input) return;
      input.required = settings.required;
      input.placeholder = settings.placeholder;
      input.maxLength = settings.maxLength;
      if (settings.pattern) input.pattern = settings.pattern;
      if (settings.inputMode) input.inputMode = settings.inputMode;
    });
    const profileAddress = profileForm.elements.address;
    profileAddress.autocomplete = "street-address";
    profileAddress.addEventListener("input", () => { profileAddressLocation = null; });
    profileAddress.addEventListener("locationselected", (event) => {
      const { latitude, longitude, countrycode } = event.detail || {};
      profileAddressLocation = Number.isFinite(latitude) && Number.isFinite(longitude) && countrycode === "SK"
        ? { latitude, longitude, countrycode: "SK" }
        : null;
    });

    if (currentAccount) {
      profileStorageKey = `nl-company-profile:${currentAccount.login}`;
      const profile = { company: currentAccount.company, email: currentAccount.email };
      for (const name of ["ico", "dic", "icDph", "address", "contact", "phone"]) {
        profile[name] = currentAccount[name] || "";
      }
      try {
        const savedProfile = localStorage.getItem(profileStorageKey);
        if (savedProfile) {
          const parsedProfile = JSON.parse(savedProfile);
          if (!parsedProfile || typeof parsedProfile.company !== "string" ||
              typeof parsedProfile.email !== "string") {
            throw new TypeError("Uložený firemný profil nemá platný formát.");
          }
          profile.company = parsedProfile.company;
          profile.email = parsedProfile.email;
          for (const name of ["ico", "dic", "icDph", "address", "contact", "phone"]) {
            if (typeof parsedProfile[name] === "string") profile[name] = parsedProfile[name];
          }
          if (parsedProfile.addressLocation) profileAddressLocation = parsedProfile.addressLocation;
        }
      } catch {
        profileMessage.textContent = "Uložené firemné údaje sa nepodarilo načítať. Skontrolujte ich a uložte znova.";
      }

      companyInput.value = profile.company;
      emailInput.value = profile.email;
      for (const name of ["ico", "dic", "icDph", "address", "contact", "phone"]) profileForm.elements[name].value = profile[name];
      document.querySelector("#account-company").textContent = profile.company;
      document.querySelector("#account-email").textContent = profile.email;
    } else {
      profileMessage.textContent = "Prihlásené firemné údaje sa nepodarilo načítať. Skúste sa prihlásiť znova.";
    }

    profileForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      window.NoLimitFormFeedback.clear(profileMessage, profileForm.querySelector('button[type="submit"]'));
      if (!profileForm.reportValidity()) return;
      if (!await window.NoLimitLocationSearch.validateRestrictedAddresses(profileForm)) return;
      if (!profileStorageKey) {
        profileMessage.textContent = "Firemné údaje sa nedajú uložiť bez platného prihlásenia.";
        profileMessage.classList.remove("is-success");
        return;
      }
      if (!profileAddressLocation && profileAddress.dataset.countryCode === "SK" &&
          Number.isFinite(Number(profileAddress.dataset.latitude)) &&
          Number.isFinite(Number(profileAddress.dataset.longitude))) {
        profileAddressLocation = {
          latitude: Number(profileAddress.dataset.latitude),
          longitude: Number(profileAddress.dataset.longitude),
          countrycode: "SK"
        };
      }

      const profile = {
        company: companyInput.value.trim(),
        email: emailInput.value.trim()
      };
      for (const name of ["ico", "dic", "icDph", "address", "contact", "phone"]) {
        profile[name] = profileForm.elements[name].value.trim();
      }
      profile.addressLocation = profileAddressLocation;
      try {
        localStorage.setItem(profileStorageKey, JSON.stringify(profile));
      } catch {
        profileMessage.textContent = "Firemné údaje sa nepodarilo uložiť v tomto prehliadači.";
        profileMessage.classList.remove("is-success");
        return;
      }

      document.querySelector("#account-company").textContent = profile.company;
      document.querySelector("#account-email").textContent = profile.email;
      window.NoLimitFormFeedback.showSuccess(
        profileMessage,
        profileForm.querySelector('button[type="submit"]'),
        "Firemné údaje boli uložené a predvyplnia sa pri objednávaní prepravy."
      );
    });
    profileForm.addEventListener("input", () => window.NoLimitFormFeedback.clear(
      profileMessage, profileForm.querySelector('button[type="submit"]')
    ));
  }

  const logout = document.querySelector("#logout-link");
  if (logout) logout.addEventListener("click", () => {
    sessionStorage.removeItem("nl-current-account");
    window.dispatchEvent(new Event("nl-account-changed"));
  });
}

const orderSearch = document.querySelector("#order-search");
const orderFilter = document.querySelector("#order-filter");
if (orderSearch && orderFilter) {
  function filterOrders() {
    const query = orderSearch.value.trim().toUpperCase();
    const status = orderFilter.value;
    document.querySelectorAll("#orders-body tr").forEach((row) => {
      const orderNumber = row.cells[0].textContent.trim().toUpperCase();
      row.hidden = !(orderNumber.includes(query) && (status === "all" || row.dataset.status === status));
    });
  }
  orderSearch.addEventListener("input", filterOrders);
  orderFilter.addEventListener("change", filterOrders);
}

const stockInventory = document.querySelector("#stock-inventory");
if (stockInventory) {
  let account = null;
  let accountReadError = false;
  try {
    const storedAccount = sessionStorage.getItem("nl-current-account");
    account = storedAccount ? JSON.parse(storedAccount) : null;
    if (!account || typeof account.login !== "string") {
      throw new TypeError("Prihlásený účet nemá platný formát.");
    }
  } catch (error) {
    accountReadError = true;
    console.error("Oprávnenie na zobrazenie skladových zásob sa nepodarilo overiť.", error);
  }

  if (!accountReadError && !Object.hasOwn(account, "hasStorageService")) {
    account.hasStorageService = true;
  }

  if (!accountReadError && account.hasStorageService === true) {
    stockInventory.hidden = false;
  } else {
    stockInventory.remove();
    const notice = document.createElement("p");
    notice.textContent = accountReadError
      ? "Skladovú službu sa nepodarilo overiť. Skúste sa prihlásiť znova."
      : "K účtu nie je priradená skladová služba.";
    document.querySelector("main .data-card").append(notice);
  }
}

const stockCards = Array.from(document.querySelectorAll(".stock-card"));
if (stockCards.length) {
  const stockSearch = document.querySelector("#stock-search");
  const stockFilter = document.querySelector("#stock-filter");
  const stockEmpty = document.querySelector("#stock-empty");
  const stockSummary = {
    items: document.querySelector('[data-stock-summary="items"]'),
    quantity: document.querySelector('[data-stock-summary="quantity"]'),
    low: document.querySelector('[data-stock-summary="low"]')
  };
  if (!stockSearch || !stockFilter || !stockEmpty ||
      !stockSummary.items || !stockSummary.quantity || !stockSummary.low) {
    throw new Error("Ovládacie prvky a súhrn skladových zásob nie sú dostupné.");
  }

  const numberFormat = new Intl.NumberFormat("sk-SK");
  const stockRecords = stockCards.map((card) => {
    const quantityElement = card.querySelector("[data-stock-quantity]");
    const minimumElement = card.querySelector("[data-minimum-stock]");
    const alert = card.querySelector(".stock-alert");
    const nameElement = card.querySelector("[data-stock-name]");
    const quantity = Number(quantityElement?.value);
    const minimum = Number(minimumElement?.value);
    const unit = quantityElement?.dataset.unit || "ks";
    const code = card.dataset.stockCode || card.querySelector("strong")?.textContent.trim();
    const name = nameElement?.textContent.trim();
    if (!quantityElement || !minimumElement || !alert || !name || !code ||
        !Number.isFinite(quantity) || !Number.isFinite(minimum) ||
        quantity < 0 || minimum < 0) {
      throw new TypeError("Skladová položka musí mať názov, kód a platné číselné zásoby.");
    }

    const belowMinimum = quantity < minimum;
    const location = document.createElement("p");
    location.textContent = "Umiestnenie: Sklad Žilina – Strečno (ukážka)";
    card.insertBefore(location, alert);
    card.dataset.lowStock = String(belowMinimum);
    card.classList.toggle("is-low-stock", belowMinimum);
    alert.hidden = !belowMinimum;
    alert.textContent = belowMinimum
      ? `Nízky stav zásob: ${numberFormat.format(quantity)} ${unit} (minimálny limit ${numberFormat.format(minimum)} ${unit}).`
      : "";

    return { card, code, name, quantity, unit, belowMinimum };
  });

  function updateStockView() {
    const query = normalizeLocationText(stockSearch.value);
    const lowOnly = stockFilter.value === "low";
    const visibleRecords = stockRecords.filter((record) =>
      (!query || normalizeLocationText(`${record.name} ${record.code}`).includes(query)) &&
      (!lowOnly || record.belowMinimum)
    );
    const visibleCards = new Set(visibleRecords.map((record) => record.card));
    const totalsByUnit = new Map();

    stockRecords.forEach(({ card }) => {
      card.hidden = !visibleCards.has(card);
    });
    visibleRecords.forEach((record) => {
      totalsByUnit.set(record.unit, (totalsByUnit.get(record.unit) || 0) + record.quantity);
    });
    stockSummary.items.textContent = numberFormat.format(visibleRecords.length);
    stockSummary.quantity.textContent = Array.from(totalsByUnit, ([unit, quantity]) =>
      `${numberFormat.format(quantity)} ${unit}`
    ).join(" · ") || "0";
    stockSummary.low.textContent = numberFormat.format(
      visibleRecords.filter((record) => record.belowMinimum).length
    );
    stockEmpty.hidden = visibleRecords.length > 0;
  }

  stockSearch.addEventListener("input", updateStockView);
  stockFilter.addEventListener("change", updateStockView);
  updateStockView();
}

function newClientRequestNumber() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const token = window.crypto?.randomUUID
    ? window.crypto.randomUUID().replace(/-/g, "").slice(0, 10).toUpperCase()
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`.toUpperCase();
  return `NL-${date}-${token}`;
}

function clientRequestFingerprint(data) {
  return JSON.stringify(Array.from(data.entries())
    .filter(([name]) => name !== "request_id")
    .map(([name, value]) => [name, String(value)]));
}

function clientRequestFromForm(data, account, number, fingerprint) {
  const transportCode = String(data.get("transport") || "");
  const transportLabel = {
    ltl: "Zberná preprava (LTL)",
    ftl: "Celovozová preprava (FTL)",
    unsure: "Neviem, poraďte mi"
  }[transportCode];
  const coordinates = (prefix) => {
    const latitudeText = String(data.get(`${prefix}-latitude`) || "").trim();
    const longitudeText = String(data.get(`${prefix}-longitude`) || "").trim();
    if (!latitudeText || !longitudeText) return null;
    const latitude = Number(latitudeText);
    const longitude = Number(longitudeText);
    return Number.isFinite(latitude) && latitude >= -90 && latitude <= 90 &&
      Number.isFinite(longitude) && longitude >= -180 && longitude <= 180
      ? { latitude, longitude }
      : null;
  };
  return {
    number,
    createdAt: new Date().toISOString(),
    accountLogin: account.login,
    accountType: account.type,
    status: "Čaká na potvrdenie",
    fingerprint,
    loadingPlace: String(data.get("loading-place") || "").trim(),
    loadingCoordinates: coordinates("loading-place"),
    loadingDate: String(data.get("loading-date") || ""),
    loadingTime: String(data.get("loading-time") || ""),
    deliveryPlace: String(data.get("delivery-place") || "").trim(),
    deliveryCoordinates: coordinates("delivery-place"),
    deliveryDate: String(data.get("delivery-date") || ""),
    deliveryTime: String(data.get("delivery-time") || ""),
    shipment: {
      type: String(data.get("type") || ""),
      pieces: Number(data.get("pieces")),
      weightKg: Number(data.get("calculator_total_weight_kg") || data.get("weight")),
      lengthCm: Number(data.get("length")),
      widthCm: Number(data.get("width")),
      heightCm: Number(data.get("height")),
      packaging: String(data.get("calculator_packaging") || data.get("type") || ""),
      packagingOther: String(data.get("calculator_packaging_other") || data.get("packaging_other") || ""),
      transport: String(data.get("calculator_preferred_transport") || transportLabel || transportCode),
      hazardousCargo: String(data.get("calculator_hazardous_cargo") || "")
    },
    company: String(data.get("company") || account.company || "").trim(),
    email: String(data.get("email") || account.email || "").trim()
  };
}

const shipmentForm = document.querySelector("#shipment-form");
if (shipmentForm) {
  const shipmentType = document.querySelector("#shipment-type");
  const shipmentTypeOtherField = document.querySelector("#shipment-type-other-field");
  const shipmentTypeOther = document.querySelector("#shipment-type-other");
  const shipmentPackagingAssessment = document.querySelector("#shipment-packaging-assessment");
  const updateShipmentPackaging = () => {
    const type = shipmentType.value;
    const isOther = type === "Iné";
    shipmentTypeOtherField.hidden = !isOther;
    shipmentTypeOther.required = isOther;
    if (!isOther) {
      shipmentTypeOther.value = "";
      window.NoLimitFormValidation.clearFieldError(shipmentTypeOther);
    }
    const needsAssessment = type === "Bez obalu" || isOther;
    shipmentPackagingAssessment.hidden = !needsAssessment;
    shipmentPackagingAssessment.textContent = needsAssessment
      ? "Bez obalu alebo neštandardné balenie vyžaduje individuálne posúdenie prepravy."
      : "";
  };
  shipmentType.addEventListener("change", updateShipmentPackaging);
  updateShipmentPackaging();

  const companyInput = document.querySelector("#company-name");
  const companyField = companyInput?.closest("label");
  const companyLabel = document.querySelector("#company-name-label-text");
  const emailInput = document.querySelector("#contact-email");
  const profilePrefillMessage = document.querySelector("#company-prefill-message");
  if (companyInput && companyField && companyLabel && emailInput && profilePrefillMessage) {
    companyField.hidden = false;
    companyInput.disabled = false;
    companyInput.required = false;
    companyLabel.textContent = "Názov firmy (nepovinné)";
    try {
      const current = sessionStorage.getItem("nl-current-account");
      if (current) {
        const account = JSON.parse(current);
        if (account.type === "personal") {
          companyField.hidden = true;
          companyInput.disabled = true;
          const personalState = window.NoLimitPersonalState.read(account.login);
          emailInput.value = personalState?.profile?.email || account.email;
          emailInput.dataset.profilePrefill = emailInput.value;
        } else {
          companyInput.required = true;
          companyLabel.textContent = "Názov firmy";
          if (typeof account.login !== "string" ||
              typeof account.company !== "string" ||
              typeof account.email !== "string") {
            throw new TypeError("Prihlásené firemné údaje nie sú platné.");
          }
          let profile = { company: account.company, email: account.email };
          companyInput.value = profile.company;
          emailInput.value = profile.email;
          const savedProfile = localStorage.getItem(
            `nl-company-profile:${account.login}`
          );
          if (savedProfile) {
            const parsedProfile = JSON.parse(savedProfile);
            if (!parsedProfile || typeof parsedProfile.company !== "string" ||
                typeof parsedProfile.email !== "string") {
              throw new TypeError("Uložený firemný profil nemá platný formát.");
            }
            profile = parsedProfile;
            companyInput.value = profile.company;
            emailInput.value = profile.email;
          }
          companyInput.dataset.profilePrefill = profile.company;
          emailInput.dataset.profilePrefill = profile.email;
        }
      }
    } catch {
      profilePrefillMessage.hidden = false;
      profilePrefillMessage.textContent = "Uložené kontaktné údaje sa nepodarilo predvyplniť. Skontrolujte ich pred odoslaním.";
    }
  }

  const submitButton = shipmentForm.querySelector('button[type="submit"]');
  const message = document.querySelector("#shipment-message");
  const requestIdInput = shipmentForm.elements.request_id;
  const distinctAddresses = window.NoLimitAddressPair.bind(
    shipmentForm,
    shipmentForm.elements["loading-place"],
    shipmentForm.elements["delivery-place"]
  );
  let isSubmitting = false;
  let pendingRequestNumber = "";
  let lastSuccessfulFingerprint = "";
  let lastSuccessfulRequestNumber = "";
  const clearShipmentFeedback = () => {
    window.NoLimitFormFeedback.clear(message, submitButton);
    if (!isSubmitting) {
      pendingRequestNumber = "";
      requestIdInput.value = "";
    }
  };
  shipmentForm.addEventListener("input", clearShipmentFeedback);
  shipmentForm.addEventListener("change", clearShipmentFeedback);
  shipmentForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    window.NoLimitFormFeedback.clear(message, submitButton);
    if (!distinctAddresses.validate()) return;
    if (!await window.NoLimitLocationSearch.validateRestrictedAddresses(shipmentForm)) return;
    const data = new FormData(shipmentForm);
    const pieces = Number(data.get("pieces"));
    const scheduleError = shipmentScheduleError(shipmentForm);
    if (!shipmentForm.checkValidity()) {
      message.textContent = "Vyplňte všetky povinné údaje.";
      message.classList.remove("is-success");
      shipmentForm.reportValidity();
      return;
    }
    if (!Number.isSafeInteger(pieces) || pieces < 1) {
      message.textContent = "Počet kusov musí byť kladné a presne reprezentovateľné celé číslo.";
      message.classList.remove("is-success");
      return;
    }
    if (scheduleError) {
      message.textContent = scheduleError;
      message.classList.remove("is-success");
      return;
    }

    const calculatorPayloadPresent = [
      "calculator_origin",
      "calculator_destination",
      "calculator_total_weight_kg",
      "calculator_total_volume_m3",
      "calculator_piece_dimensions_cm",
      "calculator_packaging",
      "calculator_preferred_transport",
      "calculator_hazardous_cargo"
    ].some((name) => String(data.get(name) || "").trim() !== "");
    const calculatorFlow = shipmentForm.dataset.calculatorPrefilled === "true" || calculatorPayloadPresent;
    if (calculatorFlow) {
      const transferred = {
        origin: String(data.get("calculator_origin") || "").trim(),
        destination: String(data.get("calculator_destination") || "").trim(),
        weight: Number(data.get("calculator_total_weight_kg")),
        volume: Number(data.get("calculator_total_volume_m3")),
        packaging: String(data.get("calculator_packaging") || ""),
        packagingOther: String(data.get("calculator_packaging_other") || "").trim(),
        transport: String(data.get("calculator_preferred_transport") || ""),
        distanceValue: String(data.get("calculator_road_distance_km") || ""),
        hazard: String(data.get("calculator_hazardous_cargo") || "")
      };
      const dimensions = String(data.get("calculator_piece_dimensions_cm") || "")
        .match(/^([+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?) × ([+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?) × ([+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?) cm$/i);
      const [length, width, height] = dimensions ? dimensions.slice(1).map(Number) : [];
      const calculatedVolume = pieces * length * width * height / 1_000_000;
      const validPackaging = [
        "Paleta", "Krabica / kartón", "Prepravka / box", "Debna",
        "Vrece / Big bag", "Sud / kanister", "Bez obalu", "Iné"
      ];
      const validTransport = [
        "Zberná preprava (LTL) – preferencia, dostupnosť na potvrdenie",
        "Celovozová preprava (FTL) – preferencia, dostupnosť na potvrdenie",
        "Neviem, poraďte mi"
      ];
      const validHazard = [
        "Nie, nejde o nebezpečný náklad",
        "Áno – vyžaduje individuálne posúdenie",
        "Nie je známe – vyžaduje preverenie"
      ];
      const validDistance = transferred.distanceValue === "" ||
        (Number.isFinite(Number(transferred.distanceValue)) && Number(transferred.distanceValue) >= 0);
      const validCoordinatePair = (latitudeName, longitudeName) => {
        const latitudeValue = String(data.get(latitudeName) || "").trim();
        const longitudeValue = String(data.get(longitudeName) || "").trim();
        if (!latitudeValue && !longitudeValue) return true;
        const latitude = Number(latitudeValue);
        const longitude = Number(longitudeValue);
        return Boolean(latitudeValue && longitudeValue && Number.isFinite(latitude) &&
          latitude >= -90 && latitude <= 90 && Number.isFinite(longitude) &&
          longitude >= -180 && longitude <= 180);
      };
      const validCoordinates = [
        ["loading-place-latitude", "loading-place-longitude"],
        ["delivery-place-latitude", "delivery-place-longitude"],
        ["calculator_origin_latitude", "calculator_origin_longitude"],
        ["calculator_destination_latitude", "calculator_destination_longitude"]
      ].every(([latitudeName, longitudeName]) => validCoordinatePair(latitudeName, longitudeName));
      const normalizePlace = (value) => String(value)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
      const addressMatchesPlace = (address, place) => {
        if (!address || !place) return false;
        if (normalizePlace(address) === normalizePlace(place)) return true;
        const placeName = normalizePlace(place).split(",")[0].trim();
        return placeName.length >= 2 && normalizePlace(address).includes(placeName);
      };
      const transferredValid =
        transferred.origin.length > 0 && transferred.origin.length <= 200 &&
        transferred.destination.length > 0 && transferred.destination.length <= 200 &&
        addressMatchesPlace(String(data.get("loading-place") || "").trim(), transferred.origin) &&
        addressMatchesPlace(String(data.get("delivery-place") || "").trim(), transferred.destination) &&
        Number.isSafeInteger(pieces) &&
        Number.isFinite(transferred.weight) && transferred.weight > 0 &&
        dimensions !== null && [length, width, height].every((value) => Number.isFinite(value) && value > 0) &&
        Number.isFinite(calculatedVolume) && calculatedVolume > 0 &&
        Number.isFinite(transferred.volume) &&
        Math.abs(transferred.volume - calculatedVolume) <= Math.max(1, calculatedVolume) * 1e-10 &&
        validPackaging.includes(transferred.packaging) &&
        (transferred.packaging !== "Iné" || (transferred.packagingOther.length > 0 && transferred.packagingOther.length <= 200 &&
          String(data.get("packaging_other") || "").trim() === transferred.packagingOther)) &&
        validTransport.includes(transferred.transport) &&
        validHazard.includes(transferred.hazard) &&
        validDistance &&
        validCoordinates;

      if (!transferredValid) {
        message.textContent = "Prenesené parametre prepravy nie sú platné alebo sa nezhodujú. Vráťte sa do kalkulačky a údaje preneste znova.";
        message.classList.remove("is-success");
        message.focus();
        return;
      }
    }

    const fingerprint = clientRequestFingerprint(data);
    let orderAccount = null;
    try {
      const currentAccount = JSON.parse(sessionStorage.getItem("nl-current-account") || "null");
      if (currentAccount && typeof currentAccount.login === "string" &&
          ["personal", "business"].includes(currentAccount.type)) {
        orderAccount = currentAccount;
      }
    } catch {
      orderAccount = null;
    }
    if (orderAccount) {
      const existingRequest = window.NoLimitClientRequests.findDuplicate(orderAccount.login, fingerprint);
      if (existingRequest) {
        lastSuccessfulFingerprint = fingerprint;
        lastSuccessfulRequestNumber = existingRequest.number;
        pendingRequestNumber = existingRequest.number;
        window.NoLimitFormFeedback.showSuccess(
          message,
          submitButton,
          `Dopyt ${existingRequest.number} už je uložený so stavom „Čaká na potvrdenie“. Nejde o potvrdenú prepravu.`,
          "Už odoslané"
        );
        return;
      }
    }
    if (fingerprint === lastSuccessfulFingerprint) {
      window.NoLimitFormFeedback.showSuccess(
        message,
        submitButton,
        `Dopyt ${lastSuccessfulRequestNumber} už bol odoslaný.`,
        "Už odoslané"
      );
      return;
    }
    if (!pendingRequestNumber) pendingRequestNumber = newClientRequestNumber();
    requestIdInput.value = pendingRequestNumber;
    data.set("request_id", pendingRequestNumber);

    isSubmitting = true;
    if (submitButton) submitButton.disabled = true;
    message.textContent = "Odosielanie dopytu…";
    message.classList.remove("is-success");
    try {
      const response = await fetch(shipmentForm.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        message.textContent = "Formspree odoslanie nepotvrdilo. Vaše údaje zostali vo formulári; skúste to znova.";
        return;
      }
      let successMessage = `Dopyt ${pendingRequestNumber} bol odoslaný.`;
      lastSuccessfulFingerprint = fingerprint;
      lastSuccessfulRequestNumber = pendingRequestNumber;
      let requestSaved = false;
      if (orderAccount) {
        const requestRecord = clientRequestFromForm(data, orderAccount, pendingRequestNumber, fingerprint);
        try {
          const savedRequest = window.NoLimitClientRequests.save(orderAccount.login, requestRecord);
          lastSuccessfulRequestNumber = savedRequest.record.number;
          requestSaved = true;
          successMessage = `Dopyt ${savedRequest.record.number} bol uložený v klientskej zóne so stavom „Čaká na potvrdenie“. Nejde o potvrdenú prepravu.`;
        } catch {
          successMessage = `Dopyt ${pendingRequestNumber} bol odoslaný, ale jeho záznam sa nepodarilo uložiť do klientskej zóny. Skopírujte si číslo dopytu a kontaktujte podporu.`;
        }
      } else {
        successMessage = `Dopyt ${pendingRequestNumber} bol odoslaný, ale bez prihláseného účtu ho nemožno priradiť do klientskej zóny.`;
      }
      window.NoLimitFormFeedback.showSuccess(message, submitButton, successMessage, "Odoslané");
      if (requestSaved) {
        const clientLink = document.createElement("a");
        clientLink.className = "text-button";
        clientLink.href = orderAccount.type === "personal"
          ? "osobny-ucet.html#moje-zasielky"
          : "objednavky.html";
        clientLink.textContent = "Otvoriť dopyt v klientskej zóne";
        message.append(clientLink);
      }
      try {
        sessionStorage.removeItem("nl-shipment-calculator");
        sessionStorage.removeItem("nl-order-completion");
      } catch {
        message.textContent += " Dočasný koncept sa nepodarilo vymazať z tejto karty.";
      }
    } catch {
      message.textContent = "Dopyt sa nepodarilo odoslať pre chybu spojenia. Vaše údaje zostali vo formulári; skúste to znova.";
    } finally {
      isSubmitting = false;
      if (submitButton) submitButton.disabled = false;
    }
  });
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        instance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.documentElement.classList.add("js-ready");
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

document.querySelectorAll("form").forEach((form) => {
  bindFormValidation(form, { validateOnSubmit: form.id !== "calculator-form" });
});

document.querySelectorAll("form").forEach((form) => {
  bindFormValidation(form, { validateOnSubmit: form.id !== "calculator-form" });
});
