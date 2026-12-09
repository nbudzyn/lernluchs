## Architektur-Abenteuer auf alle Praxisziele und längere Geschichten erweitern

**Ziel:** Alle im Themenbestand geführten Praxisziele werden in fachlich passenden
Geschichten verwendet. Das Lesestudio erzählt weiterhin den szenischen Projektalltag
eines Support-Assistenten mit eingebetteter KI, ausgehend von einer per One-Shot
erzeugten App. Konkrete Probleme führen zur Professionalisierung und zu begründeten
Architekturentscheidungen.

**Ausgangslage:** 13 von 96 Praxiszielen aus neun Themen sind verwendet. Der bestehende
Baum besitzt insgesamt 15 Kapitel und acht vollständige Wege. Jeder Durchlauf hat vier
Leseschritte und drei Entscheidungen. Die 15 vorhandenen Kapitel sind somit keine
15 Schritte pro Geschichte. Bestandszahlen beim Refinement erneut aus den Daten ermitteln.

**Umfang:**
- Jedes Praxisziel mindestens einer inhaltlich passenden Entscheidungsoption zuordnen;
  stabile Themen-/Teilthemen-IDs verwenden. Eine bloße Erwähnung im Text genügt nicht.
  Eine prüfbare Deckungsmatrix zeigt alle verwendeten und noch fehlenden Praxisziele.
- Geschichten mit etwa 12 bis 24 Leseschritten untersuchen und entwerfen. Ein Leseschritt
  ist ein gelesenes Kapitel einschließlich Einstieg und Abschluss. Lineare Folgeschritte
  und Ereignisse sind ebenso möglich wie Entscheidungen; nicht jeder Schritt muss verzweigen.
  Es sind maximal 5 Alternativen pro Verzweigung möglich.
- Beim Refinement die tatsächliche Zahl vollständiger Wege, unterschiedliche Abschlüsse,
  minimale/maximale Schritte und geschätzte Lesezeit berechnen und dokumentieren.
  Umfang, Wiederholungen und redaktioneller Pflegeaufwand begrenzen.
- Rückschläge, Wendepunkte, Entdeckungen, geänderte Anforderungen und andere
  Erzählereignisse einbauen. Sie schaffen einen konkreten neuen Bedarf oder machen die
  Folgen früherer Entscheidungen sichtbar.
- Befriedigendes Ende je Geschichte. - Auch beim Ende "in game" bleiben.
- Die bestehenden Geschichten könnten ergänzt werden.
- Lesestudio, Du-Form und szenischen Projektalltag erhalten. Keine sichtbare Baumansicht
  oder zukünftige Kapitel. Alte Schritte bleiben lesbar, Entscheidungen unveränderlich.
  Rückschläge entfernen keine Lernmarkierungen und schreiben keine alten Entscheidungen um.
- Freigabe weiterhin über das genaue Praxisziel ODER das gelernte zugehörige Thema;
  gesperrte Optionen und Themenzugang bleiben sichtbar. Technologien müssen pro Weg
  zusammenpassen; Komplexität folgt einem Bedarf und nicht einer vermeintlichen Reifestufe.

**Beim Geschichtenentwurf zusätzlich festhalten:**
1. Ausgangssituation, Zielgruppe, Perspektive und erzählerischer Bogen; Coding-KI und
   eingebettete Produkt-KI ausdrücklich auseinanderhalten.
2. Pro Schritt: konkrete Szene, neues Problem, Lernziel, bekannte Voraussetzungen,
   Wahlmöglichkeiten und deren nachvollziehbare Konsequenzen. Twists vorbereiten;
   Überraschungen dürfen frühere Informationen ergänzen, nicht beliebig entwerten.
3. Redaktionelle Übersicht über Zweige, erlaubte Technologie-Kombinationen und
   Abschlusskriterien; diese Übersicht ist kein Bestandteil der Lernendenoberfläche.
