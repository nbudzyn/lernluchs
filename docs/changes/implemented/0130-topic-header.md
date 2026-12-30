## GUI vereinfachen – Themenkopf

Als Lernender möchte ich oben nur „Lernluchs KI“ lesen und die Listenansicht direkt
neben „Themen“ und der kleinen Themenanzahl wechseln können.
Die Auswahl „Themen“ / „Kommt mir bekannt vor“ steht rechts, auch im Hochformat.
Die Zahl bleibt dynamisch. Auswahl, Treffer und dargestellte Ansicht müssen bei
Wechseln, Filtern und Größenänderungen übereinstimmen.
Betroffen sind App und Themen. Hilfe und Impressum bleiben vorerst erreichbar.

### Umfang und Abnahme

Nur den Kopf verdichten. Keine neue Navigation, Filterlogik, Persistenz oder
Abhängigkeiten. Die bestehenden Hilfsaktionen bis zum Umbau der Navigation
zugänglich halten. Die GUI-Vorschau für Desktop und Mobil liegt vor.
Risiken sind abgeschnittene Schalter und widersprüchliche aktive Zustände.
In Chromium auf Desktop und Mobil zwischen beiden Darstellungen wechseln,
filtern, Breite ändern und die Übereinstimmung von Auswahl und Liste prüfen.
Auch in Projekten bleibt der sichtbare App-Titel „Lernluchs KI“.
Der Titel beginnt am linken Designabstand. Themenliste und Hilfe nutzen
die gesamte Fensterbreite mit abgestimmten Außenabständen. Die dauerhafte
Prüfanleitung grenzt die beiden Modelltests von Suchexperimenten ab.

### Nachweise

- RED belegt durch den fehlenden exakten App-Titel im Komponententest und die
  Position des Umschalters unter dem Titel in beiden Chromium-Projekten.
- GREEN mit vier App-Tests und zehn responsiven Browserfällen. Die bisherige
  Auswahlsteuerung bleibt die einzige Quelle für Schaltzustand und Listentext.
- Einmaliges unabhängiges Review von App, Themen, Tests, Spec und Backlog ohne
  blockierende Befunde. Beide Empfehlungen übernommen. Der Browserfall prüft
  Trefferzahl und Auswahl über Breitenwechsel hinweg. Die Vorschaupflicht
  bleibt im Backlog für alle Folgestories erhalten.
- Explorativ in lokalem Playwright-Chromium bei 1280, 800, 390 und 320 Pixeln
  geprüft. Umschaltung und Filterung, leere Trefferliste und Rückkehr aus
  Projekten funktionierten ohne horizontalen Seitenüberlauf. Screenshots
  zeigen Titel, Zahl und Schalter bei allen vier Breiten nebeneinander.
- Dokumentationstest, Pfadprüfung und lokaler OSV-Scan grün. Eine fachliche
  Vertikale (Themen) neben App. Commitbereich erst nach Commit vorhanden.
- Der vollständige Check einschließlich Build bestand mit zwei Vitest-Workern.
  Die beiden gesonderten Modelltests bestanden mit 41 und 1 Fällen.
  Die [Prüfanleitung](../../quality/verification-strategy.md#lokale-ki-modelltests)
  enthält die getrennten Aufrufe.
- RED für die volle Breite bei 1920 Pixeln durch den alten Rand von 256 Pixeln.
  GREEN mit den zehn responsiven Fällen und anschließend der vollständigen Suite.
  Abschließende Sichtprüfung in Chromium bei 1518 und 390 Pixeln und explorative
  Bedienung von 320 bis 1920 Pixeln erfolgreich. Manuelle Abnahme und
  Commit-Freigabe erfolgt.

Der abschließende Chromium-Lauf mit vier Workern bestand mit 133 Fällen.
Ein ausschließlich mobiler Rückweg ist auf Desktop planmäßig übersprungen.
Die bisherigen Layoutannahmen in Alltagsanker- und Lernchecktests wurden
an den neuen Kopf angepasst. Zeitlimits blieben unverändert.
