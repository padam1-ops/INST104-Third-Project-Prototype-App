const values = [
  [["Verlässlich sein", "Keep commitments"], ["Wir machen realistische Zusagen und melden früh, wenn sich etwas ändert.", "We make realistic commitments and speak up early when plans change."]],
  [["Wissen teilen", "Share knowledge"], ["Wir geben Erfahrungen und Fehler weiter, damit das ganze Team daraus lernt.", "We share our experiences and mistakes so the whole team can learn."]],
  [["Eigenverantwortlich handeln", "Take responsibility"], ["Wir übernehmen Verantwortung und machen Unsicherheiten sichtbar.", "We take responsibility and make uncertainty visible."]],
  [["Neugierig bleiben", "Stay curious"], ["Wir probieren neue Arbeitsweisen aus und holen aktiv Rückmeldung ein.", "We try new ways of working and actively ask for feedback."]],
  [["Menschen im Blick behalten", "Keep people in mind"], ["Wir erklären Entscheidungen verständlich und prüfen KI-Entwürfe vor der Freigabe.", "We explain decisions clearly and review AI drafts before approving them."]],
];

const skills = [
  ["Testfälle für KI-Ausgaben definieren", "Define test cases for AI outputs"],
  ["Fehler in Antwortentwürfen erkennen", "Spot errors in response drafts"],
  ["Prüfergebnisse dokumentieren", "Document review findings"],
  ["Kundenanfragen einordnen", "Categorize customer inquiries"],
];

const digitization = [
  ["Teilweise digital", "Partly digitized"],
  ["Digital", "Digitized"],
  ["Überwiegend manuell", "Mostly manual"],
  ["Kompetenzlücke", "Skills gap"],
];

const findings = [
  [["Anfragen vorsortieren", "Triage customer inquiries"], ["E-Mails werden manuell gelesen und zugeteilt. Der KI-Pilot soll diese Vorarbeit erleichtern.", "Emails are read and assigned by hand. The AI pilot aims to make that first step easier."], "Anfragenübersicht.xlsx", 0],
  [["Antwortvorlagen bündeln", "Bring response templates together"], ["Vorlagen liegen in einzelnen Postfächern. Das Team braucht einen gemeinsamen Ordner.", "Templates are spread across individual inboxes. The team needs a shared folder."], "Prozesshandbuch.pdf", 0],
  [["Terminplanung beibehalten", "Keep the current scheduling process"], ["Die Disposition nutzt bereits einen gemeinsamen digitalen Kalender.", "The scheduling team already uses a shared digital calendar."], "Prozesshandbuch.pdf", 1],
  [["Wissen dokumentieren", "Document team knowledge"], ["Erfahrungen zu Sonderfällen werden meist mündlich weitergegeben.", "Lessons from unusual cases are mostly passed on verbally."], "Teamübersicht.docx", 2],
  [["Prüfung von KI-Ausgaben aufbauen", "Build AI review skills"], ["Im Team ist bisher keine systematische Prüfung von KI-Entwürfen dokumentiert.", "The team has yet to document a systematic way of reviewing AI drafts."], "Teamübersicht.docx", 3],
];

const open = (de, en) => ({ text: [de, en], supported: false });
const evidence = (de, en) => ({ text: [de, en], supported: true });

