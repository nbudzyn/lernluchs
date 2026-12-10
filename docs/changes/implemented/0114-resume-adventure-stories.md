# Alte Abenteuer dauerhaft lesen und halbfertige Geschichten weiterspielen

Als Lernender möchte ich meine abgeschlossenen Geschichten später von Anfang
bis Ende in ihrer bisherigen Fassung wieder lesen und durchgehen können.
Halbfertige alte Geschichten möchte ich jederzeit auf derselben Grundlage
bis zum Ende weiterspielen können, auch wenn Lernluchs inzwischen neue
Abenteuerschritte anbietet oder Themen und Praxisziele entfernt wurden.

**Akzeptanz:**
- Abgeschlossene Geschichten erhalten ihre Texte, gewählten Entscheidungen,
  Konsequenzen und ihr Ende. Inhaltsupdates verändern den gespeicherten Weg nicht.
- Laufende Geschichten behalten die beim Start zugeordnete vollständige
  Abenteuerfassung einschließlich aller noch möglichen Wege. Neue Geschichten
  verwenden den aktuellen Stand; bestehende wechseln nicht automatisch dorthin.
- Eingefügte, geänderte oder entfernte Schritte in einer neuen Fassung verhindern
  weder das Wiederlesen noch das Fortsetzen einer alten Geschichte.
- Entfallen ein Praxisziel oder ein ganzes Thema, bleiben alte Geschichten
  lesbar und sämtliche damaligen Wege bis zum Ende spielbar. Damalige Bezeichnungen
  bleiben verständlich; fehlende Themenverweise oder Voraussetzungen erzeugen
  keine Sackgasse und verändern keine aktuellen Lernmarkierungen.
- Bestehende Spielstände mit bisherigen IDs werden verlustfrei zugeordnet.
  Ein einzelner nicht zuordenbarer Spielstand blockiert keine anderen Geschichten;
  Originaldaten werden nicht stillschweigend gelöscht.

**Speicher und Inhaltsaufbau:** Unveränderte Schritte stehen nur einmal im
Quellcode. Abenteuerfassungen verknüpfen gemeinsame, stabile Bausteine;
nur tatsächlich geänderte Bausteine erhalten zusätzliche Fassungen.
Veröffentlichte Texte, Voraussetzungen und Übergänge bleiben über die zugehörige
Abenteuerfassung reproduzierbar und werden weiter mit der App bereitgestellt.
Der persönliche Browserspeicher enthält nur die Fassungskennung, Entscheidungen
und nötige Metadaten, keine vollständigen Textkopien je Geschichte.
Keine Versionierung der Themeninhalte, keine Cloud-Synchronisation.

**Nachweis:** Schnelle Unit-Tests ohne Browserstart für Spielstände an Schritt 4
und 5 nach Einfügungen vor und hinter dem bisherigen Fortschritt, für das
vollständige Wiederlesen abgeschlossener Geschichten und für das Weiterspielen
bis zum Ende nach Entfernung eines Praxisziels beziehungsweise Themas.
Gezielte Browserabnahme für Wiederöffnen, Neuladen und Fortsetzen.

## Ziel und Nicht-Ziele

Veröffentlichte Abenteuerfassungen werden zu unveränderlichen, reproduzierbaren
Objekten, persönliche Spielstände einzelne Ausreißer überstehen und
wegfallende Themen keine Sackgasse mehr erzeugen.

- Nicht-Ziele: keine Versionierung der Themeninhalte, keine Cloud-Synchronisation,
  keine Textkopien je Geschichte, keine Migration gespeicherter Entscheidungen,
  keine Änderung an Lernmarkierungen, Lernchecks oder Quellenmarkierungen.
- Bestehende Spielstand-IDs und der Speicherplatz
  `lernluchs.architecture-adventure.v1` bleiben erhalten.

Vertikale: Architektur-Abenteuer. Themen liefert über `topicReferences` unverändert
seinen öffentlichen Katalog; Learning-Stand wird nicht angefasst.

## Entscheidungen

1. **Bausteine und Fassungen.** `contentBlocks.ts` registriert stabiles Kapitelmaterial mit
   fester Bausteinkennung und Revisionsnummer (`support-opening@1`,
   `support-foundations@2`, `support-foundations@3`, …). `editions.ts` ordnet jedem
   Abenteuer append-only veröffentlichte Fassungen zu, die jeweils nur
   Baustein-Revisionen referenzieren. Unveränderte Bausteine bleiben mit derselben
   Revision in mehreren Fassungen; geänderte Bausteine erhalten eine neue Revision
   und damit eine neue Fassung. `adventure.ts` löst Geschichten über diese
   Fassungen auf.
