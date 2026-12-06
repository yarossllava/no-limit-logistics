const personalAccount = JSON.parse(sessionStorage.getItem("nl-current-account"));
const personalKey = `nl-personal:${personalAccount.login}`;
const notificationKey = `nl-personal-notifications:${personalAccount.login}`;
let personalState;
try {
  const persistentState = localStorage.getItem(personalKey);
  const legacySessionState = sessionStorage.getItem(personalKey);
  const defaultState = {
    profile: { firstName: personalAccount.firstName, lastName: personalAccount.lastName, email: personalAccount.email, phone: personalAccount.phone },
    addresses: [],
    preferences: { method: "address", time: "", address: "", pickup: "" }
  };
  const storedState = window.NoLimitPersonalState.read(personalAccount.login) ||
    JSON.parse(persistentState || legacySessionState || "null");
  personalState = {
    ...defaultState,
    ...(storedState || {}),
    profile: { ...defaultState.profile, ...(storedState?.profile || {}) },
    addresses: window.NoLimitPersonalState.normalizeAddresses(storedState?.addresses),
    preferences: { ...defaultState.preferences, ...(storedState?.preferences || {}) }
  };
  if (!persistentState && legacySessionState && !localStorage.getItem(personalKey)) {
    localStorage.setItem(personalKey, JSON.stringify(personalState));
    sessionStorage.removeItem(personalKey);
  } else if (JSON.stringify(personalState) !== JSON.stringify(storedState)) {
    localStorage.setItem(personalKey, JSON.stringify(personalState));
  }
} catch (error) {
  document.querySelector("#personal-profile-message").textContent = "Údaje účtu sa nepodarilo načítať alebo uložiť. Skontrolujte úložisko prehliadača.";
  throw error;
}

