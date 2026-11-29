## Primär- oder Sekundarquellen manuell als "gehört" oder "gelesen" markieren
Der Lernende kann die Primär- oder Sekundarquellen manuell als "gehört", "gesehen" oder "gelesen" markieren.
Er kann die Markierung auch wieder zurücksetzen.
- Die Markierung wird nicht automatisch gesetzt.
- Gespeichert in derselben Technologie wie auch das "gerlernt"-Flag bei Themen.
- Die Markierung ist vom "gelernt"-Flag unabhängig.
- Idee (durchdenken!):
  - Es gibt nur ein Flag (intern: "konsummiert"? - gibt es ein treffenderes Wort?)
  - Der Medientyp (Podcast, YouTube-Video, sonstige Webseite) entscheidet, wie das Flag dargestellt wird: "gehört", "gesehen", "gelesen", ...

Darstellung passend zur professionellen Design-Sprache der Anwendungen - gern 3 unterschiedliche Entwürfe (Subagenten!)
- Für kleine und große Bildschirme!

Sicherstellen (Test), dass eine später entfernte Quelle nicht zu einem Fehler führt, wenn sie lokal als "konsummiert" gespeichert ist.

Glossar prüfen, ggf. ergänzen (konsummiert, Medientyp, ...)

## Ziel und Entscheidungen

Quellen manuell markieren und zurücksetzen, ohne den Themenlernstand zu verändern.
Betroffene Vertikalen: `topics` (Anzeige) und `learning-state` (lokale Persistenz);
App verbindet beide über öffentliche Verträge. Keine neuen Abhängigkeiten.

Ein Flag `completed` pro exakter Quellen-URL; dieselbe Quelle teilt ihren Status
über Themen hinweg. Die vorhandenen expliziten Medientypen bestimmen Gelesen,
Gehört oder Gesehen, unabhängig von Domain oder Quellenursprung.
Speicherung in eigenem versionierten localStorage-Eintrag
`lernluchs.source-completion.v1` mit `version: 1` und `completedSourceUrls`.
Keine automatische Markierung beim Öffnen. Entfernte URLs bleiben harmlos im
lokalen Bestand und werden nicht als Quellen angezeigt. Fehler beim Laden,
Zurücksetzen oder Schreiben werden ohne technische Details angezeigt; eine
fehlgeschlagene Speicherung verändert den angezeigten Markierungszustand nicht.
Persönliche Daten werden ausschließlich lokal gespeichert.

Nicht-Ziele: Synchronisation, Fortschrittsquote, neue Medien oder Inhaltsänderungen,
Änderungen an Lernchecks oder dem bestehenden Speicherformat gelernter Themen.

## Abnahme und Risiken

- Alle drei Medientypen und beide Quellenursprünge lassen sich unabhängig markieren
  und zurücksetzen; Reload erhält den Zustand.
- Öffnen eines Links markiert nichts. Markieren öffnet keinen Link.
- Quellen in mehreren Themen verwenden denselben Status.
- Ein gespeicherter Eintrag für eine entfernte Quelle verursacht keinen Fehler;
  vorhandene Quellen und gelernte Themen funktionieren weiter.
- Beschädigte/blockierte Speicherung beschädigt keinen anderen lokalen Zustand.
- Kleine/große Bildschirme, Tastatur, sichtbarer Fokus und verständliche Namen.
- Drei Gestaltungsentwürfe durch Subagenten, Auswahl mit Begründung hier festhalten.
- RED → GREEN, genau ein fokussiertes Code-Subagentenreview, danach Pflichtsuite
  und Browserprüfung. Manueller Nutzertest und Commit-Freigabe stehen noch aus.

## Umsetzung und Nachweise

| Schritt | Ergebnis |
| --- | --- |
| RED | Gezielter Silent-Runner: 5 fehlgeschlagen, 42 übersprungen, Exitcode 1. Quellen-Checkboxen und der Speichervertrag fehlten. |
| GREEN lokal | Gezielter Silent-Runner für Quellenzustand, bestehenden Lernstand und Themenansicht: 54 bestanden, Exitcode 0. |
| GREEN endgültige Teil-Features | Quellenzustand und Themenansicht: 47 bestanden, Exitcode 0; Typprüfung grün. E2E: 4 bestanden auf Desktop und Smartphone, Exitcode 0, einschließlich geteilter URL, harmloser entfernter Quelle und bewusster Linköffnung ohne Markierung. |
| Kompakte Darstellung RED | Erweiterter bestehender Komponententest: 1 fehlgeschlagen, 42 übersprungen, Exitcode 1; kurzer Hinweis und kompakte Quellenzeile fehlten. |
| Kompakte Darstellung GREEN | Themenansicht: 43 bestanden, Exitcode 0, 7,90 s. Checkbox vor Quellenname, medienabhängiger Tooltip und unveränderte zugängliche Namen abgesichert. |

### Gestaltung

Drei unabhängige Gestaltungsentwürfe durch Subagenten, ausschließlich lesend:

1. Native Checkbox mit medienabhängiger Beschriftung. Binärer Zustand und
   Zurücksetzen unmittelbar erkennbar; eigene Zeile auf kleinen Bildschirmen.
2. Text-Toggle mit Status-Pill und `aria-pressed`. Kompakter, braucht jedoch
   mehr Erklärung zum Zurücksetzen.
3. Separate Status-/Aktionszeile mit „Als … markieren“ und „Zurücksetzen“.
   Explizite Aktion, aber deutlich mehr Text und Höhe pro Quelle.

