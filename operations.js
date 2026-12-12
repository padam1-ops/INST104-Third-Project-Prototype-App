const areas = [
  { id: "management", name: ["Geschäftsführung", "Management"], lead: "mara" },
  { id: "service", name: ["Kundenservice", "Customer service"], lead: "jana" },
  { id: "operations", name: ["Disposition & Einkauf", "Scheduling & purchasing"], lead: "ben" },
  { id: "workshop", name: ["Werkstatt", "Workshop"], lead: "leon" },
  { id: "finance", name: ["Verwaltung & Finanzen", "Administration & finance"], lead: "mira" },
  { id: "people", name: ["Personal & Entwicklung", "People & development"], lead: "elena" },
];

const sampleEmployees = [
  { id: "mara", name: "Mara Hoffmann", area: "management", role: ["Geschäftsführerin", "Managing director"], born: "1981-08-13", digital: 75, ai: 50, culture: [0, 1, 2, 4] },
  { id: "jana", name: "Jana König", area: "service", role: ["Teamleitung Kundenservice", "Customer service lead"], born: "1987-04-19", digital: 75, ai: 50, culture: [0, 1, 2, 3, 4] },
  { id: "noah", name: "Noah Yilmaz", area: "service", role: ["Kundenberater", "Customer adviser"], born: "1998-10-02", digital: 75, ai: 75, culture: [0, 1, 3, 4] },
  { id: "ben", name: "Ben Weber", area: "operations", role: ["Leitung Disposition", "Scheduling lead"], born: "1991-05-22", digital: 50, ai: 25, culture: [0, 2, 4] },
  { id: "sophie", name: "Sophie Keller", area: "operations", role: ["Einkauf", "Purchasing"], born: "1995-03-17", digital: 50, ai: 25, culture: [0, 1, 3, 4] },
  { id: "leon", name: "Leon Fischer", area: "workshop", role: ["Werkstattleiter", "Workshop lead"], born: "1970-11-09", digital: 25, ai: 0, culture: [0, 1, 2, 4], exit: "2033-06-30" },
  { id: "amina", name: "Amina Özdemir", area: "workshop", role: ["Servicetechnikerin", "Service technician"], born: "1999-01-26", digital: 75, ai: 50, culture: [0, 1, 3, 4] },
  { id: "tom", name: "Tom Richter", area: "workshop", role: ["Servicetechniker", "Service technician"], born: "1965-07-07", digital: 25, ai: 0, culture: [0, 1, 2], exit: "2027-09-30" },
  { id: "mira", name: "Mira Fischer", area: "finance", role: ["Leitung Verwaltung", "Administration lead"], born: "1985-12-27", digital: 100, ai: 75, culture: [0, 1, 2, 3, 4] },
  { id: "elena", name: "Elena Bauer", area: "people", role: ["Personalentwicklung", "People development"], born: "1993-09-15", digital: 75, ai: 50, culture: [1, 2, 3, 4] },
];

const processGroups = {
  management: [
    [["Ziele und Jahresplanung", "Goals and annual planning"], 1, 0, ["Planung liegt in mehreren Tabellen.", "Plans are spread across separate spreadsheets."], ["Ziele und Verantwortliche zentral erfassen.", "Record goals and owners in one place."]],
    [["Budgetfreigaben", "Budget approvals"], 2, 0],
    [["Unternehmenskennzahlen", "Company reporting"], 1, 0],
    [["Wissensübergabe", "Knowledge handover"], 0, 0, ["Entscheidungen und Sonderfälle werden mündlich weitergegeben.", "Decisions and exceptions are passed on verbally."], ["Übergaben je Bereich dokumentieren.", "Document handovers by area."]],
  ],
  service: [
    [["Kundenanfragen bearbeiten", "Handle customer inquiries"], 1, 1, ["E-Mails werden manuell zugeteilt. KI-Entwürfe laufen im Pilot.", "Emails are assigned by hand. AI response drafts are being piloted."], ["Mit zehn Prüffällen Antwortentwürfe vor Freigabe testen.", "Review response drafts against ten test cases before approval."]],
    [["Angebote erstellen", "Prepare quotes"], 2, 0],
    [["Reklamationen bearbeiten", "Resolve complaints"], 1, 0],
    [["Kundschaft nachfassen", "Follow up with customers"], 0, 0],
  ],
  operations: [
    [["Termine planen", "Schedule appointments"], 2, 0, ["Ein gemeinsamer Kalender ist im Einsatz.", "The team uses a shared calendar."], ["Ausfälle und Verschiebungen im Kalender erfassen.", "Record cancellations and rescheduling in the calendar."]],
    [["Ersatzteile bestellen", "Order spare parts"], 2, 0],
    [["Bestand prüfen", "Check inventory"], 1, 0],
    [["Lieferanten bewerten", "Review suppliers"], 0, 0],
  ],
  workshop: [
    [["Aufträge annehmen", "Intake repair jobs"], 1, 0],
    [["Fehler diagnostizieren", "Diagnose faults"], 0, 0, ["Diagnosen stehen in Papiernotizen.", "Diagnostics are recorded on paper."], ["Befunde und Fotos im Vorgang ablegen.", "Store findings and photos with each job."]],
    [["Reparaturen dokumentieren", "Document repairs"], 1, 0],
    [["Qualität prüfen", "Check repair quality"], 0, 0],
  ],
  finance: [
    [["Rechnungen ausstellen", "Issue invoices"], 2, 0],
    [["Zahlungseingänge abgleichen", "Reconcile payments"], 2, 0],
    [["Belege buchen", "Post receipts"], 2, 2, ["Belege werden digital erfasst. KI liest Felder aus. Die Freigabe erfolgt im Team.", "Receipts are captured digitally. AI extracts fields and the team approves them."], ["Erkannte Felder stichprobenartig kontrollieren.", "Spot-check extracted fields."]],
    [["Monatsabschluss vorbereiten", "Prepare month-end close"], 1, 0],
  ],
  people: [
    [["Bewerbungen bearbeiten", "Handle applications"], 1, 0],
    [["Mitarbeitende einarbeiten", "Onboard employees"], 0, 0],
    [["Weiterbildung planen", "Plan training"], 1, 0],
    [["Personalunterlagen verwalten", "Manage personnel records"], 2, 0],
  ],
};

