# 18 weitere Aktualisierungspodcasts erstellen und einbinden

Je eine Folge ausschließlich zu den Ergänzungen vom Dezember 2026 erstellen:
`java-ai-applications`, `web-security-baseline`,
`coding-agent-context-and-trust-boundaries`, `local-model-stack-evaluation`,
`coding-agent-interface-selection`, `spec-driven-development-openspec`,
`agent-skills-and-commands`, `codegraphs-for-large-repos`,
`module-boundaries-and-public-interfaces`, `tdd-for-domain-behavior`,
`agent-tool-and-mcp-permissions`, `agent-protocol-integration`,
`deterministic-agent-verification-gates`, `agent-evals-and-traces`,
`dependency-security-assessment`, `review-and-accept-ai-generated-changes`,
`coding-harness-design`, `focused-git-commits`.
Lokale Vorbereitungen erhalten; die drei unvollständigen Importe für Java-KI,
Web-Sicherheit und Vertrauensgrenzen zuerst vervollständigen. Nur kostenlose Wege,
keine Doppelaufträge. Übernahme und App-Wiedergabe nach Podcast-Ablauf prüfen.
Pro Commit höchstens zwei fachliche Vertikalen.

## Ziel und Nicht-Ziele

Für alle 18 Themen liegt je eine deutsche Aktualisierungsfolge vor, die
ausschließlich die Dezember-Ergänzungen des Themas behandelt. Die fertigen Folgen
werden als mitgelieferte M4A-Dateien eingebunden und in der App abgespielt.

- Nicht-Ziele: keine weiteren Themen, keine neuen oder geänderten Thementexte,
  Praxisziele, Lernpfade, Fragen oder Lernchecks, keine Abos/Upgrades/Bezahlwege,
  kein Warten auf Erzeugungen ohne Fortsetzungssignal.
- Bestehende Folgen bleiben erhalten; keine Folge wird wegen Titel oder Alter
  entfernt. Die Primärquellen der Themen bleiben unverändert, außer der in
  „Entscheidungen“ festgehaltenen Ausnahme.
