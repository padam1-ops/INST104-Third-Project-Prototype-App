const workspaceToolsKey = "digiteamcompass-workspace-tools";
const foundationItems = [
  { id: "files", title: ["Gemeinsame Dateiablage", "Shared file storage"], detail: ["Teamordner mit nachvollziehbarer Struktur und aktueller Version.", "A shared folder with a consistent structure and current document versions."] },
  { id: "access", title: ["Konten und Zugriffsrechte", "Accounts and access"], detail: ["Persönliche Konten und Rechte nach Rolle.", "Named accounts and permissions based on role."] },
  { id: "backup", title: ["Datensicherung und Wiederherstellung", "Backup and recovery"], detail: ["Regelmäßige Sicherung und erprobte Wiederherstellung.", "Regular backups and a tested recovery procedure."] },
  { id: "directory", title: ["Gemeinsamer Kalender und Kanäle", "Shared calendar and channels"], detail: ["Termine und zuständige Personen sind zentral auffindbar.", "Appointments and responsible people are easy to find."] },
  { id: "security", title: ["Sicherheitsgrundlagen", "Security basics"], detail: ["Mehr-Faktor-Anmeldung und ein klarer Meldeweg für Vorfälle.", "Multi-factor sign-in and a clear way to report incidents."] },
  { id: "guidelines", title: ["Regeln für Daten und KI", "Data and AI guidelines"], detail: ["Das Team kennt die Regeln für sensible Daten und die Freigabe von KI-Ausgaben.", "The team knows how to handle sensitive data and approve AI outputs."] },
];
let workspaceTools = { people: [], processes: {}, proposals: [] };
let workspaceEditor;

function identifier(prefix) {
  return prefix + "-" + Array.from(crypto.getRandomValues(new Uint32Array(2)), (value) => value.toString(36)).join("-");
}
function formText(fields, name) {
  return String(fields.get(name) ?? "").trim();
}
function editorInput(label, name, value = "", { type = "text", required = false, limit = 100 } = {}) {
  return `<label><span>${escapeText(cultureText(label))}</span><input name="${name}" type="${type}" value="${escapeText(value)}" maxlength="${limit}" ${required ? "required" : ""}></label>`;
}
function editorSelect(label, name, options, current = "", required = false) {
  return `<label><span>${escapeText(cultureText(label))}</span><select name="${name}" aria-label="${escapeText(cultureText(label))}" ${required ? "required" : ""}>
    ${options.map(([key, title]) => `<option value="${escapeText(key)}" ${String(key) === String(current) ? "selected" : ""}>${escapeText(cultureText(title))}</option>`).join("")}
  </select></label>`;
}
const departmentOptions = () => [["", ["Bereich auswählen", "Choose a department"]], ...areas.map((area) => [area.id, area.name])];
function updateWorkspaceTools() {
  writeLocal(workspaceToolsKey, JSON.stringify(workspaceTools));
}
function showWorkspaceEditor(kind, title, fields, subject) {
  workspaceEditor = { kind, subject };
  get("workspace-editor-title").textContent = translate(title);
  get("workspace-editor-fields").innerHTML = fields;
  get("workspace-editor-status").textContent = "";
  get("workspace-editor").showModal();
}
function openPersonEditor(employee) {
  const record = employee ? employeeRecord(employee) : {};
  showWorkspaceEditor("person", employee ? ["Stammdaten bearbeiten", "Edit employee details"] : ["Mitarbeitende hinzufügen", "Add employee"],
    editorInput(["Name", "Name"], "name", record.name, { required: true, limit: 70 }) +
    editorInput(["Rolle", "Role"], "role", record.role ? cultureText(record.role) : "", { required: true, limit: 60 }) +
    editorSelect(["Bereich", "Department"], "area", departmentOptions(), record.area, true) +
    editorInput(["Geburtsdatum (optional)", "Date of birth (optional)"], "born", record.born, { type: "date" }) +
    editorInput(["Geplanter Austritt (optional)", "Planned departure (optional)"], "exit", record.exit, { type: "date" }),
  employee);
}
function openProcessEditor(entry) {
  showWorkspaceEditor("process", ["Prozess bearbeiten", "Edit process"],
    editorInput(["Prozessname", "Process name"], "name", cultureText(entry.name), { required: true, limit: 80 }) +
    editorSelect(["Bereich", "Department"], "area", departmentOptions(), entry.area.id, true) +
    editorSelect(["Digitalisierungsstand", "Digitization status"], "status", Object.entries(processStates).map(([key, state]) => [key, state.label]), entry.status, true) +
    editorInput(["Begründung oder nächster Schritt", "Reason or next step"], "reason", cultureText(entry.reason ?? ""), { limit: 155 }), entry);
}
function openIdeaEditor(employee) {
  const people = employee ? [employee] : workspaceEmployees();
  const options = people.map((person) => [person.id, person.name]);
  if (!employee) options.unshift(["management", ["Geschäftsführung", "Management"]]);
  showWorkspaceEditor("proposal", ["Prozessverbesserung vorschlagen", "Suggest a process improvement"],
    editorSelect(["Initiiert von", "Initiated by"], "initiator", options, employee?.id ?? "management", true) +
    editorInput(["Titel", "Title"], "name", "", { required: true, limit: 80 }) +
    editorSelect(["Bereich", "Department"], "area", departmentOptions(), employee?.area, true) +
    editorSelect(["Betrifft (optional)", "Related process (optional)"], "related", [["", ["Neuer Prozess", "New process"]], ...allProcessEntries().map((entry) => [entry.key, entry.name])]) +
    editorInput(["Was soll sich verbessern?", "What should improve?"], "reason", "", { required: true, limit: 155 }));
}

