const workspaceToolsKey = "digiteamcompass-workspace-tools";
const foundationItems = [
  { id: "paper", title: ["Papier oder digital", "Paper or digital"], detail: ["Wie erfasst und bearbeitet ihr die tägliche Arbeit?", "How do you record and handle everyday work?"], levels: [["Überwiegend Papier", "Mostly paper"], ["Papier und digitale Unterlagen", "A mix of paper and digital records"], ["Standardmäßig digital", "Digital by default"]] },
  { id: "files", title: ["Dateiablage", "File storage"], detail: ["Wo liegen die Unterlagen, die das Team braucht?", "Where does the team keep the documents it needs?"], levels: [["Offline oder nur auf einzelnen Geräten", "Offline or on individual devices only"], ["Teils lokal, teils im gemeinsamen Ordner", "Some local files and some shared storage"], ["Gemeinsame Dateiablage mit klarer Struktur", "Structured shared storage"]] },
  { id: "directory", title: ["Zusammenarbeit", "Team collaboration"], detail: ["Wie organisiert ihr Gespräche, Termine und gemeinsame Dateien?", "How do you organize discussions, appointments and shared files?"], levels: [["Vor Ort, per Telefon oder E-Mail", "In person, by phone or by email"], ["Einzelne Teams nutzen eine Team-App", "Some teams use a collaboration app"], ["Teams, Slack oder ähnlich als gemeinsamer Arbeitsraum", "Teams, Slack or similar as a shared workspace"]] },
  { id: "ai", title: ["KI im Arbeitsalltag", "AI use"], detail: ["Welche Erfahrung hat das Team mit KI-Werkzeugen?", "What experience does the team have with AI tools?"], levels: [["Noch keine KI verwendet", "No AI use yet"], ["Einzelne Tests oder ein Pilot", "Individual experiments or a pilot"], ["Regelmäßige Nutzung in klaren Aufgaben", "Regular use for defined tasks"]] },
  { id: "automation", title: ["Automatisierungen", "Automation"], detail: ["Welche wiederkehrenden Aufgaben laufen automatisch?", "Which recurring tasks run automatically?"], levels: [["Alles wird manuell angestoßen", "Every task is started manually"], ["Einzelne Regeln, Erinnerungen oder Übertragungen", "Some rules, reminders or transfers"], ["Wiederkehrende Aufgaben laufen zuverlässig automatisch", "Recurring tasks run reliably without manual steps"]] },
  { id: "access", title: ["Konten und Zugriffsrechte", "Accounts and access"], detail: ["Wer kann auf gemeinsame Werkzeuge und Daten zugreifen?", "Who can access shared tools and data?"], levels: [["Keine festen Zugriffsregeln", "No defined access rules"], ["Einzelne Bereiche haben geregelte Zugänge", "Some teams have defined access"], ["Persönliche Konten und Rechte nach Rolle", "Named accounts and role-based access"]] },
  { id: "backup", title: ["Datensicherung", "Backups and recovery"], detail: ["Wie schützt ihr Unterlagen vor Verlust?", "How do you protect records from loss?"], levels: [["Keine geregelte Sicherung", "No regular backups"], ["Sicherung vorhanden, Wiederherstellung ungeprüft", "Backups exist, recovery is untested"], ["Regelmäßige Sicherung und getestete Wiederherstellung", "Regular backups and tested recovery"]] },
  { id: "security", title: ["Sicherheitsgrundlagen", "Security basics"], detail: ["Wie schützt ihr Anmeldungen und meldet Vorfälle?", "How do you secure sign-ins and report incidents?"], levels: [["Keine gemeinsamen Standards", "No common standards"], ["Einige Konten sind zusätzlich geschützt", "Some accounts have extra protection"], ["Mehr-Faktor-Anmeldung und klarer Meldeweg", "Multi-factor sign-in and a clear reporting process"]] },
  { id: "guidelines", title: ["Regeln für Daten und KI", "Data and AI guidelines"], detail: ["Was darf in Werkzeuge eingegeben werden und wer gibt Ergebnisse frei?", "What can go into tools, and who approves results?"], levels: [["Keine vereinbarten Regeln", "No agreed guidelines"], ["Einzelne Absprachen im Team", "Some informal team agreements"], ["Bekannte Regeln für Daten und Freigaben", "Established rules for data and approvals"]] },
];
const sampleFoundationLevels = { paper: 1, files: 1, directory: 2, ai: 1, automation: 1, access: 2, backup: 2, security: 0, guidelines: 1 };
const legacyFoundationIDs = ["files", "access", "backup", "directory", "security", "guidelines"];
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
    workspaceTools.foundationLevels = readFoundationEditor(get("foundations-checklist"));
    field.closest(".foundation-item").dataset.level = field.value || "unknown";
    updateWorkspaceTools();
    updateFoundationsSummary();
    renderDashboard();
    get("foundations-status").textContent = translate(["Digitalisierungsstand gespeichert.", "Digitization baseline saved."]);
  });
  get("setup-foundations").addEventListener("change", (event) => {
    if (event.target.matches("[data-foundation]")) event.target.closest(".foundation-item").dataset.level = event.target.value || "unknown";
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

function foundationLevels() {
  if (workspaceTools.foundationLevels) return workspaceTools.foundationLevels;
  if (workspaceProfile?.foundationLevels) return workspaceProfile.foundationLevels;
  if (Array.isArray(workspaceTools.foundations)) {
    return Object.fromEntries(legacyFoundationIDs.map((id) => [id, workspaceTools.foundations.includes(id) ? 2 : 0]));
  }
  return workspaceProfile?.processes ? {} : sampleFoundationLevels;
}
function foundationCoverage(levels = foundationLevels()) {
  return foundationItems.filter(({ id }) => Number.isFinite(levels[id])).length;
}
function foundationScore(levels = foundationLevels()) {
  return mean(foundationItems.flatMap(({ id }) => Number.isFinite(levels[id]) ? [50 * levels[id]] : []));
}
function renderFoundationEditor(container, levels) {
  container.innerHTML = foundationItems.map(({ id, title, detail, levels: choices }) => {
    const level = levels[id];
    return `<label class="foundation-item" data-level="${level ?? "unknown"}">
      <span><strong>${translate(title)}</strong><span class="small muted">${translate(detail)}</span></span>
      <select data-foundation="${id}" aria-label="${translate(title)}">
        <option value="">${translate(["Noch nicht erfasst", "Not assessed"])}</option>
        ${choices.map((choice, index) => `<option value="${index}" ${index === level ? "selected" : ""}>${translate(choice)}</option>`).join("")}
      </select>
    </label>`;
  }).join("");
}
function readFoundationEditor(container) {
  return Object.fromEntries([...container.querySelectorAll("[data-foundation]")].flatMap((field) =>
    field.value === "" ? [] : [[field.dataset.foundation, Number(field.value)]],
  ));
}
function updateFoundationsSummary() {
  const assessed = foundationCoverage();
  const total = foundationItems.length;
  get("foundations-score").textContent = percentLabel(foundationScore());
  get("foundations-coverage").textContent = translate([
    `${assessed} von ${total} Bereichen erfasst. Die Prozentzahl bezieht sich auf die erfassten Bereiche.`,
    `${assessed} of ${total} areas assessed. The percentage is based on assessed areas.`,
  ]);
}
function renderFoundations() {
  renderFoundationEditor(get("foundations-checklist"), foundationLevels());
  updateFoundationsSummary();
}

function assessmentChanges(record, changes) {
  const skillChanges = capabilityGroups.flatMap((group) => {
    const previous = capabilityAnswers(record, group);
    return group.criteria.flatMap((label, index) => {
      const result = changes.capabilities[group.key][index];
      return previous[index] === result ? [] : [{ group: group.key, label, result }];
    });
  });
  const valueChanges = matchingCompanyValues().flatMap((entry) => {
    const oldValue = record.culture.includes(themeKey(entry));
    const result = changes.culture.includes(themeKey(entry));
    return oldValue === result ? [] : [{ group: "culture", label: entry.title, result }];
  });
  return [...skillChanges, ...valueChanges];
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
function saveSelfAssessment(changes, note) {
  const record = employeeRecord(activeEmployee);
  const history = [...(record.assessments ?? [])];
  const current = abilitySnapshot({ ...record, ...changes });
  const baseline = abilitySnapshot(record);
  const initial = !Number.isFinite(baseline.digital) && !Number.isFinite(baseline.ai);
  if (!history.length && !initial) history.push({ at: null, ...baseline });
  const updates = assessmentChanges(record, changes);
  const last = history.at(-1);
  if (!last || note || (record.perspective ?? "") !== changes.perspective || updates.length || trackedAbilities.some(([key]) => last[key] !== current[key])) {
    history.push({ at: new Date().toISOString(), ...current, note, perspective: changes.perspective, changes: updates });
  }
  saveEmployee({ ...changes, assessments: history });
}
function displayMoment(value) {
  return new Intl.DateTimeFormat(language, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}
function renderAssessmentDetails(snapshot) {
  if (!snapshot.note && !snapshot.perspective && !snapshot.changes?.length) return "";
  return `<div class="assessment-detail">
    ${snapshot.perspective ? `<p><strong>${translate(["Sicht der Person", "Employee perspective"])}</strong><span>${escapeText(snapshot.perspective)}</span></p>` : ""}
    ${snapshot.note ? `<p><strong>${translate(["Was wurde gemacht?", "What was done?"])}</strong><span>${escapeText(snapshot.note)}</span></p>` : ""}
    ${snapshot.changes?.length ? `<ul>${snapshot.changes.map(({ group, label, result }) => {
      const heading = trackedAbilities.find(([key]) => key === group)[1];
      const state = group === "culture"
        ? result ? ["Ausgewählt", "Selected"] : ["Abgewählt", "Deselected"]
        : result === null ? ["Nicht eingeschätzt", "Not assessed"] : result ? ["Selbstständig", "Can do independently"] : ["Noch nicht selbstständig", "Not yet independent"];
      return `<li><span class="status ${result === null ? "neutral" : result ? "good" : "caution"}">${translate(state)}</span> <strong>${translate(heading)}</strong> · ${escapeText(cultureText(label))}</li>`;
    }).join("")}</ul>` : ""}
  </div>`;
}
function renderCompetenceHistory(record) {
  const snapshots = record.assessments ?? [];
  const current = abilitySnapshot(record);
  const completed = record.plans.filter((plan) => plan.completed)
    .sort((a, b) => (b.completedAt ?? b.date).localeCompare(a.completedAt ?? a.date)).slice(0, 3);
  get("progress-panel").innerHTML = `<h3>${translate(["Kompetenzverlauf", "Competency progress"])}</h3>
    <p class="small muted">${translate(["Gespeicherte Selbsteinschätzungen und konkrete Änderungen.", "Saved self-assessments and specific changes."])}</p>
    <div class="history-row history-labels"><span></span>${trackedAbilities.map(([, label]) => `<strong>${translate(label)}</strong>`).join("")}</div>
    ${[{ ...current, at: null, current: true }, ...snapshots.slice().reverse()].map((snapshot) => `<div class="assessment-entry"><div class="history-row">
      <strong>${snapshot.current ? translate(["Aktuell", "Current"]) : snapshot.at ? displayMoment(snapshot.at) : translate(["Ausgangsstand", "Baseline"])}</strong>
      ${trackedAbilities.map(([key]) => `<div>${percentLabel(snapshot[key])}${Number.isFinite(snapshot[key]) ? meter(snapshot[key]) : ""}</div>`).join("")}</div>
      ${renderAssessmentDetails(snapshot)}</div>`).join("")}
    ${snapshots.length ? "" : `<p class="small muted">${translate(["Noch keine Änderungen gespeichert.", "No changes recorded yet."])}</p>`}
    ${completed.length ? `<div class="progress-activities"><h3>${translate(["Abgeschlossene Lernaktivitäten", "Completed learning activities"])}</h3>
      <ul>${completed.map((plan) => `<li>${escapeText(cultureText(plan.topic))} <span class="small muted">· ${plan.completedAt ? displayMoment(plan.completedAt) : displayDate(plan.date)}</span></li>`).join("")}</ul></div>` : ""}`;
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
    for (let index = history.length - 1; index > 0; index--) {
      const last = history[index];
      const prior = history[index - 1];
      if (!last.at || last.at.slice(0, 10) < recently) break;
      const improvements = trackedAbilities.filter(([key]) => Number.isFinite(prior[key]) && last[key] > prior[key]
        && (!last.changes || last.changes.some((item) => item.group === key && item.result === true)));
      if (improvements.length) return [{ person, last, prior, improvements }];
    }
    return [];
  }).sort((a, b) => b.last.at.localeCompare(a.last.at));
  const empty = `<p class="small muted">${translate(["Noch keine Einträge in diesem Zeitraum.", "No activity in this period yet."])}</p>`;
  const button = (person, panel) => {
    const name = escapeText(person.name);
    const action = panel === "development"
      ? translate(["Entwicklung öffnen", "Open development plan"])
      : translate(["Kompetenzverlauf öffnen", "Open competency history"]);
    return `<button class="link-button" type="button" data-activity-person="${person.id}" data-activity-panel="${panel}" aria-label="${name} · ${action}">${name}</button>`;
  };
  get("team-activity-items").innerHTML = `<article class="card"><h3>${translate(["Workshops im Team", "Team workshops"])}</h3>
    <p class="small muted">${translate(["Laufend, in den nächsten 14 Tagen geplant oder kürzlich abgeschlossen.", "In progress, scheduled within 14 days or recently completed."])}</p>
    ${workshops.length ? `<ul>${workshops.slice(0, 3).map(({ person, plan }) => `<li>${button(person, "development")} · ${escapeText(cultureText(plan.topic))}
      <span class="small muted">${displayDate(plan.date)} <span class="status ${plan.completed ? "good" : plan.inProgress ? "info" : "neutral"}">${plan.completed ? translate(["Abgeschlossen", "Completed"]) : plan.inProgress ? translate(["Läuft", "In progress"]) : plan.date === today ? translate(["Heute geplant", "Scheduled today"]) : translate(["Geplant", "Scheduled"])}</span></span></li>`).join("")}</ul>` : empty}
    </article><article class="card"><h3>${translate(["Verbesserte Kompetenzen", "Recent skill gains"])}</h3>
    <p class="small muted">${translate(["Änderungen aus Selbsteinschätzungen der letzten 30 Tage.", "Changes from self-assessments in the last 30 days."])}</p>
    ${progress.length ? `<ul>${progress.slice(0, 3).map(({ person, last, prior, improvements }) => `<li>${button(person, "progress")}
      <span class="small muted">${improvements.map(([key, label]) => translate(label) + " +" + (last[key] - prior[key]) + " " + translate(["Pkt.", "pts"])).join(" · ")}</span></li>`).join("")}</ul>` : empty}</article>`;
}
