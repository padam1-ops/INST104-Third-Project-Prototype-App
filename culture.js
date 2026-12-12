const themeLabels = [
  ["Verlässlichkeit", "Reliability"], ["Wissen teilen", "Sharing knowledge"],
  ["Verantwortung", "Responsibility"], ["Lernen und Neugier", "Learning and curiosity"],
  ["Menschenorientierung", "People-first work"],
];
const originalPurpose = [
  "Wir halten Dinge am Laufen und machen Reparaturen für Menschen planbar.",
  "We keep things running and make repairs predictable for our customers.",
];
const sampleCompany = "Northline Works";
const cultureStorageKey = "werkkompass-culture";
const workspaceStorageKey = "teamcompass-workspace";
const setupScreens = [
  { id: "setup-company-step", title: ["Unternehmensname", "Company name"], intro: ["Wie soll dein Arbeitsbereich heißen?", "What should your workspace be called?"], sample: ["Northline Works als Firmennamen übernehmen?", "Use Northline Works as your company name?"] },
  { id: "setup-culture-step", title: ["Big Five for Life", "Big Five for Life"], intro: ["Formuliert fünf Leitwerte, die beschreiben, wie ihr im Alltag zusammenarbeitet.", "Write five values that describe how you work together day to day."], sample: ["Zweck und Leitwerte von Northline Works übernehmen?", "Use the purpose and values from Northline Works?"] },
  { id: "setup-foundations-step", title: ["Digitalisierungsstand", "Digital Foundations"], intro: ["Erfasse, womit ihr heute arbeitet. Lass offene Punkte auf „Noch nicht erfasst“.", "Record how you work today. Leave any unknown areas as Not assessed."], sample: ["Den Digitalisierungsstand der Beispielfirma übernehmen?", "Use the example company’s digitization baseline?"] },
  { id: "setup-process-step", title: ["Prozesse", "Processes"], intro: ["Lege Prozesse mit Bereich und Digitalisierungsstand an. Ihre Reihenfolge bildet eine Prozesskette.", "Add processes with a department and digitization status. The order you enter them creates a process flow."], sample: ["Die 24 Beispielprozesse aus sechs Bereichen übernehmen?", "Use the 24 example processes across six departments?"] },
  { id: "setup-people-step", title: ["Mitarbeitende", "People"], intro: ["Lege Personen mit Rolle und Bereich an. Geburtsdatum und Austrittstermin sind optional.", "Add employees with a role and department. Date of birth and planned departure are optional."], sample: ["Die zehn Beispielprofile übernehmen?", "Use the ten example employees?"] },
];

let cultureProfile;
let workspaceProfile;
let setupDraft;
let setupStep = 0;
let setupMode = "onboarding";
let editedValue;
let editTrigger;

function escapeText(value) {
  const replacements = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, (character) => replacements[character]);
}

function readProfile(key) {
  try {
    return JSON.parse(readLocal(key));
  } catch {
    return null;
  }
}

function companyName() {
  return workspaceProfile?.name ?? sampleCompany;
}

function companyValues() {
  if (cultureProfile?.entries) return cultureProfile.entries;
  return values.map(([title, description], index) => ({ title, description, theme: index }));
}

function cultureText(value) {
  return Array.isArray(value) ? translate(value) : value;
}

function normalizeTheme(value) {
  return value.trim().toLowerCase();
}

function themeKey(entry) {
  return entry.customTheme ? "custom:" + normalizeTheme(entry.customTheme) : entry.theme;
}

function matchingCompanyValues() {
  return companyValues().filter((entry) => themeKey(entry) != null);
}

function setupOptions(select, options) {
  const prior = select.value;
  select.replaceChildren(...options.map(([value, label]) => new Option(cultureText(label), value)));
  if (options.some(([value]) => String(value) === prior)) select.value = prior;
}

const rowLabels = {
  value: ["Leitwert", "Value"], theme: ["Vergleichsthema (optional)", "Comparison theme (optional)"], custom: ["Eigenes Vergleichsthema", "Custom comparison theme"],
  description: ["Im Alltag erkennbar an … (optional)", "What this looks like at work (optional)"], area: ["Bereich", "Department"], process: ["Prozessname", "Process name"],
  status: ["Stand", "Status"], reason: ["Begründung oder nächster Hinweis", "Reason or next note"], person: ["Name", "Name"],
  role: ["Rolle", "Role"], birth: ["Geburtsdatum (optional)", "Date of birth (optional)"], exit: ["Austritt (optional)", "Planned departure (optional)"],
};

function labelField(label, control, extra = "") {
  return `<label ${extra}><span data-setup-label="${label}"></span>${control}</label>`;
}

