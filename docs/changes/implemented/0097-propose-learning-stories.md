## Stories vorschlagen
Fachliches Ziel der Anwendung (Mehrwert für den Lernenden) ermitteln und verbalisieren.

Dann konkret auf der Basis des Ziels / der Ziele 20 bis 30 neue Stories für das Backlog schreiben
- Denke auch an Lernende, die lieber hören als lesen oder die nur begrenzt Zeit haben und trotzdem aktuell bleiben möchten

Keine unnatürlichen Trennungen - Splitting können wir später machen

Formulierung:
- Knapp, klar, praxisnah, vom Ergebnis her gedacht
- Anfangssatz nennt den wesentlichen Inhalt der Story und den Gewinn für den Lernenden
- Separat notwendige Randbedingungen nennen, wenn sie über die bisherige Anwendung hinausgehen
- Separat Qualitätsanforderungen für eine gute ARchitektur nennen

Stories priorisiert:
- nach zwingend-sachlogischer Umsetzungsreihenfolge
- dann diejenigen zuerst, die wenige Anforderungen haben, die über die bisherige Anwendung hinausgehen
- dann nach Gewinn für den Lernenden

## Ziel und Umfang

Aus dem bestehenden Produkt und den heutigen Lernsituationen ein fachliches Ziel
ableiten, im Produktstand festhalten und 20 bis 30 eigenständige Produktstories
in das Backlog aufnehmen. Die Vorschläge berücksichtigen Menschen, die lieber
hören, und Menschen, die wenig Zeit haben und fachlich aktuell bleiben wollen.
Die Änderung umfasst ausschließlich Dokumentation und betrifft keine Vertikale
im Produktcode.

## Entscheidungen und Risiken

- Bestehende Stories auf Überschneidungen prüfen und ihre relative Reihenfolge
  erhalten. Neue Vorschläge am Ende als priorisierte Folge aufnehmen. Wenn eine
  bestehende Story Voraussetzung ist, ausdrücklich darauf verweisen.
- Reihenfolge innerhalb der Vorschläge: fachliche Voraussetzungen zuerst, dann
  kleinere Erweiterungen des heutigen Stands, bei vergleichbarem Aufwand der
  größere unmittelbare Lernnutzen. Die Reihenfolge ist eine fachliche Empfehlung
  für das Refinement.
- Jede Story beginnt mit einem erkennbaren Lernergebnis. Neue Randbedingungen
  und Anforderungen an Architektur und Datenbesitz stehen in eigenen Absätzen.
  Redaktionelle Grundlagen werden mit dem erlebbaren Ergebnis beschrieben.

## Abnahme und Nachweise

- Produktziel auf KI-unterstützte Java-/Webentwicklung und den bestehenden
  Lernablauf zurückführen.
- Anzahl, Eindeutigkeit, Anschluss an den Bestand, Abhängigkeiten, Reihenfolge
  und vollständige Formulierung der neuen Stories prüfen.
- Dokumentationstests und manuelle Dokumentenabnahme. RED/GREEN,
  Subagentenreview und Browserprüfung entfallen für diese Dokumentations-Story.

## Umsetzung und Prüfergebnisse

- Das [fachliche Ziel](../../product/vision-and-scope.md#fachliches-ziel)
  verbindet konkrete Arbeitssituationen, quellengebundene Entscheidungen,
  Lernchecks und Transfer ins eigene Projekt.
- Das [Backlog](../../product/story-backlog.md#das-ergebnis-eines-themas-vor-dem-einstieg-erkennen)
  enthält 24 priorisierte Vorschläge. Hörzeit und Zeitbudget, Fortsetzen und
  Kapitel, Transkript, fachliche Aktualität und Offline-Hören sind als
  eigenständig nutzbare Ergebnisse beschrieben. Bestehende Einträge bleiben
  in derselben Reihenfolge.
- Inhaltlicher Abgleich mit Produktstand, Vertikalverträgen und Backlog
  durchgeführt. Strukturprüfung grün: 24 neue eindeutige Titel mit Einstieg,
  Randbedingungen und Architektur, 5 gültige Verweise auf vorausgehende
  Stories, ursprünglicher Auftrag wortgetreu übernommen (0,12 s, Exitcode 0).
- `npm run --silent test:docs` unter Node 24.22.1 grün
  (1 Test bestanden, 2,77 s, Exitcode 0).
- Manuelle Dokumentenabnahme erfolgt.
