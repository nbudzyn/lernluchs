## GUI vereinfachen – Themenübersicht und Informationsseiten trennen

Themen und Hilfe sind die beiden betroffenen Vertikalen. Hilfe und Impressum
öffnen sich über ihre eigenen Tabs auf der gesamten Seitenbreite, auch auf
dem Desktop. In beiden Ansichten sind weder Themenliste noch Filter oder
Themendetails zu sehen. Die Themenübersicht zeigt keine Hilfe- oder
Impressumsinhalte. Rechts neben der Liste steht das ausgewählte Thema oder,
ohne Auswahl, eine freundliche Einladung wie „Wähle links ein Thema aus, um
mehr darüber zu erfahren.“ Das gilt auch nach dem Herausfiltern einer
Auswahl. Mobil bleibt die Liste ohne leere Detailseite direkt nutzbar.

Hilfe erklärt die neue Navigation, Projekte samt Praxiszielen und die Bedienung
angefangener und abgeschlossener Architektur-Abenteuer anhand der aktuellen UI.
Auf Desktop und Mobil Tabwechsel, Browser-Zurück und -Vorwärts, Filtererhalt
und den Rückweg zur Geschichte prüfen. Die aktive Markierung muss zur
sichtbaren Seite passen. Die bisherige Erwartung der Hilfe neben der Liste
in Tests und Dokumentation ersetzen.

### Ziel und Umfang

Trennscharf werden die Themenübersicht und die beiden Informationsseiten:

1. Hilfe und Impressum sind eigene Bereiche über die gemeinsame Bereichsleiste
   und füllen die gesamte Seitenbreite, auf Desktop und Mobil. In beiden
   Ansichten sind Themenliste, Filter, Themendetails und die Lerncheck-Starts
   nicht sichtbar.
2. Die Themenübersicht zeigt keine Hilfe- oder Impressumsinhalte mehr. Rechts
   neben der Liste steht das ausgewählte Thema; ohne sichtbare Auswahl steht
   dort die Einladung „Wähle links ein Thema aus, um mehr darüber zu
   erfahren.“, auch nachdem eine Auswahl herausgefiltert wurde.
3. Mobil bleibt die Themenliste ohne leere Detailseite direkt nutzbar; die
   Einladung erscheint dort nicht.
4. Der Hilfetext beschreibt die aktuelle Oberfläche: zuerst die Symbole, die in
   mehreren Bereichen vorkommen, danach ein Abschnitt je Bereich.

Nicht-Ziele: die gemeinsame Filter-Vertikale und die gezielte Praxiszielauswahl
(beide Folgestories), der Wegfall des allgemeinen Zurück-Schalters in Projekten,
Änderungen an Impressums- oder Thema-Inhalten, an Speicherung, Abhängigkeiten
oder einer URL-Abbildung der Bereiche. Die Projektoberfläche und das
Architektur-Abenteuer bleiben inhaltlich unverändert; ihre Bereiche werden nur
in den Hilfetexten beschrieben.

### Vertikalen und Verträge

Themen und Hilfe. App bleibt Verbindungsschicht und übergibt Hilfe und
Impressum weiterhin als JSX an `TopicBrowser`; Positionierung, Ansichtswechsel,
Scrollwiederherstellung und Rückweg bleiben bei Themen. `Imprint` und
`TopicHelp` behalten ihren öffentlichen Vertrag ohne Themen-Daten und Callbacks.
Der Hilfetext nennt die Bedienung von Projekten und Abenteuern beschreibend;
er importiert keine fremde Vertikale und erhält keine neuen Props.

### Entscheidungen des Entwicklers

- **Einladungswortlaut** genau nach Backlog-Vorschlag: „Wähle links ein Thema
  aus, um mehr darüber zu erfahren.“
- **Rückweg führen an die Ausgangsstelle.** Der Knopf in Hilfe und Impressum
  heißt „Zur Themenübersicht“ und stellt Auswahl, aktive Filter und Scrollposition
  wieder her. Das ersetzt das bisherige Verhalten, dass `openSupplementaryView`
  die Auswahl verwirft; die Auswahl bleibt erhalten und wird nur verdeckt, weil
  die Themenübersicht während des Informationsbereichs nicht gerendert ist.
  Innerhalb einer Geschichte übernimmt der Lesestudio-Rückweg diese Knopfleiste:
  Der Knopf heißt dann „Zur Geschichte“ und führt in die Geschichte – analog zum
  Thema, das aus der Geschichte erreicht wurde. Der Knopf des Lesestudios
  erscheint deshalb nur in der Themenübersicht, damit der Rückweg genau einmal
  angeboten wird. Vermittelt wird er über `src/shared/contextualReturn.ts`; das
  Themen-Vertical kennt die Geschichte weiterhin nicht.