const aiLabels = [["Ohne KI", "No AI"], ["KI-Pilot", "AI pilot"], ["KI im Einsatz", "AI in use"]];
const opsStorageKey = "werkkompass-operations";
const defaultProcessNotes = [
  ["Der Ablauf wird von Hand bearbeitet.", "The workflow is handled manually."],
  ["Ein Teil des Ablaufs läuft bereits digital.", "Part of the workflow already runs digitally."],
  ["Der Ablauf ist durchgängig digital.", "The workflow is digitized end to end."],
];
const defaultProcessActions = [
  ["Arbeitsschritte und Übergaben erfassen.", "Record the steps and handovers."],
  ["Die verbleibenden manuellen Übergaben prüfen.", "Review the remaining manual handovers."],
  ["Ablauf regelmäßig auf Fehler und Aufwand prüfen.", "Review the workflow regularly for errors and effort."],
];

let personalData = {};
let selectedArea = "";
let activeEmployee;
const get = (id) => document.getElementById(id);

const initialPlans = {
  jana: [
    { kind: "workshop", topic: ["Freigabe der Antwortentwürfe", "Approve draft responses"], date: "2026-12-11", inProgress: true },
  ],
  amina: [
    { kind: "learning", topic: ["Reparaturprotokoll digital ausfüllen", "Complete a digital repair log"], date: "2027-01-18" },
  ],
  ben: [
    { kind: "workshop", topic: ["Einführung in digitale Prüffälle", "Introduction to digital test cases"], date: "2026-11-16", completed: true },
    { kind: "learning", topic: ["Zehn KI-Entwürfe mit Jana prüfen", "Review ten AI drafts with Jana"], date: "2027-01-12" },
    { kind: "workshop", topic: ["Fehler in KI-Antworten dokumentieren", "Document errors in AI responses"], date: "2027-01-15" },
  ],
};

function loadOperations() {
  try {
    const saved = JSON.parse(readLocal(opsStorageKey));
    if (saved && typeof saved === "object" && !Array.isArray(saved)) personalData = saved;
  } catch {
    // Invalid storage falls back to the initial data.
  }
}

function workspaceEmployees() {
  const base = workspaceProfile?.people ? workspaceProfile.people.map((person) => ({
    ...person, digital: null, ai: null, culture: [],
  })) : sampleEmployees;
  return [...base, ...workspaceTools.people].map((person) => ({ ...person, ...personalData[person.id]?.identity }));
}

function areaLeader(area, people = workspaceEmployees()) {
  return people.find((employee) => employee.id === area.lead && employee.area === area.id)
    ?? people.find((employee) => employee.area === area.id);
}

function percentLabel(value) {
  return Number.isFinite(value) ? value + " %" : "–";
}

const initialAssessments = {
  jana: [{ at: "2026-11-30T15:00:00Z", digital: 50, ai: 25, culture: 80 }, { at: "2026-12-10T15:00:00Z", digital: 75, ai: 50, culture: 100 }],
  amina: [{ at: "2026-11-27T15:00:00Z", digital: 50, ai: 25, culture: 80 }, { at: "2026-12-08T15:00:00Z", digital: 75, ai: 50, culture: 80 }],
};

function employeeRecord(employee) {
  return { plans: initialPlans[employee.id] ?? [], assessments: initialAssessments[employee.id] ?? [], ...employee, ...personalData[employee.id] };
}

function saveEmployee(changes, employee = activeEmployee) {
  const id = employee.id;
  personalData[id] = { ...personalData[id], ...changes };
  writeLocal(opsStorageKey, JSON.stringify(personalData));
}

function processScore(entries) {
  const eligible = entries.filter((entry) => !processStates[entry.status].exclude);
  return mean(eligible.map((entry) => 50 * entry.stage));
}

function mean(items) {
  const numbers = items.filter(Number.isFinite);
  return Math.round(numbers.reduce((total, item) => total + item, 0) / numbers.length);
}

function asDate(date) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day);
}
function displayDate(date) {
  return new Intl.DateTimeFormat(language, { dateStyle: "medium" }).format(asDate(date));
}

function age(date) {
  const birth = asDate(date);
  const today = new Date();
  const birthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
  return today.getFullYear() - birth.getFullYear() - Number(today < birthday);
}

function meter(value) {
  return `<div class="meter" aria-hidden="true" data-tone="${value >= 75 ? "good" : value >= 50 ? "info" : "caution"}"><span style="width:${value}%"></span></div>`;
}

function metric(title, value, detail, link) {
  return `
    <article class="card metric">
      <h3>${translate(title)}</h3><strong class="metric-value">${Number.isFinite(value) ? value + " %" : "–"}</strong>
      ${Number.isFinite(value) ? meter(value) : ""}
      <p class="small muted">${translate(detail)}</p>
      ${link ? `<a class="text-link" href="${link.href}">${translate(link.label)}</a>` : ""}
    </article>`;
}

