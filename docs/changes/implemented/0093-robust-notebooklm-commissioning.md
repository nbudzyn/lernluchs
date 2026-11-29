## NotebookLM-Beauftragung bei wechselnden Oberflächen zuverlässig abschließen

Im Ablauf zu [Spec 0091](../implemented/0091-complete-extra-podcasts.md)
waren Quellenschaltflächen überlagert, Sprachauswahl und Erzeugungsschaltflächen
anders benannt und Freigabedialoge nach dem Speichern zunächst veraltet.
Wechselnde Oberflächen als erwartbaren Fall behandeln. Eine absichtliche
Variation zur Agentenabwehr ist lediglich eine unbestätigte Vermutung.

**Umfang:** vorhandenen Runner für den vertikalen Ablauf „geprüfte Quellen auswählen,
Deutsch/Format/Länge/Fokus einstellen, kostenlos absenden, Start bestätigen“ anpassen.
Grundlage: [Podcast-Ablauf](../../content/notebooklm-podcasts.md), besonders „Bei geänderter Oberfläche“.

**Akzeptanz:**
- Repräsentative Varianten für Benennung, verzögertes Laden und überlagerte Steuerelemente sind durch isolierte UI-Tests abgedeckt; die Auswahl erfolgt semantisch und anhand fachlicher Zustände.
- Gespeicherter Linkzugriff und deaktiviertes Kopieren werden nach abgeschlossener Speicherung erneut geprüft. Ein kurzzeitig angezeigter Standardwert zählt nicht als Erfolg.
- Exakte Quellenmenge, Deutsch, detaillierte Analyse und Standardlänge werden vor Absenden geprüft; eine fehlende wesentliche Quelle verhindert die Produktion.
- Sofortige und spätere kostenlose Erzeugung werden berücksichtigt. Ein unklarer Start wird überprüft und niemals automatisch erneut abgesendet; weder Upgrade noch Zahlung wird ausgelöst.
- Fachlicher Mehrwert: eine (oder wenn zu testzwecken sinnvoll auch zwei oder mehrere) weitere noch nicht beauftragte Primärquellen-Folge zu einem bestehenden Thema kostenlos beauftragen, sofern möglich.
    - Auswahl der Folge(n) durch Subagent
    - unmittelbaren Start lokal belegen und ohne Fertigstellungs-Polling beenden; fertige Folge erst auf Fortsetzungssignal übernehmen.
- Ein nachvollziehbarer Helferaufruf genügt für den freigegebenen Ablauf; keine neu zusammengestellten Einzelbefehle je Thema.
- Grundlegende Technologie der Browser-Verwendung nicht ändern (kein Chrome-MCP o.Ä.)

Vorher mit dem Entwickler diskutieren: Sollen Quellenimport-Fallback und Audioübernahme werden nur soweit nötig angebunden werden und nicht erneut als eigene Lösungen gebaut? Erklären, Alternativen, Vor- und Nachteile.

## Entscheidungen und Grenzen

- Nutzerentscheidung: Quellenimport-Fallback und Audioübernahme nur soweit nötig über vorhandene Helfer anbinden; sehr einfache nötige Anpassungen sind eingeschlossen. Kein umfassender Umbau dieser separat geplanten Abläufe.
- Keine fachliche Vertikale geändert; betroffen sind lokaler Runner, Toolingtests und Ablaufdokumentation. Keine neuen Abhängigkeiten, keine Änderung der Browsertechnologie.
- Ziel: ein Helferaufruf prüft Quellen und Einstellungen, speichert und verifiziert die Freigabe, nutzt einen verfügbaren kostenlosen Weg und bestätigt den unmittelbaren Start.
- Nicht-Ziele: Audio-Download/-Integration, Fertigstellungs-Polling, kostenpflichtige Erzeugung und automatisches erneutes Absenden bei unklarem Start.
- Risiken: unbekannte UI-Varianten, verzögerter gespeicherter Zustand und Doppelauftrag. Bei fehlendem belastbaren Nachweis anhalten; private Diagnosen bleiben lokal außerhalb von Git.