4. Angestrebte Textlänge, Lesezeit ohne Themenlernen, Tempo und sinnvolle frühe Enden.
   Im Refinement mit dem Entwickler klären, ob 15 Schritte Zielwert, Mindestlänge oder
   optionale längere Wege sein sollen; keine künstliche Streckung zur Zielerfüllung.
5. Stabile Inhalts-IDs, Quellen, Prüftag und Versionierung. Bestehende gespeicherte
   Geschichten erhalten; Änderungen dürfen ihre Entscheidungen nicht umdeuten.
   Bei nötiger Datenmigration ein ausdrückliches Kompatibilitätskonzept festlegen.
6. Prüfungen für vollständige Praxisziel-Abdeckung, erreichbare Enden, konsistente
   Voraussetzungen, zulässige Wege und Nachlesen ohne nachträgliche Auswahl.

**Abnahme:** Vollständige Abdeckung aller Praxisziele ist nachgewiesen; Zahl und Länge
der entworfenen Wege sind konkret beziffert. Der abgestimmte längere Storyumfang ist
im Browser einschließlich mindestens eines Rückschlags/Wendepunkts nachvollziehbar,
ohne zukünftige Handlung oder Baum zu verraten. Neue Praxisziele werden als offene
redaktionelle Lücke erkennbar. Bestehende persönliche Geschichten bleiben nutzbar.

**Betroffene Vertikalen:** `architecture-adventure`; `topics` nur bei notwendiger
Erweiterung seines öffentlichen Vertrags. Vor einer dritten Vertikale frühzeitig fragen.
## Aktivierung und abgestimmter Entwurf

- Aktiv am 2026-12-08. Arbeitsort: zugeordneter Codex-Worktree; Branch `codex/expand-architecture-adventure`. Einstieg sauber, keine bestehende aktive Spec; lokales `main` und `origin/main` nach Fetch identisch.
- Nutzerentscheidung: 12–24 Leseschritte, Dramaturgie wichtiger als Anzahl. Kurze Wege dürfen ergänzt werden. Gerichteter Graph mit Zusammenführungen erlaubt; Zyklen ausdrücklich ausgeschlossen.
- Zielgruppe: Entwickler, die mit einer Coding-KI einen Support-Assistenten mit eigener eingebetteter Produkt-KI bauen. Du-Perspektive, vom beeindruckenden One-Shot über konkrete Rückschläge zur begründeten begrenzten Freigabe.
- Vertikale: `architecture-adventure`; App-Integrationstests für die vollständige Deckung gegen den öffentlichen Themenvertrag. Keine neuen Abhängigkeiten.
- Bestand: 96 Praxisziele; bisher 13 unterschiedliche Ziele aus neun Themen, 15 Kapitel, acht vollständige Wege, vier Leseschritte und drei Entscheidungen je Weg. Datenzählung und Lesezeiten im Entwurfsnachweis erneut prüfen.
- Kompatibilität: Version 1 samt unveränderten Kapiteln und Entscheidungs-IDs bleibt les- und fortsetzbar. Neue Geschichten verwenden explizit Inhaltsversion 2 im bestehenden lokalen Speicherformat. Alte Geschichten ohne Inhaltsversion bedeuten Version 1. Keine Umdeutung oder automatische Übertragung; kein persönlicher Zustand im Repository.
- Entwurf nach ergänzender Nutzerentscheidung: Zusammenführungen sollen selten sein. Die acht vorhandenen Wege erhalten deshalb eigene Fortsetzungen und Abschlüsse ohne Zusammenführung. Vorhandenen Einstieg erhalten, kurze alte Abschlüsse für neue Geschichten zu konkreten Anschlussereignissen ausbauen. Lineare Folgeszenen enthalten jeweils eine auf das Praxisziel bezogene Handlung. Alternativen konkurrierender Frameworks bleiben abgegrenzte Piloten, keine implizite Kombination im Produkt. Höchstens fünf Optionen je Kapitel, Ziel 12–24 gelesene Kapitel einschließlich Abschluss; geplant 14–15.
- Nicht-Ziele: neue Lernstandsarten, Fragenänderungen, Cloud-KI, persönliche Synchronisation, sichtbarer Graph oder Vorschau zukünftiger Kapitel.
- Risiken: kombinatorische Wegzahl, schematische Praxisziel-Zuordnung, konkurrierende Technikannahmen, alte gespeicherte Wege. Dagegen: DAG-Prüfung mit vollständiger Wegzählung, explizite Szenen/Konsequenzen und Deckungsmatrix, versionierter unveränderter Altbestand.