2. **Frostung durch Digest-Wacht.** `tests/verticals/architecture-adventure` prüft
   gegen eine eingeordnete Prüfvorlage je Baustein-Revision und je veröffentlichter
   Fassung einen SHA-256-Wert über normalisierte Kapiteltexte, Voraussetzungen und
   Übergänge. Eine Veröffentlichung darf keine bestehende Revision ändern; eine
   Inhaltsänderung braucht eine neue Revision und eine neue Fassung. Die Meldung
   nennt die erste abweichende Baustein-Revision.
3. **Bezeichnungen entfallener Voraussetzungen.** `requirementLabels.ts` friert die
   Bezeichnungen (`Thema`, `Teilthema`, `Praxisziel`) aller Voraussetzungen ein, die
   aus dem Themenbestand entfernt werden. `resolveRequirement` liefert zuerst den
   lebenden Themenbestand und nur dann die eingefrorene Bezeichnung. Eine eigene
   Label-Tabelle je Fassung wurde bewusst nicht gebaut: Sie hätte 850 Zeilen
   Themen- und Praxiszieltexte im Abenteuer dupliziert und beide Kopien wären
   pflegebedürftig geblieben. Dieselbe Garantie bleibt ohne dupliziertes
   Themenmaterial erhalten; der Preis ist, dass eine Umbenennung eines lebenden
   Praxisziels auch in alten Geschichten sichtbar wird. Die Umsetzung weicht damit
   von der ursprünglich gewählten Option „gefrorene Label-Tabelle je Fassung“ ab und
   ist dem Entwickler vorgelegt. Ein Integrationstest unter `tests/app` verlangt zu
   jeder Voraussetzung jeder veröffentlichten Fassung das lebende Praxisziel oder
   eine vollständige eingefrorene Bezeichnung.
4. **Keine Sackgasse bei entfallenen Voraussetzungen.** `choiceAvailability`
   unterscheidet `available`, `locked` und `retired`. Fehlt das referenzierte
   Thema oder Teilthema im lebenden Katalog, ist die Wahl wählbar und erhält einen
   Hinweis, dass das Praxisziel entfallen ist und der Weg der damaligen Fassung
   weiterführ. Bestehende Lernmarkierungen bleiben unverändert; in lebenden
   Fassungen gilt die bisherige Sperre.
5. **Einzelzuordnung statt Gesamtablehnung.** `readStories` klassifiziert
   Spielstände einzeln und liefert zusätzlich nicht zuordenbare Rohdaten mit Grund
   (`unknown-adventure`, `unknown-edition`, `unresolved-path`, `duplicate-id`,
   `malformed`). Andere Geschichten bleiben dadurch lesbar. `saveStories` schreibt
   diese Rohdaten unverändert zurück, ein Umbenennen oder Löschen einer anderen
   Geschichte verliert sie nicht. Strukturiert unlesbare oder unbekannte
   Hauptversionen bleiben `damaged` und werden nicht überschrieben.

## Risiken und Abnahme

- **Unbeabsichtigte Frostungsbrüche:** bestehende Fassungen dürfen beim Anlegen
  neuer Inhalte ihre Digests nicht ändern; die Wacht prüft Baustein und Fassung.
- **Verlust persönlicher Daten:** jeder Pfad, der gespeicherte Ablagen umschreibt,
  wird durch Tests auf Erhalt von Originaldaten und fremden Schlüsseln geprüft.
- **Bezeichnung veraltet:** jede referenzierte Voraussetzung braucht das lebende
  Praxisziel oder eine vollständige eingefrorene Bezeichnung; das prüft
  `tests/app/adventure.test.tsx` über alle veröffentlichten Fassungen.
- **Scope:** Änderungen bleiben in der Vertikale Architektur-Abenteuer, dazu
  `tests/app` für die fassungsübergreifende Katalogprüfung und die
  Dokumentationen.

## Umsetzung und Nachweise

Nachweise werden während der Umsetzung ergänzt; noch nicht erbrachte Einträge
stehen ausdrücklich als offen.