function renderDashboard() {
  const records = workspaceEmployees().map(employeeRecord);
  const entries = allProcessEntries();
  const aiCount = entries.filter((entry) => entry.ai > 0).length;
  const digitalScore = processScore(entries);
  const exceptions = entries.filter((entry) => processStates[entry.status].exclude).length;
  const matched = matchingCompanyValues();
  const cultureScore = matched.length
    ? mean(records.map((record) => 100 * matched.filter((entry) => record.culture.includes(themeKey(entry))).length / matched.length))
    : NaN;
  const method = [`${entries.length - exceptions}/${entries.length} Abläufe bewertet · ${exceptions} bewusst ausgenommen`, `${entries.length - exceptions}/${entries.length} processes scored · ${exceptions} intentionally excluded`];

  get("dashboard-metrics").innerHTML = metric(
    ["Digitalisierung der Prozesse", "Process digitization"], digitalScore, method,
    { href: "#prozesse", label: ["Prozesse ansehen", "View processes"] },
  ) + metric(
    ["Digitalkompetenz im Team", "Team digital skills"], mean(records.map((record) => record.digital)),
    [`Selbsteinschätzung · KI: ${percentLabel(mean(records.map((record) => record.ai)))}`, `Self-assessment · AI: ${percentLabel(mean(records.map((record) => record.ai)))}`],
    { href: "#personalakten", label: ["Personalakten ansehen", "View personnel files"] },
  ) + metric(
    ["Digitale Grundlagen", "Digital foundations"], foundationScore(),
    [`${foundationCoverage()}/${foundationItems.length} Bereiche erfasst`, `${foundationCoverage()}/${foundationItems.length} areas assessed`],
    { href: "#grundlagen", label: ["Digitalisierungsstand ansehen", "View digitization baseline"] },
  ) + metric(
    ["Kultur-Fit im Team", "Team culture fit"], cultureScore,
    [`Selbsteinschätzung · ${matched.length}/5 zugeordnete Leitwerte`, `Self-assessment · ${matched.length}/5 mapped values`],
    { href: "#organisation", label: ["Organigramm ansehen", "View organization chart"] },
  );

  const processAreas = areas.filter((area) => entries.some((entry) => entry.area === area));
  get("dashboard-areas").innerHTML = processAreas.map((area) => {
    const score = processScore(entries.filter((entry) => entry.area === area));
    return `<a class="card area-card" data-area="${area.id}" href="#prozesse"><span>${translate(area.name)}</span><strong>${percentLabel(score)}</strong>${Number.isFinite(score) ? meter(score) : ""}</a>`;
  }).join("");

  get("process-overview").innerHTML =
    metric(["Digitalisierung der Prozesse", "Process digitization"], digitalScore, method) +
    `<article class="card metric"><h3>${translate(["Erfasste Prozesse", "Processes mapped"])}</h3><strong class="metric-value">${entries.length}</strong><p class="small muted">${processAreas.length} ${translate(["Unternehmensbereiche", "company areas"])}</p></article>
    <article class="card metric"><h3>${translate(["Prozesse mit KI", "Processes using AI"])}</h3><strong class="metric-value">${aiCount}</strong><p class="small muted">${translate(["Pilot oder im Einsatz", "In pilot or active use"])}</p></article>`;
  renderDashboardFocus(entries);
  renderTeamActivity();
  renderGuidelineSummary();
}

function renderProcessMap(announce = false) {
  const map = get("process-map");
  const openRows = new Set([...map.querySelectorAll("[open]")].map((row) => row.dataset.process));
  const entries = allProcessEntries();
  const visible = entries.filter((entry) => (!selectedArea || entry.area.id === selectedArea) && (!selectedStatus || entry.status === selectedStatus));
  map.innerHTML = areas.map((area) => {
    const inArea = visible.filter((entry) => entry.area === area);
    if (!inArea.length) return "";
    const owner = areaLeader(area);
    return `<section class="card process-group">
      <div class="group-heading"><h3>${translate(area.name)}</h3><strong>${percentLabel(processScore(entries.filter((entry) => entry.area === area)))}</strong></div>
      <div class="process-rows">
        ${inArea.map((entry) => `
          <details class="finding process-row" data-process="${entry.key}" ${openRows.has(entry.key) ? "open" : ""}>
            <summary><span>${escapeText(cultureText(entry.name))}</span>${processBadge(entry)}</summary>
            <div class="finding-detail">
              <p>${escapeText(cultureText(entry.reason ?? entry.description ?? defaultProcessNotes[entry.stage]))}</p>
              ${processStates[entry.status].exclude ? "" : `<p class="small"><strong>${translate(["Nächster Schritt", "Next step"])}:</strong> ${translate(entry.next ?? defaultProcessActions[entry.stage])}</p>`}
              <p class="small muted">${translate(["Verantwortlich", "Owner"])}: ${escapeText(owner?.name ?? translate(["Offen", "Unassigned"]))}</p>
              <p class="small muted">${translate(["Initiiert von", "Initiated by"])}: ${escapeText(processInitiator(entry.initiator))}</p>
              ${entry.people ? `<p class="small"><strong>${translate(["Arbeitet daran", "Working on this"])}:</strong> ${escapeText(teamLabels(entry.people))}</p>` : ""}
              <span class="status ${entry.ai ? "info" : "neutral"}">${translate(aiLabels[entry.ai])}</span>
              <button class="link-button process-edit" type="button" data-edit-process="${entry.key}">${translate(["Prozess bearbeiten", "Edit process"])}</button>
            </div>
          </details>`).join("")}
      </div>
    </section>`;
  }).join("") || `<p class="card">${translate(["Keine Prozesse in dieser Auswahl.", "No processes match these filters."])}</p>`;
  if (announce) get("process-feedback").textContent = translate([`${visible.length} Prozesse angezeigt.`, `${visible.length} processes shown.`]);
}

