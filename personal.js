const personalAccount = JSON.parse(sessionStorage.getItem("nl-current-account"));
const personalKey = `nl-personal:${personalAccount.login}`;
const notificationKey = `nl-personal-notifications:${personalAccount.login}`;
let personalState;
try {
  personalState = JSON.parse(sessionStorage.getItem(personalKey) || "null") || {
    profile: { firstName: personalAccount.firstName, lastName: personalAccount.lastName, email: personalAccount.email, phone: personalAccount.phone },
    addresses: [],
    preferences: { method: "address", time: "", pickup: "" }
  };
} catch (error) {
  document.querySelector("#personal-profile-message").textContent = "Údaje účtu sa nepodarilo načítať. Skontrolujte údaje webu v prehliadači.";
  throw error;
}

function savePersonalState(message) {
  try {
    sessionStorage.setItem(personalKey, JSON.stringify(personalState));
    return true;
  } catch (error) {
    message.textContent = "Údaje sa nepodarilo uložiť v tomto prehliadači.";
    return false;
  }
}

function personalElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

const assignedNumbers = personalAccount.login === "demo.osoba"
  ? ["TEST-001", "TEST-002", "TEST-004", "TEST-ODBER-001"] : [];
const savedDeliveries = JSON.parse(localStorage.getItem("no-limit-logistics-delivery-changes") || "{}");
const notifications = JSON.parse(sessionStorage.getItem(notificationKey) || "[]");
if (!sessionStorage.getItem(notificationKey)) {
  assignedNumbers.forEach((number) => {
    const shipment = trackingData[number];
    if (shipment.status === "Doručená" || shipment.status === "Prevzatá zákazníkom") return;
    notifications.push({ text: `${number}: Stav zásielky – ${shipment.status}.`, read: false });
    const estimated = savedDeliveries[number]?.date || shipment.estimatedDelivery;
    if (estimated) notifications.push({ text: `${number}: Predpokladaný termín pri otvorení účtu: ${estimated}.`, read: false });
    if (shipment.delayed) notifications.push({ text: `${number}: Zásielka má hlásené meškanie.`, read: false });
    if (shipment.pickup && shipment.status === "Pripravená na osobný odber") notifications.push({ text: `${number}: Zásielka je pripravená na osobný odber.`, read: false });
  });
  sessionStorage.setItem(notificationKey, JSON.stringify(notifications));
}

function renderShipments() {
  const current = document.querySelector("#personal-shipments");
  const history = document.querySelector("#personal-history");
  current.replaceChildren();
  history.replaceChildren();
  assignedNumbers.forEach((number) => {
    const shipment = trackingData[number];
    const delivered = shipment.status === "Doručená" || shipment.status === "Prevzatá zákazníkom";
    const target = delivered ? history : current;
    const article = document.createElement("article");
    article.className = "personal-item";
    article.append(personalElement("h3", number));
    article.append(personalElement("p", `Stav: ${shipment.status} · Poloha: ${shipment.currentLocation}`));
    const date = shipment.pickup?.pickedUpAt || savedDeliveries[number]?.date || shipment.estimatedDelivery || shipment.pickup?.readyAt || shipment.deliveredAt;
    article.append(personalElement("p", `${delivered ? "Doručenie" : shipment.pickup ? "Pripravená na odber od" : "Predpokladaný termín"}: ${date || "nie je k dispozícii"}`));
    if (shipment.delayed) article.append(personalElement("p", "Zásielka má hlásené meškanie."));
    if (shipment.pickup) article.append(personalElement("p", `Osobný odber: ${shipment.pickup.warehouseName}, ${shipment.pickup.address}. ${shipment.pickup.hours} Dočasné uloženie zásielky nie je skladovaním firemných zásob.`));
    const link = personalElement("a", shipment.editable ? "Detail a zmena doručenia" : "Zobraziť detail");
    link.className = "text-button";
    link.href = `index.html?tracking=${encodeURIComponent(number)}#tracking-form`;
    article.append(link);
    target.append(article);
  });
  if (!current.children.length) current.append(personalElement("p", "Nemáte žiadne priradené aktívne zásielky."));
  if (!history.children.length) history.append(personalElement("p", "História zásielok je zatiaľ prázdna."));
}

