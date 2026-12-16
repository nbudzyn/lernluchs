## OSV-Befunde in Vite und semver beheben

Die im npm-Lockfile gemeldeten OSV-Befunde für Vite und semver gemeinsam
beheben. Abhängigkeiten und transitive Auflösung gezielt aktualisieren und die
Änderungen in der aktiven Spec begründen. Abnahme durch einen aktuellen grünen
OSV-Offline-Scan und die lokale Pflichtsuite.


Beide Sicherheitsupdates erfolgen auf ausdrücklichen Auftrag im vorhandenen
Worktree als Voraussetzung für die Freigabe der Podcast-Story. Die geprüften
Podcast-Inhalte bleiben erhalten. Das Projekt erhält keine neue direkte Abhängigkeit.
Zuerst Vite aktualisieren und den OSV-Befund isoliert erneut prüfen. Anschließend
das von dependency-cruiser verwendete semver auf eine korrigierte Version bringen
und den gesamten Lockfile-Scan sowie die Pflichtsuite ausführen.

- Vite 8.3.4, GHSA-p4f5-76q4-ffq7. Die Fehlerbehebung beginnt im vorhandenen
  Release-Zweig mit 8.3.7 und Rolldown 1.2.17. Der Befund betrifft einen für das
  Netzwerk freigegebenen Entwicklungsserver.
- semver 7.8.5, GHSA-rfgr-cjwv-66j6. Das Parsen von Versionsbereichen kann
  übermäßig viel CPU-Zeit benötigen. Korrigiert in 7.8.6.
- RED (OSV-Offline-Scan vom 16. Dezember 2026). Beide IDs im unveränderten
  Lockfile gemeldet, Exitcode 1.

- Zwischenprüfung. Vite 8.3.7 und Rolldown 1.2.19 installiert im Lockfile.
  OSV meldete nur noch den semver-Befund.
- GREEN nach dem zweiten Update. dependency-cruiser 18.9.1 verwendet
  semver 7.8.6. OSV meldete für den vollständigen Lockfile keine Befunde
  und beendete den Scan mit Exitcode 0.
- Das fokussierte Review der Sicherheitsupdates bestätigte die Auflösung ohne
  npm-Overrides. Die zusätzliche optionale WASI-Binding-Kette gehört zu
  Rolldown und wird mit Rolldown gepflegt. Sie dient dem Entwicklungswerkzeug
  als plattformabhängiger Pfad, wird vom Lockfile-Scan erfasst und verwendet
  MIT-Lizenzen sowie 0BSD für tslib. Die Lizenzprüfung der lokalen Pflichtsuite
  entscheidet über die Freigabe. Sicherheits- und Podcast-Änderungen bleiben
  für die spätere Commit-Aufteilung unterscheidbar.

Die erste Pflichtsuite mit den korrigierten Abhängigkeiten scheiterte am
Lizenzcheck für das optionale Paket tslib 2.9.1. Die von der Open Source
Initiative anerkannte [Zero-Clause BSD](https://opensource.org/license/0bsd)
ist unter [SPDX 0BSD](https://spdx.org/licenses/0BSD.html) registriert. Der
Lizenzcheck erkennt diesen konkreten SPDX-Bezeichner jetzt als permissiv an.
Die Regeln für unbekannte und ausgeschlossene Lizenzen bleiben bestehen.

- Lizenzprüfung RED. Die neue 0BSD-Erwartung im vorhandenen Test scheiterte
  wie vorgesehen. Die sieben übrigen Lizenzfälle bestanden.
- Lizenzprüfung GREEN. Alle acht Lizenzfälle und die Prüfung des tatsächlichen
  Lockfiles bestanden.

Das abschließende Lizenzreview hatte keine Beanstandungen. Der kombinierte
Integrationsstand bestand die lokale Pflichtsuite. npm run check meldete 370
Unit-/Komponententests und 45 Inhaltsprüfungen, einschließlich Lizenzprüfung
und Produktionsbuild. Chromium-E2E meldete 119 bestandene und einen
übersprungenen Fall. Der Dokumentationstest und 42 Modelltests bestanden.
Die lokale App und die sechs Dezemberfolgen wurden nach den Updates in Chromium
geprüft. Die manuelle Abnahme der aktualisierten App liegt vor.