function employeeButton(employee, showExpertise) {
  const record = employeeRecord(employee);
  const initials = employee.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return `<button type="button" class="person-button" data-employee="${employee.id}">
    <span class="avatar" aria-hidden="true">${escapeText(initials)}</span>
    <span class="person-name"><strong>${escapeText(employee.name)}</strong><span class="small muted">${escapeText(cultureText(employee.role))}</span></span>
    ${showExpertise ? `<span class="person-score"><strong>${percentLabel(record.digital)}</strong><span class="small muted">${translate(["Digital", "Digital"])}</span></span>` : ""}
    <span class="person-arrow" aria-hidden="true">›</span>
  </button>`;
}

function renderTeam() {
  const people = workspaceEmployees();
  const organization = areas.filter((area) => people.some((employee) => employee.area === area.id));
  get("team-count").textContent = translate([`${people.length} Mitarbeitende · ${organization.length} Bereiche`, `${people.length} employees · ${organization.length} departments`]);
  get("employee-list").innerHTML = people.map((employee) => employeeButton(employee, true)).join("");
  const renderGroup = (area, style) => {
    const lead = areaLeader(area, people);
    const members = people.filter((employee) => employee.area === area.id && employee.id !== lead.id);
    return `<section class="card ${style}"><h3>${translate(area.name)}</h3>${employeeButton(lead, false)}${members.map((employee) => employeeButton(employee, false)).join("")}</section>`;
  };
  const management = organization.find((area) => area.id === "management");
  get("org-chart").innerHTML = `
    ${management ? renderGroup(management, "org-root") : ""}
    <div class="org-groups ${management ? "" : "without-root"}">${organization.filter((area) => area !== management).map((area) => renderGroup(area, "org-group")).join("")}</div>`;
}

function renderOperations() {
  renderDashboard();
  const select = get("process-area");
  const listedAreas = areas.filter((area) => allProcessEntries().some((entry) => entry.area === area));
  select.innerHTML = `<option value="">${translate(["Alle Bereiche", "All areas"])}</option>` +
    listedAreas.map((area) => `<option value="${area.id}">${translate(area.name)}</option>`).join("");
  select.value = selectedArea;
  const statuses = get("process-status");
  statuses.innerHTML = `<option value="">${translate(["Alle Status", "All statuses"])}</option>` +
    Object.entries(processStates).map(([key, state]) => `<option value="${key}">${translate(state.label)}</option>`).join("");
  statuses.value = selectedStatus;
  renderProcessMap();
  renderProcessFlow(allProcessEntries());
  renderProcessIdeas();
  renderFoundations();
  renderTeam();
  renderPeopleSummary();
  renderInternalDevelopment();
  for (const item of document.querySelectorAll("[data-sample-processes]")) item.hidden = Boolean(workspaceProfile?.processes);
}

function setRecordPanel(view) {
  const active = view === true ? "development" : view === false ? "skills" : view;
  for (const panel of ["skills", "development", "progress"]) {
    get("record-" + panel).setAttribute("aria-pressed", String(active === panel));
    get(panel + "-panel").hidden = active !== panel;
  }
}

function renderEmployeeFacts(record) {
  const exit = record.exit ? displayDate(record.exit) : translate(["Offen", "Open"]);
  get("employee-facts").innerHTML = `
    <div><span>${translate(["Alter", "Age"])}</span><strong>${record.born ? age(record.born) : "–"}</strong></div>
    <div><span>${translate(["Voraussichtlicher Austritt", "Expected departure"])}</span><strong>${exit}</strong></div>
    <div><span>${translate(["Digitalkompetenz", "Digital skills"])}</span><strong>${percentLabel(record.digital)}</strong></div>
    <div><span>${translate(["KI-Kompetenz", "AI skills"])}</span><strong>${percentLabel(record.ai)}</strong></div>`;
}

function renderPlans(plans) {
  const list = get("development-items");
  list.replaceChildren();
  const today = todayISO();
  const sorted = plans.map((plan, index) => ({ ...plan, index })).sort((a, b) => a.date.localeCompare(b.date));
  const groups = [
    { label: ["Geplant", "Upcoming"], entries: sorted.filter((plan) => !plan.completed && (plan.date >= today || plan.inProgress)), empty: ["Keine anstehenden Termine.", "No upcoming activities."] },
    { label: ["Vergangenheit", "History"], entries: sorted.filter((plan) => plan.completed || (!plan.inProgress && plan.date < today)).reverse(), empty: ["Noch keine vergangenen Termine.", "No past activities yet."] },
  ];
  for (const group of groups) {
    const section = document.createElement("section");
    section.className = "plan-group";
    const heading = document.createElement("h3");
    heading.textContent = translate(group.label);
    section.append(heading);
    if (!group.entries.length) {
      const empty = document.createElement("p");
      empty.className = "small muted";
      empty.textContent = translate(group.empty);
      section.append(empty);
    }
    for (const plan of group.entries) {
      const row = document.createElement("div");
      row.className = "plan-row";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.dataset.plan = plan.index;
      checkbox.checked = Boolean(plan.completed);
      const topic = cultureText(plan.topic);
      checkbox.setAttribute("aria-label", translate(["Abgeschlossen", "Completed"]) + ": " + topic);
      const title = document.createElement("strong");
      title.textContent = topic;
      const detail = document.createElement("span");
      detail.className = "small muted";
      const type = plan.kind === "workshop" ? "Workshop" : translate(["Lernschritt", "Learning activity"]);
      detail.textContent = type + " · " + displayDate(plan.date);
      row.append(checkbox, title, detail);
      if (plan.completed || plan.inProgress || plan.date < today) {
        const badge = document.createElement("span");
        badge.className = plan.completed ? "status good" : plan.inProgress ? "status info" : "status attention";
        badge.textContent = plan.completed ? translate(["Erledigt", "Complete"]) : plan.inProgress ? translate(["Läuft", "In progress"]) : translate(["Überfällig", "Overdue"]);
        row.append(badge);
      }
      if (!plan.completed && !plan.inProgress) {
        const start = document.createElement("button");
        start.type = "button";
        start.className = "link-button";
        start.dataset.startPlan = plan.index;
        start.textContent = translate(["Starten", "Mark in progress"]);
        row.append(start);
      }
      section.append(row);
    }
    list.append(section);
  }
}

