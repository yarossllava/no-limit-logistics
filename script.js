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
  }
};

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

  function renderTracking(number, result) {
    const saved = savedDeliveries[number] || {};
    const method = saved.method || result.deliveryMethod;
    const branchPickup = method === "branch";
    const branch = result.branch;
    const statusIndex = ["Prijatá", "V preprave", "V doručovaní", "Doručená"].indexOf(result.status);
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
    document.querySelector("#tracking-time-label").textContent =
      result.status === "Doručená"
        ? "Doručené"
        : result.delayed
          ? "Aktualizovaný termín doručenia"
          : "Predpokladané doručenie";
    document.querySelector("#tracking-time").textContent =
      dateLabel(saved.date || (result.status === "Doručená" ? result.deliveredAt : result.estimatedDelivery));
    const delayNotice = document.querySelector("#tracking-delay");
    delayNotice.hidden = !result.delayed;
    delayNotice.textContent = result.delayed
      ? "Zásielka má meškanie. Predpokladaný termín doručenia bol aktualizovaný."
      : "";

    document.querySelector("#tracking-branch-name").textContent = branch.name;
    const branchEmail = document.querySelector("#tracking-branch-email");
    branchEmail.href = `mailto:${branch.email}`;
    branchEmail.textContent = branch.email;

    document.querySelectorAll("#tracking-route .route-step").forEach((step, index) => {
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
    showTrackingResult();
  }

  function restoreDeliveryForm() {
    const result = trackingData[activeTrackingNumber];
    const saved = savedDeliveries[activeTrackingNumber] || {};
    const method = saved.method || result.deliveryMethod;
    const address = saved.address || (method === "branch" ? result.branch.pickupAddress : result.deliveryAddress) || "";
    document.querySelector("#delivery-method").value = method;
    document.querySelector("#delivery-address").value = address;
    document.querySelector("#delivery-date").value =
      saved.date || result.estimatedDelivery?.slice(0, 16) || "";
    addressBeforeBranch = saved.method === "branch" ? result.deliveryAddress || "" : address;
    previousDeliveryMethod = method;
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
      address.value = result.branch.pickupAddress;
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
    deliveryStorageError = "";
    renderTracking(activeTrackingNumber, trackingData[activeTrackingNumber]);
    deliveryForm.hidden = false;
    clearDeliveryMessage();
    deliveryMessage.classList.add("is-success");
    deliveryMessage.textContent = "Zmeny sa uložili v tomto prehliadači; dopravcovi sa neodoslali.";
  });
}

function getAccounts() {
  const demo = [{ login: "demo.logistika", password: "Demo123!", company: "Logistika Partner s.r.o.", email: "demo@example.test" }];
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
    const account = getAccounts().find((item) => item.login === data.get("login").trim() && item.password === data.get("password"));
    const message = document.querySelector("#login-message");
    if (!account) {
      message.textContent = "Neplatný testovací login alebo heslo.";
      message.classList.remove("is-success");
      return;
    }
    sessionStorage.setItem("nl-current-account", JSON.stringify({
      login: account.login,
      company: account.company,
      email: account.email
    }));
    window.location.href = "objednavky.html";
  });
}

const registerForm = document.querySelector("#register-form");
if (registerForm) {
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(registerForm);
    const message = document.querySelector("#register-message");
    const login = data.get("login").trim();
    const email = data.get("email").trim();
    const password = data.get("password");
    const confirm = data.get("confirm");
    if (getAccounts().some((account) => account.login === login)) {
      message.textContent = "Tento testovací login sa už používa.";
      message.classList.remove("is-success");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      message.textContent = "Zadajte platný kontaktný e-mail.";
      message.classList.remove("is-success");
      return;
    }
    if (password !== confirm) {
      message.textContent = "Heslá sa nezhodujú.";
      message.classList.remove("is-success");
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
    accounts.push({ login, company: data.get("company").trim(), email, password });
    sessionStorage.setItem("nl-accounts", JSON.stringify(accounts));
    message.textContent = "Účet bol vytvorený. Prejdite na prihlásenie.";
    message.classList.add("is-success");
  });
}

if (document.body.dataset.page === "client") {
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

    if (currentAccount) {
      profileStorageKey = `nl-company-profile:${currentAccount.login}`;
      const profile = { company: currentAccount.company, email: currentAccount.email };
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
        }
      } catch {
        profileMessage.textContent = "Uložené firemné údaje sa nepodarilo načítať. Skontrolujte ich a uložte znova.";
      }

      companyInput.value = profile.company;
      emailInput.value = profile.email;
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
  if (logout) logout.addEventListener("click", () => sessionStorage.removeItem("nl-current-account"));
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

document.querySelectorAll(".stock-card").forEach((card) => {
  const quantity = Number(card.querySelector("[data-stock-quantity]").value);
  const minimum = Number(card.querySelector("[data-minimum-stock]").value);
  const alert = card.querySelector(".stock-alert");
  if (!Number.isFinite(quantity) || !Number.isFinite(minimum)) {
    throw new TypeError("Skladové množstvo a minimálny limit musia byť čísla.");
  }
  const belowMinimum = quantity < minimum;
  card.classList.toggle("is-low-stock", belowMinimum);
  alert.hidden = !belowMinimum;
  alert.textContent = belowMinimum
    ? `Nízky stav zásob: ${quantity} ks (minimálny limit ${minimum} ks).`
    : "";
});

const shipmentForm = document.querySelector("#shipment-form");
if (shipmentForm) {
  const companyInput = document.querySelector("#company-name");
  const emailInput = document.querySelector("#contact-email");
  const profilePrefillMessage = document.querySelector("#company-prefill-message");
  if (companyInput && emailInput && profilePrefillMessage) {
    try {
      const current = sessionStorage.getItem("nl-current-account");
      if (current) {
        const account = JSON.parse(current);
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
      }
    } catch {
      profilePrefillMessage.hidden = false;
      profilePrefillMessage.textContent = "Uložené firemné údaje sa nepodarilo predvyplniť. Skontrolujte ich pred odoslaním.";
    }
  }

  const submitButton = shipmentForm.querySelector('button[type="submit"]');
  let isSubmitting = false;
  shipmentForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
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
        "Paleta", "Kartónová krabica", "Prepravka / box", "Debna",
        "Big bag", "Sud / kanister", "Bez obalu / voľný náklad", "Iné"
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
      const transferredValid =
        transferred.origin.length > 0 && transferred.origin.length <= 200 &&
        transferred.destination.length > 0 && transferred.destination.length <= 200 &&
        String(data.get("loading-place") || "").trim() === transferred.origin &&
        String(data.get("delivery-place") || "").trim() === transferred.destination &&
        Number.isSafeInteger(pieces) &&
        Number.isFinite(transferred.weight) && transferred.weight > 0 &&
        dimensions !== null && [length, width, height].every((value) => Number.isFinite(value) && value > 0) &&
        Number.isFinite(calculatedVolume) && calculatedVolume > 0 &&
        Number.isFinite(transferred.volume) &&
        Math.abs(transferred.volume - calculatedVolume) <= Math.max(1, calculatedVolume) * 1e-10 &&
        validPackaging.includes(transferred.packaging) &&
        (transferred.packaging !== "Iné" || (transferred.packagingOther.length > 0 && transferred.packagingOther.length <= 200)) &&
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