- **Browser-Verlauf:** Ein Klick auf einen Tab erzeugt keinen Verlaufseintrag.
  Ausnahme sind die Bereiche mit eigenem Zurück-Knopf: In Hilfe und Impressum
  lösen Browser-Zurück und der Knopf dasselbe aus, und zwar in jeder Breite.
  Themenbesuch, Lerncheck und die Bereiche Projekte und Architektur-Abenteuer
  behalten ihr bisheriges Verhalten; das Lesestudio behält seine
  Verlaufsherrschaft über `browserNavigationEnabled`.
- **Hilfe heißt der Hilfetextbereich** (bisher „Hilfe zu Themen“), weil er jetzt
  alle Bereiche erklärt.
- **Zwei Zustände in Themen:** der aktive Bereich (`topics`, `help`, `imprint`)
  getrennt von der mobilen Ansicht innerhalb der Themenübersicht (`liste`,
  `thema`). Die zweispaltige Rasteransicht wird nur für den Bereich Themen
  gerendert, damit in Hilfe und Impressum keine Rest der Liste im Baum bleibt.

### Risiken und Abnahme

- **Geteilter Verlaufseintrag.** Themenbesuch und Informationsbereich teilen den
  einen Eintrag von `useBrowserBack`. Ein Zurück aus dem Informationsbereich
  landet deshalb beim vorher offenen Thema, erst das nächste Zurück verlässt auf
  Desktop die App. In Geschichten mit `returnToStory` gehört der Verlauf dem
  Lesestudio; dort bleibt der Knopf der alleinige Rückweg. Beide Fälle im Browser
  geprüft: der Knopf führt aus dem Informationsbereich zurück zum Thema
  (`{"bereich":"Themenübersicht","artikel":true,"zurueckZurGeschichte":true}`),
  Browser-Zurück führt aus dem Informationsbereich in die Geschichte zurück. Der
  Entwickler hat den Verlauf in Geschichten so bestätigt: wer in einer Geschichte
  Hilfe oder Impressum öffnet und Browser-Zurück drückt, ist wieder in der
  Geschichte.
- **Überlagerte Erwartungen ersetzen.** Die Hilfe neben der Liste steht in
  `tests/verticals/topics/TopicBrowser.test.tsx`,
  `e2e/verticals/topics/topic-responsive-view.spec.ts`,
  `e2e/app/browser-back.spec.ts`, `e2e/app/main-navigation.spec.ts`,
  `tests/verticals/help/TopicHelp.test.tsx`, `e2e/verticals/help/` und in
  `docs/architecture/verticals-and-boundaries.md`. Jede Ersetzung begründet die
  neue Erwartung, ohne die übrigen Navigationsszenarien zu entwerten.
- **Responsive Umbau.** Schwelle 800 Pixel, Resize aus dem Informationsbereich
  in beide Richtungen und der Erhalt eines breiten Themenbesuchs dürfen keine
  leere Detailseite und keine veraltete Auswahl erzeugen.
- **Hilfetext ohne Fehler.** Jede Aussage über Bereiche, Praxisziele, Projekte
  und Abenteuer mit der laufenden Oberfläche abgleichen, Prüftag und
  Unsicherheit nach den Inhaltsregeln festhalten.
- **Abnahme** in isoliertem Chromium bei 1920, 1440, 390 und 320 Pixel:
  Tabwechsel und aktive Markierung, Browser-Zurück und -Vorwärts aus beiden
  Informationsbereichen, Filtererhalt, Rückweg zum Thema und zur Geschichte,
  Einladung nach Herausfiltern einer Auswahl, keine Listen-, Filter- oder
  Themendetail-Reste in Hilfe und Impressum. Danach die vollständige lokale
  Pflichtsuite nach der Qualitätsstrategie, beide Modelltests einzeln.

### Umsetzung und Nachweise