function insertSetupRow(kind, focus = false) {
  const container = get(kind === "process" ? "setup-processes" : "setup-people");
  const row = document.createElement("fieldset");
  row.className = "setup-value";
  row.dataset.kind = kind;
  const common = labelField("area", '<select name="area" required></select>');
  row.innerHTML = "<legend></legend>" + (kind === "process"
    ? labelField("process", '<input name="name" type="text" maxlength="80" required>') + common +
      labelField("status", '<select name="status" required></select>') + labelField("reason", '<input name="reason" type="text" maxlength="155">')
    : labelField("person", '<input name="name" type="text" maxlength="70" required>') +
      labelField("role", '<input name="role" type="text" maxlength="60" required>') + common +
      labelField("birth", '<input name="born" type="date">') + labelField("exit", '<input name="exit" type="date">'));
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "link-button remove-setup-row";
  remove.addEventListener("click", () => {
    row.remove();
    renderSetupCopy();
    get(kind === "process" ? "add-process" : "add-employee").focus();
  });
  row.append(remove);
  container.append(row);
  renderSetupCopy();
  if (focus) row.querySelector("input").focus();
}

function renderSetupCopy() {
  const screen = setupScreens[setupStep];
  const editing = setupMode !== "onboarding";
  get("setup-caption").textContent = editing ? translate(["Unternehmensprofil", "Company profile"]) :
    translate([`Einrichtung · Schritt ${setupStep + 1} von ${setupScreens.length}`, `Setup · Step ${setupStep + 1} of ${setupScreens.length}`]);
  get("setup-title").textContent = translate(setupMode === "value" ? ["Leitwert bearbeiten", "Edit value"] : screen.title);
  get("setup-intro").textContent = translate(screen.intro);
  get("skip-message").textContent = translate(screen.sample);
  get("submit-setup").textContent = translate(editing ? ["Änderungen speichern", "Save changes"] :
    setupStep === setupScreens.length - 1 ? ["Einrichtung abschließen", "Finish setup"] : ["Weiter", "Continue"]);
  get("setup-language").textContent = translate(["DE ⇄ EN", "EN ⇄ DE"]);
  get("setup-language").setAttribute("aria-label", translate(["Auf Englisch wechseln", "Switch to German"]));
  get("setup-progress").innerHTML = setupScreens.map(({ title }, index) =>
    `<li ${index === setupStep ? 'aria-current="step"' : ""} class="${index < setupStep ? "setup-complete" : ""}">${translate(title)}</li>`).join("");

  for (const element of get("culture-form").querySelectorAll("[data-setup-label]")) {
    element.textContent = translate(rowLabels[element.dataset.setupLabel]);
  }
  for (const [index, row] of [...get("setup-values").children].entries()) {
    row.querySelector("legend").textContent = translate(["Leitwert ", "Value "]) + (index + 1);
    const select = row.querySelector('select[name="theme"]');
    setupOptions(select, [["", ["Ohne Zuordnung", "Unmapped"]], ...themeLabels.map((label, theme) => [theme, label]), ["custom", rowLabels.custom]]);
    toggleCustomTheme(row);
  }
  for (const id of ["setup-processes", "setup-people"]) {
    const rows = [...get(id).children];
    for (const [index, row] of rows.entries()) {
      row.querySelector("legend").textContent = translate(row.dataset.kind === "process" ? ["Prozess ", "Process "] : ["Person ", "Employee "]) + (index + 1);
      setupOptions(row.querySelector('select[name="area"]'), [["", ["Bereich wählen", "Choose a department"]], ...areas.map((area) => [area.id, area.name])]);
      const status = row.querySelector('select[name="status"]');
      if (status) setupOptions(status, [["", ["Status wählen", "Choose a status"]], ...Object.entries(processStates).map(([key, state]) => [key, state.label])]);
      const remove = row.querySelector("button");
      remove.textContent = translate(["Entfernen", "Remove"]);
      remove.hidden = rows.length < 2;
    }
  }
}

function toggleCustomTheme(row) {
  const custom = row.querySelector('input[name="customTheme"]');
  const visible = row.querySelector('select[name="theme"]').value === "custom";
  custom.closest("label").hidden = !visible;
  custom.disabled = !visible;
}

function showSetupStep(step, focus = true) {
  setupStep = step;
  const editing = setupMode !== "onboarding";
  for (const [index, screen] of setupScreens.entries()) {
    get(screen.id).hidden = index !== step;
    get(screen.id).disabled = index !== step;
  }
  get("setup-progress").hidden = editing;
  get("skip-setup").hidden = editing;
  get("previous-setup").hidden = editing || step === 0;
  get("cancel-setup").hidden = !editing;
  get("skip-confirmation").hidden = true;
  get("culture-form").hidden = false;
  get("setup-purpose-label").hidden = setupMode === "value";
  get("value-purpose").hidden = setupMode === "value";
  get("setup-purpose").disabled = setupMode === "value";
  for (const [index, row] of [...get("setup-values").children].entries()) {
    row.disabled = setupMode === "value" && index !== editedValue;
    row.hidden = row.disabled;
  }
  get("setup-error").textContent = "";
  renderSetupCopy();
  if (focus) {
    get(setupScreens[step].id).querySelector("input:not(:disabled), select:not(:disabled)")?.focus();
  }
}

