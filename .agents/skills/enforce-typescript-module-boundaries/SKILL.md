---
name: enforce-typescript-module-boundaries
description: Importgrenzen in TypeScript für Produktcode und Tests mit dependency-cruiser und SWC absichern.
---

- Erlaubte Abhängigkeitsrichtungen, öffentliche Einstiegspunkte, Aliase und Testausnahmen erfassen. Node und lokale Werkzeuge prüfen. Fehlendes nach Freigabe z. B. mit `npm install -D dependency-cruiser @swc/core typescript` bereitstellen.
- Im Zielprojekt Regeln erzeugen oder ergänzen. Pro Grenze verbotene Pfade mit Fehlerstufe, fremde Interna und Zyklen erfassen. TypeScript-Konfiguration und `tsPreCompilationDeps: true` für Typkanten aktivieren. Lokal und in CI `depcruise --config <Datei> <Quellordner> --output-type err` einschließlich Tests ausführen.
- Ergänzend mit `@swc/core` alle TS-/TSX-Dateien parsen und Syntaxbaum traversieren. Inline-Typimporte (`TsImportType`) melden, statisches `import type` verlangen. Für Produktcode dynamische Imports nur mit festem Pfad. CommonJS, ausführbare Strings und automatische Modulregistrierung ausschließen. Erlaubte Umgebungskonfiguration explizit abgrenzen.
- Datei, Position und Regel melden, Parserfehler und Verstöße lassen Prüfung scheitern. Zulässigen Einstieg sowie verbotene Typkante, Re-Export, Alias, Zyklus und berechneten Import getrennt testen. Statische Leitplanke ohne Schutz vor absichtlicher Verschleierung.
