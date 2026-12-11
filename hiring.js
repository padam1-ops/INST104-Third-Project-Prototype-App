const openings = [
  {
    id: "service", title: ["Mitarbeit Kundenservice & Prozessassistenz", "Customer service and process assistant"],
    description: ["Kundenanfragen bearbeiten, Angebote vorbereiten und den KI-Pilot im Kundenservice begleiten.", "Handle customer inquiries, prepare quotes and support the customer service AI pilot."],
    criteria: [
      ["Kundenanfragen richtig einordnen", "Categorize customer inquiries"],
      ["Angebote verständlich erklären", "Explain quotes clearly"],
      ["Reklamationen dokumentieren", "Document complaints"],
      ["Digitale Vorgänge pflegen", "Maintain digital records"],
      ["Falsche Zusagen in KI-Entwürfen erkennen", "Spot false commitments in AI drafts"],
      ["Ergebnisse von Testfällen dokumentieren", "Document test case results"],
    ],
  },
  {
    id: "workshop", title: ["Servicetechniker:in Werkstatt", "Workshop service technician"],
    description: ["Fehler diagnostizieren, Reparaturen sicher ausführen und die Qualität dokumentieren.", "Diagnose faults, carry out repairs safely and document quality checks."],
    criteria: [
      ["Fehler an Geräten diagnostizieren", "Diagnose equipment faults"],
      ["Reparaturen sicher abschließen", "Complete repairs safely"],
      ["Qualitätsprüfung durchführen", "Carry out quality checks"],
      ["Aufträge digital dokumentieren", "Document jobs digitally"],
      ["Diagnosefotos sicher ablegen", "Store diagnostic photos securely"],
      ["Digitale Checkliste bedienen", "Use a digital checklist"],
    ],
  },
];

const profiles = [
  { id: "lea", role: "service", name: "Lea Berger", initials: "LB", title: ["Prozessassistenz", "Process assistant"], skills: [1, 1, 0, 1, 1, 1], own: [
    [0, 2, "Zusagen transparent machen", "Make commitments transparent"], [1, 2, "Wissen für alle zugänglich machen", "Make knowledge accessible to everyone"],
    [2, 2, "Verantwortung übernehmen", "Take ownership"], [3, 1, "In kleinen Schritten lernen", "Learn in small steps"],
    [4, 2, "Komplexes verständlich machen", "Make complex things understandable"],
  ] },
  { id: "sam", role: "service", name: "Sam Keller", initials: "SK", title: ["Kundenservice", "Customer service"], skills: [1, 1, 1, 1, 0, 0], own: [
    [0, 2, "Früh und ehrlich informieren", "Flag changes early"], [1, 1, "Wissen im direkten Gespräch austauschen", "Share knowledge in conversation"],
    [2, 1, "Entscheidungen gemeinsam treffen", "Make decisions together"], [3, 2, "Neue Routinen ausprobieren", "Try new routines"],
    [4, 2, "Die Kundschaft einbeziehen", "Involve customers"],
  ] },
  { id: "nora", role: "service", name: "Nora Stein", initials: "NS", title: ["Servicekoordination", "Service coordination"], skills: [1, 0, 1, 1, 0, 1], own: [
    [0, 2, "Absprachen einhalten", "Keep agreements"], [1, 2, "Andere einarbeiten", "Onboard others"],
    [2, 1, "Bei Unsicherheit Rücksprache halten", "Check in when unsure"], [3, 2, "Abläufe hinterfragen", "Question existing processes"],
    [4, 0, "Tempo über ausführliche Erklärungen stellen", "Prioritize speed over detailed explanations"],
  ] },
  { id: "deniz", role: "workshop", name: "Deniz Arslan", initials: "DA", title: ["Servicetechnik", "Service technician"], skills: [1, 1, 1, 1, 1, 0], own: [
    [0, 2, "Zuverlässig liefern", "Deliver reliably"], [1, 2, "Werkstattwissen weitergeben", "Pass on workshop knowledge"],
    [2, 2, "Für sichere Reparaturen einstehen", "Take responsibility for safe repairs"], [3, 1, "Gezielt Neues lernen", "Learn new things selectively"],
    [4, 2, "Reparaturen nachvollziehbar erklären", "Explain repairs clearly"],
  ] },
  { id: "tessa", role: "workshop", name: "Tessa Vogel", initials: "TV", title: ["Werkstatt & Qualitätsprüfung", "Workshop and quality control"], skills: [1, 1, 1, 0, 1, 0], own: [
    [0, 2, "Zeitpuffer ehrlich ansprechen", "Be honest about time buffers"], [1, 1, "Wissen an Einzelne weitergeben", "Share knowledge one-to-one"],
    [2, 2, "Eigene Prüfungen dokumentieren", "Document my own checks"], [3, 1, "Bewährte Methoden zuerst nutzen", "Start with tried and tested methods"],
    [4, 2, "Kundenwünsche verstehen", "Understand what customers need"],
  ] },
  { id: "robin", role: "workshop", name: "Robin Neumann", initials: "RN", title: ["Junior-Servicetechnik", "Junior service technician"], skills: [1, 0, 1, 1, 1, 1], own: [
    [0, 1, "Spielraum für flexible Termine lassen", "Leave room for flexible schedules"], [1, 2, "Gelerntes mit dem Team teilen", "Share what I learn with the team"],
    [2, 1, "Bei kritischen Aufgaben Rücksprache halten", "Check in on critical tasks"], [3, 2, "Lernen durch Ausprobieren", "Learn by experimenting"],
    [4, 2, "Lösungen gemeinsam erklären", "Explain solutions together"],
  ] },
];