| Schritt | Ergebnis |
| --- | --- |
| RED: Editions-Manifest und Digest-Wacht | `tests/verticals/architecture-adventure/editions.test.ts` scheitert zuerst am fehlenden Modul `contentBlocks`; Exitcode 1, 0 bestandene Tests. |
| GREEN: Editions-Manifest und Digest-Wacht | `npm run --silent test:unit -- tests/verticals/architecture-adventure`: 40 bestanden in 3,23 s, Exitcode 0. Prüfvorlage `publishedContentDigests.json` mit 14 Bausteinfassungen und 5 veröffentlichten Fassungen. |
| RED: Einzelzuordnung in der Speicherablage | `tests/verticals/architecture-adventure/storyStorage.test.ts` nach dem neuen Vertrag: 10 von 11 fehlgeschlagen, Exitcode 1. |
| GREEN: Einzelzuordnung in der Speicherablage | `npm run --silent test:unit -- tests/verticals/architecture-adventure tests/app`: 57 bestanden in 5,65 s, Exitcode 0; zusätzlich Komponententest „hints at an unassignable story without blocking the readable ones“ in `AdventureStudio.test.tsx`. |
| RED: Entfallene Themen ohne Sackgasse, eingefrorene Bezeichnungen | `resumeStories.test.ts`, `AdventureStudio.test.tsx` und `tests/app/adventure.test.tsx` zusammen: 8 von 25 fehlgeschlagen, Exitcode 1. |
| GREEN: Entfallene Themen ohne Sackgasse, eingefrorene Bezeichnungen | `npm run --silent test:unit -- tests/verticals/architecture-adventure tests/app`: 80 bestanden in 5,49 s, Exitcode 0. |
| Nachweis: vollständiges Wiederlesen und Weiterspielen ohne Browserstart | `tests/verticals/architecture-adventure/resumeStories.test.ts`: vollständiges Wiederlesen je veröffentlichter Fassung (Entscheidungen, Konsequenzen, Ende), Fortsetzen bei Schritt 4 und 5 (die früheste support-Fassung endet nach Schritt 4), Weiterspielen aller Wege nach Entfernung eines Praxisziels und eines ganzen Themas; enthalten im grünen Lauf von 80 Tests. |
| Nachweis: Browserabnahme Wiederöffnen, Neuladen, Fortsetzen | `npm run --silent test:e2e:local -- e2e/app/adventure.spec.ts -g "reopens, reloads"`: 2 bestanden (Desktop und Mobil) in 5,32 s, Exitcode 0. Neuer Fall in `e2e/app/adventure.spec.ts` mit nicht zuordenbarem Eintrag neben einer lesbaren alten Fassung. |
| RED: Glossar-Korrektur als steampunk@2 | Testumstellung zuerst rot: `resumeStories.test.ts` scheitert an der fehlenden Fassung (`Cannot read properties of undefined`), `tests/app/adventure.test.tsx` an der Editionsliste ohne steampunk@2; Exitcode 1. |
| GREEN: Glossar-Korrektur als steampunk@2 | `npm run --silent test:unit -- tests/verticals/architecture-adventure tests/app`: 80 bestanden in 4,77 s, Exitcode 0. Vier bestätigte Ersetzungen in `steampunkGlossarRevision.ts`, Prüfvorlage um zwei Bausteinrevisionen und die Fassung erweitert; die Sprachwacht läuft jetzt über jede Fassung ab steampunk@2. |
| Pflichtsuite und Subagentenreview | `npm run --silent check` grün (Exitcode 0; 367 Unit-/Komponententests in 68,91 s); `npm run --silent test:e2e:local` 119 bestanden, einer übersprungen, in 87,42 s (Exitcode 0). Review unten. |

Gemessener Ausgangsstand vor der Änderung (`main` 40c59c4): Unit-/Komponentenlauf
der Vertikale 35 bestanden in 32,99 s. Fünf veröffentlichte Fassungen
(support 1–3, warehouse 1, steampunk 1) lösten bereits vollständig auf:
keine fehlenden Übergangsziele, keine Duplikate, keine unerreichbaren Schritte.
Der lebende Themenkatalog enthält 51 Themen mit 106 Praxiszielen; jede von einer
Fassung referenzierte Voraussetzung existiert dort aktuell.

## Subagentenreview und Behandlung

Review nach dem letzten GREEN gegen Basis `40c59c4` (Diff plus die neuen
unversionierten Dateien), lesender Reviewer nach Reviewvertrag. Ergebnis:
Abnahmekriterien 1–5 in Code und Tests belegt, keine Funktionsfehler; ein
hoher, sechs mittlere und drei niedrige Vorschläge. Behandlung:

