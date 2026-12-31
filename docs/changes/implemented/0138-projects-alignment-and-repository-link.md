## GUI vereinfachen – Projekte ausrichten, Rückwege klären und Repository verlinken

Projekte und Impressum sind die beiden betroffenen Vertikalen. Projektübersicht,
Planung und Zielauswahl nutzen wie der App-Titel und das Architektur-Abenteuer
die volle verfügbare Breite mit gemeinsamen linken und rechten Außenabständen.
Auf breiten und schmalen Geräten bündige Kanten und Seitenbreite prüfen.

Die Projektübersicht zeigt „Neues Projekt“ ohne doppelte Überschrift „Projekte“.
Der allgemeine Zurück-Schalter entfällt. Beim direkten Einstieg aus einem Thema
führt ein gezielter Rückweg zum Ausgangspunkt. Interne Rückwege bleiben erhalten.
Tabwechsel, gelöschte Projekte und wiederholte Wechsel dürfen keine veralteten
Ziele oder widersprüchliche Ansichten öffnen.

Das Impressum enthält den per Tastatur erreichbaren Link
[Quellcode auf GitHub](https://github.com/nbudzyn/lernluchs).
Die übrigen Angaben bleiben erhalten. Linkziel und Beschriftung prüfen,
ohne beim Anzeigen der Seite GitHub aufzurufen.

### Ziel und Grenzen

Die Projektansicht wirkt wie die übrigen Hauptbereiche: eine Kante links, eine
Kante rechts, keine zweite Überschrift und kein allgemeiner Zurück-Knopf, der im
Tab-Modell ins Leere führt. Wer aus einem Thema in Projekte einsteigt, kommt
gezielt dorthin zurück. Der Quellcode-Link im Impressum ist Teil des Impressums
und alleinige neue Verlinkung.

Nicht Ziel: neue Projektarten, Änderungen an Speicherung oder
Praxisziel-Zuordnung, Umbau der Hauptnavigation, eigene Einstellungen und keine
Prüfung fremder GitHub-Inhalte.

### Vertikalen und Verträge

Projekte besitzt Übersicht, Planung und Zielauswahl samt eigenem Rückweg;
Impressum besitzt seinen Inhalt. Themen liefert wie bisher den Einstieg über die
Praxisziel-Verweise, App verbindet wie gehabt ohne vertikalsübergreifende
Imports. Die Verträge in
[Vertikalen und Grenzen](../architecture/verticals-and-boundaries.md#bestehende-vertikale-projekte)
und für das [Impressum](../architecture/verticals-and-boundaries.md#bestehende-vertikale-impressum)
bleiben bestehen; nur die Beschreibung des allgemeinen Zurück-Knopfs ersetzt diese
Spec bei Abschluss.

### Entscheidungen

- GUI-Entwurf des Subagenten vor Umsetzung abgestimmt; Abweichungen hier vermerkt.
- Einstieg aus einem Thema bleibt der einzige Fall mit sichtbarem Rückweg;
  projektinterne Rückwege (Planung und Zielauswahl zurück zur Übersicht) bleiben
  erhalten. Der allgemeine Zurück-Knopf entfällt.
- Der GitHub-Link ist ein echter Verweis (`<a href>` mit Ziel-Attribut) und kein
  Knopf; er steht als letzte Angabe der Liste und ist über die Tastatur erreichbar.

### Risiken und Abnahme

Widersprüchliche Ansichten entstehen, wenn Einstieg, Tabwechsel oder Löschen
eines Projekts einen alten Zielbezug weiterreichen. Abnahme: Browserablauf in
Chromium (Desktop und Mobil) mit Einstieg aus einem Themenpraxisziel, gezieltem
Rückweg, Wechsel auf andere Tabs und zurück, Löschen eines offenen Projekts
sowie breiten und schmalen Geräten; Kanten von Projektübersicht, Planung und
Zielauswahl mit App-Titel und Architektur-Abenteuer vergleichen. Im Impressum
den Link per Tastatur erreichen und bestätigen, dass beim Anzeigen keine Anfrage
an GitHub geht.

### Nachweise

- RED vor der Umsetzung: `tests/verticals/imprint/Imprint.test.tsx` 2 fehlgeschlagen
  (fehlender Quellcode-Verweis, fehlende Tastaturreihenfolge);
  `tests/app/projects.test.tsx` „names the overview region without repeating the
  area heading“ und „offers the targeted return only after entering from a
  practice goal“ fehlgeschlagen (doppelte Überschrift „Projekte“, allgemeiner
  Zurück-Knopf auch beim Tab-Einstieg).
- GREEN nach der Umsetzung: `tests/app/projects.test.tsx` 4 bestanden,
  `tests/verticals/imprint/Imprint.test.tsx` 2 bestanden,
  `tests/app/App.test.tsx` 4 bestanden.
- `e2e/app/projects.spec.ts` 6 bestanden (drei Abläufe je Desktop und Mobil),
  darunter der Rundlauf „vom Praxisziel über den inneren Themenwechsel zurück“.
- `e2e/app/project-alignment.spec.ts` vergleicht die Kanten von Projektübersicht,
  Planung, Zielauswahl und Architektur-Abenteuer mit dem App-Titel bei 1920,
  1440, 390 und 320 px und prüft auf fehlende waagerechte Seitebrechung:
  2 bestanden (desktop-chromium und mobile-chromium).
- `scripts/local.ps1 check`: Format, Lint, Typen, 454 Unit-Tests, 47
  Inhaltsprüfungen, Architektur ohne Verletzungen (258 Module, 657 Verbindungen),
  Vertikalenumfang, Lizenzen und Build grün.
- `scripts/local.ps1 e2e`: 139 bestanden, 1 übersprungen; 102,15 s; Exitcode 0.
- Auffälligkeit beim Nachlauf: ein E2E-Ablauf auf App-Stufe darf eine Vertikale nur
  über `index` oder `data` ansprechen (Regel
  `app-uses-public-vertical-entrypoints`). Der Index zieht den Such-Worker mit,
  den der E2E-Lader nicht auflöst; der Themenkatalog wird deshalb über
  `src/verticals/topics/data` gelesen, wie es die übrigen App-Abläufe auch tun.
- `node scripts/check-paths.mjs` mit Node v24.22.1 gegen den gestagten Index:
  Exitcode 0. Vor dem Umzug der Spec wurde dieselbe Prüfung mit Node v25.9.0
  gegen den leeren Index ausgeführt.
- Einzelner Lastaussetzer: `tests/tooling/notebooklm-podcasts.test.mjs` fiel im
  ersten vollen Unit-Lauf mit `page.setContent: Timeout 500ms exceeded` aus;
  allein 33 bestanden und im `check`-Lauf Teil der 454 bestandenen Tests.
  berührt keine Datei dieser Story.

### Werkzeuge im selben Zweig

Der Worktree-Schutz läuft jetzt auch in Qwen Code: `hooks`-Block in
`.qwen/settings.json` (SessionStart, PreToolUse, PostToolUse, Stop, SessionEnd),
Payload-Aufnahme in `scripts/worktree-guard.mjs` robuster gegen ein führendes
Kennzeichen der PowerShell-Stufe, `prompt_id` als Turn-Kennzeichen pro Sitzung
(Qwen Code kennt kein Interrupt-Ereignis), zuschaltbare Nur-Lese-Werkzeuge und
die `directory`-Prüfung des Shell-Werkzeugs. Die vier Freigaberegeln mit
Rückstrichen in `scripts\local.ps1` und `scripts\worktree-guard.ps1` sind entfernt;
Freigaben greifen nur in Schrägstrichschreibweise, weil die Regelmuster wörtlich
vergleichen. Die Hooks wirken erst nach dem nächsten Start, weil Projekt-Hooks beim
Start gelesen und einmalig bestätigt werden müssen.

### Review

Fokussiertes Lesereview eines Subagenten mit eigenem Kontext nach dem letzten
GREEN, Prüfraster die 24 Smells nach Fowler, Auftrag und Grenzen nach
[Reviewvertrag](../../quality/code-review.md). Ergebnis: 14 Befunde, kein hoher
Funktionsfehler; Einstieg, `from`-Weitergabe über alle Einstiegswege, kein
stehengebliebener allgemeiner Zurück-Knopf und die Datenschutzvorgabe waren
bestätigt.

Umgesetzt:

- Der sticky gemachte gezielte Rückweg lag über dem sticky Spaltenkopf der
  Zielauswahl und verdeckte ihn; innerhalb der tabellarischen Zielauswahl ist er
  statisch (`return-entry` in `Projects.tsx`, Regel in `Projects.css`).
- Der Themenrückweg hätte die App verlassen können, wenn sein Zieleintrag schon
  erreicht war; jetzt Vergleich gegen das Eintragskennzeichen mit Begründung
  (`close` in `Projects.tsx`).
- Dreimal derselbe „nur zurück, wenn noch nicht am Zieleintrag“-Code; gebündelt
  in `backTo(entry)` mit dem in `open` gesetzten `visitEntry`.
- Wirkungslose Standardwerte der View-Unterschriften (`renderTopic`-Standard
  `() => void`, fehlende `subtopicId`-Übergabe) entfernt; `App.tsx` übergibt
  beide Werte ausdrücklich.
- `useRef<string | undefined>(undefined)` statt argumentlosem `useRef()`.
- Testlücke geschlossen: der Rundlauf aus Themenbesuch, innerem Themenwechsel und
  beiden Rückwegen fehlte ganz. Als Browserablauf in
  `e2e/app/projects.spec.ts` ergänzt; als Component-Test nicht abbildbar, weil
  jsdom `Element.prototype.scrollTo` nicht kennt und die Kurzinfo beim Öffnen
  dorthin scrollt. Der zugehörige Component-Versuch ist entfernt und durch einen
  Vermerk an gleicher Stelle ersetzt.

Abgelehnt, jeweils begründet:

- Gemeinsamen History-Hook für `pushView` und `popstate` über `Projects` und
  `App` auszulösen. Die fachliche Lösung steht je Vertikale genau einmal, der
  Vertrag erlaubt zweimal; eine Extraktion über die App-Grenze würde
  vertikalsübergreifende Imports erzeugen und die Effektreihenfolge der
  Rückweg-Wiederherstellung berühren.
- Dokumentationsaufrufe von Rückstrich- auf Schrägstrichschreibweise umstellen.
  Die Rückstrich-Freigaberegeln sind nachweislich wirkungslos und entfernt;
  die Anleitungen bleiben PowerShell-idiomatisch.
- `role="region"` mit `aria-label` an der Projektübersicht entfernen. Es ersetzt
  die gestrichene Überschrift, entspricht dem Hausstil (Kurzinfo in `GoalList`)
  und hält die Bereichsnennung für Bildschirmleser.

### Abschlussprüfungen

Pflichtsuite im endgültigen Stand: `scripts/local.ps1 check` und
`scripts/local.ps1 e2e` grün, siehe Nachweise. Die manuelle Abnahme der
Abnahmepunkte im Browser ist erfolgt, die Commit-Freigabe erteilt. Integration
und Push bleiben ein gesonderter ausdrücklicher Auftrag.