## Abnahme und Nachweise

### Ergänzungen aus der manuellen Abnahme am 2026-12-09

- Browser-Zurück nach einer gewählten Handlung bleibt in der Geschichte und zeigt den vorherigen besuchten Schritt; eine gespeicherte Entscheidung ist dabei nicht rückgängig zu machen. Browser-Zurück aus einem zugehörigen Thema führt ebenfalls zur Geschichte und zum Ausgangspunkt zurück. Browser-Vorwärts und bestehende Themennavigation erhalten ihre eigenen Abläufe.
- Überflüssige Level-Anzeige samt Punkt entfernen. Fortschritt zeigt den aktuellen Schritt und die noch mögliche Gesamtlänge der Geschichte als genaue Zahl oder Spanne, ohne zukünftige Kapitel zu verraten.
- Bei mindestens zwei vorhandenen Optionen: „Wie gehst du weiter vor?“ und „Diesen Weg wählen“. Die Anzahl verfügbarer Optionen verändert diese Beschriftung nicht. Bei genau einer vorhandenen Option: „So kannst du das Problem lösen“ und „Diesen Schritt umsetzen“.
- Alle Erzähltexte und Überschriften auf konkrete, verständliche Sprache und deutsche doppelte Anführungszeichen prüfen; Programm-Schnittstellen nicht als menschliche Verträge bezeichnen. Stabile Inhalts-IDs und fachliche Bedeutung bestehender Entscheidungen erhalten.
- Ausgangsmessung: 83 von 90 Entscheidungskapiteln der bisherigen Fassung 2 haben genau eine Option (92,2 Prozent). Je vollständigem Weg: 10 von 13 beziehungsweise 11 von 14 Entscheidungen (76,9–78,6 Prozent). Nutzergrenze: höchstens 20 Prozent.
- Neue Inhaltsfassung 3: echte Teilbäume mit mehreren fachlich passenden Alternativen; eigene lineare Erzählereignisse mit explizitem, nicht an Praxisziele gebundenem „Weiterlesen“. Alle Praxisziele bleiben an echten Optionen. Einzeloption-Anteil und Anteil der Erzählereignisse separat ausweisen; keine Scheinwahl und kein Umbenennen einer weiterhin praxiszielgebundenen Einzeloption. Fassung 2 bleibt für vorhandene Geschichten strukturell unverändert fortsetzbar.
- Betroffene Vertikalen für diese Ergänzung: `architecture-adventure` und `topics` (nur explizite Koordination der Browsernavigation); App verbindet die öffentlichen Props. Keine neue Abhängigkeit.
- Die Frage zum Quellenkasten ist beantwortet: Er zeigt aktuell unverändert dieselben Publikationsangaben und drei allgemeinen Quellen für alle Kapitel. Eine Änderung dieses Kastens wurde nicht beauftragt.
- RED dieser Ergänzung: 27 Kapitel mit beanstandeten Anführungszeichen oder abstrakter Schnittstellensprache; Einzeloptionsquote 0,922 statt höchstens 0,2 (zwei erwartete Fehler, Exitcode 1). Fortschritt und Einzeloptionsbeschriftung fehlen ebenfalls (zwei erwartete Fehler, vier übersprungen, Exitcode 1). Browser-Zurück nach Wahl verlässt die Geschichte (ein erwarteter E2E-Fehler, Exitcode 1). Vorherige grüne produktrelevante Nachweise werden nach der Umsetzung durch neue Nachweise ersetzt.

