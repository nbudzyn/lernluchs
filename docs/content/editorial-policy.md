# Redaktionelle Richtlinie

## Gemeinsame Inhaltsregeln

Themen, Quellen und Metadaten: `src/verticals/topics/topics.ts`;
Eintragsreihenfolge bestimmt die Liste. Lernpfade: `src/verticals/topics/learningPaths.ts`,
mit stabilen Themen-IDs in Listenreihenfolge.

Auswahl und „Gefiltert nach“ sortieren Pfade nach den Positionen ihrer Themen in
der gemeinsamen Liste: erste abweichende Position entscheidet; bei gleichem
Anfang der kürzere Pfad, bei identischer Folge die Definitionsreihenfolge.
Pro unverändertem Bestand einmal berechnen; neue/geänderte Pfade automatisch einordnen.

IDs bei Textänderungen erhalten.
Fragen gehören zu Lernchecks. Bewusste Testbindungen an redaktionelle Texte an deren Definition kommentieren.
App und Inhalte sind deutsch; etablierte englische Fachbegriffe bleiben unübersetzt.
Mehrdeutige Wörter wie „Vertrag“ durch den konkreten Begriff ersetzen;
Ausnahmen und Beispiele stehen im [Glossar](../product/glossary.md#vertrag).
Vor Integration die [fachliche Qualitätsprüfung](#fachliche-qualitätsprüfung) anwenden.

## Sprache und Stil

Themen sind knapp und anwendungsnah: Problem, Kernkonzept, Java-/Web-Einsatz und
wichtige Grenze/Gegenbeispiel. Vom konkreten Problem zur Lösung führen, den
Geltungsbereich eingrenzen. Titel betonen die Lösung, Alltagsanker den Bedarf.
Prüfung/Abwägung unterstützt Anwendung und Grenzen; bei Technologie-/Lösungsthemen
ist sie nicht Hauptgegenstand. Bestehende Test-, Review- und Eval-Themen behalten ihren Prüfgegenstand.

Architekturbeispiele zeigen fachliche vertikale Module, öffentliche Schnittstellen
und kontrollierte Abhängigkeiten.

Jedes Thema hat einen festen [Alltagsanker](../product/glossary.md#alltagsanker)
(`everydayAnchor`): konkrete Alltagssituation aus Lernendensicht, umgangssprachlich,
ohne vorweggenommene Lösung, mit Punkt am Satzende. Er bleibt in `topics.ts`,
ist keine persönliche Eingabe und wird in beiden Listenansichten durchsucht.

## Pflichtmetadaten

Jeder veröffentlichte Inhalt hat eine dauerhafte ID, Veröffentlichungsdatum,
letzten fachlichen Prüftag, Wiedervorlage, Quellen mit Typ/Sprache und Status
(aktiv, beobachten, archiviert oder ersetzt).
Fachliche Inhaltsversionen erst mit der dafür vorgesehenen Story einführen.

Textquellen erhalten `readingMinutes`: geschätzte ganze Minuten zum Lesen und
Verstehen für Senior-Entwickler mit bekannten Vorgängerthemen. Grundlage ist der
Haupttext der verlinkten Seite, das README beziehungsweise das vollständige PDF
(bei Paper-Landingpages das verknüpfte Paper). Richtwert: Wörter / 200 × 1,5 für
Verständnis, bei Englisch zusätzlich × 1,3; aufrunden, mindestens eine Minute.
Das sind redaktionelle Annahmen, keine gemessenen individuellen Zeiten. Bei
Quellenänderungen Umfang und Schätzung nachprüfen; Übungen nicht einrechnen.
Audio und Video führen stattdessen die belegte Gesamtlaufzeit in `duration`.

Die Anzeige rundet Textzeiten über 20 Minuten auf fünf Minuten, ab einer Stunde
direkt auf halbe Stunden, jeweils kaufmännisch; gespeicherte Minuten bleiben
unverändert. Gerundete 60 Minuten erscheinen bereits als „ca. 1 Std.“.
Kein Zusatz „Lesen & Verstehen“ und kein Erklärungstext im Quellenabschnitt.
Nach der Zeit folgt ein belegbares Datum wie „Dez. 26“: letzte bekannte Änderung
(`updatedAt`), sonst Veröffentlichung (`publishedAt`, bei Videos Upload).
Nur bekannte Präzision speichern: `YYYY-MM-DD` oder bei ausschließlich bekanntem
Monat `YYYY-MM`. Prüfdatum und Copyrightjahr sind kein Ersatz. Fehlt trotz
Recherche ein belastbares Datum, es vollständig weglassen. Metadaten,
sichtbare Datumsangaben und offizielle Dateihistorien sind mögliche Nachweise;
reine Website-Builddaten oder Datumsangaben zu empfohlenen Artikeln ausschließen.

## Fachliche Qualitätsprüfung

Vor Integration Aussagen anhand der [Quellenregeln](source-selection.md)
prüfen. Konkurrenztechnologien berücksichtigen, soweit sie die Einordnung
verändern.

## Teilthemen und Praxisziele

Jedes Thema enthält redaktionell geschnittene `subtopics` mit dauerhafter, innerhalb
des Themas eindeutiger `id`, kurzem neutralem `title`, einer kurzen angewendeten
Tätigkeit als `practiceGoal` und expliziten `relevanceIds`. Jedes Ziel erhält genau einen `focus` aus `PracticeGoalFocus` sowie einen eindeutigen globalen `rank` ab 1 ohne Lücken. Die Schwerpunkte eines Themas ergeben sich aus seinen Zielen. Teilthemen decken gemeinsam
das Kernkonzept ab; Java-/Web-Beispiele müssen nicht einzeln abgebildet werden.
Normalerweise 1–4 Ziele, keine künstliche Aufteilung gemeinsam erreichter Schritte.
Mehr als vier nur bei alternativen Ansätzen mit `subtopicCountReason` begründen.
Technologieneutrale Ziele verwenden, außer die Technologie selbst ist Gegenstand.

Bei jeder fachlichen Ergänzung des Themas die Teilthemen, Kernkonzeptabdeckung und
Praxisziele mitprüfen. IDs bei bloßer Umformulierung erhalten; bei neuem oder fachlich
anders zugeschnittenem Gegenstand neue IDs vergeben. Aufteilen/Zusammenlegen
überträgt keine persönlichen Markierungen automatisch. Neue Ziele starten offen;
entfernte Einträge beeinflussen die aktuelle Anzeige nicht.

Relevanzbewertungen beschreiben Techniken in Einsatzkontexten, keine Teilthemen.
Teilthemen referenzieren passende vorhandene Bewertungen ausdrücklich; mehrere
Teilthemen dürfen dieselbe Bewertung verwenden, eines mehrere Bewertungen.
Keine automatische Ableitung aus Quellenanzahl, Quellenreihenfolge oder Relevanz-IDs.