function addLearningActivity(employee, fields, status) {
  const topic = fields.get("topic").trim();
  if (!topic) {
    status.textContent = translate(["Bitte gib ein Thema ein.", "Enter a topic."]);
    return false;
  }
  const plans = [...employeeRecord(employee).plans, { kind: fields.get("kind"), topic, date: fields.get("date"), completed: false }];
  saveEmployee({ plans }, employee);
  status.textContent = translate(["Termin eingetragen für ", "Activity added for "]) + employee.name + ".";
  return true;
}

function openEmployee(employee, trigger = document.activeElement) {
  activeEmployee = employee;
  personnelTrigger = trigger;
  const record = employeeRecord(employee);
  const area = areas.find((entry) => entry.id === employee.area);
  get("employee-title").textContent = employee.name;
  get("employee-subtitle").textContent = cultureText(employee.role) + " · " + translate(area.name);
  renderEmployeeFacts(record);
  renderCapabilities(record);
  renderCompetenceHistory(record);
  get("progress-note").value = "";
  get("employee-perspective").value = record.perspective ?? "";
  const matched = matchingCompanyValues();
  get("culture-checks").innerHTML = matched.map((entry) =>
    `<label><input type="checkbox" value="${escapeText(themeKey(entry))}" ${record.culture.includes(themeKey(entry)) ? "checked" : ""}> ${escapeText(cultureText(entry.title))}</label>`
  ).join("") || `<p class="small muted">${translate(["Vergleichsthemen unter Unternehmen zuordnen.", "Map comparison themes under Company."])}</p>`;
  get("exit-date").value = record.exit ?? "";
  get("development-form").reset();
  for (const id of ["skills-status", "development-status", "exit-status"]) get(id).textContent = "";
  for (const id of ["plan-editor", "exit-editor", "culture-checks"]) get(id).closest("details").open = false;
  setRecordPanel(false);
  renderPlans(record.plans);
  get("employee-dialog").showModal();
}

