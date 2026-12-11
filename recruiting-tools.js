const recruitingKey = "digiteamcompass-recruiting";
let recruitingData = { openings: [], applications: [] };
let recruitingEditor;

function allOpenings() {
  return [...openings, ...recruitingData.openings];
}
function allApplications() {
  return [...profiles, ...recruitingData.applications];
}
function selectedRole() {
  return allOpenings().find((opening) => opening.id === selectedOpening);
}
function roleRequirements(opening) {
  return opening.requirements ?? opening.criteria.map((label, index) => ({
    label, kind: index < 3 ? "role" : "digital", essential: index < 2,
  }));
}
function valueID(entry) {
  return String(themeKey(entry) ?? "value:" + normalizeTheme(cultureText(entry.title)));
}
function roleValues(opening) {
  return opening.expected ?? matchingCompanyValues().map((entry) => ({ ...entry, id: valueID(entry) }));
}
function evaluateValues(profile, opening) {
  return roleValues(opening).map((entry) => {
    if (profile.evaluations) {
      const details = profile.evaluations[entry.id];
      return { entry, score: details?.score ?? null, statement: details?.statement ?? "" };
    }
    const preference = profile.own.find(([theme, , de, en]) => entry.customTheme
      ? [de, en, ...themeLabels[theme]].some((label) => normalizeTheme(label) === normalizeTheme(entry.customTheme))
      : theme === entry.theme);
    return { entry, score: preference?.[1] ?? null, statement: preference ? translate(preference.slice(2)) : "" };
  });
}
function showRecruitingEditor(kind, title, fields, opening, subject) {
  recruitingEditor = { kind, opening, subject };
  get("recruiting-editor-title").textContent = translate(title);
  get("recruiting-editor-fields").innerHTML = fields;
  get("recruiting-editor-status").textContent = "";
  get("recruiting-editor").showModal();
}
function openOpeningEditor(opening) {
  const requirements = opening ? roleRequirements(opening) : [];
  const expected = new Set(opening?.expected?.map((entry) => entry.id) ?? []);
  const groups = [
    ["role", ["Fähigkeiten für die Stelle", "Role skills"]],
    ["digital", ["Digitale und KI-Fähigkeiten", "Digital and AI skills"]],
  ];
  const fields = groups.map(([kind, label]) => {
    const items = requirements.filter((requirement) => requirement.kind === kind);
    return `<fieldset><legend>${translate(label)}</legend>${Array.from({ length: 3 }, (_, index) => {
      const item = items[index];
      const name = kind + "-" + index;
      return `<div class="requirement-field">${editorInput(translate(["Kriterium ", "Criterion "]) + (index + 1), name, item ? cultureText(item.label) : "", { required: kind === "role" && index === 0, limit: 80 })}
        <label class="inline-check"><input type="checkbox" name="essential-${name}" ${(item?.essential ?? (!opening && kind === "role" && index === 0)) ? "checked" : ""}>
        ${translate(["Grundvoraussetzung", "Essential"])}</label></div>`;
    }).join("")}</fieldset>`;
  }).join("");
  const values = `<fieldset><legend>${translate(["Erwartete Leitwerte für diese Stelle", "Expected values for this opening"])}</legend>
    ${companyValues().map((entry, index) => `<label class="inline-check"><input type="checkbox" name="values" value="${index}" ${expected.has(valueID(entry)) ? "checked" : ""}>
      ${escapeText(cultureText(entry.title))}</label>`).join("")}</fieldset>`;
  showRecruitingEditor("opening", opening ? ["Stelle bearbeiten", "Edit opening"] : ["Stelle anlegen", "Create opening"],
    editorInput(["Stellentitel", "Job title"], "name", opening?.title ?? "", { required: true, limit: 80 }) +
    editorInput(["Aufgabe (optional)", "Role summary (optional)"], "description", opening?.description ?? "", { limit: 155 }) + fields + values, opening);
}
function openApplicationEditor(opening, profile) {
  const assessment = [
    ["", ["Offen", "Unknown"]], ["1", ["Ja", "Yes"]], ["0", ["Nein", "No"]],
  ];
  const ratings = [["", ["Offen", "Unknown"]], ...alignmentLabels.map((label, score) => [String(score), label])];
  const skillInputs = roleRequirements(opening).map((item, index) => editorSelect(item.label, "skill-" + index, assessment, profile?.skills[index] ?? ""));
  const values = roleValues(opening).map((entry, index) => {
    const evaluation = profile?.evaluations?.[entry.id];
    return `<div class="requirement-field"><strong>${escapeText(cultureText(entry.title))}</strong>
      ${editorInput(["Eigener Wert oder Beispiel", "Candidate value or example"], "value-" + index, evaluation?.statement ?? "", { limit: 120 })}
      ${editorSelect(["Einschätzung", "Assessment"], "alignment-" + index, ratings, evaluation?.score ?? "")}</div>`;
  }).join("");
  showRecruitingEditor("application", profile ? ["Bewerbung bearbeiten", "Edit application"] : ["Bewerbung erfassen", "Add application"],
    `<p class="small muted">${escapeText(cultureText(opening.title))}</p>` +
    editorInput(["Name", "Candidate name"], "name", profile?.name, { required: true, limit: 75 }) +
    editorInput(["Beruf oder Profil (optional)", "Professional profile (optional)"], "title", profile?.title, { limit: 80 }) +
    editorInput(["Quelle oder Notiz (optional)", "Source or note (optional)"], "note", profile?.note, { limit: 155 }) +
    `<fieldset><legend>${translate(["Fähigkeiten", "Skills"])}</legend>${skillInputs.join("")}</fieldset>` +
    (values ? `<fieldset><legend>${translate(["Werteübereinstimmung", "Values alignment"])}</legend>${values}</fieldset>` : ""),
    opening, profile);
}