const alignmentLabels = [["Unterschied", "Difference"], ["Teilweise ähnlich", "Partly similar"], ["Ähnlich", "Similar"]];
let selectedOpening = openings[0].id;

function initializeHiring() {
  get("opening-select").addEventListener("change", (event) => {
    selectedOpening = event.target.value;
    writeLocal("digiteamcompass-selected-opening", selectedOpening);
    get("recruiting-status").textContent = "";
    renderProfiles();
  });
  get("internal-development").addEventListener("click", (event) => {
    const button = event.target.closest("[data-employee]");
    if (!button) return;
    openEmployee(workspaceEmployees().find((employee) => employee.id === button.dataset.employee), button);
    setRecordPanel(true);
  });
  get("assignment-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const employee = workspaceEmployees().find((person) => person.id === fields.get("employee"));
    if (!employee) return;
    if (!addLearningActivity(employee, fields, get("assignment-status"))) {
      form.elements.topic.focus();
      return;
    }
    form.reset();
    get("assignment-editor").open = false;
    get("assignment-editor").querySelector("summary").focus();
    renderInternalDevelopment();
    renderTeamActivity();
  });
}

function capabilityMark(present) {
  const [tone, label] = present === 1 ? ["good", ["Ja", "Yes"]] :
    present === 0 ? ["attention", ["Nein", "No"]] : ["neutral", ["Offen", "Unknown"]];
  return `<span class="status ${tone}">${translate(label)}</span>`;
}