1. **hoch – Digest-Wacht nennt nur Keys, nicht die berechneten Werte:** umgesetzt;
   Helfer `digestDifferences` meldet je Bausteinrevision und Fassung erwartet und
   berechnet (fehlende Keys in beide Richtungen), Aktualisierungsweg in
   `verticals-and-boundaries.md` beschrieben.
2. **mittel – Key-Vorlagen und Lebendprüfung mehrfach, `isPublished` ohne Nutzer:**
   umgesetzt; `adventure.ts` und `data.ts` nutzen `requirementKey`,
   `retiredRequirementKeys` nutzt `isPublished`, `tests/app` eine dateilokale
   `livesInCatalog`-Helferin.
3. **mittel – optionaler `retired`-Parameter könnte entfallene Wege leise
   wiedersperren:** Stufe A umgesetzt; Parameter in `choiceAvailability` und
   `decide` Pflicht, Umbenennung zu `retiredRequirementKeys`, Teststellen tragen
   ausdrücklich `new Set()`. Stufe B (Katalog durchreichen) nicht umgesetzt:
   elf Test-Aufrufstellen bräuchten eigene Kataloge, der Abbau der `retired`-Prop
   wiegt das kurz vor Abnahme nicht auf.
4. **mittel – `currentVersion` als zweite Quelle der aktuellen Fassung:**
   umgesetzt; Feld aus `adventures.ts` gestrichen, `AdventureStudio` verwendet
   `currentEdition(adventureId).version`, die Versions-Union heißt einmal
   `AdventureVersion` in `contracts.ts`.
5. **mittel – Testdateinamen verweisen auf gelöschte Module, Sprachwacht ließ
   steampunk aus:** umgesetzt; `storyLanguage.test.ts` läuft über
   `publishedEditions`, Umbenennung zu `supportEdition2/3.test.ts`,
   `warehouseEdition.test.ts`, `steampunkEdition.test.ts`. Die Wacht fand dabei
   vier „Wechsel“-Stellen in steampunk@1 gegen das Glossar. Der Entwickler
   entschied, die Korrektur in dieser Story auszuführen: neue Bausteinrevisionen
   `steampunk-foundations@2` und `steampunk-operations@2` (aus Revision 1 per
   Einzel-Ersetzung abgeleitet, keine zweite Materialkopie) und Fassung
   `steampunk@2`. Veröffentliches steampunk@1 bleibt unverändert und bleibt
   als einzige Fassung von der Sprachwacht ausgenommen.
6. **mittel – Graph-/Wege-Läufe fünfmal in Testdateien:** abgelehnt; die
   Aussagen und Schwellen je Fassung sind nicht verallgemeinerbar (support@1
   endet nach vier Schritten), ein gemeinsamer Helfer hätte die grünen Tests
   kurz vor Abnahme stärker gefährdet als der Doppelungs­gewinn.
7. **mittel – Schritt-4/5-Nachweis doppelt:** umgesetzt; die hartgeschriebene
   Pfadtabelle in `adventure.test.ts` entfällt, der Fall in
   `resumeStories.test.ts` liest die Spielstände zusätzlich über
   `JSON.parse(JSON.stringify(…))` (Reload-Simulation) und pinnt die
   gespeicherten Entscheidungen als Präfix.
8. **niedrig – Speicher-Key-Literal in `useStories`:** umgesetzt; exportiertes
   `adventureStorageKey` aus `storyStorage.ts` ersetzt das Literal.
9. **niedrig – `saveStories` liest zweimal, `useStories` baut den Snapshot
   selbst:** abgelehnt; nachgewiesen kein Fehler (kein await zwischen den
   Lesen, gemeldete Menge ist immer die geschriebene), die Signaturänderung
   hätte viele Teststellen ohne Verhaltensgewinn berührt.
10. **niedrig – ein werfender Baustein machte die ganze Ablage `damaged`:**
    umgesetzt; `classifyEntries` ordnet jeden Eintrag in `try`/`catch` und
    stuft fehlgeschlagene Einzelzuordnung als `unknown-edition` ein.

Kandidaten ohne Beleg (Tief-Freeze der Bausteine, `resolvedSteps`-Cache,
`isWellFormed`-Name) bleiben unumgesetzt, weil kein konkreter Schaden belegt ist.
Die Reviewkorrekturen fuhren die Pflichtsuite erneut vollständig grün (Zeile oben).