function saveRecruitingData() {
  writeLocal(recruitingKey, JSON.stringify(recruitingData));
}

function saveRecruitingEditor(event) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const name = formText(fields, "name");
  const { kind, opening, subject } = recruitingEditor;
  if (!name) {
    get("recruiting-editor-status").textContent = translate(["Gib einen Namen ein.", "Enter a name."]);
    return;
  }
  if (kind === "opening") {
    const requirements = ["role", "digital"].flatMap((kind) => Array.from({ length: 3 }, (_, index) => {
      const key = kind + "-" + index;
      return { label: formText(fields, key), kind, essential: fields.has("essential-" + key) };
    })).filter((item) => item.label);
    if (!requirements.some((item) => item.kind === "role")) {
      get("recruiting-editor-status").textContent = translate(["Gib mindestens eine Stellenanforderung ein.", "Enter at least one role requirement."]);
      return;
    }
    const selected = new Set(fields.getAll("values").map(Number));
    const expected = companyValues().flatMap((entry, index) => selected.has(index) ? [{ ...entry, id: valueID(entry) }] : []);
    const item = { id: opening?.id ?? identifier("opening"), title: name, description: formText(fields, "description"), requirements, expected };
    if (opening) {
      const old = roleRequirements(opening);
      const key = (requirement) => requirement.kind + ":" + normalizeTheme(cultureText(requirement.label));
      recruitingData.applications = recruitingData.applications.map((profile) => profile.role === opening.id ?
        { ...profile, skills: requirements.map((criterion) => profile.skills[old.findIndex((prior) => key(prior) === key(criterion))] ?? null) } : profile);
      recruitingData.openings = recruitingData.openings.map((entry) => entry.id === opening.id ? item : entry);
    } else recruitingData.openings.push(item);
    selectedOpening = item.id;
    writeLocal("digiteamcompass-selected-opening", selectedOpening);
  } else {
    const parse = (key) => fields.get(key) === "" ? null : Number(fields.get(key));
    const profile = {
      id: subject?.id ?? identifier("application"), role: opening.id, name, source: "manual",
      initials: name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase(),
      title: formText(fields, "title"), note: formText(fields, "note"),
      skills: roleRequirements(opening).map((_, index) => parse("skill-" + index)),
      evaluations: Object.fromEntries(roleValues(opening).map((entry, index) => [entry.id, {
        score: parse("alignment-" + index), statement: formText(fields, "value-" + index),
      }])),
    };
    if (subject) recruitingData.applications = recruitingData.applications.map((item) => item.id === profile.id ? profile : item);
    else recruitingData.applications.push(profile);
  }
  saveRecruitingData();
  get("recruiting-editor").close();
  renderProfiles();
  get("recruiting-status").textContent = translate(["Lokal gespeichert.", "Saved locally."]);
}

function loadApplications(opening) {
  if (allApplications().some((profile) => profile.role === opening.id && profile.source === "generated")) {
    get("recruiting-status").textContent = translate(["Beispielbewerbungen sind bereits vorhanden.", "Sample applications are already present."]);
    return;
  }
  if (openings.includes(opening)) {
    get("recruiting-status").textContent = translate(["Diese Stelle enthält bereits drei Beispielbewerbungen.", "This opening already has three sample applications."]);
    return;
  }
  const patterns = [
    { name: "Morgan Reed", initials: "MR", title: ["Berufserfahrung", "Experienced applicant"], omitted: 2, score: 2 },
    { name: "Alex Patel", initials: "AP", title: ["Quereinstieg", "Career changer"], omitted: 0, score: 1 },
  ];
  for (const pattern of patterns) {
    recruitingData.applications.push({
      id: identifier("sample"), role: opening.id, source: "generated", name: pattern.name, initials: pattern.initials, title: pattern.title,
      skills: roleRequirements(opening).map((_, index) => index !== pattern.omitted ? 1 : 0),
      evaluations: Object.fromEntries(roleValues(opening).map((entry) => [entry.id, {
        score: pattern.score, statement: "",
      }])),
    });
  }
  saveRecruitingData();
  renderProfiles();
  get("recruiting-status").textContent = translate(["Zwei Beispielbewerbungen geladen.", "Two sample applications loaded."]);
}

function initializeRecruitingTools() {
  const saved = readProfile(recruitingKey);
  if (saved) recruitingData = { ...recruitingData, ...saved };
  const priorOpening = readLocal("digiteamcompass-selected-opening");
  if (allOpenings().some((opening) => opening.id === priorOpening)) selectedOpening = priorOpening;
  get("new-opening").addEventListener("click", () => openOpeningEditor());
  get("opening-details").addEventListener("click", (event) => {
    if (event.target.closest("[data-edit-opening]")) openOpeningEditor(selectedRole());
  });
  get("new-application").addEventListener("click", () => openApplicationEditor(selectedRole()));
  get("example-applications").addEventListener("click", () => loadApplications(selectedRole()));
  get("profiles").addEventListener("click", (event) => {
    const button = event.target.closest("[data-edit-application]");
    if (button) openApplicationEditor(selectedRole(), allApplications().find((profile) => profile.id === button.dataset.editApplication));
  });
  get("close-recruiting-editor").addEventListener("click", () => get("recruiting-editor").close());
  get("recruiting-editor-form").addEventListener("submit", saveRecruitingEditor);
}
