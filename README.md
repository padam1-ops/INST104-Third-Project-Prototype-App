# DigiTeamCompass (DTC)

Klickbarer Website-Prototyp für INST104 – *Third Project: You Are A Designer*. Northline Works ist ein fiktiver Handwerksbetrieb mit zehn Mitarbeitenden und 24 erfassten Abläufen in sechs Bereichen.

## Lokal öffnen

[index.html](index.html) direkt im Browser öffnen. Die Website benötigt weder Installation noch Build oder Backend. Der Erststart ist auf Englisch. **EN ⇄ DE** wechselt die Sprache, auch im Onboarding. Eine gespeicherte Sprachwahl hat Vorrang.

## Rundgang

- **Einrichtung.** Fünf Schritte erfassen Firmennamen, Zweck und fünf Leitwerte, den Digitalisierungsstand, Prozesse und Mitarbeitende. Pro Schritt lassen sich eigene Eingaben oder Beispieldaten verwenden. Eigene Prozesse erscheinen in Eingabereihenfolge auch als Prozesskette. Unter **Company** lässt sich jeder Leitwert über seine Karte bearbeiten. Neben fünf vorgegebenen Themen lässt sich ein eigenes Vergleichsthema eintragen. Bei Beispielen ohne passendes Thema erscheint das als unverglichen.
- **Startseite.** Oben steht eine konkrete nächste Aufgabe. Darunter folgen vier kompakte Kennzahlen und eine Übersicht laufender Prozesse, Workshops und jüngster Kompetenzfortschritte. Bereichswerte und abgeschlossene Digitalisierungsentscheidungen lassen sich bei Bedarf aufklappen.
- **Guideline.** Die Checkliste führt in sieben Schritten von Zweck und Digitalisierungsstand zur Überprüfung der Ergebnisse. **Home** zeigt die Zahl abgehakter Schritte und verlinkt den nächsten offenen Schritt. Der Verbesserungshinweis nutzt den erfassten Digitalisierungsstand. Bestätigte Schritte werden lokal gespeichert und haben eine eigene Fortschrittsanzeige.
- **Company.** Firmenname, Zweck und Leitwerte bleiben bearbeitbar. Schon bei der Eingabe zeigt ein Beispiel, wie Leitwerte im Arbeitsalltag, in der Selbsteinschätzung und für Auswahlgespräche genutzt werden.
- **Digital Foundations.** Eine Unterseite von **Company** neben **Processes**. Der gleiche Stand wird im Onboarding vor den Prozessen erfasst. Neun Einschätzungen beschreiben unter anderem Papierarbeit, lokale oder gemeinsame Dateiablage, Teams oder ähnliche Werkzeuge, KI-Nutzung und Automatisierung. Unbekannte Bereiche können offen bleiben.
- **Prozesse.** Die Karte lässt sich filtern und zeigt verknüpfte Abläufe. Prozessname, Bereich, Digitalisierungsstand und Begründung lassen sich nachträglich ändern. Teamideen können aus einer Personalakte oder der Prozessansicht vorgeschlagen und in die Karte übernommen werden. Initiative und Verantwortung werden getrennt gezeigt.
- **Bewerbende.** Eigene Stellen mit beruflichen und digitalen Anforderungen, Muss-Kriterien und erwarteten Werten anlegen. Bewerbungen manuell erfassen und bearbeiten oder pro eigener Stelle zwei gekennzeichnete Beispielprofile laden. Stellen können lokal bearbeitet werden. Es werden keine Anzeigen veröffentlicht oder Profile von Plattformen geladen.
- **People.** Übersicht, Personalakten und Organigramm sind getrennt. Name, Rolle, Bereich und optionale Geburts- und Austrittsdaten bleiben bearbeitbar. Die Selbsteinschätzung enthält konkrete Aufgabenbeispiele, Ja, Nein und „Nicht eingeschätzt“ sowie ein optionales Feld für die Sicht der Person. Unter **Progress** zeigt die Personalakte den Verlauf für Digital-, KI- und Werte-Selbsteinschätzung, konkrete Änderungen, eigene Kurznotizen und zuletzt abgeschlossene Lernaktivitäten. Unter **Development** lassen sich Workshops als laufend oder abgeschlossen markieren.

## Kennzahlen und Status

| Kennzahl | Berechnung |
| --- | --- |
| Digitale Grundlagen | Mittelwert der erfassten Bereiche mit 0, 50 oder 100 Punkten pro Stufe. Offene Angaben zählen nicht mit. Die App zeigt daneben, wie viele der neun Bereiche erfasst sind. |
| Prozessdigitalisierung | Mittelwert der berücksichtigten Abläufe mit 0, 50 oder 100 Punkten für manuell, teildigital und digital. In Bearbeitung behält der Ablauf die Punkte seines aktuellen Stands. Wirtschaftlich derzeit unattraktive und physisch nicht digitalisierbare Schritte sind ausgenommen. |
| Digitalkompetenz und KI-Kompetenz | Anteil der mit Ja beantworteten Aufgaben an den jeweils beantworteten Aufgaben, getrennt nach Digital und KI. Offene Felder bleiben offen und eine Antwortquote zeigt den Umfang. Bereits gespeicherte Werte werden übernommen. |
| Kultur im Team | Durchschnittlicher Anteil der zugeordneten Unternehmensleitwerte, die Mitarbeitende für sich auswählen. |
| Fähigkeiten-Fit | Anteil erfüllter Kriterien aus den beruflichen und digitalen Anforderungen der ausgewählten Stelle. Unbekannte Kriterien bleiben sichtbar. Fehlende Grundvoraussetzungen werden zusätzlich ausgewiesen. |
| Werteübereinstimmung | Durchschnitt aus ähnlich (100), teilweise ähnlich (50) und Unterschied (0) über die zugeordneten Themen. Die Übereinstimmung ist eine vorgegebene Einordnung der Beispielprofile. Eine freie Texteingabe löst keine automatische Inhaltsanalyse aus. |

Austritte bis ein Jahr im Voraus sind als dringend markiert, bis zwei Jahre als Übergabeplanung. Vergangene Austrittsdaten werden zur Prüfung markiert. Alter und Austritt fließen in keine Fit-Berechnung ein. Eingaben, Bewerbungen, Workshops und Vorschläge bleiben lokal im Browser. Die Auswahl der Person als Initiator ist Teil des Prototyps und bildet keine getrennten Nutzerkonten ab. Eigene Mitarbeitende beginnen ohne erfasste Digital- oder KI-Selbsteinschätzung. Der jeweilige Teamwert berücksichtigt vorhandene Angaben. Rollen und Anmeldungen werden im Prototyp nicht geprüft.

## Designentscheidungen aus INST104

| Prinzip | Wo es in der Oberfläche sichtbar ist |
| --- | --- |
| Information Scent und Mapping (Woche 7, *Information Behavior*; Norman) | **Organigramm ansehen** nennt das Ziel direkt. Verweise im Leitfaden öffnen die Leitwerte oder Prozessideen am passenden Abschnitt. Bereichskarten führen zu genau diesem Prozessbereich. Die Schritte einer Prozesskette öffnen die verknüpften Details. |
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
