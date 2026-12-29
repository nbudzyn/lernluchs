## Projektumsetzungen für Lernstand und Architektur-Abenteuer berücksichtigen

Als Lernender möchte ich meine Projektanwendungen als erreicht sehen und
dadurch passende Entscheidungen im Abenteuer freischalten. Voraussetzung ist
die öffentliche Übersicht der umsetzenden Projekte aus der Projektplanung.
Jetzt fließen diese Umsetzungen auch in den erreichten Stand ein. Die
Schwerpunktzuordnung und der Themenfilter bleiben unabhängig vom Lernstand.

### Schreibrechte und Datenfluss

Nur **Lernstand und Themen** ändern. Jede Zeile benennt den einzigen Schreiber.

| Gegenstand | Zuständigkeit | Lesezugriff und Grenze |
| --- | --- | --- |
| Teilthema, Praxisziel, Schwerpunkt, Anker und Rang | Themen, redaktionell | Zur Laufzeit nur lesbar. Projekte referenziert Themen-ID und Teilthemen-ID. |
| Pauschaler Haken „Angewendet“ | Lernstand | Themen meldet die Benutzeraktion über App. Nur Lernstand ändert seine manuelle Markierung. |
| Projekt, „Vorgesehen“ und „Umgesetzt“ | Projekte | Nur dort bearbeiten oder löschen. Themen darf zum Projekt navigieren. |
| „Erreicht“ | Lernstand berechnet den Wert bei jeder Änderung | Reiner Lesewert ohne eigenen Speicher oder Schreibbefehl. |
| Festgelegte Entscheidungen | Architektur-Abenteuer | Nur das Abenteuer schreibt seinen Verlauf. |

App verbindet ausschließlich öffentliche Eingaben und Rückmeldungen. Projekte
liefert die Übersicht der Umsetzungen. Lernstand bekommt davon nur die umgesetzten
Zielreferenzen, keine Projektnamen. Er vereinigt sie ohne Duplikate mit den
manuellen Markierungen. Lernstand weist Änderungsversuche für projektbedingt
gesperrte Haken auch bei veralteter Anzeige zurück. Die manuellen Markierungen
bleiben separat lesbar für die bestehende Projektauswahl.

Themen erhält den erreichten Stand und die zugehörigen Projektverweise zur
Anzeige. Das Abenteuer erhält den erreichten Stand über seinen bestehenden
Eingang. Keine Vertikale importiert eine andere, liest deren Speicher oder
schreibt bei ihr mit. App und Shared berechnen keine Fachregeln. Insbesondere
löst das Löschen eines Projekts keinen Schreibvorgang im Lernstand aus.

### Verhalten

- Ein Praxisziel ist erreicht, wenn der manuelle Haken gesetzt ist oder mindestens
  ein Projekt „Umgesetzt“ trägt. „Vorgesehen“ allein hat keine Wirkung auf
  Themendetails, Listensymbol, Lerncheck oder Abenteuer.
- Bei Umsetzung ist der Haken in den Themendetails gesetzt und gesperrt.
  Direkt dabei steht z. B. „Umgesetzt in Nordkai, Werkstatt und 2 weiteren“.
  Die zwei jüngsten Projekte nach derselben Sortierung wie im Tab verlinken,
  weitere aufklappbar machen. Der Hinweis erklärt, dass sich die Umsetzung
  im jeweiligen Projekt zurücknehmen lässt. Die bestehende Verweiszeile und
  der einmalige Hinweis je Thema aus Teil 1 bleiben erhalten.
- Die manuelle Markierung bleibt unverändert gespeichert. Nach Rücknahme oder
  Löschen des letzten beitragenden Projekts ist der frühere manuelle Stand
  wieder sichtbar und editierbar. Der Themenanteil zählt jedes aktuelle Ziel einmal.
- Im Architektur-Abenteuer genügt weiterhin ein erreichtes Praxisziel oder
  ein gelerntes Thema. Noch offene Entscheidungen reagieren auf Änderungen.
  Bereits getroffene Entscheidungen und der Verlauf bleiben erhalten.

### Abnahme am Beispiel

1. Zwei Projekte anlegen. Im ersten ein Kernziel vorsehen, über die Suche
   wiederfinden und zum Thema und zurück wechseln. Erwartet wird ein offenes
   Ziel. Bei zuvor offenem Ziel und ungelerntem Thema bleibt die Wahl gesperrt.
2. Im ersten Projekt umsetzen, im zweiten dasselbe Ziel spontan umsetzen.
   Nach Neuladen zeigen beide Projekte je eine Umsetzung, die Themendetails
   beide Namen am Ziel mit unverändertem Schwerpunktsymbol, die Themenliste
   einen Beitrag und das Abenteuer die verfügbare Wahl.
3. Im ersten Projekt „Umgesetzt“ zurücknehmen. Dort ist das Ziel wieder offen,
   im Thema bleibt es gesperrt abgehakt. Zweites Projekt löschen. Jetzt ist
   das Ziel wieder frei editierbar und die noch ungetroffene Wahl wieder gesperrt.