### Nachweise der ersten Fassung-2-Abnahme (vor den Ergänzungen)

- Entwurf und Deckung: [Matrix und Wegmetriken](0109-expand-architecture-adventure/coverage.md), [Grundlagenwege und Quellenprüfung](0109-expand-architecture-adventure/adventure-editorial.md), [Betriebswege und Quellenprüfung](0109-expand-architecture-adventure/adventure-operations.md). Aktueller Themenbestand: 48 Themen mit 96 Praxiszielen. Neue Fassung: 98 Kapitel, acht vollständige Wege, acht unterschiedliche Abschlüsse, 14–15 Leseschritte, maximal zwei Alternativen, keine Zusammenführungen und keine Zyklen. Geschätzte Lesezeit ohne Themenlernen: 8–9 Minuten (1.508–1.790 sichtbare Wörter je Weg, 200 Wörter/Minute). Alle 96 Ziele sind an Optionen gebunden; keine offenen redaktionellen Lücken.
- Quellenprüfung am 2026-12-08 in den beiden redaktionellen Anhängen: Primärquellen, gestützte Aussagen, Geltungsgrenzen und verbleibende Unsicherheiten pro Verfahren. Fiktive Szenen und projektbezogene Übertragung sind ausdrücklich als solche abgegrenzt; keine Leistungs-, Sicherheits- oder Rechtsgarantie. Technikproben ersetzen keinen ungeprüften Produktstack.
- RED: Inhaltsprüfung gegen unveränderten Bestand: 13 statt 96 Praxisziele und vier statt mindestens zwölf Schritte (0 bestanden, 2 erwartete Fehler, Exitcode 1). Integration gegen öffentliche Themenreferenzen: genau 83 fehlende Ziele (0 bestanden, 1 erwarteter Fehler, 1 übersprungen, Exitcode 1). Versionierung: neue Geschichte ohne Inhaltsversion und unbekannte Inhaltsversion fälschlich akzeptiert (6 bestanden, 2 erwartete Fehler, Exitcode 1). GREEN und weitere Kompatibilitätsnachweise stehen aus.
- Sicherheitsprüfung: 246 Pakete im unveränderten npm-Lockfile mit aktuell heruntergeladener OSV-Datenbank offline ohne Befund geprüft (Exitcode 0). Windows-Scanner 2.7.1 konnte das Lockfile technisch nicht extrahieren (Exitcode 127); deshalb den vorhandenen funktionierenden Scanner 2.2.4 verwendet. CI behält den gepinnten Linux-Scanner 2.7.1.
- GREEN vor Review: 16 Unit-/Komponententests (10,06 Sekunden, Exitcode 0), sechs Desktop-/Mobil-E2E (12,15 Sekunden, Exitcode 0), Typecheck Exitcode 0. Inhalts- und Integrationsprüfungen bestätigen vollständige Deckung und Zyklenfreiheit; Speichertest durchläuft alle acht V2-Wege neben dem unveränderten V1-Abschluss. Der Browserablauf prüft den vollständigen längeren Weg und das Nachlesen nach Entfernen von Lernmarkierungen.
- Genau ein unabhängiges Subagentenreview nach diesem GREEN gegen Basis `aaea439be371185bd38a80da3a9abefa6680e30f`: alle Storyänderungen einschließlich neuer Dateien; fokussiert auf Wartbarkeit, Fowler-Smells, fachliche Kohärenz, Datenschutz, Versionierung und Freigaben. Ein mittlerer Befund umgesetzt: Der Übergang `tools → bounded-ending` klärt jetzt den unbekannten Ticketstand, verhindert erneutes Schreiben und begrenzt Versuche mit menschlicher Übernahme. Keine weiteren belegten Befunde. Wegzahl und Lesezeitschätzung nach Korrektur neu ermittelt; Graph unverändert. Keine zweite Reviewrunde.
- Endgültiger Stand nach Reviewkorrektur: `npm run --silent check` vollständig grün (Exitcode 0): Formatierung, Type-Aware-Lint, Typecheck, zwölf Runner-Selbsttests, 306 Unit-/Komponententests (77,30 Sekunden), 42 gesonderte Inhaltsvalidierungsprüfungen (3,02 Sekunden), Architekturprüfung (201 Module/471 Abhängigkeiten), statische Modulprüfung, vier Vertikalprüfer-Selbsttests, Lizenzprüfung und Produktionsbuild. Dokumentationstests separat: ein Test, 1,55 Sekunden, Exitcode 0. Vollständige lokale Desktop-/Mobil-Chromium-E2E mit vier Workern: 104 bestanden, 104,76 Sekunden, Exitcode 0. Firefox wird gemäß Qualitätsstrategie erst durch CI des betreffenden Commits nachgewiesen. Arbeitsbaum betrifft ausschließlich `architecture-adventure`; Vertikalgrenze und Whitespaceprüfung grün.
- Sichtbare Browserprüfung des endgültigen Stands: eigener Chromium-Kontext, lokale App auf Port 5273, synthetisch freigeschaltete Lernziele ohne Übernahme persönlicher Daten. Ablauf `reproduce-failure → constrain-tools → bounded-run`, korrigierten Ticketabbruch nachgelesen, alle zehn anschließenden Handlungen bis zum eigenständigen Abschluss bei Schritt 14 durchlaufen. Rückblick zeigt ausschließlich die feststehende Entscheidung; Reload erhält den gespeicherten Abschluss. Screenshots von Anschluss und Abschluss visuell auf Lesbarkeit und Layout geprüft. App-/E2E-Ports 5273/4273 getrennt; DevTools-Browser war belegt, deshalb eigener Playwright-CLI-Kontext. Prüfprotokolle und Screenshots bleiben lokal außerhalb von Git.
- Offen: manuelle Nutzerabnahme und anschließende Commit-Freigabe. Kein Push beauftragt.