Nach manueller Rückmeldung kompakter umgesetzt: Die native Checkbox ersetzt den
Listenpunkt und steht vor Mediensymbol, Quellenname, `[DE]` und Laufzeit.
Keine zusätzliche Statuszeile; lange Quellennamen dürfen natürlich umbrechen.
„Gelesen“, „Gehört“ beziehungsweise „Gesehen“ erscheinen ausschließlich als
Mouse-over-Tooltip; der zugängliche Name enthält weiterhin Status und Quellentitel.
Die Checkbox hat eine 24 × 24 px große Bedienfläche und sichtbaren Tastaturfokus.
Quellenlink und Markierung bleiben getrennte Bedienelemente.
Der Hinweis lautet exakt „Häkchen für gelesen / gehört / gesehen“.
Das Glossar wurde um Medientyp und Quellenmarkierung ergänzt; „konsumiert“
wird nicht als Bezeichnung der Quellenmarkierung verwendet.

### Einmaliges Code-Review

Fokussiertes, ausschließlich lesendes Subagentenreview gegen Basis `f911c1a`;
neue Dateien ausdrücklich übergeben. Ein belegter Funktionsfehler: Ein späterer
Lesefehler beim Zurücksetzen entfernte sichtbare Markierungen trotz fehlgeschlagener
Aktion. Vorschlag übernommen: bei unlesbarem Speicher angezeigte Markierungen
erhalten und nur den Hinweis aktualisieren; beschädigte Daten getrennt behandeln.
Regression zunächst RED: 1 fehlgeschlagen, 4 übersprungen, Exitcode 1.
Korrektur GREEN: alle 5 Speichertests bestanden, Exitcode 0.
Keine weiteren belegten Verbesserungen oder abgelehnten Vorschläge, keine zweite Runde.

Die Architekturprüfung verlangt den vereinbarten Begriff Lernstand statt
`progress`; neue Dateien, Hook und Speichervertrag heißen deshalb einheitlich
`sourceCompletion` beziehungsweise `lernluchs.source-completion.v1`.
Der bestehende Themenlernstand behält seinen historischen Speichervertrag.

### Browserprüfung

Im In-App-Browser lokal geprüft: Desktop sowie Smartphone mit 390 × 844 px,
Thema auswählen, Text/Audio/Video markieren, neu laden, Markierungen wiederfinden
und auf dem Smartphone zurücksetzen. Quellenlink und Checkbox bleiben getrennt,
lange Titel und Laufzeiten brechen lesbar um, kein horizontaler Überlauf.
Darstellung im dunklen Farbschema visuell kontrolliert; zusätzlich automatisierte
Chromium-Abdeckung für Desktop und Smartphone. Technische Fehlermeldungen und
persönliche Zustände werden nicht als Nachweis übernommen.

Endgültige kompakte Darstellung im In-App-Browser bei 1400 × 900 und
390 × 844 px visuell geprüft: Checkbox statt Listenpunkt, Medienicon und Link
in derselben Zeile, Laufzeit direkt dahinter; nur lange Namen brechen um.
Statusbeschriftungen fehlen im laufenden Text und sind als Tooltip sowie
zugänglicher Name vorhanden. Markieren und Zurücksetzen funktionieren weiter.
Viewport-Override nach der Sichtprüfung zurückgesetzt.

### Abschließende Prüfungen

Nachweise für den endgültigen Stand mit kompakter Quellenzeile:

- `npm run check`: grün, Exitcode 0; 240 Unit-/Komponententests,
  38 Inhaltsprüfungen, Runner-Selbsttests, Formatierung, Lint, Typen,
  Architektur, Lizenzen und Produktionsbuild. Laufzeit 80,90 s.
- Separater CI-Modelltestlauf mit `LERNLUCHS_AI_TESTS=1`: 42 bestanden,
  Exitcode 0, 13,89 s.
- `npm audit --audit-level=high`: keine Schwachstellen, Exitcode 0.
- Dokumentationstest: 1 bestanden, Exitcode 0. Änderungsumfang geprüft:
  genau zwei fachliche Vertikalen; Whitespace-Prüfung grün.
- Vollständige Chromium-/Firefox-E2E-Suite: 92 bestanden, Exitcode 0,
  71,82 s; enthält Desktop- und Smartphone-Abläufe und prüft zusätzlich
  die Checkbox links auf Höhe der Quelle, Tooltip und fehlenden Listenpunkt.

Modelltest- und Auditnachweise bleiben bei unveränderten Modell-/Such-Eingaben
und Abhängigkeiten gültig. Das einmalige Code-Review bleibt abgeschlossen;
die anschließende Nutzerkorrektur betrifft ausschließlich die Darstellung.

Die vorhandenen Modellartefakte wurden lokal wiederverwendet und anhand der
gepinnten Prüfsummen geprüft; kein erneuter Modelldownload. Die vom Nutzer
zusätzlich beauftragte Cache-Story steht an der gewünschten Stelle im Backlog;
ihre Implementierung gehört nicht zu dieser Story.

Manuelle Nutzerabnahme erfolgt. Anschließend einmalig im zentralen Quelldaten-Code
auf die exakte URL als dauerhafte Identität für Quellenmarkierungen hingewiesen;
andere Inhalte brauchen eine neue URL. Ausschließlich Kommentar ergänzt,
kein Laufzeitverhalten oder fachliche Inhalte geändert; grüne Produktnachweise bleiben gültig.

Manuelle Nutzerabnahme und ausdrückliche Commit-Freigabe erfolgt.
Keine offenen Umsetzungsschritte; kein Push beauftragt.