const profiles = [
  {
    name: "Lea Berger",
    initials: "LB",
    role: ["Prozessassistenz", "Process assistant"],
    accent: "",
    summary: ["Hat KI-Ausgaben in einer Arbeitsprobe systematisch geprüft. Die Abläufe des Handwerksbetriebs lernt sie in der Einarbeitung.", "Used a systematic approach to checking AI outputs in a work sample. She would learn the repair business’s workflow during onboarding."],
    skills: [
      evidence("Hat Testfälle für häufige und ungewöhnliche Anfragen definiert.", "Defined test cases for common and unusual inquiries."),
      evidence("Hat in der Arbeitsprobe falsche Zusagen erkannt.", "Spotted incorrect commitments in the work sample."),
      evidence("Hat Fehler und Korrekturen in einem Prüfprotokoll festgehalten.", "Recorded errors and fixes in a review log."),
      open("Wie ordnet Lea typische Anfragen aus dem Handwerk zu?", "How would Lea categorize common repair inquiries?"),
    ],
    culture: [
      evidence("Hat bei Verzögerungen früh informiert und einen Ersatztermin vereinbart.", "Flagged delays early and arranged a replacement appointment."),
      evidence("Hat Testfälle und Fehlerbeispiele für das Team dokumentiert.", "Documented test cases and errors for the team."),
      evidence("Hat unklare Antworten markiert und zur Freigabe vorgelegt.", "Flagged unclear answers for approval."),
      open("Wie holt Lea Feedback ein, wenn sie einen neuen Ablauf erprobt?", "How does Lea ask for feedback when trying a new workflow?"),
      evidence("Hat eine technische Fehlermeldung verständlich erklärt.", "Explained a technical error in plain language."),
    ],
    invite: ["Deine Arbeitsprobe zur Prüfung von KI-Antworten passt gut zu unserem Pilot. Wir würden gern besprechen, wie du neue Abläufe testest und welches Feedback dir dabei hilft.", "Your work sample on reviewing AI responses is relevant to our pilot. We’d like to discuss how you test new workflows and what feedback helps you."],
  },
  {
    name: "Sam Keller",
    initials: "SK",
    role: ["Kundenservice", "Customer service"],
    accent: "peach",
    summary: ["Bringt Erfahrung mit Kundenanfragen und digitalen Abläufen mit. Eine Arbeitsprobe soll zeigen, wie Sam KI-Entwürfe prüft.", "Has experience with customer inquiries and digital workflows. A work sample would show how Sam reviews AI drafts."],
    skills: [
      open("Welche Testfälle würde Sam für einen KI-Antwortentwurf wählen?", "Which test cases would Sam use to review an AI draft?"),
      open("Welche falschen Zusagen erkennt Sam in der Arbeitsprobe?", "Which incorrect commitments would Sam spot in a work sample?"),
      evidence("Hat wiederkehrende Fehler in einer Service-Checkliste erfasst.", "Logged recurring errors in a customer-service checklist."),
      evidence("Hat Kundenanfragen nach Thema und Dringlichkeit zugeteilt.", "Routed customer inquiries by topic and urgency."),
    ],
    culture: [
      evidence("Hat Kundinnen und Kunden über Lieferverzögerungen informiert.", "Kept customers informed about delivery delays."),
      open("Wie hält Sam Sonderfälle für Kolleginnen und Kollegen fest?", "How does Sam document unusual cases for colleagues?"),
      open("Wann würde Sam eine unsichere KI-Antwort zur Freigabe weitergeben?", "When would Sam send an uncertain AI response for approval?"),
      evidence("Hat einen neuen Ablauf getestet und Rückmeldung aus dem Team eingearbeitet.", "Tested a new workflow and incorporated feedback from the team."),
      evidence("Hat der Kundschaft den nächsten Schritt verständlich erklärt.", "Explained the next step to customers in plain language."),
    ],
    invite: ["Deine Erfahrung im Kundenservice ist für unseren Pilot interessant. Wir würden dich gern zu einer kurzen Arbeitsprobe einladen und besprechen, wie du unsichere Antwortentwürfe prüfst.", "Your customer service experience is relevant to our pilot. We’d like to invite you to a short work sample and discuss how you review uncertain draft responses."],
  },
];

function readLocal(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeLocal(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // The current session still works when browser storage is unavailable.
  }
}

let language = readLocal("werkkompass-language") === "en" ? "en" : "de";
const translate = (pair) => pair[language === "en" ? 1 : 0];
const views = [...document.querySelectorAll("[data-view]")];
const navLinks = [...document.querySelectorAll("nav a")];
const languageButton = document.querySelector("#language");
const invitation = document.querySelector("#invitation");
const invitationStatus = document.querySelector("#invitation-status");
const message = document.querySelector("#invitation-message");
const sessionDrafts = new Map();
let selectedProfile;

const staticTexts = [...document.querySelectorAll("[data-en]")].map((element) => ({
  element,
  text: [element.textContent, element.dataset.en],
}));
const staticLabels = [...document.querySelectorAll("[data-en-label]")].map((element) => ({
  element,
  text: [element.getAttribute("aria-label"), element.dataset.enLabel],
}));

function renderCompany() {
  document.querySelector("#values").innerHTML = values.map(([title, description]) => `
    <article class="card value-card"><span class="value-mark" aria-hidden="true">✦</span><h3>${translate(title)}</h3><p>${translate(description)}</p></article>
  `).join("");

  const list = document.querySelector("#findings");
  const expanded = new Set([...list.querySelectorAll("[open]")].map((detail) => detail.dataset.finding));
  list.innerHTML = findings.map(([title, description, source, status], index) => `
    <details class="finding" data-finding="${index}" ${expanded.has(String(index)) ? "open" : ""}>
      <summary><span>${translate(title)}</span><span class="status ${status === 1 ? "good" : ""}">${translate(digitization[status])}</span></summary>
      <div class="finding-detail"><p>${translate(description)}</p><p class="small muted">${translate(["Quelle", "Source"])}: ${source}</p></div>
    </details>
  `).join("");
}

function fitScore(criteria) {
  return Math.round(100 * criteria.filter((item) => item.supported).length / criteria.length);
}

function comparisonItems(criteria, titles) {
  return criteria.map(({ text, supported }, index) => `
    <li><strong>${translate(titles[index])}</strong><span class="status ${supported ? "good" : ""}">${supported ? translate(["Belegt", "Supported"]) : translate(["Offen", "Open"])}</span><p>${translate(text)}</p></li>
  `).join("");
}