function initializeOperations() {
  loadOperations();
  get("dashboard-areas").addEventListener("click", (event) => {
    const link = event.target.closest("[data-area]");
    if (!link) return;
    selectedArea = link.dataset.area;
    selectedStatus = "";
    get("process-area").value = selectedArea;
    get("process-status").value = "";
    showProcessMode(false);
    renderProcessMap(true);
  });
  get("all-processes").addEventListener("click", () => {
    selectedArea = "";
    selectedStatus = "";
    get("process-area").value = "";
    get("process-status").value = "";
    showProcessMode(false);
    renderProcessMap(true);
  });
  get("process-area").addEventListener("change", (event) => {
    selectedArea = event.target.value;
    renderProcessMap(true);
  });
  get("process-status").addEventListener("change", (event) => {
    selectedStatus = event.target.value;
    renderProcessMap(true);
  });
  get("process-list-toggle").addEventListener("click", () => showProcessMode(false));
  get("process-flow-toggle").addEventListener("click", () => showProcessMode(true));
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-process-jump]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openProcess(link.dataset.processJump);
  });

  get("mitarbeitende").addEventListener("click", (event) => {
    const button = event.target.closest("[data-employee]");
    if (button) openEmployee(workspaceEmployees().find((employee) => employee.id === button.dataset.employee), button);
  });
  get("close-employee").addEventListener("click", () => get("employee-dialog").close());
  get("employee-dialog").addEventListener("close", () => {
    if (personnelTrigger?.isConnected) {
      personnelTrigger.focus();
    } else {
      document.querySelector(`[data-view]:not([hidden]) [data-employee="${activeEmployee.id}"]`)?.focus();
    }
  });
  get("capability-checks").addEventListener("change", (event) => {
    if (!event.target.matches("[data-answer]")) return;
    event.target.dataset.answer = event.target.value;
    updateCapabilityCoverage(event.target.closest("fieldset"));
  });
  get("record-skills").addEventListener("click", () => setRecordPanel(false));
  get("record-development").addEventListener("click", () => setRecordPanel(true));

  get("skills-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const capabilities = Object.fromEntries(capabilityGroups.map((group) => [
      group.key, group.criteria.map((_, index) => readCapabilityChoice(event.currentTarget.elements.namedItem(group.key + "-" + index).value)),
    ]));
    const matched = new Set(matchingCompanyValues().map(themeKey));
    const previous = employeeRecord(activeEmployee).culture.filter((theme) => !matched.has(theme));
    saveSelfAssessment({
      capabilities,
      digital: capabilityScore(capabilities.digital),
      ai: capabilityScore(capabilities.ai),
      perspective: get("employee-perspective").value.trim(),
      culture: [...previous, ...[...get("culture-checks").querySelectorAll("input:checked")].map((check) => check.value.startsWith("custom:") ? check.value : Number(check.value))],
    }, get("progress-note").value.trim());
    get("progress-note").value = "";
    renderEmployeeFacts(employeeRecord(activeEmployee));
    renderDashboard();
    renderTeam();
    get("skills-status").textContent = translate(["Selbsteinschätzung gespeichert.", "Self-assessment saved."]);
  });

  get("exit-form").addEventListener("submit", (event) => {
    event.preventDefault();
    saveEmployee({ exit: get("exit-date").value });
    renderPeopleSummary();
    renderEmployeeFacts(employeeRecord(activeEmployee));
    get("exit-status").textContent = translate(["Austrittsplanung gespeichert.", "Departure plan saved."]);
  });

  get("development-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!addLearningActivity(activeEmployee, new FormData(form), get("development-status"))) {
      form.elements.topic.focus();
      return;
    }
    form.reset();
    renderPlans(employeeRecord(activeEmployee).plans);
    renderInternalDevelopment();
    renderTeamActivity();
    get("plan-editor").open = false;
    get("plan-editor").querySelector("summary").focus();
  });
  get("development-items").addEventListener("click", (event) => {
    const button = event.target.closest("[data-start-plan]");
    if (!button) return;
    const index = Number(button.dataset.startPlan);
    const plans = [...employeeRecord(activeEmployee).plans];
    plans[index] = { ...plans[index], inProgress: true };
    saveEmployee({ plans });
    renderPlans(plans);
    renderTeamActivity();
    get("development-items").querySelector(`[data-plan="${index}"]`)?.focus();
    get("development-status").textContent = translate(["Als laufend markiert.", "Marked in progress."]);
  });
  get("development-items").addEventListener("change", (event) => {
    const checkbox = event.target;
    if (!checkbox.matches("[data-plan]")) return;
    const plans = [...employeeRecord(activeEmployee).plans];
    const index = Number(checkbox.dataset.plan);
    plans[index] = { ...plans[index], completed: checkbox.checked, inProgress: false, completedAt: checkbox.checked ? new Date().toISOString() : null };
    saveEmployee({ plans });
    renderPlans(plans);
    renderInternalDevelopment();
    renderTeamActivity();
    get("development-items").querySelector(`[data-plan="${index}"]`)?.focus();
    get("development-status").textContent = translate(["Lernplan aktualisiert.", "Learning plan updated."]);
  });
}

const processDecisions = {
  "service-0": { status: "progress", initiator: "jana", people: ["jana", "noah", "ben"], reason: ["Testfälle und Freigabe der KI-Entwürfe werden erprobt.", "The team is testing cases and the approval process for AI drafts."] },
  "workshop-2": { status: "progress", initiator: "amina", people: ["amina", "leon"], reason: ["Die Werkstatt führt ein gemeinsames digitales Reparaturprotokoll ein.", "The workshop is introducing a shared digital repair log."] },
  "people-2": { status: "progress", initiator: "elena", people: ["elena", "ben", "jana"], reason: ["Lernaufgaben und Workshops werden den Pilotrollen zugeordnet.", "Learning tasks and workshops are being assigned to pilot roles."] },
  "service-3": { status: "low-value", reason: ["Bei wenigen, unregelmäßigen Rückrufen ist der Aufwand für Automatisierung höher als die erwartete Zeitersparnis.", "For a few irregular calls, the cost of automation outweighs the expected time savings."] },
  "operations-3": { status: "low-value", reason: ["Bei wenigen aktiven Lieferanten genügt die persönliche Jahresbewertung.", "With few active suppliers, a personal annual review is sufficient."] },
  "workshop-3": { status: "physical", reason: ["Sicht-, Funktions- und Sicherheitsprüfung am Gerät brauchen eine Person vor Ort. Das Ergebnis kann digital dokumentiert werden.", "Visual, functional and safety checks require a person on site. The result can be recorded digitally."] },
};

const processStates = {
  digital: { label: ["Digital", "Digitized"], tone: "good" },
  partial: { label: ["Teildigital", "Partly digitized"], tone: "info" },
  progress: { label: ["In Bearbeitung", "In progress"], tone: "info" },
  manual: { label: ["Manuell", "Manual"], tone: "caution" },
  "low-value": { label: ["Lohnt sich aktuell nicht", "Not worthwhile for now"], tone: "neutral", exclude: true },
  physical: { label: ["Nicht digitalisierbar", "Cannot be digitized"], tone: "neutral", exclude: true },
};

const processChains = [
  { name: ["Von der Anfrage zur Rechnung", "Inquiry to invoice"], keys: ["service-0", "service-1", "operations-0", "workshop-0", "workshop-2", "workshop-3", "finance-0"] },
  { name: ["Von der Diagnose zum Ersatzteil", "Diagnosis to spare part"], keys: ["workshop-1", "operations-2", "operations-1", "workshop-2"] },
  { name: ["Von der Bewerbung zur Weiterbildung", "Application to training"], keys: ["people-0", "people-1", "people-2"] },
];

