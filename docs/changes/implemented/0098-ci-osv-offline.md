# npm-Abhängigkeiten in GitHub Actions offline mit OSV prüfen

## Ziel und Abnahme

Bei bestehenden CI-Läufen für Pull Requests und Pushes auf `main` ersetzt
OSV-Scanner das Registry-Audit. Die CI verwendet die öffentliche npm-Datenbank
aus dem GitHub-Cache für den aktuellen Tag in `Europe/Berlin`. Bei einem
Cache-Fehltreffer lädt sie das Archiv vor dem Checkout, validiert es und
speichert ausschließlich dieses öffentliche Archiv. GitHub-Cache-Sichtbarkeit
und gleichzeitige erste Läufe können einzelne Downloads wiederholen.
Der Ablauf hat keinen Zeitplan und ändert keine Paketversionen.

Die Scanner-Datei ist fest versioniert und per SHA-256 geprüft. Der OSV-Scan
liest `package-lock.json` mit `--offline`. Der ausführliche Bericht bleibt
auf dem Runner. Fehler und gemeldete Schwachstellen setzen auch den
bestehenden CI-Pflichtstatus `verify` rot. Gegenüber der früheren Schwelle
`high` blockiert die CI konservativ bei jedem vom Scanner als Fehler
gemeldeten Treffer. Die Datensätze der Prüfdienste können sich unterscheiden.

Projektweites npm-Audit ist deaktiviert, und beide Workflows installieren
explizit ohne Audit. Beide Workflows verzichten auf das Hochladen eines
npm-Paketcaches. Die Installation darf weiterhin einzelne Pakete von ihren
Downloadquellen abrufen. Eine interne Paketquelle wäre eine eigene Änderung.

Keine Änderungen an Anwendung, Lockdatei oder fachlichen Vertikalen. Für diese
Story ist OSV-Scanner als CI-Prüfwerkzeug freigegeben. Die vorhandene
GitHub-Cache-Integration wird für das öffentliche OSV-Archiv direkt und
mit festem Commit verwendet. Sie erspart erneute Downloads ohne Zugriff
auf Projektdateien.

## Nachweise

- RED: Workflow-Prüfung schlug vor der Umstellung und erneut vor Einbau
  des Tagescaches wie erwartet fehl (Exitcode 1).
- GREEN: CI- und Pages-Vertragschecks, Prettier, `git diff --check` und
  `actionlint` für beide Workflows bestanden. Effektive npm-Audit-Einstellung
  im Worktree: `false`. Bestehende npm-Pakete offline installiert.
- Öffentliche OSV-Downloads und SHA-256-Prüfung erprobt. Die finalen
  Shell-Blöcke für Cache-Treffer, Cache-Fehltreffer, ungültiges Archiv und
  drei Scanner-Rückgabecodes einschließlich Log-Isolation lokal geprüft.
  Windows-Offline-Scan: 246 Pakete, keine Treffer, Exitcode 0.
- Fokussiertes Subagentenreview mit Korrekturen am Runner-Temppfad und der
  Weitergabe eines Scannerfehlers an den bestehenden Pflichtstatus.
  Anschließende Tagescache-Änderung im selben Review geprüft.
- Vollständiger lokaler Sammellauf nach Wiederholung mit begrenzter
  Parallelität grün (252 Unit-/Komponententests, 38 Inhaltsprüfungen, Build).
  Modelltests: 42 bestanden. Pages-Build grün. Desktop- und Mobil-E2E:
  92 bestanden. Alle abschließenden Prüfungen mit Exitcode 0.
- Manuelle Abnahme erfolgt.
- Die Ausführung auf einem GitHub-Runner steht aus.
