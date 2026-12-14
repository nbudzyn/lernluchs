# Ausstehende Aktualisierungspodcasts beauftragen, abrufen und einbinden

Fortsetzung der ausdrücklich beendeten Story nach
[Spec 0116](../implemented/0116-eighteen-update-podcasts.md):
je eine deutsche Folge ausschließlich zu den Ergänzungen vom Dezember 2026 für 18 Themen.
Drei Folgen sind beauftragt und gestartet, 15 Aufträge sind vollständig vorbereitet.
Auftragsstand und Browserprofil liegen außerhalb von Git und sind flüchtig: Fehlt
der Stand, ergibt `plan` aus `topics.ts` dieselben Auftrags-Keys, wodurch
Doppelaufträge auch danach ausgeschlossen bleiben.

**Auftragsstand (Stand 14.12.2026, 21:34 UTC):** eingebunden `java-ai-applications`,
`web-security-baseline`, `coding-agent-context-and-trust-boundaries`,
`tdd-for-domain-behavior`, `dependency-security-assessment`,
`local-model-stack-evaluation`, `spec-driven-development-openspec`,
`module-boundaries-and-public-interfaces`, `review-and-accept-ai-generated-changes`;
beauftragt und in Erzeugung `focused-git-commits`; nicht beauftragt
`coding-agent-interface-selection`, `agent-skills-and-commands`,
`codegraphs-for-large-repos`, `agent-tool-and-mcp-permissions`,
`agent-protocol-integration`, `deterministic-agent-verification-gates`,
`agent-evals-and-traces`, `coding-harness-design` — je mit Grund in
[Ausstehende Themen einzeln](#ausstehende-themen-einzeln).

**Umfang:**

1. Auftragsstand unangemeldet prüfen (`check` je Thema): Fertigstellung, generierter
   Titel, tatsächliche Laufzeit, Deutsch und Anzahl importierter Primärquellen.
2. Die 15 vorbereiteten Aufträge beauftragen, sobald die Oberfläche wieder einen der
   beiden kostenlosen Wege anbietet; sofortige und spätere Erzeugung ausschöpfen und
   nach jedem bestätigten Auftrag das nächste Thema nehmen.
3. Fertige Folgen nach [Podcast-Ablauf](../../content/notebooklm-podcasts.md) übernehmen:
   M4A laden, `public/podcasts/<topicId>-update-2026-12.m4a`, Titel
   `Aktualisierung Dezember 2026: <generierter Folgentitel>`, eigene
   `publishedAt`/`checkedAt`, `previousCompletionUrl` als Markierungsschlüssel,
   jeweils erster Eintrag vor den bisherigen Sekundärquellen. Bestandszahl der
   NotebookLM-Folgen von 86 auf 104 erhöhen (ohne `java-ai-applications` 103).
4. Vor der Übernahme von `java-ai-applications` die ausdrücklich freigegebene
   redaktionelle Entscheidung einholen, welche der 20 bestehenden Quellen entfällt;
   ohne diese Freigabe wird diese Folge nicht eingeordnet und die übrigen 17 Folgen
   werden ohne sie übernommen.
5. Arbeitsnotebooks nach gesicherter Einbindung und geprüfter Wiedergabe löschen.

**Akzeptanz:**

- Jede beauftragte Folge ist als lokale Audiodatei mit eigenem Themeneintrag
  eingebunden oder einzeln mit Grund ausgestellt; kein Thema hat zwei Aufträge.
- Wiedergabe im lokalen Browser mit tatsächlicher Medienlaufzeit, Reihenfolge vor den
  älteren Folgen und Datumsangabe „Dez. 26“.
- Bestehende Folgen und Primärquellen unverändert; keine Quelle ohne ausdrückliche
  Freigabe entfernt.
- Kein Abo, kein Upgrade, keine bezahlte API, kein Warten auf eine
  Kontingentrücksetzung; weiterhin ausstehende Themen einzeln melden.
- Übernahme und Bereinigung im selben Commit wie die Spec-Archivierung, höchstens
  zwei fachliche Vertikale.

Grundlagen: [Podcast-Ablauf](../../content/notebooklm-podcasts.md) besonders
„Bei geänderter Oberfläche“, [Inhalts- und Podcastplan](../implemented/0113-content-updates.md#inhalts--und-podcastplan).
Der Helfer `scripts/notebooklm-podcasts.mjs` versteht Knopf- und Reiter-Angebot sowie
die verzögert bestätigte Linkfreigabe bereits.

## Ziel und Nicht-Ziele

Die drei fertiggestellten Folgen sind als lokale Audiodateien mit eigenem
Themeneintrag eingebunden und in der App abgespielt; die 15 vorbereiteten Aufträge
sind beauftragt oder einzeln mit Grund ausgestellt.

- Nicht-Ziele: keine weiteren Themen, keine neuen oder geänderten Thementexte,
  Praxisziele, Lernpfade, Fragen oder Lernchecks, keine Abos, Upgrades, Bezahlwege
  und kein Warten auf Erzeugungen.
- Bestehende Folgen bleiben erhalten. Primärquellen bleiben unverändert; die
  ausgenommene redaktionelle Entscheidung steht in Entscheidung 3.
- Auftrags-, Profil- und Notebookdaten bleiben außerhalb von Git
  ([Datenschutz](../../governance/durable-rules.md#produkt-und-datenschutz)).

Betroffene Vertikale: **Themen** (`src/verticals/topics/topics.ts`,
`public/podcasts/`, `tests/verticals/topics`). Der Audioplayer bleibt unverändert
([Vertikalen und Grenzen](../../architecture/verticals-and-boundaries.md#bestehende-vertikale-audioplayer)).
Helfer `scripts/notebooklm-podcasts.mjs` und seine Tests in `tests/tooling` bleiben
unverändert; die Wiederverwendung der lokalen Abläufe unter Entscheidung 5 ändert
keine Datei im Repository. Dokumentation: diese Spec, der Entfall des
Backlogeintrags und der neue Backlogeintrag „Restliche Aktualisierungspodcasts des
Dezembers beauftragen und übernehmen" für die neun verbleibenden Folgen.

## Entscheidungen

1. **Lokalen Stand wieder verwenden.** Die Aufträge liegen unverändert im
   Statusverzeichnis `<TEMP-Stand>` mit Browserprofil `<TEMP-Profil>` aus der
   Beauftragung am 10.12.2026; `check` und `start` laufen mit genau diesem Stand.
   Der Auftrags-Key aus Themen-ID, Monat und sortierten Primärquellen-URLs
   schließt Doppelaufträge aus.
2. **Reihenfolge nach Podcast-Ablauf.** Zuerst die fertigen Folgen herunterladen,
   dann die 15 vorbereiteten Aufträge in einem Lauf beauftragen, danach einbinden.
   Stopp nur nach dem Stoppkriterium des
   [Podcast-Ablaufs](../../content/notebooklm-podcasts.md#auftrag-und-stoppkriterium);
   kein Warten auf Erzeugungen, keine eingerichtete Wiederaufnahme.
3. **`java-ai-applications` gibt die einzige sekundäre Textquelle ab.** Der
   Entwickler hat am 11.12.2026 ausdrücklich freigegeben, dass
   „Emerging Patterns in Building GenAI Products“ (martinfowler.com, veröffentlicht
   25.02.2025) entfällt. Grund gegen die geprüften Alternativen: Der Auftrags-Key
   besteht nur aus textuellen Primärquellen. Fiele eine Primärquelle weg, gälte das
   Thema künftig als nicht beauftragt und ein Doppelauftrag wäre möglich; die
   Secondary-Entfernung lässt den Key unverändert. Das Thema bleibt bei 20 Quellen
   (15 Primärtext und 5 eigene Folgen, die neue Folge in den fünf mitgezählt), die
   vier bisherigen Folgen bleiben.
4. **Bestandszahl je eingebundener Folge erhöhen.** Die Zahl der
   NotebookLM-Folgen steigt von 86 um je eine tatsächlich eingebundene Folge;
   Ziel bei allen 18 Folgen ist 104. Nicht eingegangene Folgen werden in dieser
   Spec einzeln ausgestellt, die Zahl wird nicht gelockert. Erreicht sind 95
   (neun eingebunden); die neun ausstehenden Folgen stehen einzeln in
   [Ausstehende Themen einzeln](#ausstehende-themen-einzeln).
5. **Tab-Ansammlung lokal beheben, ohne Helferänderung.** Das Profil öffnete bei
   jedem Start seinen Wiederherstellungszustand mit 13 bis 14 alten
   NotebookLM-Tabs. Der Entwickler hat am 11.12.2026 entschieden, dass der
   Wiederherstellungszustand des Profils vor jedem Lauf lokal gelöscht wird; der
   Helfer bleibt unverändert. Angemeldete Cookies bleiben erhalten, das persönliche
   Browserfenster des Entwicklers wird nicht angefasst.
6. **Ein Commit für die Übernahme.** Audiodateien, Katalogeinträge,
   Notebook-Bereinigung und Spec-Archivierung gehören in denselben Commit; die
   Commitgrenze von zwei fachlichen Vertikalen hält, weil nur **Themen** ändert.

## Risiken und Abnahme

- **Kontingent oder Oberflächenänderung:** Verbleibende Themen einzeln ausweisen;
  kein Upgrade, keine automatische Wiederaufnahme. Bei Oberflächenfehlern zuerst
  lokale Diagnose und die vorhandenen Helfer im Statusordner prüfen.
- **Repo-Größe:** Neun M4A-Dateien in diesem Commit, je Thema 11 bis 18 MB, zusammen
  138 330 513 B. `public/podcasts` hält damit 95 Dateien mit 868 998 135 B; der
  Deploymentordner `dist` des finalen Standes misst 1 195 884 964 B und wird über
  `upload-pages-artifact` auf GitHub Pages gestellt (`.github/workflows/pages.yml:36`).
  Für die Site ist ein Richtwert von 1 GB je Site dokumentiert, geprüft wird die Größe
  von keinem lokalen Lauf (`verify-build` prüft nur die lokalen KI-Assets). Die Zahlen
  stehen hier als Entscheidungsanker: Die restlichen neun Folgen kämen mit etwa
  138 MB hinzu; ob die Pages-Grenze dann erreicht ist, lässt sich aus dem Repository
  nicht entscheiden.
- **Bestandserhalt:** Alle bisherigen Folgen je Thema bleiben erwartet; die
  Abnahme prüft die neue Folge als ersten Sekundäreintrag und die unveränderte
  Reihenfolge der bisherigen.
- **Quellengrenze:** Je Thema ändert sich nur die Zahl der Sekundärquellen,
  ausgenommen Entscheidung 3.
- **Browserabnahme:** Wiedergabe der neuen Folgen im lokalen Browser mit
  tatsächlicher Medienlaufzeit, Reihenfolge vor den älteren Folgen und
  Datumsangabe „Dez. 26“.
- **Pflichtsuite:** Produktrelevante Änderung an Laufzeitinhalten und
  Vertikaltests → vollständige lokale Pflichtsuite, Browser-E2E und einmaliges
  fokussiertes Subagentenreview nach dem letzten GREEN.

## Fachliche Prüfung

Prüftag der Grundlagen: 10.12.2026 (Quellenprüfung und je Thema festgelegter Fokus
stehen in [Spec 0113](../implemented/0113-content-updates.md#inhalts--und-podcastplan)).
Die übernommenen Folgen sind aus den textuellen Primärquellen des Themas erzeugt und
bleiben redaktionell übertragene Sekundärquellen; die Tatsachengrundlage ist der
freigegebene Themeninhalt. Ungewiss: Die gesprochenen Aussagen werden nicht
vollständig nachgehört; nachgewiesen werden Sprache, tatsächliche Laufzeit,
Quellenbasis und Aktualisierungsfokus Dezember 2026. Die Titel der erzeugten Folgen
stammen von NotebookLM und werden ohne Umbenennung übernommen.

## Ausstehende Themen einzeln

Von den 18 Themen sind neun Folgen eingebunden, ein Auftrag ist bestätigt und in
Erzeugung, acht Themen sind nicht beauftragt. Kein Thema hat zwei Aufträge. Die
Beauftragungsläufe ab 18:46 boten zuletzt keinen kostenlosen Weg mehr an; der
Diagnoseauszug des Dialogs für `focused-git-commits` hält fest:
„Nutzungslimit für KI erreicht. Alle Funktionen wieder verfügbar ab: 21:27.",
der Knopf „Später generieren" deaktiviert, betätigbar nur noch „Upgrade durchführen".
Nach der Rücksetzung bestätigte der Lauf um 21:34 UTC genau diesen Auftrag; derselbe
Lauf meldete für die acht verbleibenden Themen unverändert `importing` — der
Quellenimport war nicht abgeschlossen, darum war kein Angebotsdialog erreichbar. Der
Entwickler hat weitere Beauftragungsläufe und jedes Warten ausdrücklich beendet. Nach
dem [Stoppkriterium](../../content/notebooklm-podcasts.md#auftrag-und-stoppkriterium)
bedeutet das: kein Abo, kein Upgrade, keine bezahlte API, kein Warten auf eine
Rücksetzung und keine eingerichtete Wiederaufnahme. Zeitstempel stehen in UTC.

| Thema                                          | Auftragsstand                                | Grund                                                                                                                                              |
| ---------------------------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `focused-git-commits`                          | bestätigt 21:34, Erzeugung läuft             | Beim letzten Prüflauf 22:34 (lokale Uhr) noch keine fertige Folge; Erzeugungen werden nicht abgewartet.                                              |
| `coding-agent-interface-selection`               | Quellen noch im Import (`importing`), Auftrag nie gestellt | Im Beauftragungslauf 21:29–21:34 UTC einzeln als `importing` gemeldet; ohne abgeschlossenen Quellenimport erscheint kein Angebotsdialog. Zuvor sperrte das Nutzungslimit die kostenlose Erzeugung. |
| `agent-skills-and-commands`                      | Quellen noch im Import (`importing`), Auftrag nie gestellt | wie die Zeile zuvor: im selben Lauf einzeln als `importing` gemeldet.                                                              |
| `codegraphs-for-large-repos`                     | Quellen noch im Import (`importing`), Auftrag nie gestellt | wie oben, einzeln gemeldet.                                                                                                        |
| `agent-tool-and-mcp-permissions`                 | Quellen noch im Import (`importing`), Auftrag nie gestellt | wie oben, einzeln gemeldet.                                                                                                        |
| `agent-protocol-integration`                     | Quellen noch im Import (`importing`), Auftrag nie gestellt | wie oben, einzeln gemeldet.                                                                                                        |
| `deterministic-agent-verification-gates`         | Quellen noch im Import (`importing`), Auftrag nie gestellt | wie oben, einzeln gemeldet.                                                                                                        |
| `agent-evals-and-traces`                         | Quellen noch im Import (`importing`), Auftrag nie gestellt | wie oben, einzeln gemeldet.                                                                                                        |
| `coding-harness-design`                          | Quellen noch im Import (`importing`), Auftrag nie gestellt | wie oben, einzeln gemeldet.                                                                                                        |

Ein späterer `start`-Lauf setzt dieselben Aufträge fort, weil der Auftrags-Key aus
Themen-ID, Monat und sortierten Primärquellen unverändert bleibt. Themen mit
eingebundener Folge bleiben dafür aus der Liste, damit kein zweiter Auftrag entstehen
kann.

## Umsetzung und Nachweise

Erbrachte Nachweise stehen mit Ergebnis und Laufzeit da; nicht erbrachte Einträge
benennen ihren Grund.

| Schritt                                            | Ergebnis                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Einstieg                                           | `worktree-guard review`: eigener permanenter Codex-Worktree, Arbeitsbaum sauber, keine aktive Spec, keine fremde Sperre. `git fetch origin`: lokales `main` = `origin/main` = 92ab720. `worktree-guard start` ohne `-Turn`-Konflikt auf neuen Branch `codex/pending-update-podcasts`. Node v24.22.1 über die vorhandene Node-24-Laufzeit.                                                                                                                                  |
| Aktivierung                                        | Story wortgetreu als diese Spec übernommen, danach aus dem Backlog entfernt. Entscheidungen 3 und 5 vor der ersten Umsetzung beim Entwickler geklärt und ausdrücklich freigegeben.                                                                                                                                                                                                                                                                                         |
| Auftragsstand geprüft                              | `check` unangemeldet über die vier betroffenen Themen, Exitcode 0: `java-ai-applications` bereit (19:54, 15 Quellen), `web-security-baseline` bereit (22:18, 8 Quellen), `coding-agent-context-and-trust-boundaries` bereit (21:15, 3 Quellen), `local-model-stack-evaluation` weiterhin `imported`. Je Thema sind Titel, tatsächliche Laufzeit, Deutsch und die importierte Quellenanzahl gegen den Auftrag geprüft; öffentliche Zugänglichkeit ohne Anmeldung bestätigt. Zweiter `check`-Lauf am 14.12., Exitcode 0: zusätzlich `tdd-for-domain-behavior` bereit (24:19, „Canon TDD und Googles Testregeln für Java“) und `dependency-security-assessment` bereit (17:14, „Anti-KI-Klauseln bedrohen moderne Software-Pipelines“), je mit `language: de`, geprüfter Quellenbasis und freigegebenem öffentlichen Link; beide danach in `ready-podcasts.json`. |
| Bereinigung des Automatisierungsprofils            | Wiederherstellungszustand des Profils vor jedem Lauf lokal gelöscht (je Lauf 4 bis 10 Sitzungs- und Tab-Dateien, ausschließlich `notebook.google.com`); Anmeldedaten unverändert. Nach Entscheidung 5 keine Datei im Repository geändert.                                                                                                                                                                                                                                                  |
| Download geprüft                                   | Neun M4A aus dem Auftragslink geladen; je Folge Form, Größe und SHA-256 gegen den Auftragswert verglichen: `java-ai-applications` 14 571 378 B / `B6444736…391D`, `web-security-baseline` 16 325 305 B / `691B3DC7…ABDC`, `coding-agent-context-and-trust-boundaries` 15 551 756 B / `7082355E…ABB46`, `tdd-for-domain-behavior` 17 788 100 B / `E5C89163…06A0E`, `dependency-security-assessment` 12 615 757 B / `28B368B4…30715`, `local-model-stack-evaluation` 16 986 448 B / `F8492313…DFA7`, `spec-driven-development-openspec` 16 842 218 B / `431F4299…6884`, `module-boundaries-and-public-interfaces` 11 399 157 B / `CAD12A7C…0989`, `review-and-accept-ai-generated-changes` 16 250 394 B / `DC594D94…171E`. Je Folge stimmt die SHA-256 der Bestandsdatei mit Download und Auftragswert überein (Abgleichlauf über alle neun Folgen, Exitcode 0).                                                                                                                                                                                                                                                                                                                                                   |
| RED: neue Folgen im Katalog                        | Erwartung an Bestand (91), Reihenfolge und Markierungsschlüssel vor der Einbindung geschrieben. Erster Lauf über `tests/verticals/topics/topics.test.ts`: 30 bestanden, 3 fehlgeschlagen (Exitcode 1) — Bestandszahl, fehlende Folgen, Reihenfolge. Zweiter Lauf nach ergänzten Fällen für `java-ai-applications` und `tdd-for-domain-behavior`: 31 bestanden, 2 fehlgeschlagen (Exitcode 1). Dritter RED-Lauf nach den Fällen für die vier weiteren Folgen (Bestand 95, je ein Fall für Reihenfolge und Markierungsschlüssel): Exitcode 1 mit dreizehn Weich-Erwartungen; dabei fielen zwei doppelt angelegte Fälle für `local-model-stack-evaluation` und `module-boundaries-and-public-interfaces` auf, die die Schleife schon hatte — die neuen Fälle sind entfernt und die bestehenden erwartet aktualisiert. |
| GREEN: M4A eingebunden und Katalogeinträge ergänzt | Neun Dateien `public/podcasts/<topicId>-update-2026-12.m4a` und je ein Katalogeintrag als erster Sekundäreintrag vor den bisherigen Folgen: Titel `Aktualisierung Dezember 2026: <generierter Titel>`, eigene `publishedAt`/`checkedAt`, `previousCompletionUrl` als Markierungsschlüssel. Dritter Lauf: 33 bestanden, Exitcode 0; Bestandszahl 91. Nach den vier weiteren Folgen: Inhalte-Prüfung 45 bestanden, Exitcode 0; Bestandszahl 95; die vollständige Suite im finalen Stand zählt 370 Einheitstests (Zeile „Pflichtsuite und Sicherheit"). `java-ai-applications` bleibt bei 20 Quellen, die freigegebene Textquelle ist entnommen (Entscheidung 3).                                                                                                                                                                                                                                                                                                                                                                                              |
| Beauftragung der 15 vorbereiteten Aufträge         | Drei `start`-Läufe über die vorbereiteten Themen, jeweils nach lokaler Tab-Bereinigung, mit demselben Stand und Profil; Themen mit eingebundener Folge waren aus der Liste genommen, damit kein zweiter Auftrag entstehen konnte. Sieben bestätigte Aufträge (UTC): `local-model-stack-evaluation` 18:46, `spec-driven-development-openspec` 18:46, `module-boundaries-and-public-interfaces` 18:47, `tdd-for-domain-behavior` 18:47, `dependency-security-assessment` 18:49, `review-and-accept-ai-generated-changes` 19:44, `focused-git-commits` 21:34. Nach jedem bestätigten Auftrag rückte das nächste Thema nach. Gestoppt nach dem Stoppkriterium: erster Lauf mit Dialog-Zeitüberschreitung bei `review-and-accept-ai-generated-changes` (`notebooklm-podcasts.mjs:332`), zweiter mit Radio-Zeitüberschreitung bei `focused-git-commits` (`notebooklm-podcasts.mjs:268`); die Dialogdiagnose zeigt das Nutzungslimit und ein deaktiviertes „Später generieren“. Der dritte Lauf bestätigte `focused-git-commits` nach der Rücksetzung und meldete die acht übrigen Themen als `importing`; der Entwickler hat weitere Läufe beendet. Neun der fünfzehn Folgen sind eingebunden, eine erzeugt noch, acht blieben unbeauftragt — einzeln in [Ausstehende Themen einzeln](#ausstehende-themen-einzeln).                                                                                                                                                                                                                                                                                                                                             |
| Browserabnahme Wiedergabe                          | Lokale App im Chromium-Fenster, alle neun Folgen nacheinander, Exitcode 0: gemessene Medienlaufzeit 1194,9 s / 1338,8 s / 1275,3 s / 1458,9 s / 1034,3 s / 1393,1 s / 1381,3 s / 934,4 s / 1332,7 s gegen 19:54 / 22:18 / 21:15 / 24:19 / 17:14 / 23:13 / 23:01 / 15:34 / 22:12 (Abweichung unter einer Sekunde), `paused: false`, Abspielpfad `/podcasts/<topicId>-update-2026-12.m4a`, jeweils erstes Sekundärquellen-Listenelement und Datumsangabe „Dez. 26“. Geprüfte Folgen: 9. Einzelergebnisse in `local-playback-updates.json` außerhalb von Git.                                                                                                                                                                                                                                                                                                                                                                                              |
| Notebook-Bereinigung                               | Nach Abgleich von Bestand, Katalog, Markierungsschlüssel und beiden SHA-256-Werten (Exitcode 0) die neun Arbeitsnotebooks über „Projektaktionen → Löschen“ entfernt (Bestätigungsdialog „Freigegebenes Notebook löschen?“) und je Thema nach Neuladen der Notizbuchliste als nicht mehr vorhanden geprüft; Zeitstempel 2026-12-14T20:18Z für die ersten fünf und 2026-12-14T21:29Z für die vier folgenden im lokalen Auftragsstand. Das Notizbuch des noch laufenden Auftrags `focused-git-commits` bleibt erhalten.                                                                                                                                                                                                                                                                                                                                                                                                     |
| Pflichtsuite und Sicherheit                        | `npm run check` im finalen Stand mit neun Folgen, Exitcode 0: Format unverändert, `oxlint` 0 Warnungen und 0 Fehler, Typprüfung durch, `test:runner` 12 von 12, `test:unit` 370 bestanden (135,85 s), Inhalte-Prüfung 45 bestanden, Architektur ohne Abhängigkeitsverletzung (225 Module, 553 Verbindungen) und mit zulässiger Vertikalgrenze, Lizenzen geprüft, Build erfolgreich. Desktop-/Mobil-E2E (`--workers=4`) im finalen Stand: 119 bestanden, 1 übersprungen, 119,49 s, Exitcode 0. Beide Läufe sind nach den umgesetzten Reviewvorschlägen erneuert. Vorerst war ein E2E-Lauf mit fünf Folgen 117 bestanden und 2 Fehler (Exitcode 1) — die neue Folge erhöht die Relevanzsymbole des Themas „Fachverhalten mit TDD absichern" von 8 auf 9; Erwartung in `e2e/verticals/topics/relevance.spec.ts` auf 9 gesetzt und hergeleitet begründet. |
| Fokussierte Subagentenreviews                      | Zwei Reviewläufe nach [Reviewvertrag](../quality/code-review.md) gegen 92ab720, jeder mit eigenem Kontext und nur lesend: der erste nach dem GREEN mit fünf Folgen (Vorschläge V1 bis V6), der zweite nach dem GREEN des finalen Standes mit neun Folgen (Vorschläge V7 bis V11) — der Stand hatte sich nach dem ersten Lauf geändert. Behandlung aller elf Vorschläge in [Subagentenreview und Behandlung](#subagentenreview-und-behandlung). Die nach dem zweiten Lauf umgesetzten Änderungen (Hilfsfunktion und Bezeichner im Unit-Test, Zahlentexte und Risiken der Spec) belegt die erneuerte Pflichtsuite mit anschließendem E2E-Lauf. |
| Abschließende Prüfungen und Freigabe               | Diff gegen `main`: `src/verticals/topics/topics.ts`, `tests/verticals/topics/topics.test.ts`, `e2e/verticals/topics/relevance.spec.ts`, `docs/product/story-backlog.md`, neue Spec und neun M4A unter `public/podcasts/` (14 Pfade). Die Regelfunktion `verticalsFromPaths` aus `scripts/check-vertical-scope.mjs` auf genau diese Pfade angewandt ergibt `["topics"]` — genau eine Vertikale, Doku und Binärdateien zählt die Regel nicht; der Commit-Streckenlauf des Skripts meldet vor dem Commit „0 Commit(s)" und wird nach dem Commit erneut geführt. Arbeitsbaum enthält ausschließlich diese Dateien; `git diff --check main` ohne Befund. Keine fremden Änderungen gestagt. Manuelle Abnahme im Browser am 14.12.2026 erfolgt (je Folge abgespielt, Reihenfolge und Datumsangabe gesehen); Freigabe für einen Commit erteilt. Archivierung als `docs/changes/implemented/0117-pending-update-podcasts.md` im selben Commit.                                                                                                                                                                                                                                                                                                                                         |

Die Prüftage der übernommenen Folgen stammen aus den Helfer-Aufzeichnungen je Lauf.
Die Rechneruhr sprang während der Story von `2026-12-11` auf `2026-12-14`; die Folgen
behalten den Prüftag ihres eigenen Laufs. Die Zerlegung des Bestands steht nur im
Kommentar von `tests/verticals/topics/topics.test.ts`, damit sie nicht zweiterhand
veraltet. Die Datumsangabe in der App bleibt „Dez. 26“. Ein Nachhören der
gesprochenen Inhalte fand nicht statt (siehe Fachliche Prüfung).

## Subagentenreview und Behandlung

Zwei Reviewläufe nach [Reviewvertrag](../quality/code-review.md), beide mit eigenem
Kontext, nur lesend, Diff gegen 92ab720 im zugeordneten Worktree, Umfang ausschließlich
die Vertikale **Themen** mit ihren Tests, dem E2E-Fall der Vertikale und der Doku. Der
erste Lauf nach dem GREEN mit fünf Folgen brachte die Vorschläge V1 bis V6. Nach den
vier weiteren übernommenen Folgen prüfte ein zweiter Lauf den finalen Stand (Pflichtsuite
und E2E zuvor grün) und brachte V7 bis V11. Alle elf Vorschläge sind behandelt; die nach
dem zweiten Lauf geänderten Dateien sind durch die erneuerte Pflichtsuite und den
erneuerten E2E-Lauf belegt.

| Vorschlag                                                                                                                     | Behandlung                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| V1 (hoch): Nachweise und Auftragsstand bilden den Ist-Stand nicht ab                                                          | umgesetzt: Auftragsstand auf den Prüftag 14.12.2026 gezogen, alle Nachweiszeilen mit Ergebnis und Exitcode gefüllt, die erreichte Bestandszahl als Ergebnis ergänzt und die ausstehenden Themen einzeln im eigenen Abschnitt. Die Behandlung dieser Zeile nennt keine Bestandszahlen mehr, damit sie mit dem Stand nicht mitlaufen muss.                                                                                                                                                                                                                              |
| V2 (mittel): Java-Test wiederholt die geteilte Fallschleife mit Positionsarithmetik                                            | teilweise umgesetzt: die Positionsarithmetik (`secondary[1]`, `secondary[4]`, `secondary[index + 2]`) ist durch Nachschlagen über den Markierungsschlüssel ersetzt und die redundante Eindeutigkeitsprüfung entfallen; der Test heißt jetzt „keeps all five Java podcast episodes with their earlier content“. Eine vollständige Aufnahme in die geteilte Fallschleife ist abgelehnt, weil diese nur Reihenfolge und Schlüssel prüft, der Java-Test aber die redaktionellen Inhaltserwartungen (Titel, Laufzeit, Prüftag je bisherige Folge) trägt — diese Felder für alle sechsundzwanzig Fälle der Schleife zu fordern wäre eine neue Anforderung (Reviewvertrag: keine neuen Anforderungen im Review). |
| V3 (mittel): Titelkonvention der Übernahme war ungeprüft                                                                       | umgesetzt: die bestehende Folgeschleife von „ships every NotebookLM podcast …“ prüft jetzt für alle fünfzehn Aktualisierungsfolgen zusätzlich, dass der Dateiname beim Thema liegt (`podcasts/<topicId>-update-…`), der Titel mit `Aktualisierung <Monat> <Jahr>: ` beginnt und `publishedAt` zum Monatsordner der Datei gehört. Kein neuer Testkörper, keine neue Anforderung.                                                                                     |
| V4 (mittel): Toter Anker durch den Backlog-Entfall                                                                               | nicht geändert: `docs/changes/implemented/0116-eighteen-update-podcasts.md:204` verweist auf die damalige Backlog-Überschrift, die mit dieser Story entfällt. Archivierte Specs werden nicht nachträglich editiert; tote Anker auf entfallene Backlog-Stories gibt es im Bestand bereits (etwa `gamification-patterns.md:6` auf `story-backlog.md#eine-passende-gamification-idee-umsetzen`). Der Verweis bleibt als historischer Beleg stehen.                                        |
| V5 (niedrig): Aufschlüsselung der Bestandszahl passte nicht zum Katalog                                                        | umgesetzt: Kommentar auf die messbare Zerlegung gestellt. Nach V7 steht diese Zerlegung nur noch im Testkommentar von `topics.test.ts`; die Spec wiederholt sie nicht, sondern verweist auf die Quelle.                                                                                                                                                                                                                                              |
| V6 (niedrig): Hartkodierte Spieldauer im E2E-Fall `topic-sources.spec.ts:98`                                                   | nicht geändert: der Fall prüft die Quellenanzeige einer bestehenden Folge; die neue Folge ist durch Unit-Test und Browserabnahme gedeckt. Eine E2E-Umstellung auf kataloggeleitete Werte wäre eine neue Testanforderung außerhalb dieser Story und hätte den Nachweis der bisherigen Folge ersetzt statt ergänzen.                                                                                                                          |
| V7 (hoch): Spec-Zahlen widersprechen dem finalen Stand an vier Stellen und Entscheidung 3 liest sich als 21 Quellen           | umgesetzt: Behandlung V1 nennt keine Bestandszahl mehr, V2 steht jetzt auf sechsundzwanzig Fällen der Schleife, V3 auf fünfzehn Aktualisierungsfolgen; Entscheidung 3 sagt „15 Primärtext und 5 eigene Folgen, die neue Folge in den fünf mitgezählt"; die Zerlegung des Bestands steht nur noch im Testkommentar. Nachgemessen gegen den Katalog (fünfzehn `update-2026-12`-Einträge, sechsundzwanzig Fälle, zwanzig Quellen bei `java-ai-applications`). Reine Dokuänderung, gedeckt durch die erneuerte Pflichtsuite mit ihren Doku-Prüfungen. |
| V8 (mittel): Acht ausstehende Themen standen in einer Zelle statt einzeln                                                       | umgesetzt: eigene Zeile je Thema, je mit der im Beauftragungslauf einzeln gemeldeten `importing`-Meldung; der gemeinsame Grund bleibt beim ersten Eintrag ausformuliert, die übrigen verweisen darauf. Eine je Thema verschiedene Ursache gab es nicht, die einzelnen Meldungen liegen im lokalen Auftragsstand.                                                                                                     |
| V9 (mittel): Ausdruck `source.previousCompletionUrl ?? source.url` an sieben Stellen                                            | teilweise umgesetzt: in `topics.test.ts` heißt der Ausdruck jetzt `completionKey(source)` und trägt damit den im Podcast-Ablauf genannten Markierungsschlüssel als Namen (vier Stellen, davon zwei von dieser Story ergänzt). Die Ausdehnung auf `TopicBrowser.tsx`, `topicEditing.test.ts` und `topic-sources.spec.ts` ist abgelehnt: sechs der sieben Stellen stammen aus dem Bestand vor dieser Story, und für eine bloße Umbenennung wäre eine Produktionsänderung mit neuer Exportoberfläche der Vertikale unverhältnismäßig. Der Einwand des Reviewers, dass nur eine Stelle neu ist, steht daneben. |
| V10 (niedrig): Testlabels versprechen „Folgen“, geprüft wird die ganze Sekundärquellenliste                                     | teilweise umgesetzt: Liste heißt `earlierSecondary`, das Label „bisherige Sekundärquellen in Reihenfolge“ und der einleitende Kommentar sagen jetzt, was geprüft wird. Das Label „erster Sekundärpodcast" bleibt, weil dieselbe Assertion `type: "audio-summary"` und `mediaType: "audio"` erwartet — hier wird ausdrücklich eine Folge geprüft. Das Fallschlüsselfeld `earlier` bleibt, um sechsundzwanzig Fallobjekte nicht ohne Erkenntnisgewinn umzuschreiben. |
| V11 (mittel): Risiko „Repo-Größe" blieb ungemessen                             | umgesetzt: der Risiken-Abschnitt nennt die gemessenen Werte — neun Dateien mit 138 330 513 B im Commit, `public/podcasts` mit 95 Dateien und 868 998 135 B, `dist` mit 1 195 884 964 B, Deployment über `upload-pages-artifact` nach `.github/workflows/pages.yml:36`, ohne prüfseitige Größenkontrolle. Formuliert als Entscheidungsanker für die restlichen neun Folgen; ob die Pages-Grenze erreicht wird, ist aus dem Repository nicht entscheidbar und bleibt als Unsicherheit stehen. |

Der Reviewer meldete eine Abweichung von den Lesegrenzen: für eine Zwischenzählung
schrieb er `base-topics.ts` in `<TEMP>`, das Löschen scheiterte an seinem
Berechtigungsgate. Die Datei ist nach dem Review gelöscht; `git status --short` zeigt
unverändert ausschließlich die Dateien dieser Story.
