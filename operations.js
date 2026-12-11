const areas = [
  { id: "management", name: ["Geschäftsführung", "Management"], lead: "mara" },
  { id: "service", name: ["Kundenservice", "Customer service"], lead: "jana" },
  { id: "operations", name: ["Disposition & Einkauf", "Scheduling & purchasing"], lead: "ben" },
  { id: "workshop", name: ["Werkstatt", "Workshop"], lead: "leon" },
  { id: "finance", name: ["Verwaltung & Finanzen", "Administration & finance"], lead: "mira" },
  { id: "people", name: ["Personal & Entwicklung", "People & development"], lead: "elena" },
];

const employees = [
  { id: "mara", name: "Mara Hoffmann", area: "management", role: ["Geschäftsführerin", "Managing director"], born: "1981-08-13", digital: 75, ai: 50, culture: [0, 1, 2, 4] },
  { id: "jana", name: "Jana König", area: "service", role: ["Teamleitung Kundenservice", "Customer service lead"], born: "1987-04-19", digital: 75, ai: 50, culture: [0, 1, 2, 3, 4] },
  { id: "noah", name: "Noah Yilmaz", area: "service", role: ["Kundenberater", "Customer adviser"], born: "1998-10-02", digital: 75, ai: 75, culture: [0, 1, 3, 4] },
  { id: "ben", name: "Ben Weber", area: "operations", role: ["Leitung Disposition", "Scheduling lead"], born: "1991-05-22", digital: 50, ai: 25, culture: [0, 2, 4] },
  { id: "sophie", name: "Sophie Keller", area: "operations", role: ["Einkauf", "Purchasing"], born: "1995-03-17", digital: 50, ai: 25, culture: [0, 1, 3, 4] },
  { id: "leon", name: "Leon Fischer", area: "workshop", role: ["Werkstattleiter", "Workshop lead"], born: "1970-11-09", digital: 25, ai: 0, culture: [0, 1, 2, 4], exit: "2033-06-30" },
  { id: "amina", name: "Amina Özdemir", area: "workshop", role: ["Servicetechnikerin", "Service technician"], born: "1999-01-26", digital: 75, ai: 50, culture: [0, 1, 3, 4] },
  { id: "tom", name: "Tom Richter", area: "workshop", role: ["Servicetechniker", "Service technician"], born: "1965-07-07", digital: 25, ai: 0, culture: [0, 1, 2], exit: "2028-09-30" },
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

const maturityLabels = [["Manuell", "Manual"], ["Teildigital", "Partly digitized"], ["Digital", "Digitized"]];
const aiLabels = [["Ohne KI", "No AI"], ["KI-Pilot", "AI pilot"], ["KI im Einsatz", "AI in use"]];
const levelLabels = [
  ["Keine Erfahrung", "No experience"], ["Grundlagen", "Foundational"], ["Mit Unterstützung", "With support"], ["Selbstständig", "Independent"], ["Kann anleiten", "Can coach"],
];
const levelScores = [0, 25, 50, 75, 100];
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
  ben: [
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

function employeeRecord(employee) {
  return { plans: initialPlans[employee.id] ?? [], ...employee, ...personalData[employee.id] };
}

function saveEmployee(changes) {
  const id = activeEmployee.id;
  personalData[id] = { ...personalData[id], ...changes };
  writeLocal(opsStorageKey, JSON.stringify(personalData));
}

function processScore(processes) {
  return Math.round(processes.reduce((total, process) => total + 50 * process[1], 0) / processes.length);
}

function mean(items) {
  return Math.round(items.reduce((total, item) => total + item, 0) / items.length);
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
  return `<div class="meter" aria-hidden="true"><span style="width:${value}%"></span></div>`;
}

function metric(title, value, detail, link) {
  return `
    <article class="card metric">
      <h3>${translate(title)}</h3><strong class="metric-value">${value} %</strong>
      ${meter(value)}
      <p class="small muted">${translate(detail)}</p>
      ${link ? `<a class="text-link" href="${link.href}">${translate(link.label)}</a>` : ""}
    </article>`;
}

function renderDashboard() {
  const records = employees.map(employeeRecord);
  const allProcesses = Object.values(processGroups).flat();
  const aiCount = allProcesses.filter((process) => process[2] > 0).length;
  const digitalScore = processScore(allProcesses);
  const digitizationMetric = metric(
    ["Digitalisierung der Prozesse", "Process digitization"],
    digitalScore,
    [`${allProcesses.length} Prozesse · manuell 0, teildigital 50, digital 100`, `${allProcesses.length} processes · manual 0, partly digitized 50, digitized 100`],
    { href: "#prozesse", label: ["Prozesse ansehen", "View processes"] },
  );

  get("dashboard-metrics").innerHTML = digitizationMetric + metric(
    ["Digitalkompetenz im Team", "Team digital skills"],
    mean(records.map((record) => record.digital)),
    [`Selbsteinschätzung · KI separat: ${mean(records.map((record) => record.ai))} %`, `Self-assessment · AI skills: ${mean(records.map((record) => record.ai))} %`],
    { href: "#mitarbeitende", label: ["Personalakten ansehen", "View personnel files"] },
  ) + metric(
    ["Kultur-Fit im Team", "Team culture fit"],
    mean(records.map((record) => 100 * record.culture.length / values.length)),
    ["Selbsteinschätzung zu fünf Leitwerten", "Self-assessment against five principles"],
    { href: "#mitarbeitende", label: ["Team ansehen", "View team"] },
  );

  get("dashboard-areas").innerHTML = areas.map((area) => {
    const score = processScore(processGroups[area.id]);
    return `<a class="card area-card" data-area="${area.id}" href="#prozesse"><span>${translate(area.name)}</span><strong>${score} %</strong>${meter(score)}</a>`;
  }).join("");

  get("process-overview").innerHTML =
    metric(["Digitalisierung der Prozesse", "Process digitization"], digitalScore,
      ["Manuell 0 · teildigital 50 · digital 100", "Manual 0 · partly digitized 50 · digitized 100"]) +
    `<article class="card metric"><h3>${translate(["Erfasste Prozesse", "Processes mapped"])}</h3><strong class="metric-value">${allProcesses.length}</strong><p class="small muted">${areas.length} ${translate(["Unternehmensbereiche", "company areas"])}</p></article>
    <article class="card metric"><h3>${translate(["Prozesse mit KI", "Processes using AI"])}</h3><strong class="metric-value">${aiCount}</strong><p class="small muted">${translate(["Pilot oder im Einsatz", "In pilot or active use"])}</p></article>`;
}

function renderProcessMap(announce = false) {
  const map = get("process-map");
  const openRows = new Set([...map.querySelectorAll("[open]")].map((row) => row.dataset.process));
  const visible = selectedArea ? areas.filter((area) => area.id === selectedArea) : areas;
  map.innerHTML = visible.map((area) => {
    const processes = processGroups[area.id];
    const owner = employees.find((employee) => employee.id === area.lead);
    return `<section class="card process-group">
      <div class="group-heading"><h3>${translate(area.name)}</h3><strong>${processScore(processes)} %</strong></div>
      <div class="process-rows">
        ${processes.map(([name, stage, ai, description, next], index) => {
          const key = area.id + "-" + index;
          return `<details class="finding process-row" data-process="${key}" ${openRows.has(key) ? "open" : ""}>
            <summary><span>${translate(name)}</span><span class="status ${stage === 2 ? "good" : ""}">${translate(maturityLabels[stage])}</span></summary>
            <div class="finding-detail">
              <p>${translate(description ?? defaultProcessNotes[stage])}</p>
              <p class="small"><strong>${translate(["Nächster Schritt", "Next step"])}:</strong> ${translate(next ?? defaultProcessActions[stage])}</p>
              <p class="small muted">${translate(["Verantwortlich", "Owner"])}: ${owner.name}</p>
              <span class="status ${ai ? "good" : "neutral"}">${translate(aiLabels[ai])}</span>
            </div>
          </details>`;
        }).join("")}
      </div>
    </section>`;
  }).join("");
  if (announce) {
    const count = visible.reduce((total, area) => total + processGroups[area.id].length, 0);
    get("process-feedback").textContent = translate([`${count} Prozesse angezeigt.`, `${count} processes shown.`]);
  }
}

function employeeButton(employee, showExpertise) {
  const record = employeeRecord(employee);
  const initials = employee.name.split(" ").map((part) => part[0]).join("");
  return `<button type="button" class="person-button" data-employee="${employee.id}">
    <span class="avatar" aria-hidden="true">${initials}</span>
    <span class="person-name"><strong>${employee.name}</strong><span class="small muted">${translate(employee.role)}</span></span>
    ${showExpertise ? `<span class="person-score"><strong>${record.digital} %</strong><span class="small muted">${translate(["Digital", "Digital"])}</span></span>` : ""}
    <span class="person-arrow" aria-hidden="true">›</span>
  </button>`;
}

function renderTeam() {
  get("team-count").textContent = translate([`${employees.length} Mitarbeitende · ${areas.length} Bereiche`, `${employees.length} employees · ${areas.length} areas`]);
  get("employee-list").innerHTML = employees.map((employee) => employeeButton(employee, true)).join("");
  const management = areas.find((area) => area.id === "management");
  const executive = employees.find((employee) => employee.id === management.lead);
  get("org-chart").innerHTML = `
    <div class="card org-root"><h3>${translate(management.name)}</h3>${employeeButton(executive, false)}</div>
    <div class="org-groups">${areas.filter((area) => area.id !== management.id).map((area) => {
      const lead = employees.find((employee) => employee.id === area.lead);
      const members = employees.filter((employee) => employee.area === area.id && employee.id !== area.lead);
      return `<section class="card org-group"><h3>${translate(area.name)}</h3>${employeeButton(lead, false)}${members.map((employee) => employeeButton(employee, false)).join("")}</section>`;
    }).join("")}</div>`;
}

function renderOperations() {
  renderDashboard();
  const select = get("process-area");
  select.innerHTML = `<option value="">${translate(["Alle Bereiche", "All areas"])}</option>` +
    areas.map((area) => `<option value="${area.id}">${translate(area.name)}</option>`).join("");
  select.value = selectedArea;
  renderProcessMap();
  renderTeam();
}

function setRecordPanel(development) {
  get("record-skills").setAttribute("aria-pressed", String(!development));
  get("record-development").setAttribute("aria-pressed", String(development));
  get("skills-panel").hidden = development;
  get("development-panel").hidden = !development;
}

function renderEmployeeFacts(record) {
  const exit = record.exit ? displayDate(record.exit) : translate(["Offen", "Open"]);
  get("employee-facts").innerHTML = `
    <div><span>${translate(["Alter", "Age"])}</span><strong>${age(record.born)}</strong></div>
    <div><span>${translate(["Voraussichtlicher Austritt", "Expected departure"])}</span><strong>${exit}</strong></div>
    <div><span>${translate(["Digitalkompetenz", "Digital skills"])}</span><strong>${record.digital} %</strong></div>
    <div><span>${translate(["KI-Kompetenz", "AI skills"])}</span><strong>${record.ai} %</strong></div>`;
}

function renderPlans(plans) {
  const list = get("development-items");
  list.replaceChildren();
  if (!plans.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = translate(["Noch keine Termine geplant.", "No activities scheduled yet."]);
    list.append(empty);
    return;
  }
  const sorted = plans.map((plan, index) => ({ ...plan, index })).sort((a, b) => a.date.localeCompare(b.date));
  for (const plan of sorted) {
    const row = document.createElement("label");
    row.className = "plan-row";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.dataset.plan = plan.index;
    checkbox.checked = Boolean(plan.completed);
    const topic = Array.isArray(plan.topic) ? translate(plan.topic) : plan.topic;
    checkbox.setAttribute("aria-label", translate(["Abgeschlossen", "Completed"]) + ": " + topic);
    const title = document.createElement("strong");
    title.textContent = topic;
    const detail = document.createElement("span");
    detail.className = "small muted";
    const type = plan.kind === "workshop" ? "Workshop" : translate(["Lernschritt", "Learning activity"]);
    detail.textContent = type + " · " + displayDate(plan.date);
    row.append(checkbox, title, detail);
    list.append(row);
  }
}

function openEmployee(employee) {
  activeEmployee = employee;
  const record = employeeRecord(employee);
  const area = areas.find((entry) => entry.id === employee.area);
  get("employee-title").textContent = employee.name;
  get("employee-subtitle").textContent = translate(employee.role) + " · " + translate(area.name);
  renderEmployeeFacts(record);
  for (const [id, value] of [["digital-level", record.digital], ["ai-level", record.ai]]) {
    get(id).innerHTML = levelScores.map((score, index) => `<option value="${score}">${score} % · ${translate(levelLabels[index])}</option>`).join("");
    get(id).value = value;
  }
  get("culture-checks").innerHTML = values.map(([title], index) =>
    `<label><input type="checkbox" value="${index}" ${record.culture.includes(index) ? "checked" : ""}> ${translate(title)}</label>`
  ).join("");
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
    get("process-area").value = selectedArea;
    renderProcessMap(true);
  });
  get("all-processes").addEventListener("click", () => {
    selectedArea = "";
    get("process-area").value = "";
    renderProcessMap(true);
  });
  get("process-area").addEventListener("change", (event) => {
    selectedArea = event.target.value;
    renderProcessMap(true);
  });

  get("mitarbeitende").addEventListener("click", (event) => {
    const button = event.target.closest("[data-employee]");
    if (button) openEmployee(employees.find((employee) => employee.id === button.dataset.employee));
  });
  for (const [id, org] of [["team-directory", false], ["team-org", true]]) {
    get(id).addEventListener("click", () => {
      get("team-directory").setAttribute("aria-pressed", String(!org));
      get("team-org").setAttribute("aria-pressed", String(org));
      get("employee-list").hidden = org;
      get("org-chart").hidden = !org;
    });
  }
  get("close-employee").addEventListener("click", () => get("employee-dialog").close());
  get("employee-dialog").addEventListener("close", () => {
    const origin = get("org-chart").hidden ? get("employee-list") : get("org-chart");
    origin.querySelector(`[data-employee="${activeEmployee.id}"]`)?.focus();
  });
  get("record-skills").addEventListener("click", () => setRecordPanel(false));
  get("record-development").addEventListener("click", () => setRecordPanel(true));

  get("skills-form").addEventListener("submit", (event) => {
    event.preventDefault();
    saveEmployee({
      digital: Number(get("digital-level").value),
      ai: Number(get("ai-level").value),
      culture: [...get("culture-checks").querySelectorAll("input:checked")].map((check) => Number(check.value)),
    });
    renderEmployeeFacts(employeeRecord(activeEmployee));
    renderDashboard();
    renderTeam();
    get("skills-status").textContent = translate(["Selbsteinschätzung gespeichert.", "Self-assessment saved."]);
  });

  get("exit-form").addEventListener("submit", (event) => {
    event.preventDefault();
    saveEmployee({ exit: get("exit-date").value });
    renderEmployeeFacts(employeeRecord(activeEmployee));
    get("exit-status").textContent = translate(["Austrittsplanung gespeichert.", "Departure plan saved."]);
  });

  get("development-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const topic = fields.get("topic").trim();
    const status = get("development-status");
    if (!topic) {
      status.textContent = translate(["Bitte gib ein Thema ein.", "Enter a topic."]);
      form.elements.topic.focus();
      return;
    }
    const plans = [...employeeRecord(activeEmployee).plans, { kind: fields.get("kind"), topic, date: fields.get("date"), completed: false }];
    saveEmployee({ plans });
    form.reset();
    renderPlans(plans);
    get("plan-editor").open = false;
    get("plan-editor").querySelector("summary").focus();
    status.textContent = translate(["Termin hinzugefügt.", "Activity scheduled."]);
  });
  get("development-items").addEventListener("change", (event) => {
    const checkbox = event.target;
    if (!checkbox.matches("[data-plan]")) return;
    const plans = [...employeeRecord(activeEmployee).plans];
    const index = Number(checkbox.dataset.plan);
    plans[index] = { ...plans[index], completed: checkbox.checked };
    saveEmployee({ plans });
    get("development-status").textContent = translate(["Lernplan aktualisiert.", "Learning plan updated."]);
  });
}