4. Mit vorher manuell erreichtem Ziel bleibt der Haken nach dem Löschen gesetzt.
   Mit gelerntem Thema bleibt die Wahl auch ohne Haken verfügbar. Eine bereits
   getroffene Wahl bleibt in allen Fällen bestehen.
5. Bei drei Umsetzungen die zwei jüngsten Projekte und den weiteren Verweis
   prüfen. Auf Speichergrenzen prüfen, indem eine Projektänderung ausschließlich
   den Projektspeicher und eine manuelle Änderung nur den Lernstand verändert.

### GUI
Die GUI soll die professionelle Designsprache von Lernluchs konsequent fortführen. Besonderen Wert lege ich auf visuelle Konsistenz, klare Informationshierarchie, ausgewogene Proportionen, typografische Präzision, harmonisches Spacing und eine durchgängige Ikonografie. Die Oberfläche soll hochwertig, intuitiv bedienbar und platzsparend sein. Desktop- und Mobilansicht sollen wie aus einem Guss wirken.

Nach dem Vergleich dreier unabhängiger High-Fidelity-Mockups wurde Entwurf A
freigegeben. In diesem Teil kommt der automatisch gesetzte, gesperrte Haken hinzu.

### Ziel und Umfang

Lernstand und Themen zeigen Projektfortschritt einschließlich des Anteils und
der Abenteuerfreigabe. App verbindet die vorhandenen Verträge. Projektplanung,
Abenteuer, redaktionelle Daten und lokale Speicherformate bleiben unverändert.

### Entscheidungen und Risiken

Lernstand führt die ID-Paare nur im Arbeitsspeicher zusammen. Ein alter
Änderungsbefehl muss die aktuell wirksame Sperre beachten. Bei mehreren
Beiträgen darf erst der letzte Wegfall den manuellen Stand freigeben.
Themen nutzt die vorhandenen Projektverweise für die gesperrte Darstellung.

### Abnahme und Nachweise

- RED im Lernstand: Ein Projektziel fehlte im erreichten Stand. Ein vor der
  Umsetzung erhaltener Rückruf konnte weiterhin in beide Richtungen schreiben.
  GREEN mit der Vereinigung nach ID-Paar und Prüfung der aktuellen Sperren vor
  jedem Speicherzugriff im Änderungsbefehl. Alle fünf Hook-Tests bestanden.
- RED in App: Haken, Sperre und Anteil fehlten trotz dreier Umsetzungen.
  GREEN mit dem getrennten Anschluss manueller und erreichter Ziele und
  gesperrtem Eingabefeld. Vier App-Tests bestanden, einschließlich der
  Reihenfolge und der aufklappbaren Verweise bei gleichnamigen Projekten.
- RED im Browser: Der Haken blieb editierbar, die offene Abenteuerwahl
  trotz Umsetzung gesperrt. GREEN in Chromium auf Desktop und Mobilgeräten
  mit vier bestandenen Fällen in `e2e/app/projects.spec.ts`. Die lokale Suche,
  Wechsel zwischen Projekt und Thema, Neuladen und Rücknahme erhielten die
  manuelle Markierung. Im Lagerabenteuer blieb die Wahl bei reiner Planung
  gesperrt. Nach zwei Umsetzungen und einer Rücknahme war sie verfügbar,
  nach Löschen des letzten Beitrags gesperrt. Eine nach erneuter Umsetzung
  getroffene Entscheidung blieb beim Löschen des Projekts erhalten.
- Designkorrektur gemäß Entwurf A nach dem Review: RED für das fehlende
  Schloss am gesperrten Ziel, GREEN mit einem kleinen beschrifteten SVG
  links vor der Projektzeile. Alle vier App- und vier Chromium-Fälle nach
  der Korrektur erneut bestanden.

### Review

Ein unabhängiges Review des Story-Diffs einschließlich Verträgen, Tests,
Stilen und Dokumentation anhand der 24 Code Smells fand keine Blocker.
Den Hinweis auf einen unklaren Namen im Browserablauf übernommen:
`setLagerImplemented` benennt Projekt und gezielte Änderung eindeutig.
Die Abnahmebeispiele mit mehreren Projekten, Neuladen und manueller
Markierung sind in Teilabläufen automatisiert.

### Abschlussprüfungen

Dokumentationstest und vollständiger `check` mit 414 Unit- und Komponententests,
47 Inhaltsprüfungen, Architektur und Produktionsbuild bestanden. 42 echte
KI-Modelltests bestanden. Chromium auf Desktop und Mobilgeräten mit 131
bestandenen Fällen und einem übersprungenen Fall. Der OSV-Nachweis für
253 Pakete gilt bei unveränderter Lockdatei weiter.
Der abschließende Hinweis „Häkchen für im Projekt umgesetzt“ ist im
Produktionsbuild geprüft. Nach der Textkorrektur blieben `check` und
die Browserprüfung grün. Manuelle Abnahme und Commit-Freigabe erfolgt.
