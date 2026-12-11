const values = [
  ["Verlässlich sein", "Wir machen realistische Zusagen und melden früh, wenn sich etwas ändert."],
  ["Wissen teilen", "Wir geben Erfahrungen und Fehler weiter, damit das ganze Team daraus lernt."],
  ["Eigenverantwortlich handeln", "Wir übernehmen Verantwortung und machen Unsicherheiten sichtbar."],
  ["Neugierig bleiben", "Wir probieren neue Arbeitsweisen aus und holen aktiv Rückmeldung ein."],
  ["Menschen im Blick behalten", "Wir erklären Entscheidungen verständlich und prüfen KI-Entwürfe vor der Freigabe."],
];

const findings = [
  ["Anfragen vorsortieren", "E-Mails werden manuell gelesen und zugeteilt. Der KI-Pilot soll diese Vorarbeit erleichtern.", "Anfragenübersicht.xlsx", "Teilweise digital"],
  ["Antwortvorlagen bündeln", "Vorlagen liegen in einzelnen Postfächern. Das Team braucht einen gemeinsamen Ordner.", "Prozesshandbuch.pdf", "Teilweise digital"],
  ["Terminplanung beibehalten", "Die Disposition nutzt bereits einen gemeinsamen digitalen Kalender.", "Prozesshandbuch.pdf", "Digital"],
  ["Wissen dokumentieren", "Erfahrungen zu Sonderfällen werden meist mündlich weitergegeben.", "Teamübersicht.docx", "Überwiegend manuell"],
  ["Prüfung von KI-Ausgaben aufbauen", "Im Team ist bisher keine systematische Prüfung von KI-Entwürfen dokumentiert.", "Teamübersicht.docx", "Kompetenzlücke"],
];

const profiles = [
  {
    name: "Lea Berger",
    initials: "LB",
    role: "Prozessassistenz",
    accent: "",
    skill: "Prüfung von KI-Entwürfen belegt",
    evidence: "Hat in der Arbeitsprobe falsche Zusagen erkannt und die Fehler dokumentiert. Die Abläufe eines Handwerksbetriebs lernt sie in der Einarbeitung.",
    culture: [
      "Hat bei Verzögerungen früh informiert und einen Ersatztermin vereinbart.",
      "Hat Testfälle und Fehlerbeispiele für das Team dokumentiert.",
      "Hat unklare Antworten markiert und zur Freigabe vorgelegt.",
      "Wie holt Lea Rückmeldung ein, wenn sie einen neuen Ablauf erprobt?",
      "Hat eine technische Fehlermeldung in verständliche Kundensprache übersetzt.",
    ],
    open: [3],
    invite: "Deine Arbeitsprobe zur Prüfung von KI-Antworten passt gut zu unserem Pilot. Wir würden gern besprechen, wie du neue Abläufe testest und welches Feedback dir dabei hilft.",
  },
  {
    name: "Sam Keller",
    initials: "SK",
    role: "Kundenservice",
    accent: "peach",
    skill: "Prüfung von KI-Entwürfen offen",
    evidence: "Bringt Erfahrung im Kundenservice und mit digitalen Abläufen mit. Eine kurze Arbeitsprobe könnte zeigen, wie Sam KI-Ausgaben prüft.",
    culture: [
      "Hat Kundinnen und Kunden über Lieferverzögerungen informiert.",
      "Wie hält Sam Sonderfälle für Kolleginnen und Kollegen fest?",
      "Wann würde Sam eine unsichere KI-Antwort zur Freigabe weitergeben?",
      "Hat einen neuen Ablauf getestet und Rückmeldung aus dem Team eingearbeitet.",
      "Hat Kundinnen und Kunden den nächsten Schritt in einfachen Worten erklärt.",
    ],
    open: [1, 2],
    invite: "Deine Erfahrung im Kundenservice ist für unseren Pilot interessant. Wir würden dich gern zu einer kurzen Arbeitsprobe einladen und besprechen, wie du unsichere Antwortentwürfe prüfst.",
  },
];

const valuesContainer = document.querySelector("#values");
valuesContainer.innerHTML = values.map(([title, description]) => `
  <article class="card value-card"><span class="value-mark" aria-hidden="true">✦</span><h3>${title}</h3><p>${description}</p></article>
`).join("");

document.querySelector("#findings").innerHTML = findings.map(([title, description, source, status]) => `
  <details class="finding">
    <summary><span>${title}</span><span class="status ${status === "Digital" ? "good" : ""}">${status}</span></summary>
    <div class="finding-detail"><p>${description}</p><p class="small muted">Beispielquelle: ${source}</p></div>
  </details>
`).join("");

document.querySelector("#profiles").innerHTML = profiles.map((profile, index) => {
  const percent = 100 * (values.length - profile.open.length) / values.length;
  const evidence = values.map(([title], valueIndex) => `
    <li><strong>${title}</strong><span class="status ${profile.open.includes(valueIndex) ? "" : "good"}">${profile.open.includes(valueIndex) ? "Offen" : "Beispiel"}</span><p>${profile.culture[valueIndex]}</p></li>
  `).join("");
  return `
    <article class="card profile">
      <div class="profile-heading">
        <span class="avatar ${profile.accent}">${profile.initials}</span>
        <div><h3>${profile.name}</h3><p class="small muted">${profile.role}</p></div>
        <div class="score"><strong>${percent} %</strong><span>Culture Fit · Demo</span></div>
      </div>
      <div class="profile-skill"><strong>${profile.skill}</strong><p>${profile.evidence}</p></div>
      <details class="culture"><summary>Die fünf Leitwerte im Vergleich</summary><ul>${evidence}</ul></details>
      <button class="button outline" type="button" data-invite="${index}">Einladung vorbereiten</button>
    </article>
  `;
}).join("");

function updateView(moveFocus) {
  const activeId = window.location.hash === "#bewerbende" ? "bewerbende" : "unternehmen";
  for (const section of document.querySelectorAll("[data-view]")) {
    section.hidden = section.id !== activeId;
  }
  for (const link of document.querySelectorAll("nav a")) {
    if (link.hash === "#" + activeId) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
  if (moveFocus) {
    document.querySelector("#main").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

updateView(false);
window.addEventListener("hashchange", () => updateView(window.location.hash !== "#main"));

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

const invitation = document.querySelector("#invitation");
const invitationStatus = document.querySelector("#invitation-status");
const sendInvitation = document.querySelector("#send-invitation");
const message = document.querySelector("#invitation-message");

for (const button of document.querySelectorAll("[data-invite]")) {
  button.addEventListener("click", () => {
    const profile = profiles[Number(button.dataset.invite)];
    document.querySelector("#invitation-title").textContent = "Einladung für " + profile.name;
    message.value = "Hallo " + profile.name.split(" ")[0] + ",\n\n" + profile.invite + "\n\nViele Grüße\nWerkstatt Nord";
    invitationStatus.textContent = "";
    sendInvitation.disabled = false;
    invitation.showModal();
  });
}

document.querySelector("#close-invitation").addEventListener("click", () => invitation.close());
sendInvitation.addEventListener("click", () => {
  if (!message.value.trim()) {
    invitationStatus.textContent = "Bitte gib eine Nachricht ein.";
    message.focus();
    return;
  }
  sendInvitation.disabled = true;
  invitationStatus.textContent = "Versand in der Demo simuliert.";
});
