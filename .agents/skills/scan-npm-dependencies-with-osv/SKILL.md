---
name: scan-npm-dependencies-with-osv
description: npm-Lockdateien mit OSV offline prüfen und gleichwertige lokale Prüfnachweise wiederverwenden.
---

- Vor Downloads erfolgreichen Offline-Nachweis prüfen. Gleicher Prüftag, Scanner, Optionen, aktuelle npm-Datenbank und identische `package-lock.json` erforderlich. Bei damals sauberem Stand mit `git diff --exit-code <Commit> -- package-lock.json` vergleichen. Übernahme kennzeichnen.
- Sonst [OSV-Scanner v2](https://github.com/google/osv-scanner/releases) in CI-Version suchen oder nach Freigabe außerhalb des Repos installieren. Plattform und veröffentlichte SHA-256 prüfen.
- [Öffentliche npm-Datenbank](https://osv-vulnerabilities.storage.googleapis.com/npm/all.zip) unter `osv-scalibr/npm/all.zip` im Cache ablegen. Vertrauenswürdige aktuelle Archive anhand des ursprünglichen Downloads wiederverwenden. Kopien per SHA-256 vergleichen. In CI nur geprüftes öffentliches Archiv tagesweise cachen.
- `OSV_SCANNER_LOCAL_DB_CACHE_DIRECTORY` pro Prozess auf Ordner über `osv-scalibr` setzen. `osv-scanner scan source --offline -L package-lock.json` starten. Bericht nur temporär lokal halten.
- Nur Exitcode 0 mit tatsächlich erfassten Paketen akzeptieren. Funde und technische Fehler blockieren. Fehlende Datenbank mit leerem Testcache gegenprüfen. Kein Wechsel zum Online-Scan.
