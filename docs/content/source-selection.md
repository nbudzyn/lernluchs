# Quellen auswählen und ergänzen

Gilt für jedes Thema, auch bei Einzelthemen-Stories.
[Primär-/Sekundärquelle](../product/glossary.md#primärquelle) sind im Glossar definiert.

- Nach Themenaspekten auswählen: Problem, Kernkonzept, Java-/Web-Einsatz und Grenzen abdecken. Keine Zielanzahl; eine Quelle kann genügen, bloße Doppelungen vermeiden.
- Mindestens eine Primärquelle, höchstens zwanzig Quellen über alle Medien; Sekundärquellen optional. Herkunft für die gestützte Aussage prüfen, nicht nur Metadaten übernehmen; unklare Einordnung begründen.
- Originalseite auf Autorität, Aktualität, Erreichbarkeit und tatsächliche Aussage prüfen. Hochwertige aktuelle Quellen bevorzugen, bei gleicher Eignung hohe Inhaltsdichte.
- Fehlende Aspekte/neue Perspektiven gezielt ergänzen; besseren Ersatz und nötige Themenkorrekturen begründen. Themenschwerpunkte getrennt halten. Je geprüfter Quelle Prüftag, gestützte Aspekte, Unsicherheiten und Auslassungen dokumentieren. Bei deutlichem Widerspruch hat die Primärquelle Vorrang.
- Deutsch/Englisch zulässig; Herkunftsgruppe und Sprache erfassen. Anzeige: Primär- vor Sekundärquellen, Gruppe und verlinkter Titel, Deutsch mit ` [DE]`.
- Deutsche Videos müssen original deutschsprachig sein; keine KI-Synchronisation als deutsche Lernquelle. Originalsprache neuer Videos prüfen; englische Originale bleiben möglich.
- Videos: `learning-video`, `mediaType: "video"`, Gesamtlänge. Optionalen Lernabschnitt getrennt und innerhalb der Gesamtlänge angeben. Zugängliches Videosymbol und Laufzeit am Link, keine eingebetteten Player/Vorschaubilder.
- Mitgelieferte Podcasts: `audio-summary`, `mediaType: "audio"` und gleichursprüngliche M4A-Datei unter `public/podcasts/`. Für NotebookLM-Folgen steht das belegte Erzeugungsdatum in `publishedAt`, bei anderen Quellen das belegte Veröffentlichungsdatum. `checkedAt` gibt den Prüftag an. Beim Wechsel von einer externen URL zum mitgelieferten Audio behält `previousCompletionUrl` den Schlüssel bisheriger Gehört-Markierungen.

## Welche Quellen helfen?

Mehrere Perspektiven zur agentengetriebenen Softwareentwicklung verbinden:

- **Praktiker:** eigene Werkzeuge, Verfahren, Projekte und nachvollziehbare Experimente. Blogs, Release Notes, Community-Beiträge oder Vorträge können Primärquellen sein; Bekanntheit allein genügt nicht.
- **Originalprojekte/Standards:** Spezifikationen, Changelogs, Migration Guides, Repositorys und Experimente für tatsächliche Änderungen, entfernte Funktionen und Vorschläge.
- **Forschung/Evaluation:** Versuchsaufbau, Aufgaben, Vergleich und Grenzen prüfen; Benchmarks nicht ungeprüft auf andere Aufgaben oder Produktbetrieb übertragen.
- **Herstellerberichte:** konkrete Verfahren, Engpässe und Fehlschläge herausarbeiten. Interessengeleitete Selbstauskünfte, Werbeversprechen, Mergezahlen und Zeitgewinne nicht als unabhängige Qualitäts-/Produktivitätsnachweise darstellen. Allgemeine Produktivitätssteigerungen brauchen belastbare Belege. Produktspezifische Bedienung/Modellneuheiten nur bei thematischem Bedarf.
- **Betrieb/Gegenpositionen:** Wartung, Sicherheit, Systemverständnis und gescheiterte Ansätze; Widersprüche samt Problemkontext erhalten.

## Wie findet man die Personen?

Von konkreten Verfahren/Projekten und deren Urhebern ausgehen; dokumentierte
Versuche, Nachteile, Credits, Zitate, Diskussionen, Mitwirkende und Interviews
verfolgen. Mehrere unabhängige Kreise, Fachrichtungen und Arbeitsumgebungen einbeziehen, nicht
immer dieselbe Website/Autorengruppe als Ausgangspunkt verwenden.

Blogs/RSS, GitHub, Community-Plattformen, Konferenzen und Podcasts sind Suchorte.
Bei Community-Beiträgen Urheberschaft, eigene Erfahrung und Artefakte prüfen;
Pseudonyme sind kein Ausschlussgrund. Übernommene Idee, Empfehlung, Zusammenarbeit,
Kritik und Erwähnung unterscheiden; ein einzelner Verweis belegt keine Rangliste.

Trending, Sterne, Aufmerksamkeit und Google Trends sind Signale, keine Qualitätsfilter.
Bei Trenddaten Begriff, Zeitraum, Region, Mehrdeutigkeit und Zugang nennen.
Suchinteresse ist keine Nutzung, Sterne belegen weder Reife noch Sicherheit.
Originalquellen und reale Änderungen nachprüfen; bei fehlenden/unauswertbaren Daten keine Zahlen, Kurven oder Trendbehauptungen erfinden.

## Themen gezielt aktualisieren

1. **Frage/Zeitraum:** betroffene Aspekte, Stichtag und konkrete Datumsgrenzen festlegen. Veröffentlichung, inhaltliche Änderung und Prüftag unterscheiden; ein alter neu entdeckter Ansatz ist keine neue Entwicklung.
2. **Änderung belegen:** bisheriger → aktueller Ansatz, Originalquelle/Datum, betroffenes Verfahren/Tool/Standard, Anwendungsfall und Unsicherheit. Ohne belastbaren Vorher-Beleg nur den aktuellen Vorschlag beschreiben.
3. **Status:** Entfernung, formale Abkündigung, persönliche Abkehr und polemische Veraltungsbehauptung unterscheiden; Revision, stable/experimentell und tatsächliche SDK-Unterstützung angeben. Kein „Default-Standard“ ohne Verbreitungsbeleg.
4. **Gegenprüfung:** eigene Erfahrung, Studien, Herstellerangaben und redaktionelle Übertragung trennen; Gegenbeispiele prüfen, Empfehlungen eingrenzen. Ein Fund muss keine Themenänderung auslösen.
5. **Lerninhalt:** Java-/Web-Nutzen, Kernkonzept und Grenze erklären statt Namenlisten/Toolwerbung. Passend zuordnen; kryptische/ähnliche Themen auf Überschneidung prüfen. Zusammenführung erst bei geklärtem Umfang und bewusster Behandlung von IDs, Pfaden, Fragenbezügen und lokalem Lernstand.
6. **Nachweise/Metadaten:** Auswahl und Konflikte in der aktiven Spec festhalten. Nur geprüfte Quellen neu datieren. Themenprüfdatum und Wiedervorlage nach Umfang und Risiko setzen. Quellenbindungen der Fragen prüfen.