const capabilityGroups = [
  { key: "digital", label: ["Digitalkompetenz", "Digital skills"], criteria: [
    ["Finde ich selbstständig die aktuelle Version eines Auftrags?", "Can I find the current version of a job record on my own?"],
    ["Lege ich Dateien so ab, dass das Team sie wiederfindet?", "Can I file documents so the team can find them again?"],
    ["Kann ich einen Vorgang digital von Anfang bis Ende dokumentieren?", "Can I document a case digitally from start to finish?"],
    ["Kann ich einer anderen Person den digitalen Ablauf erklären?", "Can I walk a colleague through the digital workflow?"],
  ], examples: [
    ["Zum Beispiel einen Reparaturauftrag im gemeinsamen Ordner öffnen.", "For example, open a repair order in the shared folder."],
    ["Zum Beispiel ein Foto mit Auftragsnummer am richtigen Ort speichern.", "For example, save a photo with its job number in the right place."],
    ["Zum Beispiel Anfrage, Arbeitsschritte und Ergebnis in einem Vorgang festhalten.", "For example, record the inquiry, steps and outcome in one case."],
    ["Zum Beispiel eine Kollegin durch eine digitale Übergabe führen.", "For example, guide a colleague through a digital handover."],
  ] },
  { key: "ai", label: ["KI-Kompetenz", "AI skills"], criteria: [
    ["Erkenne und entferne ich sensible Daten vor einer KI-Eingabe?", "Can I spot and remove sensitive data before using an AI tool?"],
    ["Kann ich einen KI-Entwurf zuverlässig prüfen, bevor ich ihn freigebe?", "Can I check an AI draft reliably before approving it?"],
    ["Kann ich einen geeigneten Einsatzfall für KI auswählen und testen?", "Can I choose and test a suitable task for AI?"],
    ["Kann ich wiederkehrende Fehler in KI-Ausgaben nachvollziehbar festhalten?", "Can I document recurring errors in AI outputs clearly?"],
  ], examples: [
    ["Zum Beispiel Namen und Kundennummern aus einem Text entfernen.", "For example, remove names and customer numbers from a draft."],
    ["Zum Beispiel Preise und Termine mit dem Auftrag abgleichen.", "For example, verify prices and dates against the job record."],
    ["Zum Beispiel ein Werkzeug mit typischen und ungewöhnlichen Prüffällen vergleichen.", "For example, compare an AI tool’s responses on common and unusual test cases."],
    ["Zum Beispiel Erwartung, fehlerhafte Ausgabe und Korrektur notieren.", "For example, record the expected result, incorrect output, and correction."],
  ] },
];

let selectedStatus = "";
let requestedProcess;
let personnelTrigger;

function baseProcessEntries() {
  if (workspaceProfile?.processes) {
    return workspaceProfile.processes.map((process) => {
      const area = areas.find((item) => item.id === process.area);
      const owner = areaLeader(area);
      const stage = process.status === "digital" ? 2 : ["partial", "progress"].includes(process.status) ? 1 : 0;
      return {
        key: process.id, area, name: process.name, status: process.status, stage, ai: 0,
        reason: process.reason || undefined,
        people: process.status === "progress" && owner ? [owner.id] : undefined,
      };
    });
  }
  return areas.flatMap((area) => processGroups[area.id].map((process, index) => {
    const key = area.id + "-" + index;
    const [name, stage, ai, description, next] = process;
    const decision = processDecisions[key] ?? {};
    const status = decision.status ?? ["manual", "partial", "digital"][stage];
    return { key, area, name, stage, ai, description, next, ...decision, status };
  }));
}

function allProcessEntries() {
  return updatedProcessEntries(baseProcessEntries());
}

function processBadge(entry) {
  const state = processStates[entry.status];
  return `<span class="status ${state.tone}">${translate(state.label)}</span>`;
}

function teamLabels(ids) {
  const people = workspaceEmployees();
  const names = ids.map((id) => people.find((employee) => employee.id === id)?.name).filter(Boolean);
  return names.length ? names.join(" · ") : translate(["Offen", "Unassigned"]);
}

function renderDashboardFocus(entries) {
  const exceptions = entries.filter((entry) => processStates[entry.status].exclude);
  const work = entries.filter((entry) => entry.status === "progress");
  const empty = `<li class="small muted">${translate(["Noch keine Einträge.", "No entries yet."])}</li>`;
  get("dashboard-focus").innerHTML = `
    <section class="card focus-panel"><h3>${translate(["Laufende Prozesse", "Processes in progress"])}</h3>
      <ul>${work.slice(0, 3).map((entry) => `<li><a href="#prozesse" data-process-jump="${entry.key}">${escapeText(cultureText(entry.name))}</a><p class="small muted">${escapeText(teamLabels(entry.people ?? []))}</p></li>`).join("") || empty}</ul>
      ${work.length > 3 ? `<a class="text-link small" href="#prozesse">${translate(["Weitere Prozesse ansehen", "View more processes"])}</a>` : ""}
    </section>`;
  get("dashboard-decisions").innerHTML = `
    <section class="focus-panel"><h3>${translate(["Digitalisierungsentscheidungen abgeschlossen", "Digitization decisions complete"])}</h3>
      <ul>${exceptions.map((entry) => `<li>${processBadge(entry)} <a href="#prozesse" data-process-jump="${entry.key}">${escapeText(cultureText(entry.name))}</a><p class="small muted">${escapeText(cultureText(entry.reason))}</p></li>`).join("") || empty}</ul>
    </section>`;
}

function showProcessMode(flow) {
  get("process-list-toggle").setAttribute("aria-pressed", String(!flow));
  get("process-flow-toggle").setAttribute("aria-pressed", String(flow));
  get("process-map").hidden = flow;
  get("process-flow").hidden = !flow;
  get("process-area").closest(".process-controls").hidden = flow;
}