function editorProblem(message) {
  get("workspace-editor-status").textContent = translate(message);
}
function saveWorkspaceEditor(event) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const { kind, subject } = workspaceEditor;
  const name = formText(fields, "name");
  if (!name) return editorProblem(["Gib einen Namen ein.", "Enter a name."]);
  if (kind === "company") {
    workspaceProfile = { ...workspaceProfile, name };
    writeLocal(workspaceStorageKey, JSON.stringify(workspaceProfile));
  } else if (kind === "person") {
    const role = formText(fields, "role");
    const born = formText(fields, "born");
    const exit = formText(fields, "exit");
    if (!role) return editorProblem(["Gib eine Rolle ein.", "Enter a role."]);
    if (born && (born > todayISO() || (exit && exit < born))) return editorProblem(["Prüfe Geburts- und Austrittsdatum.", "Check the dates of birth and departure."]);
    const identity = { name, role: subject && cultureText(subject.role) === role ? subject.role : role, area: formText(fields, "area"), born, exit };
    if (subject) {
      saveEmployee({ identity, exit }, subject);
      if (activeEmployee?.id === subject.id && get("employee-dialog").open) {
        activeEmployee = workspaceEmployees().find((person) => person.id === subject.id);
        get("employee-title").textContent = activeEmployee.name;
        get("employee-subtitle").textContent = cultureText(activeEmployee.role) + " · " + translate(areas.find((area) => area.id === activeEmployee.area).name);
        get("exit-date").value = exit;
        renderEmployeeFacts(employeeRecord(activeEmployee));
      }
    } else {
      workspaceTools.people.push({ ...identity, id: identifier("person"), digital: null, ai: null, culture: [] });
    }
  } else {
    const area = formText(fields, "area");
    const reason = formText(fields, "reason");
    if (kind === "process") {
      const status = formText(fields, "status");
      if (processStates[status].exclude && !reason) return editorProblem(["Begründe, warum der Prozess bewusst manuell bleibt.", "Explain why the process is intentionally manual."]);
      workspaceTools.processes[subject.key] = {
        ...workspaceTools.processes[subject.key], area, status, reason,
        name: cultureText(subject.name) === name ? subject.name : name,
      };
    } else {
      if (!reason) return editorProblem(["Beschreibe die vorgeschlagene Verbesserung.", "Describe the proposed improvement."]);
      workspaceTools.proposals.push({ id: identifier("idea"), name, area, reason, initiator: formText(fields, "initiator"), related: formText(fields, "related") });
    }
  }
  updateWorkspaceTools();
  get("workspace-editor").close();
  renderLanguage();
  if (kind === "process") openProcess(subject.key);
}