function renderProfiles() {
  const opening = selectedRole();
  const requirements = roleRequirements(opening);
  const expected = roleValues(opening);
  const select = get("opening-select");
  select.innerHTML = allOpenings().map((item) => `<option value="${item.id}">${escapeText(cultureText(item.title))}</option>`).join("");
  select.value = selectedOpening;
  const roleEssentials = requirements.filter((item) => item.essential);
  get("opening-details").innerHTML = `<p>${escapeText(cultureText(opening.description))}</p>
    ${roleEssentials.length ? `<details><summary>${translate(["Grundvoraussetzungen der Stelle", "Essential role requirements"])}</summary>
     <ul>${roleEssentials.map((item) => `<li>${escapeText(cultureText(item.label))}</li>`).join("")}</ul></details>` : ""}
    ${expected.length ? `<p class="small muted"><strong>${translate(["Erwartete Werte", "Expected values"])}:</strong>
     ${expected.map((entry) => escapeText(cultureText(entry.title))).join(" · ")}</p>` : ""}
    ${opening.requirements ? `<button type="button" class="link-button" data-edit-opening>${translate(["Stelle bearbeiten", "Edit opening"])}</button>` : ""}`;

  const list = get("profiles");
  const expanded = new Set([...list.querySelectorAll("[open]")].map((detail) => detail.dataset.comparison));
  list.innerHTML = allApplications().filter((profile) => profile.role === selectedOpening).map((profile) => {
    const checks = requirements.map((requirement, index) => ({ ...requirement, present: profile.skills[index] ?? null }));
    const skillsSummary = ["role", "digital"].map((kind) => {
      const group = checks.filter((check) => check.kind === kind);
      const label = kind === "role" ? translate(["Stelle", "Role"]) : translate(["Digital", "Digital"]);
      return group.length ? label + " " + group.filter((check) => check.present === 1).length + "/" + group.length : "";
    }).filter(Boolean).join(" · ");
    const skillScore = checks.some((check) => check.present !== null) ? Math.round(100 * checks.filter((check) => check.present === 1).length / checks.length) : null;
    const missing = checks.some((check) => check.essential && check.present === 0);
    const needsReview = checks.some((check) => check.essential && check.present === null);
    const essentialTone = missing ? "attention" : needsReview ? "caution" : "good";
    const essentialLabel = missing ? ["Grundvoraussetzung offen", "Essential requirement missing"] :
      needsReview ? ["Grundvoraussetzung prüfen", "Verify essential requirement"] : ["Grundvoraussetzungen erfüllt", "Essentials met"];

    const comparisons = evaluateValues(profile, opening);
    const scores = comparisons.flatMap(({ score }) => Number.isFinite(score) ? [50 * score] : []);
    const comparisonRows = comparisons.map(({ entry, score, statement }) => `<li><strong>${escapeText(cultureText(entry.title))}</strong>
      <span class="status ${["attention", "caution", "good"][score] ?? "neutral"}">${Number.isFinite(score) ? translate(alignmentLabels[score]) : translate(["Kein passender Profilwert", "No corresponding profile value"])}</span>
      ${statement ? `<p>${translate(["Eigener Wert", "Candidate value"])}: ${escapeText(statement)}</p>` : ""}</li>`).join("");
    return `<article class="card profile">
      <div class="profile-heading"><span class="avatar" aria-hidden="true">${escapeText(profile.initials)}</span><div><h3>${escapeText(profile.name)}</h3><p class="small muted">${escapeText(cultureText(profile.title))}</p></div></div>
      ${profile.source === "manual" ? "" : `<p class="small muted">${translate(["Beispielbewerbung", "Sample application"])}</p>`}
      ${profile.note ? `<p class="small muted">${escapeText(profile.note)}</p>` : ""}
      <div class="fit-grid">
        <div class="score"><span>${translate(["Fähigkeiten-Fit", "Skills fit"])}</span><strong>${percentLabel(skillScore)}</strong><span>${skillsSummary}</span></div>
        <div class="score culture-score"><span>${translate(["Werteübereinstimmung", "Values alignment"])}</span><strong>${percentLabel(mean(scores))}</strong><span>${scores.length}/${expected.length} ${translate(["Leitwerte verglichen", "values compared"])}</span></div>
      </div>
      ${roleEssentials.length ? `<span class="status ${essentialTone}">${translate(essentialLabel)}</span>` : ""}
      <details class="comparison" data-comparison="${profile.id}-skills" ${expanded.has(profile.id + "-skills") ? "open" : ""}><summary>${translate(["Fähigkeiten im Vergleich", "Compare skills"])}</summary>
        <ul>${checks.map((check) => `<li><strong>${escapeText(cultureText(check.label))}</strong> ${capabilityMark(check.present)}
          <p class="small muted">${check.essential ? translate(["Grundvoraussetzung", "Essential requirement"]) : check.kind === "role" ? translate(["Stelle", "Role"]) : translate(["Digital", "Digital"])}</p></li>`).join("")}</ul>
      </details>
      <details class="comparison" data-comparison="${profile.id}-culture" ${expanded.has(profile.id + "-culture") ? "open" : ""}><summary>${translate(["Eigene Werte und Übereinstimmung", "Own values and alignment"])}</summary>
        ${comparisons.length ? `<ul>${comparisonRows}</ul>` : `<p>${translate(["Für diese Stelle sind keine Vergleichswerte hinterlegt.", "This opening has no values selected for comparison."])}</p>`}
        ${profile.own?.length ? `<details><summary>${translate(["Alle eigenen Werte", "All candidate values"])}</summary><ul>${profile.own.map((preference) => `<li>${translate(preference.slice(2))}</li>`).join("")}</ul></details>` : ""}
      </details>
      <div class="toolbar">
        <button class="button outline" type="button" data-invite="${profile.id}">${translate(["Einladung vorbereiten", "Prepare invitation"])}</button>
        ${profile.source === "manual" ? `<button type="button" class="link-button" data-edit-application="${profile.id}">${translate(["Bewerbung bearbeiten", "Edit application"])}</button>` : ""}
      </div>
    </article>`;
  }).join("") || `<p class="card">${translate(["Für diese Stelle gibt es noch keine Bewerbungen.", "No applications for this opening yet."])}</p>`;
}

function renderInternalDevelopment() {
  const field = get("assignment-employee");
  const selected = field.value;
  field.innerHTML = `<option value="">${translate(["Person wählen", "Choose an employee"])}</option>` +
    workspaceEmployees().map((employee) => `<option value="${employee.id}">${escapeText(employee.name)}</option>`).join("");
  field.value = selected;
  get("internal-development").innerHTML = workspaceEmployees().filter((employee) => employeeRecord(employee).plans.length).map((employee) => {
    const plans = employeeRecord(employee).plans.filter((plan) => !plan.completed).sort((a, b) => a.date.localeCompare(b.date));
    return `<article class="card"><h3>${escapeText(employee.name)}</h3><p class="small muted">${escapeText(cultureText(employee.role))}</p>
      <ul>${plans.slice(0, 2).map((plan) => `<li>${escapeText(cultureText(plan.topic))}<span class="small muted">${displayDate(plan.date)}</span></li>`).join("")}</ul>
      <button class="button outline" type="button" data-employee="${employee.id}">${translate(["Lernplan öffnen", "Open learning plan"])}</button>
    </article>`;
  }).join("");
}