function renderProcessFlow(entries) {
  const chains = workspaceProfile?.processes ?
    [{ name: ["Eigene Prozesskette", "Your process flow"], keys: entries.map((entry) => entry.key) }] : processChains;
  get("process-flow").innerHTML = chains.map((chain) => `<section class="card flow-chain"><h3>${translate(chain.name)}</h3><ol>
    ${chain.keys.map((key) => {
      const entry = entries.find((item) => item.key === key);
      return `<li><a href="#prozesse" data-process-jump="${entry.key}"><strong>${escapeText(cultureText(entry.name))}</strong><span class="small muted">${translate(entry.area.name)}</span>${processBadge(entry)}</a></li>`;
    }).join("")}
    </ol></section>`).join("");
}

function revealRequestedProcess() {
  if (!requestedProcess || location.hash !== "#prozesse") return;
  const row = get("process-map").querySelector(`[data-process="${requestedProcess}"]`);
  requestedProcess = undefined;
  if (row) {
    row.open = true;
    row.querySelector("summary").focus();
  }
}

function openProcess(key) {
  const entry = allProcessEntries().find((item) => item.key === key);
  selectedArea = entry.area.id;
  selectedStatus = "";
  get("process-area").value = selectedArea;
  get("process-status").value = "";
  showProcessMode(false);
  renderProcessMap(true);
  requestedProcess = key;
  if (location.hash === "#prozesse") revealRequestedProcess();
  else location.hash = "prozesse";
}

function teamMode(mode) {
  get("add-person-record").hidden = mode !== "directory";
  const panels = [
    ["overview", "team-overview", "people-summary"],
    ["directory", "team-directory", "employee-list"],
    ["org", "team-org", "org-chart"],
  ];
  for (const [name, link, panel] of panels) {
    get(panel).hidden = name !== mode;
    if (name === mode) get(link).setAttribute("aria-current", "page");
    else get(link).removeAttribute("aria-current");
  }
}

function departureFlag(date) {
  const days = Math.ceil((asDate(date) - asDate(todayISO())) / 86400000);
  if (days < 0) return { label: ["Termin prüfen", "Review date"], tone: "attention" };
  if (days <= 365) return { label: ["Dringend", "Urgent"], tone: "attention" };
  if (days <= 730) return { label: ["Übergabe planen", "Plan handover"], tone: "caution" };
  return { label: ["Langfristig", "Long term"], tone: "neutral" };
}

function todayISO() {
  const today = new Date();
  return [String(today.getFullYear()), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
}

function renderPeopleSummary() {
  const records = workspaceEmployees().map(employeeRecord);
  const departures = records.filter((record) => record.exit).sort((a, b) => a.exit.localeCompare(b.exit));
  get("people-summary").innerHTML = `<section class="card focus-panel"><h2>${translate(["Personal im Überblick", "People overview"])}</h2>
    <p><strong>${records.length}</strong> ${translate(["Mitarbeitende", "employees"])} · <strong>${departures.length}</strong> ${translate(["geplante Austritte", "planned departures"])}</p>
    <ul>${departures.map((record) => {
      const flag = departureFlag(record.exit);
      return `<li><button class="link-button" type="button" data-employee="${record.id}">${escapeText(record.name)}</button> · ${displayDate(record.exit)}
        <span class="status ${flag.tone}">${translate(flag.label)}</span></li>`;
    }).join("")}</ul></section>`;
}

function capabilityAnswers(record, group) {
  return record.capabilities?.[group.key] ?? group.criteria.map((_, index) =>
    Number.isFinite(record[group.key]) ? index * 25 < record[group.key] : null);
}

function readCapabilityChoice(value) {
  return value === "" ? null : value === "yes";
}

function capabilityScore(answers) {
  const rated = answers.filter((answer) => answer !== null);
  return rated.length ? mean(rated.map((answer) => answer ? 100 : 0)) : null;
}

function updateCapabilityCoverage(fieldset) {
  const fields = [...fieldset.querySelectorAll("[data-answer]")];
  const rated = fields.filter((field) => field.value !== "").length;
  const independent = fields.filter((field) => field.value === "yes").length;
  fieldset.querySelector(".capability-coverage").textContent = translate([
    `${rated} von ${fields.length} beantwortet · ${independent} selbstständig`,
    `${rated} of ${fields.length} answered · ${independent} independent`,
  ]);
}

function renderCapabilities(record) {
  get("capability-checks").innerHTML = capabilityGroups.map((group) => {
    const checked = capabilityAnswers(record, group);
    return `<fieldset class="capability-group"><legend>${translate(group.label)}</legend>
      <p class="small muted capability-coverage" role="status"></p>
      ${group.criteria.map((criterion, index) => {
        const selected = checked[index] === true ? "yes" : checked[index] === false ? "no" : "";
        return `<label><span>${translate(criterion)}${index < 2 ? ` <span class="status neutral">${translate(["Grundvoraussetzung", "Essential"])}</span>` : ""}
          <small class="muted capability-example">${translate(group.examples[index])}</small></span>
          <select name="${group.key}-${index}" aria-label="${translate(criterion)}" data-answer="${selected}">
            ${[["", ["Nicht eingeschätzt", "Not assessed"]], ["yes", ["Ja", "Yes"]], ["no", ["Nein", "No"]]].map(([value, title]) =>
              `<option value="${value}" ${selected === value ? "selected" : ""}>${translate(title)}</option>`).join("")}
          </select></label>`;
      }).join("")}</fieldset>`;
  }).join("");
  for (const group of get("capability-checks").querySelectorAll("fieldset")) updateCapabilityCoverage(group);
}