function renderProfiles() {
  const list = document.querySelector("#profiles");
  const expanded = new Set([...list.querySelectorAll("[open]")].map((detail) => detail.dataset.comparison));
  list.innerHTML = profiles.map((profile, index) => {
    const skillKey = index + "-skills";
    const cultureKey = index + "-culture";
    return `
      <article class="card profile">
        <div class="profile-heading">
          <span class="avatar ${profile.accent}" aria-hidden="true">${profile.initials}</span>
          <div><h3>${profile.name}</h3><p class="small muted">${translate(profile.role)}</p></div>
        </div>
        <div class="fit-grid">
          <div class="score"><span>${translate(["Fähigkeiten-Fit", "Skills fit"])}</span><strong>${fitScore(profile.skills)} %</strong></div>
          <div class="score culture-score"><span>Culture Fit</span><strong>${fitScore(profile.culture)} %</strong></div>
        </div>
        <p class="profile-skill">${translate(profile.summary)}</p>
        <details class="comparison" data-comparison="${skillKey}" ${expanded.has(skillKey) ? "open" : ""}><summary>${translate(["Fähigkeiten im Vergleich", "Compare skills"])}</summary><ul>${comparisonItems(profile.skills, skills)}</ul></details>
        <details class="comparison" data-comparison="${cultureKey}" ${expanded.has(cultureKey) ? "open" : ""}><summary>${translate(["Die fünf Leitwerte im Vergleich", "Compare the five principles"])}</summary><ul>${comparisonItems(profile.culture, values.map(([title]) => title))}</ul></details>
        <button class="button outline" type="button" data-invite="${index}">${translate(["Einladung vorbereiten", "Prepare invitation"])}</button>
      </article>
    `;
  }).join("");
}

function updateView(moveFocus = false) {
  const route = window.location.hash.slice(1);
  const activeId = views.some((view) => view.id === route) ? route : "start";
  for (const view of views) view.hidden = view.id !== activeId;
  for (const link of navLinks) {
    link.title = link.lastElementChild.textContent;
    if (link.hash === "#" + activeId) {
      link.setAttribute("aria-current", "page");
      document.querySelector("#breadcrumb").textContent = link.lastElementChild.textContent;
    } else {
      link.removeAttribute("aria-current");
    }
  }
  if (moveFocus) {
    document.querySelector("#main").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function renderLanguage() {
  document.documentElement.lang = language;
  for (const { element, text } of staticTexts) element.textContent = translate(text);
  for (const { element, text } of staticLabels) element.setAttribute("aria-label", translate(text));
  languageButton.setAttribute("aria-label", translate(["Auf Englisch wechseln", "Switch to German"]));
  document.querySelector("#active-language").textContent = language.toUpperCase();
  document.querySelector("#target-language").textContent = translate(["EN", "DE"]);
  renderCompany();
  renderProfiles();
  renderOperations();
  updateView();
}

initializeOperations();
renderLanguage();
languageButton.addEventListener("click", () => {
  language = translate(["en", "de"]);
  writeLocal("werkkompass-language", language);
  renderLanguage();
});

document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelector("#main").focus();
});

window.addEventListener("hashchange", () => {
  if (window.location.hash !== "#main") updateView(true);
});

const analysisButtons = document.querySelectorAll("[data-analysis]");
function setAnalysis(state) {
  document.querySelector("#analysis-ready").hidden = state !== "ready";
  document.querySelector("#analysis-empty").hidden = state !== "empty";
  for (const button of analysisButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.analysis === state));
  }
}

for (const button of analysisButtons) {
  button.addEventListener("click", () => setAnalysis(button.dataset.analysis));
}

document.querySelector("#load-files").addEventListener("click", () => {
  setAnalysis("ready");
  document.querySelector("#with-files").focus();
});

document.querySelector("#simulate-search").addEventListener("click", () => {
  document.querySelector("#search-result").hidden = false;
});

function invitationKey(index) {
  return "werkkompass-invitation-" + language + "-" + index;
}

document.querySelector("#profiles").addEventListener("click", (event) => {
  const button = event.target.closest("[data-invite]");
  if (!button) return;
  selectedProfile = Number(button.dataset.invite);
  const profile = profiles[selectedProfile];
  document.querySelector("#invitation-title").textContent =
    translate(["Einladung für ", "Invitation for "]) + profile.name;
  const key = invitationKey(selectedProfile);
  const greeting = translate(["Hallo ", "Hi "]) + profile.name.split(" ")[0] + ",";
  const closing = translate(["Viele Grüße", "Best regards"]) + "\nWerkstatt Nord";
  message.value = sessionDrafts.get(key) ?? readLocal(key) ?? [greeting, translate(profile.invite), closing].join("\n\n");
  invitationStatus.textContent = "";
  invitation.showModal();
});

document.querySelector("#close-invitation").addEventListener("click", () => invitation.close());
document.querySelector("#send-invitation").addEventListener("click", () => {
  if (!message.value.trim()) {
    invitationStatus.textContent = translate(["Bitte gib eine Nachricht ein.", "Please enter a message."]);
    message.focus();
    return;
  }
  const key = invitationKey(selectedProfile);
  sessionDrafts.set(key, message.value);
  writeLocal(key, message.value);
  invitationStatus.textContent = translate(["Entwurf gespeichert.", "Draft saved."]);
});