| Schritt | Ergebnis |
| --- | --- |
| Rot vor Umsetzung (Quellstand `82cff5c`, neue Tests) | `TopicHelp.test.tsx`: `0 bestanden, 3 fehlgeschlagen; 3,26 s; Exitcode 1` — „erläutert jeden Bereich mit den wiederkehrenden Symbolen zuerst“, „beschreibt die aktuelle Oberfläche jedes Bereichs“, „bleibt ohne die frühere Formulierung“. `TopicBrowser.test.tsx`: `59 bestanden, 5 fehlgeschlagen; 11,30 s; Exitcode 1` — „renders supplied information pages only when opened and without owning them“, „keeps information pages out of the topic overview and invites a choice“, „invites a new choice after a filter removes the selected topic“, „opens information pages without list or filter and returns to the same place“, Schnellfilter „keeps matching details, replaces excluded details with the invitation, and does not reopen them“. |
| Grün nach Umsetzung | `TopicHelp.test.tsx`: `3 bestanden; 1,72 s; Exitcode 0`. `TopicBrowser.test.tsx`: `64 bestanden; 9,81 s; Exitcode 0`. |
| Erste vollständige E2E-Suite | `129 bestanden, 6 fehlgeschlagen, 1 übersprungen; 121,79 s; Exitcode 1`. Sechs Ausgänge in drei Specs, die noch die Hilfe neben der Liste erwarteten: `e2e/app/adventure.spec.ts:378` (mehrdeutiger Name nach Einführung des „Zur Themenübersicht“-Knopfs), `e2e/app/bundled-podcast.spec.ts:123` und `e2e/verticals/topics/topic-path-filter.spec.ts:221` (Rückweg „Zur Themenliste“ aus dem Informationsbereich). |
| E2E nach Anpassung | Vollständige Suite: `PASS E2E: 135 bestanden, 1 übersprungen; 96,22 s; Exitcode 0`. Die übersprungene Geschichte ist die bekannte mobile Variante aus `e2e/app/adventure.spec.ts:243`. |
| Vollständige Pflichtsuite (`local.ps1 check`) | Format, Lint, Typecheck, Runner-Tests, `validate:content` (47), `check:architecture` (0 Verletzungen, 246 Module), `check:licenses` und Build grün; `test:unit` `442 bestanden; 74,91 s; Exitcode 0`. |
| Portabler Pfad-Check mit gepinnter Node | `scripts/check-paths.mjs` mit Node v24.22.1: Exitcode 0. |
| Echte Modelltests, jeweils einzeln mit `LERNLUCHS_AI_TESTS=1` | `semanticModel.ai.test.ts`: `41 bestanden; 12,12 s; Exitcode 0`. `independentSemanticQuality.ai.test.ts`: `1 bestanden; 14,85 s; Exitcode 0`. |
| Dokumentationstest | `local.ps1 docs`: `1 bestanden; 1,44 s; Exitcode 0`. |
| Außerhalb dieser Story, im selben Zweig | Zeitfenster der Testsuite auf geteilter Rechenlast: `testTimeout: 10000` in `vite.config.ts`, explizite `30000` für `scripts/worktree-guard.test.mjs:89` und `tests/architecture/check-paths.test.ts`, Lesefenster `readNotebookSharing` auf 5 s mit Testdeckel 30 s. Vorher kippten bei Volllast wechselnde Tests über die 5-Sekunden-Grenze; isoliert liefen sie grün. Werkzeugeinstellung: `.qwen/settings.json` mit eingeschränkten Freigaben (Lesefenster für `local.ps1`-Gatter, einzelne `git`-/`gh`-Unterbefehle, gepinnte Node für `check-paths.mjs` und dependency-cruiser, `netstat`-Einzelformen) wird eingecheckt; `.gitignore` lässt dafür nur diese eine Datei unter `.qwen/` zu. |
| Explorative Chromium-Abnahme (Playwright, lokaler Dev-Server) | Bei 1920, 1440, 390 und 320 Pixel: Hilfe und Impressum füllen die volle Breite (`x=0`, Breite = Viewportbreite) ohne Listen-, Filter-, Artikel- oder Lerncheck-Reste (`Themenliste`, `Schnellfilter`, `Artikel`, `LerncheckStarts` jeweils `0`), ohne horizontale Überlauflänge (`ueberlauf=0`) und ohne Protokollmeldungen. Die aktive Markierung folgt dem geöffneten Bereich. Der Rückweg behält Thema und Filter (`{"artikel":true,"filter":"Verantwortung"}`, mobil zusätzlich `{"zeileMarkiert":"true"}`). Eine herausgefilterte Auswahl zeigt Einladung und Hinweis auf das geschlossene Thema ohne Artikel (`artikel:0`). |
| Erste manuelle Abnahme: zwei Funde des Entwicklers | **Bug:** „Zum Thema“ im Architektur-Abenteuer konnte zur Hilfe oder zum Impressum führen – der `requestedTopic`-Effekt in `TopicBrowser.tsx` setzte `selectedId` und `topicView`, aber nicht `area`, ein offener Informationsbereich blieb also stehen. **Beschriftung:** in Hilfe und Impressum innerhalb einer Geschichte stand „Zur Themenübersicht“ neben dem Lesestudio-Knopf „Zur Geschichte“. |
| Umsetzung der Funde | `setArea("topics")` im `requestedTopic`-Effekt; neuer `InformationBackButton` mit `useContextualReturn()`, der den Rückweg des Lesestudios übernimmt (`src/shared/contextualReturn.ts`, Vertrag ohne Kenntnis der Geschichte); der Lesestudio-Knopf wird nur für die Themenübersicht gerendert. |
| Rot nach den Funden | `TopicBrowser.test.tsx`: `64 bestanden, 2 fehlgeschlagen; 16,50 s; Exitcode 1` — „opens a requested topic even when an information page was open before“, „returns an information page into the surrounding story instead of the topic overview“. `AdventureStudio.test.tsx`: `15 bestanden, 1 fehlgeschlagen; 3,50 s; Exitcode 1` — „hands the story return to the open information area and offers it only once“. `tests/app/adventure.test.tsx`: `13 bestanden, 1 fehlgeschlagen; 7,58 s; Exitcode 1` — „returns an information area into the story and still opens the next topic from there“. |
| Grün nach den Funden | Dieselben Dateien: `66 bestanden; 9,42 s`, `16 bestanden; 3,17 s`, `14 bestanden; 6,80 s`, jeweils Exitcode 0. Vollständige Pflichtsuite erneut grün: `test:unit` `446 bestanden; 70,55 s`, dazu Format, Lint, Typecheck, Runner-Tests, `validate:content` (47), `check:architecture` (0 Verletzungen, 247 Module), `check:licenses` und Build. E2E erneut: `135 bestanden, 1 übersprungen; 93,82 s; Exitcode 0`. |
| Browser-Nachweis der Funde | Bei 1440 und 390 Pixel: in Hilfe und Impressum innerhalb einer Geschichte genau ein Rückweg „Zur Geschichte“ (`Zur Themenübersicht` 0), außerhalb genau einer „Zur Themenübersicht“ (`Zur Geschichte` 0); nach „Zum Thema“ wieder das Thema (`{"bereich":"Themenübersicht","artikel":1}`, Überschrift „EARS: Anforderungen präzise formulieren“). Breitenachweis am Bereichelement `.topic-browser-information` bei 1920, 1440, 390 und 320 Pixel: `x=0`, Breite = Viewportbreite, Knopf 40 px (mobil 20 px) unter der Oberkante, Überlauf 0, keine Protokollmeldungen. |
| Erneute manuelle Abnahme | Am 30.12.2026 erteilt, einschließlich der beiden Korrekturen. Freigabe zum Committen in drei Gruppen (Story, Test-Zeitfenster, Werkzeuge) und Auftrag zum Rebase auf `origin/main` mit Push nach `origin/main`. Die Regel „höchstens zwei Vertikalen pro Commit“ aus `scripts/check-vertical-scope.mjs` teilt die Storygruppe in zwei Commits, daraus werden vier. |