function initializeWorkspaceTools() {
  const saved = readProfile(workspaceToolsKey);
  if (saved) workspaceTools = { ...workspaceTools, ...saved };
  get("edit-company-name").addEventListener("click", () => showWorkspaceEditor("company", ["Firmennamen ändern", "Edit company name"],
    editorInput(["Unternehmensname", "Company name"], "name", companyName(), { required: true, limit: 55 })));
  get("add-person-record").addEventListener("click", () => openPersonEditor());
  get("edit-person-record").addEventListener("click", () => openPersonEditor(activeEmployee));
  get("employee-process-idea").addEventListener("click", () => openIdeaEditor(activeEmployee));
  get("add-process-idea").addEventListener("click", () => openIdeaEditor());
  get("close-workspace-editor").addEventListener("click", () => get("workspace-editor").close());
  get("workspace-editor-form").addEventListener("submit", saveWorkspaceEditor);
  get("foundations-checklist").addEventListener("change", (event) => {
    const field = event.target;
    if (!field.matches("[data-foundation]")) return;
    const checked = new Set(foundationSelection());
    if (field.checked) checked.add(field.dataset.foundation);
    else checked.delete(field.dataset.foundation);
    workspaceTools.foundations = [...checked];
    updateWorkspaceTools();
    renderDashboard();
    get("foundations-score").textContent = foundationScore() + " %";
  });
  get("process-map").addEventListener("click", (event) => {
    const button = event.target.closest("[data-edit-process]");
    if (button) openProcessEditor(allProcessEntries().find((entry) => entry.key === button.dataset.editProcess));
  });
  get("process-ideas").addEventListener("click", (event) => {
    const button = event.target.closest("[data-adopt-idea]");
    if (!button) return;
    const proposal = workspaceTools.proposals.find((item) => item.id === button.dataset.adoptIdea);
    proposal.adopted = true;
    updateWorkspaceTools();
    renderOperations();
    openProcess(proposal.id);
  });
  get("record-progress").addEventListener("click", () => {
    setRecordPanel("progress");
    renderCompetenceHistory(employeeRecord(activeEmployee));
  });
  get("team-activity-items").addEventListener("click", (event) => {
    const button = event.target.closest("[data-activity-person]");
    if (!button) return;
    openEmployee(workspaceEmployees().find((person) => person.id === button.dataset.activityPerson), button);
    setRecordPanel(button.dataset.activityPanel);
    if (button.dataset.activityPanel === "progress") renderCompetenceHistory(employeeRecord(activeEmployee));
  });
}

function foundationSelection() {
  return workspaceTools.foundations ?? (!workspaceProfile?.processes ? ["files", "access", "backup", "directory"] : []);
}
function foundationScore() {
  return Math.round(100 * foundationSelection().length / foundationItems.length);
}
function renderFoundations() {
  get("foundations-score").textContent = foundationScore() + " %";
  const checked = foundationSelection();
  get("foundations-checklist").innerHTML = foundationItems.map(({ id, title, detail }) => `
    <label class="foundation-item"><input type="checkbox" data-foundation="${id}" ${checked.includes(id) ? "checked" : ""}>
    <span><strong>${translate(title)}</strong><span class="small muted">${translate(detail)}</span></span></label>`).join("");
}

function processInitiator(id) {
  if (!id || id === "management") return translate(["Geschäftsführung", "Management"]);
  return workspaceEmployees().find((person) => person.id === id)?.name ?? translate(["Offen", "Unassigned"]);
}
function updatedProcessEntries(entries) {
  const adopted = workspaceTools.proposals.filter((proposal) => proposal.adopted).map((proposal) => ({
    key: proposal.id, name: proposal.name, area: areas.find((area) => area.id === proposal.area),
    initiator: proposal.initiator, reason: proposal.reason, status: "manual", stage: 0, ai: 0,
  }));
  return [...entries, ...adopted].map((entry) => {
    const edit = workspaceTools.processes[entry.key];
    if (!edit) return entry;
    const stage = edit.status === "digital" ? 2 : ["partial", "progress"].includes(edit.status) ? 1 : 0;
    return { ...entry, ...edit, stage, area: areas.find((area) => area.id === edit.area) };
  });
}
function renderProcessIdeas() {
  const entries = allProcessEntries();
  const list = get("process-ideas");
  list.innerHTML = workspaceTools.proposals.map((proposal) => {
    const related = entries.find((entry) => entry.key === proposal.related);
    return `<article class="idea-row"><div><h3>${escapeText(proposal.name)}</h3><p>${escapeText(proposal.reason)}</p>
      <p class="small muted">${translate(["Initiiert von", "Initiated by"])}: ${escapeText(processInitiator(proposal.initiator))}
      ${related ? " · " + escapeText(cultureText(related.name)) : ""}</p></div>
      ${proposal.adopted ? `<a class="button outline" href="#prozesse" data-process-jump="${proposal.id}">${translate(["In Karte öffnen", "Open in map"])}</a>` :
        `<button class="button outline" type="button" data-adopt-idea="${proposal.id}">${translate(["In Karte übernehmen", "Add to map"])}</button>`}</article>`;
  }).join("") || `<p class="small muted">${translate(["Noch keine Vorschläge.", "No suggestions yet."])}</p>`;
}

