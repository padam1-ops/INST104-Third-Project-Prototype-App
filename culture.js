const themeLabels = [
  ["Verlässlichkeit", "Reliability"], ["Wissen teilen", "Sharing knowledge"],
  ["Verantwortung", "Responsibility"], ["Lernen und Neugier", "Learning and curiosity"],
  ["Menschenorientierung", "People-first work"],
];
const originalPurpose = [
  "Wir halten Dinge am Laufen und machen Reparaturen für Menschen planbar.",
  "We keep things running and make repairs predictable for our customers.",
];
const cultureStorageKey = "werkkompass-culture";
let cultureProfile;
let setupEditing = false;

function escapeText(value) {
  const replacements = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, (character) => replacements[character]);
}

function companyValues() {
  if (cultureProfile?.entries) return cultureProfile.entries;
  return values.map(([title, description], index) => ({ title, description, theme: index }));
}

function cultureText(value) {
  return Array.isArray(value) ? translate(value) : value;
}

function matchingCompanyValues() {
  return companyValues().filter((entry) => entry.theme !== null);
}

function initializeCulture() {
  try {
    const saved = JSON.parse(readLocal(cultureStorageKey));
    if (saved?.mode === "sample" || (saved?.mode === "custom" && saved.entries?.length === 5)) cultureProfile = saved;
  } catch {
    // Start with the first-run form if stored data is unavailable.
  }

  get("setup-values").innerHTML = values.map((_, index) => `
    <fieldset class="setup-value">
      <legend data-setup-legend="${index}"></legend>
      <label><span data-setup-label="title"></span><input name="title" type="text" maxlength="55" required></label>
      <label><span data-setup-label="theme"></span><select name="theme"></select></label>
      <label class="setup-description"><span data-setup-label="description"></span><input name="description" type="text" maxlength="145"></label>
    </fieldset>
  `).join("");

  get("setup-language").addEventListener("click", switchLanguage);
  get("edit-culture").addEventListener("click", () => openCultureSetup(true));
  get("cancel-setup").addEventListener("click", () => get("culture-setup").close());
  get("culture-setup").addEventListener("cancel", (event) => {
    if (!setupEditing) event.preventDefault();
  });
  get("skip-setup").addEventListener("click", () => {
    get("skip-confirmation").hidden = false;
    get("culture-form").hidden = true;
    get("skip-setup").hidden = true;
    get("use-sample-values").focus();
  });
  get("continue-setup").addEventListener("click", () => {
    get("skip-confirmation").hidden = true;
    get("culture-form").hidden = false;
    get("skip-setup").hidden = false;
    get("skip-setup").focus();
  });
  get("use-sample-values").addEventListener("click", () => saveCulture({ mode: "sample" }));
  get("culture-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const purpose = get("setup-purpose").value.trim();
    const entries = [...get("setup-values").querySelectorAll("fieldset")].map((row) => {
      const theme = row.querySelector('select[name="theme"]').value;
      return {
        title: row.querySelector('input[name="title"]').value.trim(),
        description: row.querySelector('input[name="description"]').value.trim(),
        theme: theme === "" ? null : Number(theme),
      };
    });
    if (!purpose || entries.some((entry) => !entry.title)) {
      get("setup-error").textContent = translate(["Gib einen Zweck und fünf Leitwerte ein.", "Enter a purpose and five values."]);
      return;
    }
    const assigned = entries.filter((entry) => entry.theme !== null).map((entry) => entry.theme);
    if (new Set(assigned).size !== assigned.length) {
      get("setup-error").textContent = translate(["Ordne jedes Vergleichsthema höchstens einmal zu.", "Assign each comparison theme at most once."]);
      return;
    }
    saveCulture({ mode: "custom", purpose, entries });
  });
}

function openCultureSetup(editing) {
  setupEditing = editing;
  get("culture-form").reset();
  get("culture-form").hidden = false;
  get("setup-purpose").value = editing ? cultureText(cultureProfile?.purpose ?? originalPurpose) : "";
  for (const [index, row] of [...get("setup-values").querySelectorAll("fieldset")].entries()) {
    const entry = companyValues()[index];
    row.querySelector('input[name="title"]').value = editing ? cultureText(entry.title) : "";
    row.querySelector('input[name="description"]').value = editing ? cultureText(entry.description) : "";
    row.querySelector('select[name="theme"]').value = editing ? String(entry.theme ?? "") : "";
  }
  get("setup-error").textContent = "";
  get("skip-confirmation").hidden = true;
  get("skip-setup").hidden = editing;
  get("cancel-setup").hidden = !editing;
  get("culture-setup").showModal();
  get("setup-purpose").focus();
}

function saveCulture(profile) {
  cultureProfile = profile;
  writeLocal(cultureStorageKey, JSON.stringify(profile));
  get("culture-setup").close();
  renderLanguage();
}

function renderCulture() {
  get("purpose-title").textContent = cultureText(cultureProfile?.purpose ?? originalPurpose);
  get("values").innerHTML = companyValues().map(({ title, description }) => `
    <article class="card value-card"><span class="value-mark" aria-hidden="true">✦</span><h3>${escapeText(cultureText(title))}</h3><p>${escapeText(cultureText(description))}</p></article>
  `).join("");
  get("setup-language").textContent = translate(["DE ⇄ EN", "EN ⇄ DE"]);
  get("setup-language").setAttribute("aria-label", translate(["Auf Englisch wechseln", "Switch to German"]));
  get("setup-error").textContent = "";
  for (const [index, row] of [...get("setup-values").querySelectorAll("fieldset")].entries()) {
    row.querySelector("legend").textContent = translate(["Leitwert ", "Value "]) + (index + 1);
    row.querySelector('[data-setup-label="title"]').textContent = translate(["Leitwert", "Value"]);
    row.querySelector('[data-setup-label="theme"]').textContent = translate(["Vergleichsthema", "Comparison theme"]);
    row.querySelector('[data-setup-label="description"]').textContent = translate(["Was bedeutet er für euch? (optional)", "What does it mean for you? (optional)"]);
    const select = row.querySelector("select");
    const previous = select.value;
    select.innerHTML = `<option value="">${translate(["Ohne Zuordnung", "Unmapped"])}</option>` +
      themeLabels.map((label, theme) => `<option value="${theme}">${translate(label)}</option>`).join("");
    select.value = previous;
  }
}