Die Story ändert vier Vertikalen: `topics`, `help`, `architecture-adventure` und
`imprint` (nur dessen Browser-Spec). Weil ein Commit höchstens zwei Vertikalen
fassen darf, entsteht die Reihenfolge: zuerst Themen und Hilfe mit der geteilten
Rückkehr-Vermittlung, danach der Lesestudio-Rückweg zusammen mit der
Impressums-Spec, die beiden Änderungen am Themenbereich braucht. Der mittlere
Stand ist deshalb in der Impressums-Spec einen Commit voraus; die vollständige
Browser-Suite wurde auf dem finalen Stand gefahren. Spec-Archivierung als
`docs/changes/implemented/0136-topic-and-info-pages.md` im selben Commit.

Der Rot-Nachweis wurde nachträglich hergestellt: die vier Quelldateien
(`TopicHelp.tsx`/-`.css`, `TopicBrowser.tsx`/-`.css`) wurden mit
`git stash push --` auf den Ausgangsstand zurückgesetzt, die beiden Testdateien
gegen diesen Stand laufen gelassen, und der Stand danach per `git stash pop`
zurückgeholt. Jeder der vier Dateien wurde nach dem Zurückholen byte-genau mit
`git diff --no-index --quiet` gegen eine vorher angelegte Sicherung verglichen.

