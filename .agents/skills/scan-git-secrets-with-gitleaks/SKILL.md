---
name: scan-git-secrets-with-gitleaks
description: Git-Commits mit Gitleaks prüfen oder eine lokale und CI-taugliche Secret-Prüfung einrichten.
---

- Git und [Gitleaks](https://github.com/gitleaks/gitleaks/releases) prüfen. Fehlende CLI nach Freigabe passend zu Plattform und CI außerhalb des Repos installieren. Version fixieren, Archiv gegen veröffentlichte SHA-256 prüfen.
- Vollständige Historie bereitstellen, Basis und Ziel verifizieren. Im Repo `gitleaks git --redact --report-format json --report-path <temporäre-Datei> --log-opts="<Basis>..<Ziel>" .` ausführen. Uncommittierte Änderungen sind nicht erfasst.
- Bei Änderungen an Scanlogik oder Freigaben gesamte Historie prüfen (Bereich durch `--log-opts="--all"` ersetzen). Ausnahmen einzeln mit Begründung und Fingerprint aus Commit, Datei, Regel und Zeile. `--gitleaks-ignore-path .gitleaksignore` explizit setzen, Liste und Anzahl dokumentieren.
- Bei Bedarf Wrapper erzeugen. Berichte geschützt außerhalb des Repos halten, auch benachbarte Werte aus Logs fernhalten. Nur Umfang und geschwärzte Befunde melden. Befund und Werkzeugfehler getrennt behandeln, beide blockieren.
- In Wegwerf-Repo sauberen Commit, synthetischen Testtreffer, enge Ausnahme und ungültige Basis prüfen. Keine echten Geheimnisse verwenden.