## Nachweise und Abschluss

- Sauberer zugewiesener eigener Worktree und Schreibbesitz geprüft; main und origin/main nach Fetch identisch. Eigener Story-Branch angelegt, Entwickler-Checkout unverändert.
- RED UI-Varianten: 12 bestanden, 5 fachlich erwartete Fehler, 13,62 s, Exitcode 1. Fehlende Sprach-/Erzeugungsvarianten, zu früh gelesene Freigabe, fehlende Quellenprüfung und nicht erkannte Planung. GREEN danach: 17 bestanden, 8,45 s, Exitcode 0.
- RED überlagerte Quellenauswahl: 1 erwarteter Fehler, 19 übersprungen, 1,61 s, Exitcode 1. GREEN: Originalquellen vor der Auswahl prüfen, Checkboxen fokussieren und per Leertaste auswählen; 20 bestanden, 9,13 s, Exitcode 0.
- RED bereits fertige Folge: 1 erwarteter Fehler, 20 übersprungen, 2,09 s, Exitcode 1. GREEN: vorhandene fertige Audioanzeige ohne Übernahme erkennen; `start` ruft die Audioübernahme nicht mehr auf. 21 bestanden, 9,39 s, Exitcode 0. Weitere Schutzfälle: kein kostenloser Weg, fehlende Originalquelle trotz passender Zählung, unklarer Start ohne erneutes Absenden, sofortige/spätere Erzeugung bei deaktiviertem Sofortmodus.
- Auswahl-Subagent empfiehlt `focused-git-commits`: zwei textuelle Primärquellen, abgegrenztes Beispiel eines gemischten Java/Web-Diffs mit unabhängigen Formatkorrekturen. Öffentliche Quellen am 29.11.2026 geprüft: [Pro Git: Interactive Staging](https://git-scm.com/book/en/v2/Git-Tools-Interactive-Staging) erklärt Hunk-Auswahl und Kontrolle gestagter Änderungen; [git-commit](https://git-scm.com/docs/git-commit) beschreibt Index, partielle Auswahl und Commit-Nachricht. Keine Aussage über Korrektheit allein aufgrund kleiner Commits ableiten. Importierbarkeit und vorhandene Notebooks zusätzlich im realen Ablauf prüfen.
- Reale Oberflächenabweichungen mit RED abgesichert: zugänglicher Freigabename statt `aria-label` (1 erwarteter Fehler, 21 übersprungen, 8,56 s, Exitcode 1; GREEN 22 bestanden, 10,11 s); Sprachschaltfläche statt Combobox (4 bestanden, 1 erwarteter Fehler, 18 übersprungen, 4,31 s, Exitcode 1; GREEN 23 bestanden, 10,61 s); titelbasierte Planung (3 bestanden, 2 erwartete Fehler, 18 übersprungen, 6,19 s, Exitcode 1). Ein weiterer Lauf zeigte eine unvollständige Testnachbildung des nach Planung weiterhin vorhandenen Audio-Steuerelements; Fixture an die beobachtete Oberfläche angepasst. Verzögerten Bestätigungszustand auch bei Wiederaufnahme abwarten. Letztes gezieltes GREEN: 23 bestanden, 11,30 s, Exitcode 0.
- Realer Browsernachweis im eigenen Google Chrome über bestehenden Playwright-Runner: beide Originalquellen erfolgreich importiert und exakt ausgewählt; gespeicherter Linkzugriff ohne Kopiererlaubnis erneut geprüft; Deutsch, detaillierte Analyse, Standard und vollständiger Fokus gesetzt. Weitere Primärquellen-Folge zu `focused-git-commits` kostenlos beauftragt; unmittelbare Planung im bestehenden Auftrag lokal bestätigt. Private Zuordnungen, Zeitangaben und Oberflächenbelege ausschließlich lokal außerhalb von Git. Browser geschlossen, kein Fertigstellungs-Polling und keine Audioübernahme.
- Genau ein fokussiertes Subagentenreview gegen Basis a80d91c durchgeführt, ausschließlich lesend ohne Tests/Netzaufrufe. Ein belegter Fund: spät sichtbare Kopieroption konnte ohne Speichern als deaktiviert bestätigt werden. Angenommen und behoben: tatsächliche Änderungen verfolgen, jede Änderung speichern und auch unveränderte Freigaben in einem neu geöffneten Dialog bestätigen. Keine abgelehnten Vorschläge und keine zweite Runde.
- RED zur Reviewkorrektur: 2 erwartete Fehler, 23 übersprungen, 4,05 s, Exitcode 1; lokaler und gespeicherter Kopierzustand getrennt simuliert, einschließlich wirkungsloser Speicherung. GREEN: 25 bestanden, 15,95 s, Exitcode 0.
- Nutzerergänzung zur lokalen Prüfung: vorhandene Modellartefakte möglichst ohne erneuten Download und Netzwerkfreigabe verwenden. Workaround in der Worktree-Anleitung festgehalten. Drei Dateien aus einem vorhandenen eigenen Codex-Worktree vor Kopie gegen Manifest-SHA-256 geprüft; unabhängige Kopien im zugeordneten Worktree. Bestehende Modellvorbereitung danach in der Sandbox erfolgreich, 48 Themenpassagen, Exitcode 0. Keine Änderung an Modell, Abhängigkeiten oder Produktcode dieser Funktion.
- Abschließendes `npm run --silent check` vollständig innerhalb der Sandbox: Exitcode 0, 93,70 s; 252 Unit-/Komponententests (66,40 s), 38 Inhaltsprüfungen (2,21 s), 12 Runner-Selbsttests, 4 Vertikalgrenztests sowie Formatierung, Lint, Typprüfung, Architektur, Lizenzen und Produktionsbuild bestanden. Node 24.22.1 prozessbezogen verwendet; verschachtelte npm-Aufrufe über einen lokalen temporären Node-24-Wrapper, globale Wrapper unverändert.
- Audit nach erreichter Netzwerkprüfung: 0 Schwachstellen, Exitcode 0. Abhängigkeitsstand unverändert. Echte Modelltests mit `LERNLUCHS_AI_TESTS=1` und den beiden vorgeschriebenen Dateien: 42 bestanden, 14,62 s, Exitcode 0.
- Finaler Browserprüfumfang: reale NotebookLM-Beauftragung und unmittelbare Bestätigung wie oben, ergänzend isolierte Chromium-Dialogprüfung der finalen Reviewkorrektur einschließlich wirksamer/ignorierter Speicherung. Keine App-Oberfläche oder Themeninhalte geändert; deshalb keine zusätzliche visuelle App-Abnahme für unveränderte Ansichten. Lokale App-Regression wird durch die vollständige Desktop-/Mobil-E2E-Suite geprüft.
- Vollständige lokale E2E-Pflichtsuite innerhalb der Sandbox mit dem eigenen Portpaar 5873/4873: 92 Tests auf Desktop- und Mobil-Chromium bestanden, 73,78 s, Exitcode 0. Firefox bleibt der CI vorbehalten.
- Abschließende Dokumentationsprüfung nach Ergänzung des Modell-Workarounds: 1 bestanden, 1,53 s, Exitcode 0. Whitespace-Prüfung grün. Alle lokalen Pflichtprüfungen abgeschlossen.
- Positive manuelle Nutzerabnahme und ausdrückliche Commit-Freigabe erfolgt. Rebase auf `origin/main` und Push nach `main` ausdrücklich beauftragt. Keine offenen Umsetzungsschritte; Archivierung und Änderung gehören in denselben Commit. Entwickler-Checkout und dessen lokales `main` bleiben unverändert.