function abilitySnapshot(record) {
  const themes = matchingCompanyValues();
  return {
    digital: record.digital, ai: record.ai,
    culture: themes.length ? Math.round(100 * themes.filter((entry) => record.culture.includes(themeKey(entry))).length / themes.length) : null,
  };
}
const trackedAbilities = [
  ["digital", ["Digital", "Digital"]], ["ai", ["KI", "AI"]], ["culture", ["Werte", "Values"]],
];
function saveSelfAssessment(changes) {
  const record = employeeRecord(activeEmployee);
  const history = [...(record.assessments ?? [])];
  const current = abilitySnapshot({ ...record, ...changes });
  const baseline = abilitySnapshot(record);
  if (!history.length && Number.isFinite(baseline.digital)) history.push({ at: null, ...baseline });
  const last = history.at(-1);
  if (!last || trackedAbilities.some(([key]) => last[key] !== current[key])) history.push({ at: new Date().toISOString(), ...current });
  saveEmployee({ ...changes, assessments: history });
}
function displayMoment(value) {
  return new Intl.DateTimeFormat(language, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}
function renderCompetenceHistory(record) {
  const snapshots = record.assessments ?? [];
  const current = abilitySnapshot(record);
  get("progress-panel").innerHTML = `<h3>${translate(["Kompetenzverlauf", "Competency progress"])}</h3>
    <p class="small muted">${translate(["Gespeicherte Selbsteinschätzungen. Werte beziehen sich auf die dann geltenden Leitwerte.", "Saved self-assessments. Values reflect the company principles at the time."])}</p>
    <div class="history-row history-labels"><span></span>${trackedAbilities.map(([, label]) => `<strong>${translate(label)}</strong>`).join("")}</div>
    ${[{ ...current, at: null, current: true }, ...snapshots.slice().reverse()].map((snapshot) => `<div class="history-row">
      <strong>${snapshot.current ? translate(["Aktuell", "Current"]) : snapshot.at ? displayMoment(snapshot.at) : translate(["Ausgangsstand", "Baseline"])}</strong>
      ${trackedAbilities.map(([key]) => `<div>${percentLabel(snapshot[key])}${Number.isFinite(snapshot[key]) ? meter(snapshot[key]) : ""}</div>`).join("")}</div>`).join("")}
    ${snapshots.length ? "" : `<p class="small muted">${translate(["Noch keine Änderungen gespeichert.", "No changes recorded yet."])}</p>`}`;
}

function renderTeamActivity() {
  const today = todayISO();
  const recently = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
  const upcoming = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
  const people = workspaceEmployees().map(employeeRecord);
  const workshops = people.flatMap((person) => person.plans.filter((plan) => plan.kind === "workshop" &&
    (plan.completed ? (plan.completedAt?.slice(0, 10) ?? plan.date) >= recently : plan.inProgress || (plan.date >= today && plan.date <= upcoming)))
    .map((plan) => ({ person, plan }))).sort((a, b) => Number(Boolean(b.plan.inProgress)) - Number(Boolean(a.plan.inProgress)) || a.plan.date.localeCompare(b.plan.date));
  const progress = people.flatMap((person) => {
    const history = person.assessments ?? [];
    const last = history.at(-1);
    const prior = history.at(-2);
    if (!last?.at || !prior || last.at.slice(0, 10) < recently) return [];
    const improvements = trackedAbilities.filter(([key]) => Number.isFinite(prior[key]) && last[key] > prior[key]);
    return improvements.length ? [{ person, last, prior, improvements }] : [];
  }).sort((a, b) => b.last.at.localeCompare(a.last.at));
  const empty = `<p class="small muted">${translate(["Noch keine Einträge in diesem Zeitraum.", "No activity in this period yet."])}</p>`;
  const button = (person, panel) => `<button class="link-button" type="button" data-activity-person="${person.id}" data-activity-panel="${panel}">${escapeText(person.name)}</button>`;
  get("team-activity-items").innerHTML = `<article class="card"><h3>${translate(["Workshops im Team", "Team workshops"])}</h3>
    <p class="small muted">${translate(["Laufend, in den nächsten 14 Tagen geplant oder kürzlich abgeschlossen.", "In progress, scheduled within 14 days or recently completed."])}</p>
    ${workshops.length ? `<ul>${workshops.slice(0, 6).map(({ person, plan }) => `<li>${button(person, "development")} · ${escapeText(cultureText(plan.topic))}
      <span class="small muted">${displayDate(plan.date)} · ${plan.completed ? translate(["Abgeschlossen", "Completed"]) : plan.inProgress ? translate(["Läuft", "In progress"]) : plan.date === today ? translate(["Heute geplant", "Scheduled today"]) : translate(["Geplant", "Scheduled"])}</span></li>`).join("")}</ul>` : empty}
    </article><article class="card"><h3>${translate(["Verbesserte Kompetenzen", "Recent skill gains"])}</h3>
    <p class="small muted">${translate(["Änderungen aus Selbsteinschätzungen der letzten 30 Tage.", "Changes from self-assessments in the last 30 days."])}</p>
    ${progress.length ? `<ul>${progress.slice(0, 6).map(({ person, last, prior, improvements }) => `<li>${button(person, "progress")}
      <span class="small muted">${improvements.map(([key, label]) => translate(label) + " +" + (last[key] - prior[key]) + " " + translate(["Pkt.", "pts"])).join(" · ")}</span></li>`).join("")}</ul>` : empty}</article>`;
}
