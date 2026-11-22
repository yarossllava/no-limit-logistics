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
  "TEST-ZAS-001": { status: "Doručená", location: "Žilina", time: "20. 11. 2026", address: "Testovacia adresa – Košice", editable: false },
  "TEST-001": { status: "Prijatá", location: "Testovací sklad Bratislava", time: "23. 11. 2026 o 14:30", address: "Testovacia 12, Bratislava", editable: true },
  "TEST-002": { status: "V preprave", location: "Presun medzi skladmi Bratislava", time: "24. 11. 2026 o 12:00", address: "Testovacia 12, Bratislava", editable: true },
  "TEST-003": { status: "V doručovaní", location: "Rozvoz kuriérom – Žilina", time: "20. 11. 2026 o 16:45", address: "Testovacia adresa – Žilina", editable: false },
  "TEST-004": { status: "Doručená", location: "Testovacia adresa – Košice", time: "19. 11. 2026 o 10:20", address: "Testovacia adresa – Košice", editable: false }
};

const trackingForm = document.querySelector("#tracking-form");
if (trackingForm) {
  const message = document.querySelector("#tracking-message");
  const editor = document.querySelector("#delivery-editor");
  const editButton = document.querySelector("#open-delivery-edit");
  const deliveryAddress = document.querySelector("#delivery-address");
  const deliveryDate = document.querySelector("#delivery-date");
  const deliveryMessage = document.querySelector("#delivery-message");
  const trackingAddress = document.querySelector("#tracking-address");
  let activeTrackingNumber = "";
  const savedDeliveries = {};

  function dateLabel(value) {
    return {
      "2026-11-23": "23. novembra 2026",
      "2026-11-24": "24. novembra 2026",
      "2026-11-25": "25. novembra 2026"
    }[value] || value;
  }

  function restoreSavedDelivery() {
    const result = trackingData[activeTrackingNumber];
    const saved = savedDeliveries[activeTrackingNumber] || {
      address: result ? result.address : "Testovacia 12, Bratislava",
      date: "2026-11-23"
    };
    deliveryAddress.value = saved.address;
    deliveryDate.value = saved.date;
  }

  function clearDeliverySuccess() {
    deliveryMessage.textContent = "";
    deliveryMessage.classList.remove("is-success");
  }

  trackingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const number = document.querySelector("#tracking-number").value.trim().toUpperCase();
    const result = trackingData[number];
    if (!number) {
      message.textContent = "Zadajte číslo zásielky.";
      message.classList.remove("is-success");
      return;
    }
    if (!result) {
      message.textContent = "Zásielka sa nenašla. Použite TEST-ZAS-001 alebo TEST-001 až TEST-004.";
      message.classList.remove("is-success");
      document.querySelector("#tracking-status").textContent = "Zásielka sa nenašla";
      document.querySelector("#tracking-location").textContent = "—";
      document.querySelector("#tracking-time").textContent = "—";
      trackingAddress.textContent = "—";
      editButton.hidden = true;
      editor.hidden = true;
      return;
    }
    activeTrackingNumber = number;
    document.querySelector("#tracking-status").textContent = result.status;
    document.querySelector("#tracking-location").textContent = result.location;
    document.querySelector("#tracking-time").textContent = result.time;
    const saved = savedDeliveries[number];
    trackingAddress.textContent = saved ? saved.address : result.address;
    document.querySelector("#tracking-time").previousElementSibling.textContent =
      result.status === "Doručená" ? "Doručené" : "Predpokladané doručenie";
    if (saved && result.status !== "Doručená") {
      document.querySelector("#tracking-time").textContent = `${dateLabel(saved.date)} o 14:30`;
    }
    message.textContent = `Testovacia zásielka ${number} bola nájdená.`;
    message.classList.add("is-success");
    editButton.hidden = !result.editable;
    editor.hidden = true;
    clearDeliverySuccess();
    restoreSavedDelivery();
    const index = ["Prijatá", "V preprave", "V doručovaní", "Doručená"].indexOf(result.status);
    document.querySelectorAll(".route-step").forEach((step, stepIndex) => {
      step.classList.toggle("is-current", stepIndex <= index);
    });
    const route = document.querySelector(".tracking-route");
    route.style.setProperty("--progress-width", `${(index / 3) * 75}%`);
  });

  editButton.addEventListener("click", () => {
    restoreSavedDelivery();
    clearDeliverySuccess();
    editor.hidden = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    editor.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  });
  document.querySelector("#cancel-delivery").addEventListener("click", () => {
    restoreSavedDelivery();
    editor.hidden = true;
    clearDeliverySuccess();
  });
  document.querySelector("#delivery-form").addEventListener("input", clearDeliverySuccess);
  document.querySelector("#delivery-form").addEventListener("change", clearDeliverySuccess);
  document.querySelector("#delivery-form").addEventListener("submit", (event) => {
    event.preventDefault();
    savedDeliveries[activeTrackingNumber] = {
      address: deliveryAddress.value.trim(),
      date: deliveryDate.value
    };
    trackingAddress.textContent = savedDeliveries[activeTrackingNumber].address;
    const result = trackingData[activeTrackingNumber];
    if (result && result.status !== "Doručená") {
      document.querySelector("#tracking-time").textContent =
        `${dateLabel(deliveryDate.value)} o 14:30`;
    }
    deliveryMessage.textContent = "";
    deliveryMessage.classList.add("is-success");
    window.setTimeout(() => {
      deliveryMessage.textContent = "Zmeny doručenia boli uložené do testovacích údajov.";
    }, 20);
  });
}

function getAccounts() {
  const demo = [{ login: "demo.logistika", password: "Demo123!", company: "Test Logistika s.r.o.", email: "demo@example.test" }];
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
  const current = sessionStorage.getItem("nl-current-account");
  if (current) {
    const account = JSON.parse(current);
    const company = document.querySelector("#account-company");
    const email = document.querySelector("#account-email");
    const login = document.querySelector("#account-login");
    if (company) company.textContent = account.company;
    if (email) email.textContent = account.email;
    if (login) login.textContent = account.login;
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
      row.hidden = !(row.textContent.toUpperCase().includes(query) && (status === "all" || row.dataset.status === status));
    });
  }
  orderSearch.addEventListener("input", filterOrders);
  orderFilter.addEventListener("change", filterOrders);
}

const shipmentForm = document.querySelector("#shipment-form");
if (shipmentForm) {
  shipmentForm.addEventListener("submit", (event) => {
    event.preventDefault();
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
    if (!Number.isInteger(pieces) || pieces < 1) {
      message.textContent = "Počet kusov musí byť kladné celé číslo.";
      message.classList.remove("is-success");
      return;
    }
    if (delivery < loading) {
      message.textContent = "Termín vykládky nemôže byť pred termínom nakládky.";
      message.classList.remove("is-success");
      return;
    }
    message.textContent = "Testovacia preprava bola úspešne odoslaná. Zatiaľ sa nič neposlala firme.";
    message.classList.add("is-success");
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
