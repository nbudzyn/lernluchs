---
name: run-silent-vitest-playwright-tests
description: Vitest oder Playwright einmalig ausführen und einen kompakten, verlustfreien Test-Runner einrichten.
---

- Node.js und Projektversionen prüfen. Fehlende Pakete nach Freigabe lokal installieren (npm z. B. `npm install -D vitest` bzw. `npm install -D @playwright/test`, benötigte Browser per lokaler Playwright-CLI). Nur gewählte Suite voraussetzen.
- Vorhandenen Wrapper verwenden oder mit Node `spawn` ohne Shell erzeugen. Projekt-CLI mit Filtern einmal starten, kein eigener Retry. Einen Testserver pro Lauf koordinieren. Pro Lauf neuen temporären Ordner außerhalb von Git für stdout, stderr, Rohtext, JSON, Größen und Artefakte anlegen.
- Vitest: `vitest run --reporter=default --reporter=json --outputFile.json=<Datei>`. Playwright: `PLAYWRIGHT_JSON_OUTPUT_FILE` pro Prozess setzen, `playwright test --reporter=list,json`. Berichtsformat gegen installierte Version prüfen.
- Prozessende und Bericht abgleichen. Native Fehlercodes erhalten, auch bei grünen Einzeltests. Bei Exit 0 und fehlendem, leerem oder widersprüchlichem Bericht Exit 2.
- Erfolg in einer Zeile mit Anzahl, Laufzeit und Exitcode. Übersprungene separat, ausschließlich übersprungene als SKIP. Instabile Playwright-Fälle trotz erfolgreichem Retry als WARN mit Diagnose.
- Bei Fehler Diagnose, Soll/Ist, Stack, Quellstellen und Artefaktpfade erhalten. Nur bekannte Erfolgszeilen und Farbsteuerzeichen entfernen. Rohdaten lokal lassen. Wrapper mit Erfolg, Fehler, Skip, Retry und defektem Bericht prüfen.