- Auftrags-, Profil- und Notebookdaten bleiben außerhalb von Git
  ([Datenschutz](../governance/durable-rules.md#produkt-und-datenschutz)).

Betroffene Vertikale: **Themen** (`src/verticals/topics/topics.ts`,
`public/podcasts/`, `tests/verticals/topics`) – im abgeschlossenen Stand
unverändert; die Einbindung der Folgen folgt in der neuen Backlog-Story.
Technische Änderung: der
Podcast-Helfer `scripts/notebooklm-podcasts.mjs` mit seinen Tests in
`tests/tooling`. Dokumentation: diese Spec, der Entfall des Backlogeintrags,
eine neue Backlog-Story für die offenen Punkte und ein ergänzter Satz im
[Podcast-Ablauf](../content/notebooklm-podcasts.md#bei-geänderter-oberfläche);
keine weitere Doku. Der Audioplayer bleibt
unverändert
([Vertikalen und Grenzen](../architecture/verticals-and-boundaries.md#bestehende-vertikale-audioplayer)).

## Entscheidungen

1. **Lokale Vorbereitungen wiederverwenden.** Die 18 Aufträge liegen im lokalen
   Auftragsstand (Statusverzeichnis `<TEMP-Stand>`, Browserprofil `<TEMP-Profil>`)
   aus der Beauftragung am 10.12.2026: drei mit unvollständigem Import
   (`java-ai-applications`,
   `web-security-baseline`, `coding-agent-context-and-trust-boundaries`), einer
   vollständig importiert (`local-model-stack-evaluation`) und 14 geplant. Jeder
   Eintrag trägt den folgenden Notebooknamen `<Thementitel> - Aktualisierung
   Dezember 2026`, die Teilmenge der Dezember-Primärquellen und den je Thema
   abgestimmten Erzeugungs-Prompt. `start` und `check` laufen mit `--state-dir`
   und `--profile` genau auf diesem Stand und setzen die vorhandenen Aufträge fort.
2. **Doppelbeauftragung ist ausgeschlossen.** Der Auftrags-Key besteht aus
   Themen-ID, Monat und sortierten Primärquellen-URLs. Ein Abgleich aller 18
   Aufträge gegen die aus `topics.ts` abgeleitete Planung ergibt je Thema
   identische Keys und identische Quellmengen (Nachweis unten). Kein Thema erhält
   einen zweiten Auftrag; bereits sichtbare fertige oder geplante Aufträge werden
   nur übernommen.
3. **Reihenfolge nach Storytext.** Zuerst die drei unvollständigen Importe
   vervollständigen, dann der importierte Auftrag, danach die 14 geplanten Themen.
4. **Nur kostenlose Wege, Stoppkriterium des Podcast-Ablaufs.** Sofortige und
   spätere Erzeugung ausschöpfen; nach jedem bestätigten Auftrag das nächste
   geeignete Thema. Erst stoppen, wenn die Oberfläche keinen der beiden
   kostenlosen Wege mehr anbietet, alle 18 Themen beauftragt sind oder ein
   konkretes Hindernis bleibt. Kein Abo, kein Upgrade, keine bezahlte API, kein
   Warten auf Kontingentrücksetzung.
5. **Übernahme auf Fortsetzungssignal.** Fertigstellung, Titel, tatsächliche
   Laufzeit, Deutsch und öffentlichen Zugriff unangemeldet prüfen; danach M4A
   herunterladen, als `podcasts/<topicId>-update-2026-12.m4a` einbinden, Titel
   `Aktualisierung Dezember 2026: <generierter Folgentitel>`, eigene
   `publishedAt`/`checkedAt`, `previousCompletionUrl` als Markierungsschlüssel,
   jeweils erster Eintrag vor den bisherigen Sekundärquellen. Die Arbeitsnotebooks
   werden nach gesicherter Einbindung und geprüfter Wiedergabe gelöscht
   ([Podcast-Ablauf](../content/notebooklm-podcasts.md#fertiges-audio-übernehmen)).
6. **Ein Commit für alle 18 Folgen** nach gemeinsamer Abnahme; die Spec wird im
   selben Commit archiviert. Da die Übernahme in die neue Backlog-Story gewechselt
   ist, enthält der Commit dieser Spec ausschließlich Helfer, Tests und
   Dokumentation.
7. **Quellenobergrenze bei `java-ai-applications`.** Das Thema steht mit 20
   Quellen genau an der harten Grenze (`validateTopics.ts`, „Too many sources“);
   die neue Folge würde sie überschreiten. Die Folge wird beauftragt; die
   Übernahme braucht eine ausdrücklich freigegebene redaktionelle Entscheidung,
   welche bestehende Quelle entfällt. Ohne diese Entscheidung bleibt die Folge
   unintegriert und der Rest wird ohne sie eingeordnet.
8. **Oberflächenangebote beider Bauarten verstehen.** Google liefert dasselbe
   Bedienelement wechselnd aus, vermutlich als laufender Vergleich. Der Helfer
   nimmt deshalb Knopf und Reiter an, prüft Erzeugungsangebote wie „Jetzt
   generieren“, „Erstellen“ und „Später generieren“ gleichberechtigt und
   übernommen wird nur ein bestätigter gespeicherter Zustand. Jeder neue Fall
   erhält vorher einen Test gegen beide Bauarten. Dauerhaft festgehalten in
   [Podcast-Ablauf, „Bei geänderter Oberfläche“](../content/notebooklm-podcasts.md#bei-geänderter-oberfläche).

## Risiken und Abnahme

- **Kontingent oder Oberflächenänderung:** Verbleibende Themen einzeln ausweisen;
  kein Upgrade, keine automatische Wiederaufnahme. Bei Oberflächenfehlern zuerst
  lokale Diagnose und die vorhandenen Helfer im Statusordner prüfen, nicht
  unverändert dasselbe Skript 18-mal wiederholen.
- **Importlücken:** Wesentlich nicht importierbare Quelle stellt das Thema zurück
  und wird gemeldet; kein Auftrag mit unvollständiger Quellenauswahl.
- **Bestandserhalt (neue Story):** alle bisherigen Folgen je Thema bleiben erwartet; die
  Bestandszahl der NotebookLM-Folgen wird von 86 auf 104 erhöht (ohne
  `java-ai-applications` 103), nicht gelockert.
- **Quellengrenze:** je Thema ändert sich nur die Zahl der Sekundärquellen;
  ausgenommen ist die Entscheidung 7.
- **Repo-Größe (neue Story):** 18 M4A-Dateien in einem Commit (erwartet etwa 250 bis 300 MB).
- **Abnahme in der App (neue Story):** Wiedergabe der neuen Folgen im lokalen Browser,
  tatsächliche Medienlaufzeit, Reihenfolge vor den älteren Folgen und
  Datumsangabe „Dez. 26“ nachweisen.
- **Pflichtsuite:** produktrelevante Änderung an Helfer und Tests → vollständige
  lokale Pflichtsuite, Browser-E2E und einmaliges fokussiertes Subagentenreview
  nach dem letzten GREEN.

## Fachliche Prüfung

Prüftag der Grundlagen: 10.12.2026 (Quellenprüfung und je Thema festgelegter
Fokus stehen in [Spec 0113](../implemented/0113-content-updates.md#inhalts--und-podcastplan)).
Die Folgen werden aus den textellen Primärquellen des Themas erzeugt und bleiben
redaktionell übertragene Sekundärquellen; die Tatsachengrundlage ist der
freigegebene Themeninhalt. Unsicherheit: Die gesprochenen Aussagen werden nicht
vollständig nachgehört; nachgewiesen werden Sprache, Laufzeit, Quellenbasis und
Aktualisierungsfokus Dezember 2026.

## Umsetzung und Nachweise

Erbrachte Nachweise stehen mit Ergebnis und Laufzeit da; nicht erbrachte Einträge
benennen ihren Grund und die neue Backlog-Story, die sie übernimmt.

| Schritt | Ergebnis |
| --- | --- |
| Aktivierung | Eigener Worktree `workspace-codex-primary`, Branch `codex/eighteen-update-podcasts` auf `main` 2d9bf7a (= `origin/main`), `worktree-guard start` ohne fremde Sperre, Arbeitsbaum sauber, keine aktive Spec. Entwickler-Checkout aktualisiert. Node v24.22.1. |
| Doppelbeauftragung ausgeschlossen | Abgleich aller 18 Aufträge gegen die aus `topics.ts` abgeleitete Planung (`compare-plan-jobs.mjs`, Node 24): je Thema identischer Auftrags-Key und identische Quellmenge, Abweichungen 0/0. Status: 3 `importing` (Notebooks angelegt, Quellen gesendet), 1 `imported`, 14 `planned`. Kein Chrome auf dem Profil, keine anhaltende Sperre im Statusordner. |
| Quellenobergrenze geprüft | Zählung je betroffenes Thema (`count-topic-sources.mjs`): `java-ai-applications` 20 von 20 (15 Primär-, 5 Sekundärquellen), `spec-driven-development-openspec` und `coding-harness-design` je 19, alle übrigen 8 bis 17. Entscheidung 7 ist damit begründet. |
| Helfer an aktuelle Oberfläche angepasst | Erster Beauftragungslauf hielt in `openPanel(page, "Studio")` an. Lokale Diagnose (`studio-diagnostic.txt`) zeigte die Bereiche unverändert beim Namen, aber als Reiter statt als Knopf: `tabs=1 buttons=0`, nach dem Reiter `button "Audio-Zusammenfassung"`. Das wiederverwendete Profil und der Dreier-Import waren intakt (Notebook mit „3 Quellen · 10.12.2026“). RED: neuer Fall in `tests/tooling/notebooklm-podcasts.test.mjs` für Knopf- und Reiter-Angebot – 31 bestanden, 1 fehlgeschlagen; 21,99 s; Exitcode 1. GREEN: `openPanel` nimmt zusätzlich die Reiter-Rolle an – 32 bestanden; 19,01 s; Exitcode 0. |
| Helfer wartet auf bestätigte Linkfreigabe | Zweiter Lauf hielt mit „Gespeicherte Linkfreigabe konnte nicht bestätigt werden“ an, obwohl die Freigabe gesetzt war (Kopfzeile „Freigegeben“, gemerkter Wert „Nutzer mit einem Link“, „Kopien zulassen“ aus). Die Freigabe-Dialogdiagnose zeigte unveränderte Bedienelemente; eine Zählung auf der Live-Seite ergab vor dem Öffnen null und danach genau einen sichtbaren Dialog (`dialog-count.txt`), eine abweichende Dialogauswahl schied damit aus. Belegbar war das Bestätigungsfenster von zwei Sekunden. RED: Auftrag, dessen gespeicherter Wert erst nach 3,5 s im erneut geöffneten Dialog erscheint – 32 bestanden, 1 fehlgeschlagen; 21,51 s; Exitcode 1 (derselbe Fehler wie im Liveauftrag). GREEN: Bestätigungsfenster auf zwölf Sekunden – 33 bestanden; 43,91 s; Exitcode 0. Die zwei Fälle ohne gespeicherte Freigabe brauchen dafür ein ausdrücklich langes Test-Timeout von 20 s; die Anforderung an den bestätigten Wert bleibt unverändert. |
| Import der drei unvollständigen Aufträge | Vervollständigt und je Thema bestätigt: `coding-agent-context-and-trust-boundaries` (3 Quellen), `web-security-baseline` (8) und `java-ai-applications` (15). Alle drei Notebooks sind als „Nutzer mit einem Link“ bei deaktiviertem Kopieren gespeichert; die Original-URL-Prüfung lief je Thema vor Auswahl und vor Konfiguration. |
| Beauftragung aller 18 Folgen | 3 von 18 beauftragt, je mit bestätigtem Start und erhaltenem Auftragsstand: `coding-agent-context-and-trust-boundaries`, `web-security-baseline`, `java-ai-applications` (Stand `generating`). `local-model-stack-evaluation` bleibt importiert, 14 Themen geplant. Stopp nach Stoppkriterium: Die Oberfläche bot für die verbleibenden Themen keinen der beiden kostenlosen Wege mehr an, weder sofortige noch spätere Erzeugung (Beleg im lokalen Diagnoseprotokoll `audio-diagnostic2.txt`). Eine Kreuzprüfung über ein bereits beauftragtes Notebook zeigt dasselbe Angebot, das Hindernis ist also nicht themenbezogen. Ein Umstieg auf einen bezahlten Weg kommt nicht in Frage; kein Warten, keine eingerichtete Wiederaufnahme. Die verbleibenden 15 Themen bleiben als lokale Aufträge erhalten. |
| Fertigstellung geprüft | nicht erbracht. Die drei beauftragten Folgen waren zum vorzeitig beendeten Story-Stand nicht übernahmefertig geprüft; die Prüfung gehört zur neuen Backlog-Story „Ausstehende Aktualisierungspodcasts beauftragen, abrufen und einbinden“. |
| Download geprüft | nicht erbracht; wie oben in die neue Backlog-Story überführt. Es wurde keine Audiodatei geladen. |
| RED: 18 Aktualisierungsfolgen im Katalog | nicht erbracht. Ohne übernehmbare Folge gab es keinen fehlgeschlagenen Katalogtest; die Erweiterung gehört zur neuen Backlog-Story. |
| GREEN: M4A eingebunden und Katalogeinträge ergänzt | nicht erbracht; `src/verticals/topics/topics.ts` und `public/podcasts/` sind unverändert, die Bestandszahl bleibt 86. Eingebunden werden später 18 Folgen (104, ohne `java-ai-applications` 103). |
| Browserabnahme Wiedergabe | nicht erbracht; die App zeigt keine neue Folge. Abgenommen wird der tatsächliche Storybeitrag: zwei Helfer-Korrekturen mit je eigenem RED und GREEN bei unveränderter Produktoberfläche. |
| Notebook-Bereinigung | bewusst nicht erbracht: die drei Arbeitsnotebooks werden erst nach gesicherter Einbindung und geprüfter Wiedergabe gelöscht ([Podcast-Ablauf](../content/notebooklm-podcasts.md#fertiges-audio-übernehmen)). |
| Pflichtsuite und Sicherheit | `npm run check` zweimal grün (vor und nach den Reviewkorrekturen, jeweils Exitcode 0): Format, Lint, Typprüfung, 12 Runner-Selbsttests, 370 Unit-/Komponententests in 113,05 s (darin 33 Helfertests und der Glossartest), 45 Inhaltsprüfungen in 2,91 s, Architektur, Lizenzen, Produktionsbuild in 1,14 s. Vollständige Desktop-/Mobil-Chromium-E2E: 119 bestanden, 1 übersprungen; 92,86 s; Exitcode 0. Ihre Prüfgegenstände (Produktcode, E2E-Fälle, Laufzeitinhalte) sind durch die Reviewkorrekturen unberührt, deshalb gilt dieser Nachweis für den Endstand. Offline-OSV: `package.json` und `package-lock.json` unverändert, der grüne Lockfile-Nachweis vom 10.12.2026 bleibt gültig; die CI prüft beim Push erneut. Die Fälle mit zwölf Sekunden Bestätigungsfenster brauchen die ausdrücklich lange Obergrenze von 20 Sekunden. |
| Einmaliges fokussiertes Subagentenreview | Siehe Abschnitt unten: sechs Vorschläge, keine Funktions-, Datenschutz- oder Regelverletzung im geänderten Code. Vier übernommen, zwei teilweise; die abgelehnten Teile je mit Grund (neue stille Fehlerquelle bzw. im selben Commit gültiger Verweis). |
| Abschließende Prüfungen und Freigabe | Produktcode, Laufzeitinhalte, Vertikal- und E2E-Tests, Abhängigkeiten und Lockfile unverändert: Diff gegen `2d9bf7a` über `src/`, `public/`, `tests/verticals/`, `e2e/`, `package.json`, `package-lock.json` und `vite.config.ts` ohne Inhalt; geändert sind nur Helfer, Helfertests und vier Dokumentstellen. Manuelle Abnahme durch den Entwickler erfolgt als Dokumenten- und Helferabnahme, Commit-Freigabe und Auftrag zum Push nach `origin/main` erteilt. Arbeitsbaum, gestagter Diff und Whitespace vor dem Commit geprüft; Commitgrenze mit `scripts/check-vertical-scope.mjs main HEAD` ohne fachliche Vertikale. |

## Einmaliges fokussiertes Subagentenreview

Geprüft: ein neuer Reviewer mit eigenem Kontext nach `docs/quality/code-review.md`
auf Basis `2d9bf7a`, Umfang Helfer, Helfertests, Podcast-Ablauf, Backlog und diese
Spec. Ergebnis: sechs Vorschläge, keine Funktionsfehler in `openPanel` oder
`shareNotebook`, keine Architekturgrenze verletzt, keine Vertikale geändert.
Behandlung:

1. **Datenschutz (hoch), übernommen.** Profil- und Statuspfade stehen jetzt als
   `<TEMP-Stand>`/`<TEMP-Profil>` da, der Stoppgrund ohne wörtliche Meldung, ohne
   Uhrzeit und ohne Rückschluss auf Konto, Tarif oder Rücksetzung; die
   Auftragszeiten sind entfallen. Dieselbe Korrektur gilt für die neue
   Backlog-Story ([Dauerhafte Vorgabe](../governance/durable-rules.md#produkt-und-datenschutz)).
2. **Test-Timeout (hoch), übernommen.** Der Fall mit verzögert gespeicherter
   Freigabe lief ohne ausdrücklichem Timeout gegen den Vitest-Standard von fünf
   Sekunden; sein Bedarf liegt bei etwa viereinhalb Sekunden. Er erhält dieselbe
   Obergrenze wie die beiden Fehlerpfälle.
3. **Einheitliches Sichtbarkeitskonzept (mittel), teilweise übernommen.**
   `openPanel` wählt wie `requestAudio` das sichtbare Angebot
   (`.filter({ visible: true })`). Die angeregte Modul-Karte für die zwei
   Panelnamen bleibt abgelehnt: Bei einem unbekannten Namen ergäbe die Kartenabfrage
   `undefined` und damit eine bedenkenlos passende Buttonsuche – die einzelne
   Bedingung in einer Zeile ist hier die risikoärmere Form.
4. **Duplizierte Regel im Podcast-Ablauf (mittel), übernommen.** Der neue Punkt war
   eine dritte Fassung der bestehenden Punkte 2 bis 4; nur der Halbsatz zu Knopf
   und Reiter ist neu und steht jetzt in Punkt 3. Die unüberprüfbare Formulierung
   mit dem „begrenzten Zeitfenster“ ist entfallen, der Anker bleibt erhalten.
5. **Benannte Zeitzahl im Test (niedrig), übernommen.** Eine Testkonstante
   `shareConfirmCeiling` mit dem Verweis auf das Zwölfsekundenfenster des Helfers
   ersetzt die drei einzelnen Zahlen. Bewusst keine Exportmarkierung aus dem
   Helfer, der durchgängig mit Zahlwerten im Code arbeitet.
6. **Dokumentenbuchhaltung (niedrig), teilweise übernommen.** Umfangszeile,
   Entscheidung 6 und die Risiken weisen jetzt aus, was dieser Abschluss tatsächlich
   enthält; die Übernahme-Risiken sind als „neue Story“ gekennzeichnet. Der
   Backlog-Verweis auf Spec 0116 bleibt stehen, weil die Archivierung im selben
   Commit geschieht und der Verweis damit mit dem Commit gültig wird.

## Abschluss der Story

Der Entwickler beendet diese Story am 11.12.2026 ausdrücklich, nachdem die
Beauftragung nicht mehr möglich war, weil die Oberfläche keinen der beiden
kostenlosen Wege mehr anbot.

Erledigt: Einstiegskontrolle, Story-Branch, Aktivierung mit eigener Spec,
Key-Abgleich gegen Doppelbeauftragung, Quellenobergrenze je Thema, zwei
Helfer-Korrekturen mit je eigenem RED und GREEN, Vervollständigung der drei
unvollständigen Importe und drei bestätigte Aufträge.

Nicht erbracht und ohne automatische Wiederaufnahme: die 15 ausstehenden
Beauftragungen, Fertigstellung, Download und Einbindung, Browsernachweis der
Wiedergabe sowie die Notebook-Bereinigung. Diese Punkte stehen vollständig in der
neuen Backlog-Story
[Ausstehende Aktualisierungspodcasts beauftragen, abrufen und einbinden](../../product/story-backlog.md#ausstehende-aktualisierungspodcasts-beauftragen-abrufen-und-einbinden),
dorthin übernommen: Auftragsstand samt Fortsetzungsreihenfolge bei
`local-model-stack-evaluation`, Datei- und Titelformat, die redaktionelle
Quellenentscheidung für `java-ai-applications` und die Bedingung, dass nur
kostenlose Wege genutzt werden. Der lokale Auftragsstand und das Browserprofil
bleiben erhalten.