## Arbeitsstand und nächste Schritte

Branch `codex/resume-adventure-stories` (Basis `main` 40c59c4), abgeschlossen
mit Commit `85021f1`, über Fast-forward auf `origin/main`. Laufzeit: Node 24 aus
`C:\Users\nbudzyn\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin`,
`$env:SWC_NATIVE_BINDING_CACHE` auf `%USERPROFILE%\.swc-cache` setzen und
`node "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" run --silent test:unit -- …`
verwenden.

Erledigt:

1. `contentBlocks.ts`: Schritt- und Ergänzungsbausteine mit Kennung und Revision.
2. `editions.ts`: Append-only-Fassungen aus Bausteinrevisionen,
   `stepsOf`/`editionFor`/`currentEdition`/`editionForStory`; Prüfvorlage
   `publishedContentDigests.json` mit 14 Bausteinrevisionen und 5 Fassungen.
3. `warehouseChapters.ts` → `warehouseOpening.ts` und `steampunkChapters.ts` →
   `steampunkOpening.ts` (nur noch Material, keine Eigenkomposition);
   `expandedChapters.ts` und `revisedChapters.ts` entfallen.
4. `adventures.ts` ohne `versions`, `adventure.ts` löst über Fassungen auf und
   erhält `retiredRequirements`, `choiceAvailability` und die erweiterte
   `decide`-Signatur; `data.ts` exportiert zusätzlich
   `publishedEditionRequirements` und `retiredRequirementLabels`.
5. Speicher-Einzelzuordnung in `storyStorage.ts` (`ready` mit `unassigned` und
   Grund), unverändertes Rückschreiben in `saveStories`, Hinweis in
   `StoryStorageNotice`, `useStories` und `AdventureStudio` angepasst.
6. `ChapterReader` mit `retired`-Menge, `resolveRequirement`-Bezeichnungen,
   Thema-Aktion nur bei lebendem Thema und Hinweis bei entfallenem Praxisziel;
   `tests/app/adventure.test.tsx` prüft die Bezeichnungsdeckung je Fassung.
7. `resumeStories.test.ts` (Wiederlesen, Fortsetzen bei Schritt 4 und 5,
   Weiterspielen nach Praxisziel- und Themaentfall) und
   `e2e/app/adventure.spec.ts` (Wiederöffnen, Neuladen, Fortsetzen neben einem
   nicht zuordenbaren Eintrag).
8. `docs/architecture/verticals-and-boundaries.md` und
   `docs/product/glossary.md` auf Bausteine, Fassungen, Einzelzuordnung und
   entfallene Voraussetzungen aktualisiert.
9. Subagentenreview durchgeführt und behandelt (Abschnitt oben); die
   Entwicklerentscheidungen sind gefallen: abweichende Bezeichnungsplanung
   (Entscheidung 3) angenommen, `.gitignore`-Zeile `.qwen/` kommt mit.
10. Glossar-Korrektur aus dem Review in dieser Story umgesetzt:
    `steampunkGlossarRevision.ts` mit den vier bestätigten Ersetzungen,
    Bausteinrevisionen `steampunk-foundations@2`/`steampunk-operations@2` und
    Fassung `steampunk@2`; neue Steampunk-Geschichten beginnen dort.

Offen, in dieser Reihenfolge:

1. Manuelle Abnahme im Browser durch den Entwickler und Commit-Freigabe —
   erfolgt; Abnahme bestanden, Freigabe erteilt, wie oben dokumentiert.

Nach dem letzten GREEN gemessen: `npm run --silent check` vollständig grün
(Exitcode 0), darin 367 Unit-/Komponententests in 68,91 s;
`npm run --silent test:e2e:local` 119 bestanden, einer übersprungen, in
87,42 s (Exitcode 0); Dokumentationstest ein Test, Exitcode 0.

## Fachliche Prüfung

Die Story verändert keine fachlichen Themenaussagen. Eingefrorene Bezeichnungen
übernehmen die Bezeichnungen des Themenbestands unverändert; Prüftag ist der Tag,
an dem ein Praxisziel oder Thema aus dem Bestand entfernt und seine Bezeichnung
hier eingetragen wird. Solange `retiredRequirementLabels` leer ist, referenziert
jede veröffentlichte Fassung ausschließlich lebende Praxisziele — das prüft
`tests/app/adventure.test.tsx` bei jedem Lauf mit.