### Fassung 3 und Abnahmekorrekturen am 2026-12-09

- Alle beauftragten Änderungen umgesetzt: Browser-Zurück/Vorwärts für besuchte Schritte und zugehörige Themen; keine Level-Anzeige; mögliche Gesamtlänge als Zahl oder Spanne; unterschiedliche Beschriftung je nach tatsächlicher Optionsanzahl; konkrete Erzähltexte und deutsche doppelte Anführungszeichen. Auch das im Abenteuer angezeigte Praxisziel zu Modulgrenzen bezeichnet jetzt öffentliche Schnittstellen statt Modulverträge, bei unveränderter Themen-/Teilthemen-ID und fachlicher Bedeutung. Dafür ein zusätzlicher fachlich erwarteter RED-Nachweis (ein Fehler, ein übersprungen, Exitcode 1).
- Fassung 3 ist Standard für neue Geschichten. Alle gespeicherten Wege der Fassungen 1 und 2 bleiben erhalten; sprachliche Korrekturen ändern keine Entscheidungen. Explizite Erzählereignisse werden unter stabilen Übergangs-IDs im vorhandenen lokalen Verlauf gespeichert und ohne Lernmarkierung gelesen. Echte Optionen behalten die genaue Praxisziel-ODER-Thema-Freigabe.
- Datenbasierter Endentwurf: [Verzweigungsentwurf](0109-expand-architecture-adventure/branching-design.md) und aktualisierte [Deckungsmatrix](0109-expand-architecture-adventure/coverage.md). 194 Kapitel, 47 Entscheidungskapitel mit zwei oder drei Optionen, 51 getrennte vollständige Wege und Abschlüsse, 12–15 Leseschritte, keine Zyklen oder Zusammenführungen. Alle 96 Praxisziele abgedeckt. Einzeloption-Anteil: 0 von 47 (0 Prozent), zuvor 83 von 90 (92,2 Prozent). Zusätzlich 96 lineare Erzählereignisse: 49,5 Prozent aller Kapitel beziehungsweise 67,1 Prozent der nicht abschließenden Kapitel. Geschätzte Lesezeit 5–7 Minuten ohne Themenlernen (978–1.319 Wörter bei 200 Wörtern/Minute).
- Genau ein fokussiertes unabhängiges Subagentenreview dieser Abnahmerunde nach gezieltem GREEN: alle Änderungen und neuen Dateien einschließlich V3-Inhalten, Navigation, App-Verbindung und betroffener Themenlogik. Zwei hohe Navigationsbefunde umgesetzt: dynamische `page:null`-Werte durch konkrete besuchte Indizes ersetzt; Ansichtseigentümerschaft mit einer gemeinsamen ID je Verlaufseintrag gegen geerbte fremde Marker abgesichert. Beide Befunde zuvor durch jeweils einen fachlich erwarteten roten E2E-Test bestätigt und anschließend grün geprüft. Kein weiteres Review beauftragt.
- Zusätzlicher mobiler E2E-Testaufbau korrigiert: Der Lerncheck-Start liegt dort in der Themenliste, nicht im geöffneten Artikel. Bestehende Diagnoseartefakte lokal ausgewertet; kein ungeklärter Host-/Quellen-Timeout und keine Änderung von Zeitlimits oder Parallelität.
- Sichtbare Prüfung im eigenen Chromium-Kontext auf Port 5273: neue Geschichte mit synthetischen Lernmarkierungen, Fortschritt „Schritt 1 von 12 bis 15 besucht“, Browser-Zurück zeigt die feststehende frühere Entscheidung, Browser-Vorwärts stellt die Folgeszene her; über Erzählereignisse bis zur echten Wahl bei Schritt 8 und danach bis zum eigenständigen Abschluss bei „Schritt 12 von 12 besucht“ fortgesetzt. Reload erhält diesen Abschluss. Screenshots von Verzweigung und Abschluss auf Lesbarkeit, sinnvolle Optionen, Beschriftungen und entfernte Level-Anzeige geprüft. Der Browser-Verlauf ist per nativer Back-/Forward-API nachgewiesen; die tatsächliche Betriebssystem-Tastenkombination bleibt Teil der manuellen Nutzerabnahme. Protokolle und Screenshots ausschließlich lokal außerhalb von Git.
- OSV mit am 2026-12-09 frisch geladener öffentlicher Datenbank erneut offline grün: 246 Pakete, keine Befunde, Exitcode 0; unveränderte Scanner-/CI-Zuordnung.
- Endgültige Pflichtsuite nach letzter redaktioneller Korrektur vollständig grün: `npm run --silent check`, Exitcode 0, 100,33 Sekunden; darin Formatierung, Type-Aware-Lint, Typecheck, Runner-Selbsttests, 313 Unit-/Komponententests (78,36 Sekunden), 42 gesonderte Inhaltsvalidierungsprüfungen (2,89 Sekunden), Importgrenzen und statische Modulprüfung, Vertikalprüfer-Selbsttests, Lizenzen und Produktionsbuild. Dokumentationstests separat: ein Test, 1,40 Sekunden, Exitcode 0. Vollständige lokale Desktop-/Mobil-Chromium-E2E: 109 bestanden, ein bewusst nur für Mobil vorgesehener Fall auf Desktop übersprungen, 99,62 Sekunden, Exitcode 0. Firefox-Nachweis gemäß Qualitätsstrategie erst durch CI des betreffenden Commits. Vertikalgrenze: ausschließlich `architecture-adventure` und `topics`, App/Shared ausgenommen; Whitespaceprüfung grün. Keine produktrelevanten Änderungen nach diesen Nachweisen.
- Manuelle Nutzerabnahme der Korrekturen und Commit-Freigabe weiterhin offen; kein Commit oder Push beauftragt.

