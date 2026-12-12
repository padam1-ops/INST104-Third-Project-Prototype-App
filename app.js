const values = [
  [["Verlässlich sein", "Keep commitments"], ["Wir machen realistische Zusagen und melden früh, wenn sich etwas ändert.", "We make realistic commitments and speak up early when plans change."]],
  [["Wissen teilen", "Share knowledge"], ["Wir geben Erfahrungen und Fehler weiter, damit das ganze Team daraus lernt.", "We share our experiences and mistakes so the whole team can learn."]],
  [["Eigenverantwortlich handeln", "Take responsibility"], ["Wir übernehmen Verantwortung und machen Unsicherheiten sichtbar.", "We take responsibility and make uncertainty visible."]],
  [["Neugierig bleiben", "Stay curious"], ["Wir probieren neue Arbeitsweisen aus und holen aktiv Rückmeldung ein.", "We try new ways of working and actively ask for feedback."]],
  [["Menschen im Blick behalten", "Keep people in mind"], ["Wir erklären Entscheidungen verständlich und prüfen KI-Entwürfe vor der Freigabe.", "We explain decisions clearly and review AI drafts before approving them."]],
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

let language = readLocal("werkkompass-language") === "de" ? "de" : "en";
const translate = (pair) => pair[language === "en" ? 1 : 0];
const views = [...document.querySelectorAll("[data-view]")];
const navLinks = [...document.querySelectorAll(".sidebar nav a")];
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
  renderCulture();
  const list = document.querySelector("#findings");
  const expanded = new Set([...list.querySelectorAll("[open]")].map((detail) => detail.dataset.finding));
  list.innerHTML = findings.map(([title, description, source, status], index) => `
    <details class="finding" data-finding="${index}" ${expanded.has(String(index)) ? "open" : ""}>
      <summary><span>${translate(title)}</span><span class="status ${status === 1 ? "good" : ""}">${translate(digitization[status])}</span></summary>
      <div class="finding-detail"><p>${translate(description)}</p><p class="small muted">${translate(["Quelle", "Source"])}: ${source}</p></div>
    </details>
  `).join("");
}

const sectionRoutes = new Map([
  ["values-title", "unternehmen"],
  ["process-ideas-title", "prozesse"],
]);

function updateView(moveFocus = false) {
  const route = window.location.hash.slice(1);
  const peopleRoutes = { mitarbeitende: "overview", personalakten: "directory", organisation: "org" };
  const peopleView = peopleRoutes[route];
  const sectionView = sectionRoutes.get(route);
  const activeId = sectionView ?? (peopleView ? "mitarbeitende" : views.some((view) => view.id === route) ? route : "start");
  if (peopleView) teamMode(peopleView);
  for (const view of views) view.hidden = view.id !== activeId;
  for (const link of navLinks) {
    link.title = link.lastElementChild.textContent;
    if (link.hash === "#" + activeId) {
      link.setAttribute("aria-current", "page");
      const subpage = peopleView && peopleView !== "overview" ? document.querySelector(".section-nav [aria-current]") : null;
      document.querySelector("#breadcrumb").textContent = link.lastElementChild.textContent + (subpage ? " / " + subpage.textContent : "");
    } else {
      link.removeAttribute("aria-current");
    }
  }
  if (moveFocus) {
    if (sectionView) get(route).focus();
    else {
      document.querySelector("#main").focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }
  if (activeId === "prozesse") revealRequestedProcess();
}

function renderLanguage() {
  document.documentElement.lang = language;
  get("employee-perspective").placeholder = translate(["Was klappt gut? Wobei brauchst du Unterstützung?", "What is going well? Where would support help?"]);
  get("progress-note").placeholder = translate(["Zum Beispiel Antwortentwürfe in einem Workshop getestet.", "For example, tested response drafts in a workshop."]);
  for (const { element, text } of staticTexts) element.textContent = translate(text);
  for (const { element, text } of staticLabels) element.setAttribute("aria-label", translate(text));
  languageButton.setAttribute("aria-label", translate(["Auf Englisch wechseln", "Switch to German"]));
  document.querySelector("#active-language").textContent = language.toUpperCase();
  document.querySelector("#target-language").textContent = translate(["EN", "DE"]);
  renderCompany();
  renderProfiles();
  renderOperations();
  renderGuideline();
  updateView();
}

initializeCulture();
initializeHiring();
initializeOperations();
initializeWorkspaceTools();
initializeRecruitingTools();
initializeGuideline();
renderLanguage();
if (sectionRoutes.has(location.hash.slice(1))) updateView(true);
if (!workspaceProfile) openCultureSetup();

function switchLanguage() {
  language = translate(["en", "de"]);
  writeLocal("werkkompass-language", language);
  renderLanguage();
}

languageButton.addEventListener("click", switchLanguage);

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

function invitationKey(index) {
  return "werkkompass-invitation-" + language + "-" + index;
}

document.querySelector("#profiles").addEventListener("click", (event) => {
  const button = event.target.closest("[data-invite]");
  if (!button) return;
  selectedProfile = button.dataset.invite;
  const profile = allApplications().find((item) => item.id === selectedProfile);
  document.querySelector("#invitation-title").textContent =
    translate(["Einladung für ", "Invitation for "]) + profile.name;
  const key = invitationKey(profile.id);
  const previousDraft = profile.id === "lea" ? readLocal(invitationKey(0)) : profile.id === "sam" ? readLocal(invitationKey(1)) : null;
  const greeting = translate(["Hallo ", "Hi "]) + profile.name.split(" ")[0] + ",";
  const closing = translate(["Viele Grüße", "Best regards"]) + "\n" + companyName();
  const role = allOpenings().find((opening) => opening.id === profile.role);
  const inviteText = translate(["Wir würden dich gern zu einem Gespräch über die ausgeschriebene Stelle einladen: ", "We’d like to invite you to discuss the opening for "]) + cultureText(role.title) + ".";
  message.value = sessionDrafts.get(key) ?? readLocal(key) ?? previousDraft ?? [greeting, inviteText, closing].join("\n\n");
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
