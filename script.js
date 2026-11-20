const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const menuLabel = document.querySelector(".menu-toggle-label");

function closeMenu(returnFocus = false) {
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
  menuLabel.textContent = "Menu";
  if (returnFocus) menuButton.focus();
}

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  navigation.classList.toggle("is-open", !open);
  menuLabel.textContent = open ? "Menu" : "Zavrieť";
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") closeMenu(true);
});

const trackingData = {
  "TEST-001": { status: "Prijatá", location: "Testovací sklad Bratislava", time: "23. 11. 2026 o 14:30", editable: true },
  "TEST-002": { status: "V preprave", location: "Presun medzi skladmi Bratislava", time: "24. 11. 2026 o 12:00", editable: true },
  "TEST-003": { status: "V doručovaní", location: "Rozvoz kuriérom – Žilina", time: "20. 11. 2026 o 16:45", editable: false },
  "TEST-004": { status: "Doručená", location: "Testovacia adresa – Košice", time: "19. 11. 2026 o 10:20", editable: false }
};

const trackingForm = document.querySelector("#tracking-form");
const trackingMessage = document.querySelector("#tracking-message");
const editor = document.querySelector("#delivery-editor");
const editButton = document.querySelector("#open-delivery-edit");
const ticker = document.querySelector(".ticker");
const tickerToggle = document.querySelector(".ticker-toggle");

tickerToggle.addEventListener("click", () => {
  const paused = ticker.classList.toggle("is-paused");
  tickerToggle.setAttribute("aria-pressed", String(paused));
  tickerToggle.setAttribute("aria-label", paused ? "Spustiť informačnú lištu" : "Pozastaviť informačnú lištu");
  tickerToggle.textContent = paused ? "▶" : "Ⅱ";
});

trackingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const number = document.querySelector("#tracking-number").value.trim().toUpperCase();
  const result = trackingData[number];

  if (!number) {
    trackingMessage.textContent = "Zadajte číslo zásielky.";
    trackingMessage.classList.remove("is-success");
    return;
  }

  if (!result) {
    trackingMessage.textContent = "Zásielka sa nenašla. Použite TEST-001 až TEST-004.";
    trackingMessage.classList.remove("is-success");
    document.querySelector("#tracking-status").textContent = "Zásielka sa nenašla";
    document.querySelector("#tracking-location").textContent = "—";
    document.querySelector("#tracking-time").textContent = "—";
    editButton.hidden = true;
    editor.hidden = true;
    return;
  }

  document.querySelector("#tracking-status").textContent = result.status;
  document.querySelector("#tracking-location").textContent = result.location;
  document.querySelector("#tracking-time").textContent = result.time;
  trackingMessage.textContent = `Testovacia zásielka ${number} bola nájdená.`;
  trackingMessage.classList.add("is-success");
  editButton.hidden = !result.editable;
  editor.hidden = true;

  document.querySelectorAll(".route-step").forEach((step) => step.classList.remove("is-current"));
  const steps = [...document.querySelectorAll(".route-step")];
  const statusIndex = ["Prijatá", "V preprave", "V doručovaní", "Doručená"].indexOf(result.status);
  steps.forEach((step, index) => {
    if (index <= statusIndex) step.classList.add("is-current");
  });
});

editButton.addEventListener("click", () => {
  editor.hidden = false;
  editor.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.querySelector("#cancel-delivery").addEventListener("click", () => {
  editor.hidden = true;
  document.querySelector("#delivery-message").textContent = "";
});

document.querySelector("#delivery-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector("#delivery-message");
  message.textContent = "Zmeny doručenia boli uložené do testovacích údajov.";
  message.classList.add("is-success");
});

const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");
const dashboard = document.querySelector("#client-dashboard");
const accounts = [{
  login: "demo.logistika",
  password: "Demo123!",
  company: "Test Logistika s.r.o.",
  email: "demo@example.test"
}];

function showDashboard(account) {
  loginForm.hidden = true;
  registerForm.hidden = true;
  dashboard.hidden = false;
  document.querySelector("#account-company").textContent = account.company;
  document.querySelector("#account-email").textContent = account.email;
  document.querySelector("#account-login").textContent = account.login;
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(loginForm);
  const login = data.get("login").trim();
  const password = data.get("password");
  const account = accounts.find((item) => item.login === login && item.password === password);
  const message = document.querySelector("#login-message");

  if (!account) {
    message.textContent = "Neplatný testovací login alebo heslo.";
    message.classList.remove("is-success");
    return;
  }
  message.textContent = "";
  showDashboard(account);
});

document.querySelector("#show-register").addEventListener("click", () => {
  loginForm.hidden = true;
  registerForm.hidden = false;
});

document.querySelector("#back-to-login").addEventListener("click", () => {
  registerForm.hidden = true;
  loginForm.hidden = false;
  document.querySelector("#register-message").textContent = "";
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(registerForm);
  const message = document.querySelector("#register-message");
  const login = data.get("login").trim();
  const email = data.get("email").trim();
  const password = data.get("password");
  const confirm = data.get("confirm");

  if (accounts.some((account) => account.login === login)) {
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

  accounts.push({
    login,
    password,
    company: data.get("company").trim(),
    email
  });
  message.textContent = "Účet bol vytvorený do obnovenia stránky.";
  message.classList.add("is-success");
  setTimeout(() => {
    registerForm.hidden = true;
    loginForm.hidden = false;
  }, 900);
});

document.querySelectorAll(".client-tab[data-tab]").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".client-tab").forEach((item) => item.classList.remove("is-active"));
    document.querySelectorAll(".client-tab-panel").forEach((panel) => panel.classList.remove("is-active"));
    tab.classList.add("is-active");
    document.querySelector(`#tab-${tab.dataset.tab}`).classList.add("is-active");
  });
});

document.querySelector("#logout").addEventListener("click", () => {
  dashboard.hidden = true;
  loginForm.hidden = false;
  loginForm.reset();
  document.querySelector("#login-message").textContent = "";
});

const orderSearch = document.querySelector("#order-search");
const orderFilter = document.querySelector("#order-filter");

function filterOrders() {
  const query = orderSearch.value.trim().toUpperCase();
  const status = orderFilter.value;

  document.querySelectorAll("#orders-body tr").forEach((row) => {
    const matchesQuery = row.textContent.toUpperCase().includes(query);
    const matchesStatus = status === "all" || row.dataset.status === status;
    row.hidden = !(matchesQuery && matchesStatus);
  });
}

orderSearch.addEventListener("input", filterOrders);
orderFilter.addEventListener("change", filterOrders);

const shipmentForm = document.querySelector("#shipment-form");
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
