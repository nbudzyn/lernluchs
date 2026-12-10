# Drei beauftragte Aktualisierungspodcasts übernehmen

Die bereits beauftragten Folgen zu RAG-Pipelines, Tests/Zusicherungen und
Recherche/Planung prüfen und ohne Doppelbeauftragung übernehmen. Deutsche Sprache,
tatsächliche Laufzeit, Aktualisierungsfokus Dezember 2026 und öffentlichen Zugriff
prüfen; M4A vor älteren Sekundärquellen einbinden. Bestehende Folgen erhalten.
Lokalen Auftragsstand wiederverwenden, Wiedergabe in der App nachweisen.

## Ziel und Nicht-Ziele

Die drei am 10.12.2026 beauftragten Aktualisierungsfolgen sind als mitgelieferte
deutsche Audiodateien im Themenkatalog erreichbar und werden lokal abgespielt.

- Nicht-Ziele: keine neue Beauftragung, keine weiteren der noch offenen 18 Folgen
  (eigene Backlog-Story), keine Änderung an Fragen, Lernchecks, Themen-, Ziel- oder
  Abenteuertexten, keine Kostenpflichtangebote, kein automatisches Warten auf
  Erzeugungen.
- Bestehende Podcasts, Videos und Primärquellen bleiben erhalten; keine Folge wird
  wegen Titel oder Alter entfernt.
