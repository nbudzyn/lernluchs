# Worktree-Einstieg mit einem Prüfaufruf

Ziel und Abnahme: Das lokale CLI-`review` zeigt zusätzlich den ersten Checkout,
alle gesperrten verknüpften Worktrees und die Stände von main und origin/main.
Fehlende Referenzen und mehrdeutige Zuordnungen bleiben erkennbar. Kein Netz,
kein Wechsel des Arbeitsorts, unveränderte Sperren und Fingerabdrücke.
Keine fachliche Vertikale. Risiko: Ein lokaler Tracking-Stand kann veraltet sein.
Fetch vor neuer Story bleibt gesondert. Hinweise zentral im Worktree-Ablauf.

## Folgeauftrag – lokale Prüfungen und Pflichtlektüre

Ein Windows-Einstieg soll feste Aktionen mit Node 24, dem npm-CLI und privatem
SWC-Cache ausführen. Kindprozesse erben die Laufzeit. Keine freien Befehle,
globalen Änderungen, neuen Rechte oder Installationsaktionen. Fehlercodes
weitergeben, temporäre Delegation und Prozessumgebung nach dem Lauf aufräumen.
Gefahr einer pauschalen Freigabe durch begrenzte Aktionen und unveränderte
Sandbox vermeiden. Doku nach Arbeitsphase ordnen, Schutzregeln und alle
24 Fowler-Smells erhalten. Keine Änderung der Produktstory oder der CI-Gates.

## Folgeauftrag – Vite-Konfiguration

Vite soll die bestehende Konfiguration unter Node 24 auch nativ laden können.
Der Standardloader bleibt unverändert und soll ohne Kompatibilitätswarnung
laufen. Keine Warnung unterdrücken. Typprüfung und Portwahl erhalten.

## Nachweise

- RED → GREEN: Der CLI-Test scheiterte am fehlenden Feld `entry` und bestand
  nach Ergänzung der Arbeitsorte und lokalen Referenzen. Der PowerShell-Aufruf
  zeigte im zugeordneten Worktree beide erwarteten Arbeitsorte.
- Ein fokussiertes Review von Guard, Test und Anleitung ergab keinen Funktionsfehler.
  Den einzigen Vorschlag umgesetzt: zwei Sperren und abweichenden Tracking-Stand
  im Test unterscheiden. Fingerabdruck bleibt gleich.
- 21 Guard-Tests und ein Dokumentationstest grün. Danach nur den erweiterten
  Test erneut geprüft, grün. Formatierung und gezielter Lint bestanden.
  Keine App-Änderung.

### Folgeauftrag

- RED → GREEN: Der Windows-Test scheiterte am fehlenden Einstieg. Im isolierten
  Testprojekt laufen nun auch verschachtelte npm-Aufrufe unter Node 24.
  Der Test deckt SWC-Pfad, Ablehnung fremder Aktionen und Optionen,
  Exitcode und Entfernen des temporären Delegators ab.
- Ein Review des Folgeauftrags (Skripte, Test und Doku). Beide Empfehlungen
  umgesetzt und geprüft: relativen Node-Pfad vor dem Arbeitsortwechsel
  auflösen und auch die ausführende Node-Datei des inneren npm prüfen.
- 82 lokale Verweise geprüft und alle 24 Fowler-Einträge mit der Basis
  verglichen. Dokumentationstest, Pfadprüfung, vollständiger check mit
  410 Unit-/Komponententests, 47 Inhaltsprüfungen, Build und 42 separaten
  KI-Modelltests grün. OSV offline ohne Befund bei 253 Paketen.
- Chromium Desktop und Mobil: 129 E2E grün, ein reiner Mobilfall planmäßig
  auf Desktop übersprungen. Keine fachlichen Vertikalen geändert.

### Vite-Konfiguration

- RED → GREEN: Der native Loader konnte den lokalen Serverimport ohne
  Endung nicht auflösen. Beide relativen TypeScript-Importe tragen jetzt
  die Endung. TypeScript erlaubt sie bei weiterhin aktivem `noEmit`.
  Alle acht Tests für die lokalen Server grün.
- Ein fokussiertes Review von Vite, TypeScript und Test ohne Befund.
  Produktionskonfiguration separat mit Bundle- und nativem Loader geprüft.
  Beide ohne Warnung und mit identischem Basispfad und Servereinstellungen.
- Regulärer check inklusive Build ohne Kompatibilitätswarnung bestanden.
  411 Unit-/Komponententests, 47 Inhaltsprüfungen und 42 Modelltests grün.
  Chromium Desktop/Mobil: 129 bestanden, ein Fall übersprungen.

## Abschluss

Manuelle Abnahme und Commit-Freigabe einschließlich Vite-Konfiguration erfolgt.
