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
  });
}

function capabilityMark(present) {
  return `<span class="status ${present ? "good" : "attention"}">${present ? translate(["Ja", "Yes"]) : translate(["Nein", "No"])}</span>`;
}

function renderProfiles() {
  const opening = openings.find((item) => item.id === selectedOpening);
  const select = get("opening-select");
  select.innerHTML = openings.map((item) => `<option value="${item.id}">${translate(item.title)}</option>`).join("");
  select.value = selectedOpening;
  get("opening-details").innerHTML = `<p>${translate(opening.description)}</p>
    <details><summary>${translate(["Grundvoraussetzungen der Stelle", "Essential role requirements"])}</summary>
    <ul>${opening.criteria.slice(0, 2).map((criterion) => `<li>${translate(criterion)}</li>`).join("")}</ul></details>`;

  const list = get("profiles");
  const expanded = new Set([...list.querySelectorAll("[open]")].map((detail) => detail.dataset.comparison));
  const matching = matchingCompanyValues();
  list.innerHTML = profiles.map((profile, index) => {
    if (profile.role !== selectedOpening) return "";
    const roleScore = profile.skills.slice(0, 3).filter(Boolean).length;
    const digitalScore = profile.skills.slice(3).filter(Boolean).length;
    const score = Math.round((roleScore + digitalScore) / profile.skills.length * 100);
    const missesEssential = profile.skills.slice(0, 2).includes(0);
    const compared = matching.map((entry) => ({
      entry,
      preference: profile.own.find(([theme, , de, en]) => entry.customTheme
        ? [de, en, ...themeLabels[theme]].some((label) => normalizeTheme(label) === normalizeTheme(entry.customTheme))
        : theme === entry.theme),
    }));
    const scored = compared.filter(({ preference }) => preference);
    const alignment = scored.length ? mean(scored.map(({ preference }) => 50 * preference[1])) + " %" : "–";
    const comparisonRows = compared.map(({ entry, preference }) => preference ? `<li><strong>${escapeText(cultureText(entry.title))}</strong>
      <span class="status ${["attention", "caution", "good"][preference[1]]}">${translate(alignmentLabels[preference[1]])}</span>
      <p>${translate(["Eigener Wert", "Candidate value"])}: ${translate(preference.slice(2))}</p></li>` : `<li><strong>${escapeText(cultureText(entry.title))}</strong>
      <span class="status neutral">${translate(["Kein passender Profilwert", "No corresponding profile value"])}</span>
      <p>${escapeText(entry.customTheme)}</p></li>`).join("");
    const own = profile.own.map((preference) => `<li>${translate(preference.slice(2))}</li>`).join("");
    return `<article class="card profile">
      <div class="profile-heading"><span class="avatar" aria-hidden="true">${profile.initials}</span><div><h3>${profile.name}</h3><p class="small muted">${translate(profile.title)}</p></div></div>
      <div class="fit-grid">
        <div class="score"><span>${translate(["Fähigkeiten-Fit", "Skills fit"])}</span><strong>${score} %</strong><span>${translate(["Stelle", "Role"])} ${roleScore}/3 · ${translate(["Digital", "Digital"])} ${digitalScore}/3</span></div>
        <div class="score culture-score"><span>${translate(["Werteübereinstimmung", "Values alignment"])}</span><strong>${alignment}</strong><span>${scored.length}/5 ${translate(["Leitwerte verglichen", "values compared"])}</span></div>
      </div>
      <span class="status ${missesEssential ? "attention" : "good"}">${missesEssential ? translate(["Grundvoraussetzung offen", "Essential requirement missing"]) : translate(["Grundvoraussetzungen erfüllt", "Essentials met"])}</span>
      <details class="comparison" data-comparison="${index}-skills" ${expanded.has(index + "-skills") ? "open" : ""}><summary>${translate(["Fähigkeiten im Vergleich", "Compare skills"])}</summary>
        <ul>${opening.criteria.map((criterion, item) => `<li><strong>${translate(criterion)}</strong> ${capabilityMark(profile.skills[item])}
          <p class="small muted">${item < 2 ? translate(["Grundvoraussetzung", "Essential requirement"]) : item < 3 ? translate(["Stelle", "Role"]) : translate(["Digital", "Digital"])}</p></li>`).join("")}</ul>
      </details>
      <details class="comparison" data-comparison="${index}-culture" ${expanded.has(index + "-culture") ? "open" : ""}><summary>${translate(["Eigene Werte und Übereinstimmung", "Own values and alignment"])}</summary>
        ${compared.length ? `<ul>${comparisonRows}</ul>` : `<p>${translate(["Ordne den Unternehmenswerten Vergleichsthemen zu, damit ein Abgleich möglich ist.", "Map comparison themes to your company values to enable alignment."])}</p><ul>${own}</ul>`}
        ${compared.length ? `<details><summary>${translate(["Alle eigenen Werte", "All candidate values"])}</summary><ul>${own}</ul></details>` : ""}
      </details>
      <button class="button outline" type="button" data-invite="${index}">${translate(["Einladung vorbereiten", "Prepare invitation"])}</button>
    </article>`;
  }).join("");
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