- Alle Auftrags-, Profil- und Notebookdaten bleiben außerhalb von Git
  ([Datenschutz](../governance/durable-rules.md#produkt-und-datenschutz)).

Betroffene Vertikale: **Themen** (`src/verticals/topics/topics.ts`,
`public/podcasts/`, `tests/verticals/topics`). Dokumentation: diese Spec und der
Entfall des Backlogeintrags in `docs/product/story-backlog.md`; keine weitere Doku.
Der Audioplayer bleibt unverändert und nutzt den bestehenden Vertrag aus
[Vertikalen und Grenzen](../architecture/verticals-and-boundaries.md#bestehende-vertikale-audioplayer).

## Entscheidungen

1. **Lokalen Auftragsstand wiederverwenden.** Die drei Aufträge liegen nur im
   Stand `%TEMP%\lernluchs-content-podcasts-20261210` (Profil
   `%TEMP%\lernluchs-notebooklm-01a15b4a\chrome-profile`) aus der Beauftragung am
   10.12.2026. `check` läuft mit `--state-dir` und `--profile` genau auf diesem
   Stand; der Auftrags-Key aus Thema, Monat und Quellmenge bleibt identisch,
   wodurch eine Doppelbeauftragung ausgeschlossen ist. Kein Kopieren in den
   dauerhaften Ordner, weil dort dieselben Themen bereits als ältere Aufträge
   (Oktober/November) liegen.
2. **Übernahme nach Podcast-Ablauf.** Fertigstellung, Titel, tatsächliche
   Gesamtlaufzeit, Deutsch und öffentlichen Zugriff unangemeldet prüfen; danach
   M4A herunterladen, unter `public/podcasts/` einbinden und die Wiedergabe in der
   App nachweisen. Das Audio bleibt trotz Primärquellen-Grundlage eine
   Sekundärquelle (`origin: "secondary"`).
3. **Datei- und Titelformat wie bei den drei bereits übernommenen
   Dezemberfolgen.** Dateiname `<topicId>-update-2026-12.m4a`,
   Quellentitel `Aktualisierung Dezember 2026: <generierter Folgentitel>`,
   `type: "audio-summary"`, `mediaType: "audio"`, `language: "de"`,
   `duration` aus der tatsächlich angezeigten Gesamtlaufzeit, `publishedAt` und
   `checkedAt` auf den Erzeugungstag, `previousCompletionUrl` als erhaltener
   Markierungsschlüssel. Bestehende persönliche Markierungen an alten Folgen
   bleiben dadurch unverändert.
4. **Reihenfolge.** Die neue Folge steht als erster Eintrag vor den bisherigen
   Sekundärquellen des Themas; Primärquellen bleiben unverändert davor.
5. **Arbeitsnotebooks bereinigen.** Nach gesicherter Einbindung und geprüfter
   Wiedergabe werden die drei für diese Folgen neu angelegten Arbeitsnotebooks
   gelöscht, vorher Zuordnung und SHA-256 der lokalen M4A-Kopien abgeglichen und
   nachher das Verschwinden aus der Notebook-Liste geprüft
   ([Podcast-Ablauf](../content/notebooklm-podcasts.md#fertiges-audio-übernehmen)).
   Audiodatei und `previousCompletionUrl` bleiben erhalten.

## Risiken und Abnahme

- **Falsche Zuordnung:** Titel, Laufzeit, Quellenanzahl und Artefaktlink werden je
  Thema einzeln geprüft; ein übernahmefähiger Eintrag setzt die unangemeldete
  Erreichbarkeit des Audio-Links voraus. Notebook-Link oder Anmeldeseite gelten
  nicht als Nachweis.
- **Bestandserhalt:** alle bisherigen Folgen je Thema bleiben in Katalog und Test
  erwartet; die Bestandszahl der NotebookLM-Folgen wird angepasst, nicht gelockert.
- **Quellengrenze:** je Thema ändert sich nur die Zahl der Sekundärquellen;
  Primärquellen und Quellenobergrenze bleiben unverändert.
- **Abnahme in der App:** Wiedergabe der drei neuen Folgen im lokalen Browser
  (Entwicklungsserver), tatsächliche Medienlaufzeit, Reihenfolge vor den älteren
  Folgen und Datumsangabe „Dez. 26“ nachweisen.
- **Pflichtsuite:** produktrelevante Änderung (Laufzeitinhalte) → vollständige
  lokale Pflichtsuite, Browser-E2E und Subagentenreview nach dem letzten GREEN.

## Fachliche Prüfung

Prüftag der Grundlagen: 10.12.2026 (Quellenprüfung in Spec 0113). Die Folgen sind
aus den textellen Primärquellen der drei Themen erzeugt und bleiben redaktionell
übertragene Sekundärquellen; die Tatsachengrundlage bleibt der bereits
freigegebene Themeninhalt:

| Thema | Primärquellen der Folge |
| --- | --- |
| `rag-pipelines` | Docling Chunking, Azure hybride Suche, Microsoft GraphRAG, Spring AI Retrieval Augmented Generation |
| `test-strength-and-assertions` | jqwik, PIT Basic Concepts, OpenJML Tutorial, JSpecify User Guide |
| `research-plan-tasks` | OpenAI Codex Leitfaden, GitHub Copilot Research/Plan/Iterate, Copilot AI-Nutzung optimieren, Boris Tane – How I Use Claude Code |

Die vollständigen Quellenauswahlen hat der Helfer vor der Übernahme gegen die
_importierten_ Quellen jedes Notebooks geprüft (Anzahl und Original-URLs).
Unsicherheit: Die gesprochenen Aussagen wurden nicht vollständig nachgehört;
nachgewiesen sind Sprache, Laufzeit, Quellenbasis und Aktualisierungsfokus.
Ein wesentlicher fachlicher Fehler ist nicht aufgefallen.

## Umsetzung und Nachweise

Nachweise werden während der Umsetzung ergänzt; noch nicht erbrachte Einträge
stehen ausdrücklich als offen.

| Schritt | Ergebnis |
| --- | --- |
| Aktivierung | Eigener Worktree `workspace-codex-primary`, Branch `codex/take-over-update-podcasts` auf `main` 7a4a159 (= `origin/main`), `worktree-guard start` ohne fremde Sperre, Arbeitsbaum sauber, keine aktive Spec. Node v24.22.1. |
| Fertigstellung geprüft | `notebooklm-podcasts.mjs check --state-dir <TEMP-Stand> --profile <TEMP-Profil>`: research-plan-tasks, rag-pipelines und test-strength-and-assertions jeweils `ready`; Exitcode 0. Unangemeldete Prüfung bestätigte je Titel, Laufzeit (20:31, 20:13, 18:47) und die Anzahl importierter Primärquellen je Thema (vier von vier). |
| Download geprüft | M4A über das Audio-Menü geladen, `ftyp`-Kopf, Größe und SHA-256 je Folge im lokalen Auftragsstand gehalten: 15.014.355, 14.799.902 und 13.749.543 Bytes. |
| RED: drei Aktualisierungsfolgen im Katalog | `topics.test.ts` auf die drei Folgen erweitert (Reihenfolge, Laufzeit, Prüftag, Markierungsschlüssel, Bestandsquellen; Bestandszahl 83 → 86): 31 bestanden, 2 fehlgeschlagen; 1,76 s; Exitcode 1. |
| GREEN: M4A eingebunden und Katalogeinträge ergänzt | `npm run --silent test:unit -- --vertical topics`: 367 bestanden; 71,70 s; Exitcode 0. `relevanceId` der Test-Folge ist `mutation:test-strength-and-assertions`, weil `relevance.ts` für das Thema nur die drei Teilaspekte führt und ihr Schwerpunkt die Aussage gegen reine Zeilenabdeckung ist. |
| Browserabnahme Wiedergabe | Eigener Entwicklungsserver auf Port 5273 (`LERNLUCHS_DEV_PORT` aus `.env.local`), Chrome: alle drei Folgen tatsächlich abgespielt, Medienlaufzeit je auf unter 1 s Abweichung bestätigt, Abspielquelle `/podcasts/<Thema>-update-2026-12.m4a`, neuer Eintrag jeweils zuerst unter „Sekundärquellen“, Datumsangabe „Dez. 26“; Exitcode 0. |
| Notebook-Bereinigung | Vorher Zuordnung und SHA-256 der Bestandkopien abgeglichen, dann die drei Arbeitsnotebooks gelöscht und nach Neuladen als nicht mehr vorhanden geprüft; Audiodateien unverändert. Auftragsstand lokal auf `integrated` mit Löschzeitpunkt gesetzt. |
| Pflichtsuite und Sicherheit | `npm run check` grün (Exitcode 0): Format, Lint, Typen, 12 Runner-Selbsttests, 367 Unit-/Komponententests, 45 Inhaltsprüfungen, Architektur, Lizenzen, Build. Vollständige Desktop-/Mobil-Chromium-E2E: 119 bestanden, 1 übersprungen; 96,84 s; Exitcode 0. Offline-OSV-Lockfile-Scan mit lokaler npm-Datenbank: 246 Pakete, keine Treffer; Exitcode 0. Abhängigkeiten und Lockfile unverändert, deshalb gilt der frühe Lockfile-Nachweis weiter. |
| Einmaliges fokussiertes Subagentenreview | Siehe Abschnitt unten: sieben Vorschläge, keine Funktions-, Datenschutz- oder Regelverletzung. Fünf umgesetzt, zwei als Kandidaten abgelehnt. |
| Erneuerte Prüfungen nach Review | `npm run check` erneut grün (Exitcode 0): Format, Lint, Typen, 12 Runner-Selbsttests, 367 Unit-/Komponententests, 45 Inhaltsprüfungen, Architektur, Lizenzen, Build. Erneuerte vollständige Desktop-/Mobil-Chromium-E2E: 119 bestanden, 1 übersprungen; 96,88 s; Exitcode 0. Topics-Test einzeln: 33 bestanden; 1,50 s; Exitcode 0. |
| Abschließende Prüfungen und Freigabe | Manuelle Abnahme im Browser durch den Entwickler erfolgt: Wiedergabe der drei übernommenen Folgen auf dem Entwicklungsserver bestätigt. Commit-Freigabe und Auftrag zur Veröffentlichung nach `origin/main` erteilt. Arbeitsbaum, gestagter Diff und Whitespace vor dem Commit geprüft; `git diff --check` ohne Befund. |

### Behandlung des Subagentenreviews

Geprüft wurden die Änderungen dieser Story gegen `main` 7a4a159 im zugeordneten
Worktree: `src/verticals/topics/topics.ts` (45 Ergänzungen, keine Löschung),
`tests/verticals/topics/topics.test.ts` und die drei neuen M4A-Dateien in
`public/podcasts/`. Maßstab war
[Subagentenreview nach jeder Story](../../quality/code-review.md) mit den dortigen
Lesegrenzen.

1. **Krasse Unterprüfung der übernommenen Folge** (Vorrang: hoch): die
   Vor-Erwartung prüfte die bisherigen Folgen nur als Teillistenmenge. Umgesetzt:
   exakte `toEqual`-Erwartung auf Markierungsschlüssel und vollständige, geordnete
   Liste der bisherigen Folgen.
2. **Dieselbe Prüfung für alle betroffenen Themenzeilen** (mittel): umgesetzt. Die
   Listen hat ein Skript aus `topics.ts` abgeleitet, dabei die bisherigen
   Hand-Erwartungen als Bedingung geprüft und bei Abweichung abgebrochen; alle
   23 Zeilen stimmen überein. Die Listen stehen jetzt als feste Werte im Test,
   eine gelöschte alte Folge fällt also auf.
3. **Kommentar an der Bestandszahl** (niedrig): umgesetzt; er nennt jetzt
   80 migrierte Folgen und sechs Dezember-Aktualisierungen.
4. **Irreführender Testname** (niedrig): der Name sprach von Primärquellen,
   obwohl alle geprüften Folgen `origin: "secondary"` sind. Umsetzung:
   `places each adopted update podcast first and retains the earlier audio`.
5. **Leere Zeilen im Test** (niedrig): nicht übernommen. Sie stehen unverändert im
   Basisstand und gehören nicht zu dieser Story.
6. **Gemeinsamer Builder für Podcast-Quellen** (mittel): nicht übernommen. Es
   bleiben reine Datenlisten in einer Vertikale; eine Abstraktion jetzt würde den
   Umbau vorwegnehmen, der mit der Backlog-Story „18 weitere Aktualisierungsfolgen“
   fachlich zusammenhängt. Kandidat, kein belegter Fehler.
7. **Spec-Formulierung zur Doku** (niedrig): umgesetzt; die Spec nennt jetzt
   diesen Dokumentationsumfang einschließlich des entfallenen Backlogeintrags.

## Arbeitsstand und nächste Schritte

Erledigt: Aktivierung, Fertigstellungsprüfung, Download, RED, Übernahme in
`topics.ts` und `public/podcasts/`, GREEN, Browsernachweis der Wiedergabe,
Notebook-Bereinigung, vollständige Pflichtsuite mit Desktop-/Mobil-E2E und
Offline-OSV-Scan, fokussiertes Subagentenreview mit Behandlung aller sieben
Vorschläge, erneuerte Pflichtsuite und E2E auf dem endgültigen Stand sowie die
manuelle Abnahme im Browser.

Nach dem Abschluss: Spec im selben Commit nach
`implemented/0115-take-over-update-podcasts.md` archivieren, Veröffentlichung auf
Auftrag nach `origin/main`. Die noch offenen 18 Aktualisierungsfolgen bleiben eine
eigene Backlog-Story.
