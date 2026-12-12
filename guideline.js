const guidelineSteps = [
  { id: "direction", title: ["Zweck und Leitwerte abstimmen", "Agree on purpose and values"], detail: ["Prüft den Unternehmenszweck und die fünf Leitwerte gemeinsam.", "Review your company purpose and five values together."], href: "#values-title", action: ["Leitwerte prüfen", "Review company values"] },
  { id: "foundations", title: ["Digitalisierungsstand erfassen", "Assess digital foundations"], detail: ["Haltet fest, wie ihr Dateien ablegt, zusammenarbeitet und KI oder Automatisierung nutzt.", "Record how you store files, collaborate, and use AI or automation."], href: "#grundlagen", action: ["Digitale Grundlagen öffnen", "Open digital foundations"] },
  { id: "processes", title: ["Abläufe und Zuständigkeit prüfen", "Review workflows and ownership"], detail: ["Prüft Status und zuständige Person für die wichtigsten Abläufe.", "Check the status and owner of your key workflows."], href: "#prozesse", action: ["Prozesslandkarte öffnen", "Open process map"] },
  { id: "priority", title: ["Eine Verbesserung auswählen", "Choose one improvement"], detail: ["Lasst eine Person eine konkrete Prozessidee einreichen und entscheidet, ob ihr sie umsetzt.", "Ask someone to submit a process idea and decide whether to take it forward."], href: "#process-ideas-title", action: ["Prozessideen ansehen", "View process ideas"] },
  { id: "skills", title: ["Kompetenzstand festhalten", "Record the team’s skills"], detail: ["Lasst die Beteiligten ihre Digital- und KI-Kompetenzen in der Personalakte einschätzen.", "Have the people involved assess their digital and AI skills in their personnel files."], href: "#personalakten", action: ["Personalakten öffnen", "Open personnel files"] },
  { id: "development", title: ["Lernaufgabe oder Workshop planen", "Plan a learning activity or workshop"], detail: ["Öffnet die Personalakte der Person und ordnet unter Entwicklung einen Termin und ein Lernziel zu.", "Open the person’s personnel file and assign a date and a learning goal under Development."], href: "#personalakten", action: ["Personalakte auswählen", "Choose a personnel file"] },
  { id: "review", title: ["Ergebnis überprüfen", "Review the outcome"], detail: ["Vergleicht den Prozessstand nach der Umsetzung und öffnet in der Personalakte den Kompetenzverlauf.", "After rollout, compare the process status and open Progress in the personnel file."], href: "#personalakten", action: ["Personalakte für den Vergleich wählen", "Choose a personnel file to compare progress"] },
];

const guidelineKey = "digiteamcompass-guideline";
let completedGuidelineSteps = new Set();

function initializeGuideline() {
  const saved = readProfile(guidelineKey);
  if (Array.isArray(saved)) {
    completedGuidelineSteps = new Set(guidelineSteps.filter(({ id }) => saved.includes(id)).map(({ id }) => id));
  }
  get("guideline-checklist").addEventListener("change", (event) => {
    const input = event.target;
    if (!input.matches("[data-guideline-step]")) return;
    const id = input.dataset.guidelineStep;
    if (input.checked) completedGuidelineSteps.add(id);
    else completedGuidelineSteps.delete(id);
    writeLocal(guidelineKey, JSON.stringify([...completedGuidelineSteps]));
    input.closest("li").classList.toggle("is-complete", input.checked);
    renderGuidelineSummary();
  });
}

const foundationActions = {
  paper: ["Erfasst ein häufig genutztes Papierformular digital und testet es mit dem Team.", "Move one frequently used paper form online and test it with the team."],
  files: ["Legt für einen aktiven Vorgang einen gemeinsamen Ordner mit klaren Zugriffsrechten an.", "Create a shared folder with clear permissions for one active case."],
  directory: ["Bündelt Termine, Rückfragen und Dateien eines Teams in einem gemeinsamen Kanal.", "Put a team’s appointments, questions, and files in one shared channel."],
  ai: ["Wählt eine risikoarme Aufgabe und prüft die KI-Ergebnisse gemeinsam an Beispielen.", "Pick a low-risk task and review AI outputs together using examples."],
  automation: ["Misst den Aufwand eines wiederkehrenden Schritts und testet dann eine einfache Regel dafür.", "Measure the effort of a recurring step, then test a simple rule for it."],
  access: ["Prüft die Zugriffsrechte für einen gemeinsamen Ordner und ordnet sie Rollen zu.", "Review permissions for one shared folder and assign them by role."],
  backup: ["Prüft, ob sich eine gesicherte Datei tatsächlich wiederherstellen lässt.", "Check whether you can actually restore a backed-up file."],
  security: ["Aktiviert zuerst für Konten mit weitreichenden Rechten die Mehr-Faktor-Anmeldung.", "Start by enabling multi-factor sign-in on accounts with broad access."],
  guidelines: ["Vereinbart, welche Daten in KI-Werkzeuge dürfen und wer Ergebnisse freigibt.", "Agree on what data can go into AI tools and who approves the outputs."],
};