function savePersonalState(message) {
  try {
    personalState.addresses = window.NoLimitPersonalState.normalizeAddresses(personalState.addresses);
    localStorage.setItem(personalKey, JSON.stringify(personalState));
    sessionStorage.removeItem(personalKey);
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

function requestScheduleLabel(date, time) {
  if (!date) return "Bude upresnený po potvrdení prepravy.";
  const parsedDate = new Date(`${date}T12:00:00`);
  const dateLabel = Number.isNaN(parsedDate.getTime())
    ? date
    : new Intl.DateTimeFormat("sk-SK", { dateStyle: "long" }).format(parsedDate);
  return time ? `${dateLabel} o ${time}` : `${dateLabel}; čas bude upresnený.`;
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
  window.NoLimitClientRequests.read(personalAccount.login).forEach((request) => {
    const article = document.createElement("article");
    article.className = "personal-item personal-request-item";
    article.append(personalElement("h3", `Dopyt ${request.number}`));
    const status = personalElement("span", request.status);
    status.className = "badge badge-status";
    const statusLine = document.createElement("p");
    statusLine.append("Stav: ", status);
    article.append(statusLine);
    article.append(personalElement("p", "Dopyt čaká na potvrdenie; nejde o potvrdenú prepravu."));
    article.append(personalElement("p", `Vytvorené: ${new Intl.DateTimeFormat("sk-SK", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(request.createdAt))}`));
    article.append(personalElement("p", `Nakládka: ${request.loadingPlace} · ${requestScheduleLabel(request.loadingDate, request.loadingTime)}`));
    article.append(personalElement("p", `Vykládka: ${request.deliveryPlace} · ${requestScheduleLabel(request.deliveryDate, request.deliveryTime)}`));
    const shipment = request.shipment || {};
    const packaging = [shipment.packaging, shipment.packagingOther].filter(Boolean).join(" – ");
    const transportLabel = {
      ltl: "Zberná preprava (LTL)",
      ftl: "Celovozová preprava (FTL)",
      unsure: "Neviem, poraďte mi"
    }[shipment.transport] || shipment.transport;
    const shipmentDetails = [
      `Typ: ${shipment.type || "neuvedený"}`,
      packaging ? `Balenie: ${packaging}` : "",
      `${shipment.pieces || "—"} ks`,
      `${shipment.weightKg || "—"} kg`,
      `${shipment.lengthCm || "—"} × ${shipment.widthCm || "—"} × ${shipment.heightCm || "—"} cm`,
      transportLabel ? `Preferencia: ${transportLabel}` : ""
    ].filter(Boolean).join(" · ");
    article.append(personalElement("p", `Zásielka: ${shipmentDetails}`));
    current.append(article);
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
const addressSaveButton = addressForm.querySelector('button[type="submit"]');
const addAddressButton = document.querySelector("#address-add-another");
const addressKindField = addressForm.elements.addressKind;
const customAddressNameField = document.querySelector("#address-custom-name-field");
const customAddressName = addressForm.elements.customLabel;
let pendingAddressLocation = null;
let editingAddress = -1;
function syncCustomAddressName() {
  const isCustom = addressKindField.value === "other";
  customAddressNameField.hidden = !isCustom;
  customAddressName.disabled = !isCustom;
  customAddressName.required = isCustom;
}
function newAddressId() {
  return window.crypto?.randomUUID
    ? window.crypto.randomUUID()
    : `address-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function resetAddressForm() {
  editingAddress = -1;
  pendingAddressLocation = null;
  addressForm.reset();
  syncCustomAddressName();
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
      const kind = item.label === "Domov" ? "home" : item.label === "Práca" ? "work" : "other";
      addressKindField.value = kind;
      customAddressName.value = kind === "other" ? item.label : "";
      syncCustomAddressName();
      addressForm.elements.address.value = item.address;
      addressForm.elements.default.checked = item.default;
      pendingAddressLocation = item.location || null;
      addressForm.elements.address.dispatchEvent(new Event("locationreset"));
      document.querySelector("#address-cancel").hidden = false;
      (kind === "other" ? customAddressName : addressKindField).focus({ preventScroll: true });
    });
    const remove = personalElement("button", "Odstrániť");
    remove.type = "button";
    remove.className = "text-button";
    remove.addEventListener("click", () => {
      const removedDefault = personalState.addresses[index].default;
      personalState.addresses.splice(index, 1);
      if (removedDefault && personalState.addresses.length) personalState.addresses[0].default = true;
      if (editingAddress === index) resetAddressForm();
      else if (editingAddress > index) editingAddress -= 1;
      if (savePersonalState(addressMessage)) {
        renderAddresses();
        window.NoLimitFormFeedback.showSuccess(addressMessage, null, "Adresa bola odstránená.");
      }
    });
    const actions = document.createElement("div");
    actions.className = "form-actions personal-address-actions";
    actions.append(edit, remove);
    if (!item.default) {
      const setDefault = personalElement("button", "Nastaviť ako predvolenú");
      setDefault.type = "button";
      setDefault.className = "text-button";
      setDefault.addEventListener("click", () => {
        personalState.addresses.forEach((address, addressIndex) => { address.default = addressIndex === index; });
        if (savePersonalState(addressMessage)) {
          renderAddresses();
          window.NoLimitFormFeedback.showSuccess(addressMessage, null, "Predvolená adresa bola nastavená.");
        }
      });
      actions.append(setDefault);
    }
    row.append(actions);
    list.append(row);
  });
}
addressKindField.addEventListener("change", syncCustomAddressName);
syncCustomAddressName();
addressForm.elements.address.addEventListener("input", () => {
  pendingAddressLocation = null;
  window.NoLimitFormFeedback.clear(addressMessage, addressSaveButton);
});
addressForm.elements.address.addEventListener("locationselected", (event) => {
  const { latitude, longitude, countrycode } = event.detail || {};
  pendingAddressLocation = Number.isFinite(latitude) && Number.isFinite(longitude) && countrycode === "SK"
    ? { latitude, longitude, countrycode: "SK" }
    : null;
});
addressForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  window.NoLimitFormFeedback.clear(addressMessage, addressSaveButton);
  if (!await window.NoLimitLocationSearch.validateRestrictedAddresses(addressForm)) return;
  if (!pendingAddressLocation && addressForm.elements.address.dataset.countryCode === "SK" &&
      Number.isFinite(Number(addressForm.elements.address.dataset.latitude)) &&
      Number.isFinite(Number(addressForm.elements.address.dataset.longitude))) {
    pendingAddressLocation = {
      latitude: Number(addressForm.elements.address.dataset.latitude),
      longitude: Number(addressForm.elements.address.dataset.longitude),
      countrycode: "SK"
    };
  }
  const customLabel = customAddressName.value.trim();
  const label = addressKindField.value === "home" ? "Domov" :
    addressKindField.value === "work" ? "Práca" : customLabel;
  const item = {
    id: personalState.addresses[editingAddress]?.id || newAddressId(),
    label,
    address: addressForm.elements.address.value.trim(),
    default: addressForm.elements.default.checked,
    location: pendingAddressLocation
  };
  if (!item.label || !item.address) { addressMessage.textContent = "Vyplňte označenie aj adresu."; return; }
  const normalizeAddress = (value) => String(value || "").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[\s,./-]+/g, " ").trim();
  const addressKey = normalizeAddress(item.address);
  let targetIndex = editingAddress;
  if (targetIndex < 0) {
    targetIndex = personalState.addresses.findIndex((address) => normalizeAddress(address.address) === addressKey);
  }
  if (targetIndex >= 0) {
    item.id = personalState.addresses[targetIndex].id || item.id;
    personalState.addresses[targetIndex] = item;
  } else {
    personalState.addresses.push(item);
  }
  if (item.default) personalState.addresses.forEach((address) => { address.default = false; });
  if (item.default) {
    const savedIndex = personalState.addresses.findIndex((address) => address.id === item.id);
    if (savedIndex >= 0) personalState.addresses[savedIndex].default = true;
  }
  personalState.addresses = window.NoLimitPersonalState.normalizeAddresses(personalState.addresses);
  editingAddress = personalState.addresses.findIndex((address) => normalizeAddress(address.address) === addressKey);
  if (savePersonalState(addressMessage)) {
    document.querySelector("#address-cancel").hidden = false;
    const savedAddress = personalState.addresses[editingAddress];
    addressForm.elements.default.checked = Boolean(savedAddress?.default);
    renderAddresses();
    window.NoLimitFormFeedback.showSuccess(addressMessage, addressSaveButton, "Adresa bola úspešne uložená.");
  }
});
addressForm.addEventListener("input", () => window.NoLimitFormFeedback.clear(addressMessage, addressSaveButton));
document.querySelector("#address-cancel").addEventListener("click", resetAddressForm);
addAddressButton.addEventListener("click", () => {
  resetAddressForm();
  window.NoLimitFormFeedback.clear(addressMessage, addressSaveButton);
  addressKindField.value = "home";
  syncCustomAddressName();
  addressKindField.focus({ preventScroll: true });
});

const preferencesForm = document.querySelector("#personal-preferences-form");
const preferenceAddressField = document.querySelector("#preferred-address-field");
const preferencePickupField = document.querySelector("#preferred-pickup-field");
const preferenceAddress = preferencesForm.elements.address;
const preferencePickup = preferencesForm.elements.pickup;
preferencePickup.replaceChildren(new Option("Vyberte odberné miesto", ""));
window.NoLimitPickupLocations.forEach((location) => preferencePickup.add(new Option(
  window.NoLimitPickupLocationLabel(location), location.id
)));
preferencesForm.elements.method.value = personalState.preferences.method || "address";
preferencesForm.elements.time.value = personalState.preferences.time || "";
preferenceAddress.value = personalState.preferences.address || personalState.addresses.find((address) => address.default)?.address || "";
preferencePickup.value = window.NoLimitPickupLocationFor(personalState.preferences.pickup)?.id || "";
function syncPreferenceMethodFields() {
  const isPickup = preferencesForm.elements.method.value === "branch";
  preferenceAddressField.hidden = isPickup;
  preferenceAddress.disabled = isPickup;
  preferenceAddress.required = !isPickup;
  preferencePickupField.hidden = !isPickup;
  preferencePickup.disabled = !isPickup;
  preferencePickup.required = isPickup;
  if (isPickup) preferenceAddress.dispatchEvent(new Event("locationreset"));
}
preferencesForm.elements.method.addEventListener("change", syncPreferenceMethodFields);
syncPreferenceMethodFields();
preferencesForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const saveButton = preferencesForm.querySelector('button[type="submit"]');
  const message = document.querySelector("#preferences-message");
  window.NoLimitFormFeedback.clear(message, saveButton);
  if (!await window.NoLimitLocationSearch.validateRestrictedAddresses(preferencesForm)) return;
  personalState.preferences = {
    method: preferencesForm.elements.method.value,
    time: preferencesForm.elements.time.value.trim(),
    address: preferencesForm.elements.method.value === "address" ? preferenceAddress.value.trim() : personalState.preferences.address || "",
    pickup: preferencesForm.elements.method.value === "branch" ? preferencePickup.value : ""
  };
  if (savePersonalState(message)) {
    window.NoLimitFormFeedback.showSuccess(message, saveButton, "Preferencie boli uložené. Termín nie je garantovaný.");
  }
});
preferencesForm.addEventListener("input", () => window.NoLimitFormFeedback.clear(
  document.querySelector("#preferences-message"), preferencesForm.querySelector('button[type="submit"]')
));
preferencesForm.addEventListener("change", () => window.NoLimitFormFeedback.clear(
  document.querySelector("#preferences-message"), preferencesForm.querySelector('button[type="submit"]')
));
const profileForm = document.querySelector("#personal-profile-form");
for (const name of ["firstName", "lastName", "email", "phone"]) profileForm.elements[name].value = personalState.profile[name] || "";
profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector("#personal-profile-message");
  const saveButton = profileForm.querySelector('button[type="submit"]');
  window.NoLimitFormFeedback.clear(message, saveButton);
  const profile = Object.fromEntries(new FormData(profileForm));
  if (!window.NoLimitFormValidation.validateForm(profileForm)) return;
  personalState.profile = profile;
  if (savePersonalState(message)) window.NoLimitFormFeedback.showSuccess(message, saveButton, "Zmeny boli uložené.");
});
profileForm.addEventListener("input", () => window.NoLimitFormFeedback.clear(
  document.querySelector("#personal-profile-message"), profileForm.querySelector('button[type="submit"]')
));

renderShipments();
renderNotifications();
renderAddresses();