### Weitere sprachliche Abnahmekorrekturen

- Beauftragt und umgesetzt: „Erst jetzt gebt ihr die Änderung frei.“; unklare „Wechsel“-Nomen durch konkrete Änderungen, Umstellungen und Übergaben ersetzt. Die Kundenanfrage verwendet nun einen korrigierten Link auf die passende Anleitung im Intranet. Projektbeschreibung, Support-Anleitung und Prüfprotokoll ersetzen unklare Papierbilder. Die genannten Satzteile zur weiterhin grünen Fallsuite und zur Verallgemeinerung eines Laufs entfallen; „Beim Ausprobieren von Hand“ unterscheidet den manuellen Versuch vom Testlauf.
- Software heißt in allen drei Geschichtsfassungen und zehn angezeigten Praxisziel-Beschriftungen „Tool“. IDs, Anforderungen, Datenformate und sämtliche Graphkanten bleiben erhalten. Die Schrittanzeige nennt nur noch „Schritt X von Y“ beziehungsweise „Schritt X von Y bis Z“; Navigation zu bereits besuchten Schritten bleibt unverändert.
- RED: Sprachprüfung und verkürzte Schrittanzeige ergeben zwei erwartete Fehler, fünf weitere Tests übersprungen, Exitcode 1. GREEN gezielt: 23 Unit-/Komponententests, 7,30 Sekunden, Exitcode 0. Die aktualisierte Deckungsmatrix bestätigt unverändert 96 Praxisziele, 51 Wege, 12–15 Schritte und keine Einzeloption-Entscheidungen; Textumfang nun 972–1.319 Wörter beziehungsweise geschätzte 5–7 Minuten je Weg ohne Themenlernen.
- Genau ein eng fokussiertes unabhängiges Sprachreview nach dem gezielten GREEN: aktuelle Wortwahl, Digitalbezug, verlangte Streichungen und kleine UI-Korrektur gelesen; keine belegten Funde. Der strukturelle Erhalt wird zusätzlich durch unveränderte Wegmetriken und die automatisierten Graph-/Speicherprüfungen abgesichert.
- Endgültiger Stand dieser Sprachkorrekturen: vollständiges `npm run --silent check` einschließlich Formatierung, Lint, Typen, Runner-Selbsttests, Architektur, Lizenzen und Produktionsbuild grün, 111,38 Sekunden, Exitcode 0; darin 313 Unit-/Komponententests (80,71 Sekunden) und 42 gesonderte Inhaltsvalidierungsprüfungen (3,18 Sekunden). Dokumentationstests separat: ein Test, 1,68 Sekunden, Exitcode 0. Vollständige lokale Desktop-/Mobil-Chromium-E2E: 109 bestanden, ein rein mobiler Fall auf Desktop bewusst übersprungen, 105,61 Sekunden, Exitcode 0. OSV-Nachweis des unveränderten Lockfiles bleibt gültig. Vertikalgrenze weiterhin zwei; Whitespace grün.
- Sichtbare Prüfung des endgültigen Wissenswegs im eigenen Chromium-Kontext: bis zum Abschluss „Ihr meint jetzt dieselbe fertige Änderung.“ gelesen. Gewünschten Freigabesatz, digitalen Prüfvermerk und korrigierten Link auf die Intranet-Anleitung bestätigt; Schrittanzeige lautet „Schritt 12 von 12“. Screenshot auf Text, Lesbarkeit und Layout geprüft. Synthetische Lernmarkierungen, Protokolle und Screenshot ausschließlich lokal außerhalb von Git.
- Frühere Prüfläufe sind historische Zwischenstände. Manuelle Abnahme und Commit-Freigabe stehen weiterhin aus; kein Commit oder Push beauftragt.

## Abschluss

Manuelle Abnahme, Commit-Freigabe und ausdrückliche Freigabe zur Integration nach
origin/main sind erfolgt. Der unmittelbar vor der Archivierung aktualisierte
Remote-Stand entspricht der geprüften Basis; die grünen Nachweise bleiben gültig.
Die Spezifikation und ihre Anhänge werden gemeinsam mit der Umsetzung archiviert.