function guidelineRecommendation() {
  const levels = foundationLevels();
  const missing = foundationItems.find(({ id }) => !Number.isFinite(levels[id]));
  if (missing) return {
    title: translate(missing.title),
    detail: translate(["Erfasst zuerst den aktuellen Stand, damit ihr den Handlungsbedarf einschätzen könnt.", "Assess the current state first so you can see what needs attention."]),
    href: "#grundlagen",
    action: ["Stand erfassen", "Assess this area"],
  };
  const weakest = foundationItems.reduce((lowest, item) => levels[item.id] < levels[lowest.id] ? item : lowest);
  if (levels[weakest.id] < 2) return {
    title: translate(weakest.title),
    detail: translate(foundationActions[weakest.id]),
    href: "#grundlagen",
    action: ["Grundlagen prüfen", "Review foundations"],
  };
  const entries = allProcessEntries();
  const process = entries.find((entry) => entry.status === "progress") ?? entries.find((entry) => ["manual", "partial"].includes(entry.status));
  if (process) return {
    title: cultureText(process.name),
    detail: cultureText(process.next ?? defaultProcessActions[process.stage]),
    href: "#prozesse",
    process: process.key,
    action: ["Prozess öffnen", "Open process"],
  };
  return {
    title: translate(["Kompetenzen weiterentwickeln", "Develop team skills"]),
    detail: translate(["Prüft die Selbsteinschätzungen und plant bei Bedarf eine Lernaufgabe.", "Review self-assessments and plan a learning activity where needed."]),
    href: "#personalakten",
    action: ["Personalakten öffnen", "Open personnel files"],
  };
}

function updateGuidelineProgress(suffix, total, done) {
  const percentage = Math.round(done / total * 100);
  get("guideline-percent-" + suffix).textContent = percentLabel(percentage);
  get("guideline-meter-" + suffix).value = done;
  get("guideline-meter-" + suffix).max = total;
  get("guideline-count-" + suffix).textContent = translate([`${done} von ${total} Schritten erledigt`, `${done} of ${total} steps complete`]);
}

function renderGuidelineSummary() {
  const next = guidelineSteps.find((step) => !completedGuidelineSteps.has(step.id));
  for (const suffix of ["home", "page"]) updateGuidelineProgress(suffix, guidelineSteps.length, completedGuidelineSteps.size);
  const recommendation = guidelineRecommendation();
  const nextLink = get("guideline-next-link");
  get("guideline-next-title").textContent = next ? translate(next.title) : recommendation.title;
  get("guideline-next-detail").textContent = next ? translate(next.detail) : recommendation.detail;
  nextLink.href = next?.href ?? recommendation.href;
  nextLink.textContent = translate(next?.action ?? recommendation.action);
  if (!next && recommendation.process) nextLink.dataset.processJump = recommendation.process;
  else delete nextLink.dataset.processJump;
  get("guideline-focus-title").textContent = recommendation.title;
  get("guideline-focus-detail").textContent = recommendation.detail;
  const focusLink = get("guideline-focus-link");
  focusLink.href = recommendation.href;
  focusLink.textContent = translate(recommendation.action);
  if (recommendation.process) focusLink.dataset.processJump = recommendation.process;
  else delete focusLink.dataset.processJump;
}

function renderGuideline() {
  get("guideline-checklist").innerHTML = guidelineSteps.map((step, index) => {
    const done = completedGuidelineSteps.has(step.id);
    return `<li class="guideline-step ${done ? "is-complete" : ""}">
      <label><input type="checkbox" data-guideline-step="${step.id}" ${done ? "checked" : ""}>
        <span><strong>${index + 1}. ${translate(step.title)}</strong><span class="small muted">${translate(step.detail)}</span></span>
      </label>
      <a class="text-link" href="${step.href}">${translate(step.action)}</a>
    </li>`;
  }).join("");
  renderGuidelineSummary();
}
