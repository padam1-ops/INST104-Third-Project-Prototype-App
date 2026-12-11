# DigiTeamCompass (DTC)

Klickbarer Website-Prototyp für INST104 – *Third Project: You Are A Designer*. Northline Works ist ein fiktiver Handwerksbetrieb mit zehn Mitarbeitenden und 24 erfassten Abläufen in sechs Bereichen.

## Lokal öffnen

[index.html](index.html) direkt im Browser öffnen. Die Website benötigt weder Installation noch Build oder Backend. Der Erststart ist auf Englisch. **EN ⇄ DE** wechselt die Sprache, auch im Onboarding. Eine gespeicherte Sprachwahl hat Vorrang.

## Rundgang

- **Einrichtung.** Vier Schritte erfassen Firmennamen, Zweck und fünf Leitwerte, Prozesse und Mitarbeitende. Pro Schritt lassen sich eigene Eingaben oder Beispieldaten verwenden. Eigene Prozesse erscheinen in Eingabereihenfolge auch als Prozesskette. Unter **Company** lässt sich jeder Leitwert über seine Karte bearbeiten. Neben fünf vorgegebenen Themen lässt sich ein eigenes Vergleichsthema eintragen. Bei Beispielen ohne passendes Thema erscheint das als unverglichen.
- **Startseite.** Drei Karten zeigen den Digitalisierungsstand der Abläufe, digitale und KI-Kompetenz sowie die kulturelle Selbsteinschätzung des Teams. Bereichskarten filtern die Prozesslandkarte. **Team ansehen** öffnet das Organigramm. Die Übersicht listet in Arbeit befindliche Prozesse mit den beteiligten Personen und abgeschlossene Digitalisierungsentscheidungen mit Begründung.
- **Prozesse.** Nach Bereich und Status filtern oder drei verbundene Prozessketten öffnen. Klickbare Schritte führen zum jeweiligen Ablauf. Die Detailansicht zeigt Zuständigkeit, KI-Einsatz, Begründung oder nächsten Schritt.
- **Bewerbende.** Zwei offene Stellen mit jeweils drei Profilen. Kriterien decken Stellenanforderungen und digitale Fähigkeiten ab. Grundvoraussetzungen sind hervorgehoben. Der Wertevergleich stellt die eigenen Angaben der Bewerbenden dem Unternehmensprofil gegenüber. Im internen Kompetenzaufbau kann man Lernaufgaben und Workshops zuordnen.
- **People.** Übersicht, Personalakten und Organigramm sind getrennte Ansichten. Die Übersicht zeigt Austrittstermine und den Zeitbedarf für Übergaben. Personalakten öffnen sich über Verzeichnis oder Organigramm. Selbsteinschätzungen beantworten konkrete digitale und KI-bezogene Aufgaben mit Ja oder Nein. Entwicklung trennt geplante von vergangenen, erledigten und überfälligen Terminen.

## Kennzahlen und Status

| Kennzahl | Berechnung |
| --- | --- |
| Prozessdigitalisierung | Mittelwert der berücksichtigten Abläufe mit 0, 50 oder 100 Punkten für manuell, teildigital und digital. In Bearbeitung behält der Ablauf die Punkte seines aktuellen Stands. Wirtschaftlich derzeit unattraktive und physisch nicht digitalisierbare Schritte sind ausgenommen. |
| Digitalkompetenz und KI-Kompetenz | Separater Mittelwert aus vier Ja/Nein-Kriterien je Person. Bereits gespeicherte Werte aus der vorherigen Version werden bis zur nächsten Selbsteinschätzung übernommen. |
| Kultur im Team | Durchschnittlicher Anteil der zugeordneten Unternehmensleitwerte, die Mitarbeitende für sich auswählen. |
| Fähigkeiten-Fit | Anteil erfüllter Kriterien, je drei zur Stelle und zu digitalen Fähigkeiten. Fehlende Grundvoraussetzungen werden zusätzlich ausgewiesen. |
| Werteübereinstimmung | Durchschnitt aus ähnlich (100), teilweise ähnlich (50) und Unterschied (0) über die zugeordneten Themen. Die Übereinstimmung ist eine vorgegebene Einordnung der Beispielprofile. Eine freie Texteingabe löst keine automatische Inhaltsanalyse aus. |

Austritte bis ein Jahr im Voraus sind als dringend markiert, bis zwei Jahre als Übergabeplanung. Vergangene Austrittsdaten werden zur Prüfung markiert. Alter und Austritt fließen in keine Fit-Berechnung ein. Eingaben und Entwürfe bleiben lokal im Browser. Eigene Mitarbeitende beginnen ohne erfasste Digital- oder KI-Selbsteinschätzung. Der jeweilige Teamwert berücksichtigt vorhandene Angaben. Rollen und Anmeldungen werden im Prototyp nicht geprüft.

## Designentscheidungen aus INST104

| Prinzip | Wo es in der Oberfläche sichtbar ist |
| --- | --- |
| Information Scent und Mapping (Woche 7, *Information Behavior*; Norman) | **Team ansehen** führt zum Organigramm. Bereichskarten führen zu genau diesem Prozessbereich. Die Schritte einer Prozesskette öffnen die verknüpften Details. |
| Signifier und Affordance (Norman, Kap. 2 und 4; Wochen 1–3) | Zeilen und Prozessschritte haben sichtbare Öffnungszeichen. Der jeweilige Status erscheint als Text und Farbe. |
| Constraint und bewusste Friction (Norman, Kap. 4–5; Cox et al.; Woche 12) | Ein Thema kann nur einmal zugeordnet werden. Jeder Einrichtungsschritt bietet eine eigene Beispiel-Auswahl. Workshops brauchen Person, Thema und Termin. Eine kurze Bestätigung trennt „Überspringen“ und „Mit Beispieldaten fortfahren“. |
| Feedback und Flow (Wochen 1 und 6) | Speichern bestätigt die Änderung und aktualisiert Kennzahlen. Fehlt eine Grundvoraussetzung, steht der Hinweis direkt am Profil. |
| Information und Datenvisualisierung (Woche 8) | Die Startseite zeigt verdichtete Werte auf einer gemeinsamen Skala. Status, Begründung und Zuständigkeit stehen in den Details. |
| Design Justice und Bias (Costanza-Chock; Montalvo; Woche 13) | Mitarbeitende geben ihre Einschätzung selbst an. Der Wertevergleich legt die Zuordnung und die Zahl verglichener Leitwerte offen. Alter und Austritt bleiben in der Personalplanung. |

## Bezug zu John Strelecky

In *The Big Five for Life* verbindet Thomas Derale den Zweck eines Unternehmens damit, was Menschen persönlich verwirklichen möchten. DigiTeamCompass überträgt diese Idee auf frei formulierbare betriebliche Leitwerte und auf die Frage, inwiefern die eigenen Werte der Bewerbenden dazu passen.

- [The Big Five for Life – dtv](https://www.dtv.de/buch/the-big-five-for-life)
- [John Strelecky über Zweck und Big Five for Life](https://www.johnstrelecky.com/life-decisions/)
- [Interview mit John Strelecky über Führung und Recruiting](https://bffls.mabloo.com/artikel-von-john-strelecky-fuehren-und-leben-nach-big-five-for-life/)
