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

const orderDisclosure = document.querySelector("#objednanie-prepravy");
const calculatorDisclosure = document.querySelector("#calculator-disclosure");

function syncTransportDisclosures() {
  const cameFromCalculator = new URLSearchParams(window.location.search).get("fromCalculator") === "1";
  const shouldOpenOrder = window.location.hash === "#objednanie-prepravy" || cameFromCalculator;
  if (orderDisclosure && shouldOpenOrder) {
    orderDisclosure.open = true;
    if (cameFromCalculator) {
      requestAnimationFrame(() => orderDisclosure.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      }));
    }
  }
  if (window.location.hash === "#calculator-disclosure" && calculatorDisclosure) {
    calculatorDisclosure.open = true;
  }
}

syncTransportDisclosures();
window.addEventListener("hashchange", syncTransportDisclosures);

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
  ["cesko", "CZ"], ["czechia", "CZ"], ["czech republic", "CZ"],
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
    if ((!restrictedCountry || explicitCountry) && !addressHasValidPostcode(field, value)) {
      return "Zadajte platné PSČ.";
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
  if (field.name === "delivery-time" && field.form?.id === "shipment-form") {
    const loadingValue = field.form.elements["loading-time"]?.value;
    if (loadingValue) {
      const loadingDate = new Date(loadingValue);
      const deliveryDate = new Date(value);
      if (Number.isFinite(loadingDate.getTime()) && Number.isFinite(deliveryDate.getTime()) && deliveryDate < loadingDate) {
        return "Termín vykládky nemôže byť pred termínom nakládky.";
      }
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
    if (result.valid) clearFormFieldError(field);
    else showFormFieldError(field, result.message);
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
    if (field.name === "loading-time") {
      const deliveryTime = field.form?.elements["delivery-time"];
      if (deliveryTime?.getAttribute("aria-invalid") === "true") validateFormField(deliveryTime);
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

  const explicitCountry = explicitAddressCountryCode(value);
  if (explicitCountry && explicitCountry !== restriction) {
    return { valid: false, message: "Preprava je dostupná iba na území Slovenska." };
  }
  if (field.dataset.countryCode === restriction) return { valid: true };
  if (field.dataset.countryCode && field.dataset.countryCode !== restriction) {
    return { valid: false, message: "Preprava je dostupná iba na území Slovenska." };
  }
  const companyMatch = companyLocationSuggestions.some((location) =>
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
    return { valid: true };
  }

  try {
    const features = await photonApiFeatures(value, { countrycode: restriction }, new AbortController().signal);
    const queryTokens = locationTextTokens(value);
    const strictSingleName = queryTokens.length === 1 && !/^\d+$/.test(queryTokens[0]);
    const match = features.some((feature, index) => {
      if (!isSupportedEuropeanFeature(feature) ||
          String(feature.properties?.countrycode || "").toUpperCase() !== restriction ||
          !Array.isArray(feature.geometry?.coordinates) ||
          feature.geometry.coordinates.length < 2 ||
          !feature.geometry.coordinates.every(Number.isFinite)) return false;
      const fields = photonFeatureFields(feature);
      if (strictSingleName && ![
        fields.placeName,
        fields.settlement,
        fields.street,
        fields.district,
        fields.locality
      ].some((candidate) => candidate && normalizeLocationText(candidate) === normalizeLocationText(value))) {
        return false;
      }
      const suggestion = geocoderSuggestion(feature, index, value);
      return Boolean(suggestion && suggestion.relevance !== null);
    });
    if (!match) return { valid: false, message: "Preprava je dostupná iba na území Slovenska." };
    field.dataset.countryCode = restriction;
    return { valid: true };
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
  const fields = Array.from(form?.querySelectorAll("[data-country-restriction]") || []);
  let firstInvalid = null;
  for (const field of fields) {
    if (field.disabled || field.closest("[hidden]") || !field.value.trim()) continue;
    const result = await validateRestrictedAddress(field);
    if (result.valid) {
      if (field.getAttribute("aria-invalid") === "true") clearFormFieldError(field);
      continue;
    }
    showFormFieldError(field, result.message);
    firstInvalid ||= field;
  }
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
    isCity: fields.isCity,
    isDivision: fields.isDivision,
    isLocality: fields.isLocality,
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
    suggestions = results;
    activeIndex = -1;
    if (!suggestions.length) {
      list.hidden = true;
      input.setAttribute("aria-expanded", "false");
      status.textContent = input.dataset.countryRestriction?.toUpperCase() === "SK"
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

  input.addEventListener("input", () => {
    clearTimeout(timer);
    controller?.abort();
    if (suppressSearch) {
      suppressSearch = false;
      closeSuggestions();
      return;
    }
    delete input.dataset.countryCode;
    const query = input.value.trim();
    if (query.length < 2) {
      controller?.abort();
      closeSuggestions();
      status.textContent = "";
      return;
    }
    closeSuggestions();
    status.textContent = "Vyhľadávam adresy a mestá…";
    timer = setTimeout(() => searchLocations(query), 120);
  });

  input.addEventListener("locationreset", () => {
    clearTimeout(timer);
    controller?.abort();
    closeSuggestions();
    status.textContent = "";
  });

  input.addEventListener("keydown", (event) => {
    if (list.hidden) {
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
  validateRestrictedAddress,
  validateRestrictedAddresses
});
document.querySelectorAll("[data-location-autocomplete]").forEach(setupLocationAutocomplete);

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
  const deliveryMethods = {
    address: "Doručenie na adresu",
    branch: "Osobný odber na pobočke"
  };
  const availableDeliveryDates = new Set(
    Array.from(document.querySelectorAll("#delivery-date option"), (option) => option.value)
  );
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
    deliveryMessage.textContent = "";
    deliveryMessage.classList.remove("is-success");
  }

  function renderTracking(number, result, revealResult = true) {
    const saved = savedDeliveries[number] || {};
    const method = saved.method || result.deliveryMethod;
    const branchPickup = method === "branch";
    const branch = result.branch;
    const pickup = result.pickup;
    const routeLabels = pickup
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
    const state = account?.type === "personal" ? JSON.parse(sessionStorage.getItem(`nl-personal:${account.login}`) || "null") : null;
    const preferredAddress = state?.addresses?.find((item) => item.default)?.address;
    const method = saved.method || state?.preferences?.method || result.deliveryMethod;
    const address = saved.address || (method === "branch" ? state?.preferences?.pickup || result.branch.pickupAddress : preferredAddress || result.deliveryAddress) || "";
    document.querySelector("#delivery-method").value = method;
    document.querySelector("#delivery-address").value = address;
    document.querySelector("#delivery-date").value =
      saved.date || result.estimatedDelivery?.slice(0, 16) || "";
    addressBeforeBranch = saved.method === "branch" ? result.deliveryAddress || "" : address;
    previousDeliveryMethod = method;
    const preferenceNote = document.querySelector("#delivery-preference-note");
    const preferredTime = state?.preferences?.time;
    preferenceNote.hidden = !preferredTime;
    preferenceNote.textContent = preferredTime ? `Preferovaný čas: ${preferredTime}. Nie je garantovaným termínom.` : "";
    document.querySelector("#delivery-address-label").firstChild.textContent =
      method === "branch" ? "Miesto odberu" : "Adresa doručenia";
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
    if (!notified) document.querySelector("#pickup-message").textContent += " Upozornenie sa nepodarilo uložiť.";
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
  document.querySelector("#delivery-address").addEventListener("input", (event) => {
    if (document.querySelector("#delivery-method").value === "address") {
      addressBeforeBranch = event.currentTarget.value;
    }
  });
  document.querySelector("#delivery-method").addEventListener("change", (event) => {
    const result = trackingData[activeTrackingNumber];
    const method = event.currentTarget.value;
    const address = document.querySelector("#delivery-address");
    if (method === "branch" && previousDeliveryMethod !== "branch") {
      addressBeforeBranch = address.value;
      const account = JSON.parse(sessionStorage.getItem("nl-current-account") || "null");
      const state = account?.type === "personal" ? JSON.parse(sessionStorage.getItem(`nl-personal:${account.login}`) || "null") : null;
      address.value = state?.preferences?.pickup || result.branch.pickupAddress;
    } else if (method === "address" && previousDeliveryMethod === "branch") {
      address.value = addressBeforeBranch || result.deliveryAddress || "";
    }
    previousDeliveryMethod = method;
    document.querySelector("#delivery-address-label").firstChild.textContent =
      method === "branch" ? "Miesto odberu" : "Adresa doručenia";
  });
  deliveryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!deliveryForm.reportValidity()) return;

    const updatedDelivery = {
      address: document.querySelector("#delivery-address").value.trim(),
      date: document.querySelector("#delivery-date").value,
      method: document.querySelector("#delivery-method").value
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
    deliveryMessage.classList.add("is-success");
    deliveryMessage.textContent = "Zmeny sa uložili v tomto prehliadači; dopravcovi sa neodoslali." +
      (notified ? "" : " Upozornenie sa nepodarilo uložiť.");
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
  registerForm.addEventListener("input", updateDemoPasswordHints);
  updateRegistrationType();
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(registerForm);
    const message = document.querySelector("#register-message");
    const email = data.get("email").trim().toLowerCase();
    const login = email;
    if (!window.NoLimitFormValidation.validateForm(registerForm)) return;
    const dedicatedDemoRegistration = matchesDedicatedDemoBusinessRegistration(registerForm);
    if (getAccounts().some((account) => account.login.toLowerCase() === login || account.email.toLowerCase() === email) &&
        !dedicatedDemoRegistration) {
      window.NoLimitFormValidation.showFieldError(registerForm.elements.email, "Tento e-mail už používa existujúci účet.");
      message.textContent = "";
      message.classList.remove("is-success");
      return;
    }
    if (dedicatedDemoRegistration) {
      message.textContent = "Demo firemný účet je pripravený. Prihláste sa pomocou uvedených údajov.";
      message.classList.add("is-success");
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
    delete account.password;
    delete account.confirm;
    delete account.accountType;
    accounts.push({ ...account, login, email, type: data.get("accountType"), hasStorageService: false });
    sessionStorage.setItem("nl-accounts", JSON.stringify(accounts));
    message.textContent = "Účet bol vytvorený. Prejdite na prihlásenie.";
    message.classList.add("is-success");
  });
}

if (document.body.dataset.page === "client") {
  const storedClient = sessionStorage.getItem("nl-current-account");
  const client = storedClient ? JSON.parse(storedClient) : null;
  const businessDemo = ["demo.logistika", dedicatedDemoBusiness.login].includes(client?.login);
  if (!businessDemo && ["objednavky", "prepravy", "vratky"].includes(document.body.dataset.tab)) {
    const dataCard = document.querySelector("main .data-card");
    const demoData = document.querySelector(
      document.body.dataset.tab === "objednavky" ? ".filter-tools, .table-wrap" :
        document.body.dataset.tab === "vratky" ? ".table-wrap" : ".transport-card-grid"
    );
    if (demoData && dataCard) {
      if (document.body.dataset.tab === "objednavky") dataCard.querySelector(".table-wrap").hidden = true;
      demoData.hidden = true;
      const notice = document.createElement("p");
      notice.textContent = "K účtu nie sú priradené žiadne záznamy.";
      dataCard.append(notice);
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

    profileForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!profileForm.reportValidity()) return;
      if (!profileStorageKey) {
        profileMessage.textContent = "Firemné údaje sa nedajú uložiť bez platného prihlásenia.";
        profileMessage.classList.remove("is-success");
        return;
      }

      const profile = {
        company: companyInput.value.trim(),
        email: emailInput.value.trim()
      };
      for (const name of ["ico", "dic", "icDph", "address", "contact", "phone"]) {
        profile[name] = profileForm.elements[name].value.trim();
      }
      try {
        localStorage.setItem(profileStorageKey, JSON.stringify(profile));
      } catch {
        profileMessage.textContent = "Firemné údaje sa nepodarilo uložiť v tomto prehliadači.";
        profileMessage.classList.remove("is-success");
        return;
      }

      document.querySelector("#account-company").textContent = profile.company;
      document.querySelector("#account-email").textContent = profile.email;
      profileMessage.textContent = "Firemné údaje boli uložené a predvyplnia sa pri objednávaní prepravy.";
      profileMessage.classList.add("is-success");
    });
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
          const personalState = JSON.parse(sessionStorage.getItem(`nl-personal:${account.login}`) || "null");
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
  let isSubmitting = false;
  shipmentForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (!await window.NoLimitLocationSearch.validateRestrictedAddresses(shipmentForm)) return;
    const data = new FormData(shipmentForm);
    const message = document.querySelector("#shipment-message");
    const pieces = Number(data.get("pieces"));
    const loading = new Date(data.get("loading-time"));
    const delivery = new Date(data.get("delivery-time"));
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
    if (!Number.isFinite(loading.getTime()) || !Number.isFinite(delivery.getTime()) || delivery < loading) {
      message.textContent = "Termín vykládky nemôže byť pred termínom nakládky.";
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
    const calculatorFlow = new URLSearchParams(window.location.search).get("fromCalculator") === "1" ||
      shipmentForm.dataset.calculatorPrefilled === "true" || calculatorPayloadPresent;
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
        validDistance;

      if (!transferredValid) {
        message.textContent = "Prenesené parametre prepravy nie sú platné alebo sa nezhodujú. Vráťte sa do kalkulačky a údaje preneste znova.";
        message.classList.remove("is-success");
        message.focus();
        return;
      }
    }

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
      message.textContent = "Dopyt bol úspešne odoslaný. Toto potvrdenie sa týka odoslania formulára, nie prijatia prepravy dopravcom.";
      message.classList.add("is-success");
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