function renderNotifications() {
  const container = document.querySelector("#notifications-list");
  container.replaceChildren();
  notifications.forEach((item) => {
    const line = personalElement("p", `${item.read ? "" : "Nové: "}${item.text}`);
    container.append(line);
  });
  if (!notifications.length) container.append(personalElement("p", "Nemáte žiadne upozornenia."));
  document.querySelector("#notifications-count").textContent = String(notifications.filter((item) => !item.read).length);
}

document.querySelector("#notifications-toggle").addEventListener("click", (event) => {
  const panel = document.querySelector("#notifications");
  panel.hidden = !panel.hidden;
  event.currentTarget.setAttribute("aria-expanded", String(!panel.hidden));
});
document.querySelector("#notifications-read").addEventListener("click", () => {
  notifications.forEach((item) => { item.read = true; });
  sessionStorage.setItem(notificationKey, JSON.stringify(notifications));
  renderNotifications();
});

const addressForm = document.querySelector("#personal-address-form");
const addressMessage = document.querySelector("#address-message");
let editingAddress = -1;
function resetAddressForm() {
  editingAddress = -1;
  addressForm.reset();
  document.querySelector("#address-cancel").hidden = true;
}
function renderAddresses() {
  const list = document.querySelector("#address-list");
  list.replaceChildren();
  if (!personalState.addresses.length) list.append(personalElement("p", "Zatiaľ nemáte uložené adresy."));
  personalState.addresses.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "personal-item";
    row.append(personalElement("p", `${item.label}: ${item.address}${item.default ? " (predvolená)" : ""}`));
    const edit = personalElement("button", "Upraviť");
    edit.type = "button";
    edit.className = "text-button";
    edit.addEventListener("click", () => {
      editingAddress = index;
      addressForm.elements.label.value = item.label;
      addressForm.elements.address.value = item.address;
      addressForm.elements.default.checked = item.default;
      document.querySelector("#address-cancel").hidden = false;
      addressForm.elements.label.focus({ preventScroll: true });
    });
    const remove = personalElement("button", "Odstrániť");
    remove.type = "button";
    remove.className = "text-button";
    remove.addEventListener("click", () => {
      personalState.addresses.splice(index, 1);
      if (savePersonalState(addressMessage)) { resetAddressForm(); renderAddresses(); }
    });
    const setDefault = personalElement("button", "Nastaviť ako predvolenú");
    setDefault.type = "button";
    setDefault.className = "text-button";
    setDefault.disabled = item.default;
    setDefault.addEventListener("click", () => {
      personalState.addresses.forEach((address, i) => { address.default = i === index; });
      if (savePersonalState(addressMessage)) renderAddresses();
    });
    row.append(edit, remove, setDefault);
    list.append(row);
  });
}
addressForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const item = { label: addressForm.elements.label.value.trim(), address: addressForm.elements.address.value.trim(), default: addressForm.elements.default.checked };
  if (!item.label || !item.address) { addressMessage.textContent = "Vyplňte označenie aj adresu."; return; }
  if (item.default) personalState.addresses.forEach((address) => { address.default = false; });
  if (editingAddress < 0) personalState.addresses.push(item);
  else personalState.addresses[editingAddress] = item;
  if (savePersonalState(addressMessage)) { resetAddressForm(); renderAddresses(); addressMessage.textContent = "Adresa bola uložená."; }
});
document.querySelector("#address-cancel").addEventListener("click", resetAddressForm);

const preferencesForm = document.querySelector("#personal-preferences-form");
for (const name of ["method", "time", "pickup"]) preferencesForm.elements[name].value = personalState.preferences[name];
preferencesForm.addEventListener("submit", (event) => {
  event.preventDefault();
  personalState.preferences = Object.fromEntries(new FormData(preferencesForm));
  const message = document.querySelector("#preferences-message");
  if (savePersonalState(message)) message.textContent = "Preferencie boli uložené. Termín nie je garantovaný.";
});
const profileForm = document.querySelector("#personal-profile-form");
for (const name of ["firstName", "lastName", "email", "phone"]) profileForm.elements[name].value = personalState.profile[name] || "";
profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector("#personal-profile-message");
  const profile = Object.fromEntries(new FormData(profileForm));
  if (!profile.email.toLowerCase().endsWith(".test")) { message.textContent = "Použite iba vymyslený e-mail s koncovkou .test."; return; }
  personalState.profile = profile;
  if (savePersonalState(message)) message.textContent = "Údaje boli uložené v tejto karte.";
});

renderShipments();
renderNotifications();
renderAddresses();