function fillCultureFields() {
  get("setup-purpose").value = cultureText(cultureProfile?.purpose ?? (setupMode === "onboarding" ? "" : originalPurpose));
  for (const [index, row] of [...get("setup-values").children].entries()) {
    const entry = setupMode !== "onboarding" || cultureProfile?.entries ? companyValues()[index] : {};
    row.querySelector('input[name="title"]').value = cultureText(entry.title ?? "");
    row.querySelector('input[name="description"]').value = cultureText(entry.description ?? "");
    row.querySelector('select[name="theme"]').value = entry.customTheme ? "custom" : String(entry.theme ?? "");
    row.querySelector('input[name="customTheme"]').value = entry.customTheme ?? "";
    toggleCustomTheme(row);
  }
}

function initializeCulture() {
  const saved = readProfile(cultureStorageKey);
  if (saved?.mode === "sample" || (saved?.mode === "custom" && saved.entries?.length === 5)) cultureProfile = saved;
  workspaceProfile = readProfile(workspaceStorageKey);

  get("setup-values").innerHTML = values.map(() => `<fieldset class="setup-value"><legend></legend>
    ${labelField("value", '<input name="title" type="text" maxlength="55" required>')}
    ${labelField("theme", '<select name="theme"></select>')}
    ${labelField("custom", '<input name="customTheme" type="text" maxlength="55" required>', 'class="setup-description" hidden')}
    ${labelField("description", '<input name="description" type="text" maxlength="145">', 'class="setup-description"')}
  </fieldset>`).join("");
  get("setup-values").addEventListener("change", (event) => {
    if (event.target.matches('select[name="theme"]')) toggleCustomTheme(event.target.closest("fieldset"));
  });
  get("add-process").addEventListener("click", () => insertSetupRow("process", true));
  get("add-employee").addEventListener("click", () => insertSetupRow("employee", true));
  get("setup-language").addEventListener("click", switchLanguage);
  get("edit-culture").addEventListener("click", (event) => openCultureSetup("culture", event.currentTarget));
  get("values").addEventListener("click", (event) => {
    const button = event.target.closest("[data-edit-value]");
    if (button) openCultureSetup("value", button, Number(button.dataset.editValue));
  });
  get("cancel-setup").addEventListener("click", () => get("culture-setup").close());
  get("culture-setup").addEventListener("cancel", (event) => {
    if (setupMode === "onboarding") event.preventDefault();
  });
  get("culture-setup").addEventListener("close", () => {
    if (setupMode === "value") get("values").querySelector(`[data-edit-value="${editedValue}"]`)?.focus();
    else editTrigger?.focus();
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
  get("use-sample-values").addEventListener("click", () => {
    if (setupStep === 0) setupDraft.name = sampleCompany;
    if (setupStep === 1) setupDraft.culture = { mode: "sample" };
    if (setupStep === 2) {
      setupDraft.foundationLevels = { ...sampleFoundationLevels };
      renderFoundationEditor(get("setup-foundations"), setupDraft.foundationLevels);
    }
    if (setupStep === 3) setupDraft.processes = null;
    if (setupStep === 4) setupDraft.people = null;
    advanceSetup();
  });
  get("previous-setup").addEventListener("click", () => showSetupStep(setupStep - 1));
  get("culture-form").addEventListener("submit", saveSetupStep);
}

function openCultureSetup(mode = "onboarding", trigger, valueIndex) {
  setupMode = mode;
  editedValue = valueIndex;
  editTrigger = trigger;
  setViewForSetup(mode);
  get("culture-setup").showModal();
  showSetupStep(mode === "onboarding" ? 0 : 1);
}

function setViewForSetup(mode) {
  get("culture-form").reset();
  if (mode === "onboarding") {
    setupDraft = {};
    renderFoundationEditor(get("setup-foundations"), {});
    get("setup-processes").replaceChildren();
    get("setup-people").replaceChildren();
    insertSetupRow("process");
    insertSetupRow("employee");
  }
  fillCultureFields();
}

function setupProblem(message) {
  get("setup-error").textContent = translate(message);
}

function readCultureStep() {
  const previous = companyValues();
  const keepTranslation = (value, original) => value === cultureText(original) ? original : value;
  const priorPurpose = cultureProfile?.purpose ?? originalPurpose;
  const purpose = setupMode === "value" ? priorPurpose : keepTranslation(get("setup-purpose").value.trim(), priorPurpose);
  const entries = [...get("setup-values").children].map((row, index) => {
    if (setupMode === "value" && index !== editedValue) return previous[index];
    const read = (name) => row.querySelector(`[name="${name}"]`).value.trim();
    const theme = read("theme");
    return {
      title: keepTranslation(read("title"), previous[index].title),
      description: keepTranslation(read("description"), previous[index].description),
      theme: theme === "" || theme === "custom" ? null : Number(theme),
      customTheme: theme === "custom" ? read("customTheme") : "",
    };
  });
  if (!purpose || entries.some((entry) => !entry.title)) {
    setupProblem(["Gib einen Zweck und fünf Leitwerte ein.", "Enter a purpose and five values."]);
    return null;
  }
  const assigned = entries.map(themeKey).filter((theme) => theme != null);
  if (new Set(assigned).size !== assigned.length) {
    setupProblem(["Ordne jedes Vergleichsthema höchstens einmal zu.", "Assign each comparison theme at most once."]);
    return null;
  }
  return { mode: "custom", purpose, entries };
}

function readSetupRows(container, kind) {
  const rows = [...get(container).children].map((row, index) => {
    const fields = Object.fromEntries([...row.querySelectorAll("input, select")].map((field) => [field.name, field.value.trim()]));
    return { ...fields, id: `local-${kind}-${index + 1}` };
  });
  if (!rows.length || rows.some((row) => !row.name || (kind === "person" && !row.role))) {
    setupProblem(["Fülle die Namen und Rollen aus.", "Fill in the names and roles."]);
    return null;
  }
  if (kind === "process" && rows.some((row) => processStates[row.status].exclude && !row.reason)) {
    setupProblem(["Begründe, warum ein Prozess bewusst manuell bleibt.", "Explain why a process is intentionally manual."]);
    return null;
  }
  if (kind === "person" && rows.some((row) => row.born && (row.born > todayISO() || (row.exit && row.exit < row.born)))) {
    setupProblem(["Prüfe Geburtsdatum und Austrittstermin.", "Check the dates of birth and departure."]);
    return null;
  }
  return rows;
}

function saveSetupStep(event) {
  event.preventDefault();
  get("setup-error").textContent = "";
  if (setupStep === 0) {
    setupDraft.name = get("setup-company-name").value.trim();
    if (!setupDraft.name) return setupProblem(["Gib einen Unternehmensnamen ein.", "Enter a company name."]);
  }
  if (setupStep === 1) {
    const profile = readCultureStep();
    if (!profile) return;
    if (setupMode !== "onboarding") {
      saveCulture(profile);
      return;
    }
    setupDraft.culture = profile;
  }
  if (setupStep === 2) setupDraft.foundationLevels = readFoundationEditor(get("setup-foundations"));
  if (setupStep === 3) {
    const rows = readSetupRows("setup-processes", "process");
    if (!rows) return;
    setupDraft.processes = rows;
  }
  if (setupStep === 4) {
    const rows = readSetupRows("setup-people", "person");
    if (!rows) return;
    setupDraft.people = rows;
  }
  advanceSetup();
}

function advanceSetup() {
  if (setupStep < setupScreens.length - 1) {
    showSetupStep(setupStep + 1);
    return;
  }
  const { name, people, processes, culture, foundationLevels } = setupDraft;
  workspaceProfile = { name, people, processes, foundationLevels };
  writeLocal(workspaceStorageKey, JSON.stringify(workspaceProfile));
  saveCulture(culture);
}

function saveCulture(profile) {
  cultureProfile = profile;
  writeLocal(cultureStorageKey, JSON.stringify(profile));
  get("culture-setup").close();
  renderLanguage();
}

function renderCulture() {
  const name = companyName();
  document.title = "DigiTeamCompass · " + name;
  for (const label of document.querySelectorAll("[data-company-name]")) label.textContent = name;
  get("workspace-initials").textContent = name.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  const count = workspaceEmployees().length;
  get("company-subtitle").textContent = translate([`${name} · ${count} Mitarbeitende`, `${name} · ${count} employees`]);
  get("purpose-title").textContent = cultureText(cultureProfile?.purpose ?? originalPurpose);
  get("values").innerHTML = companyValues().map(({ title, description, customTheme }, index) => `
    <button type="button" class="card value-card value-edit" data-edit-value="${index}"><strong>${escapeText(cultureText(title))}</strong>
      <span>${escapeText(cultureText(description))}</span>
      ${customTheme ? `<span class="small muted">${escapeText(customTheme)}</span>` : ""}
      <span class="text-link small">${translate(["Bearbeiten", "Edit"])}</span></button>
  `).join("");
  const foundationEditor = get("setup-foundations");
  renderFoundationEditor(foundationEditor, readFoundationEditor(foundationEditor));
  renderSetupCopy();
}
