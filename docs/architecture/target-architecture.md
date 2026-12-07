# Architektur und Leitplanken

## Aktueller Aufbau

Clientseitiges React/TypeScript; Vite erzeugt statische Dateien für GitHub Pages.
`topics` besitzt öffentliche Themen, Quellen, Metadaten und die Themenansicht,
`learning-checks` Fragenpools/Validierung und flüchtige Check-Antworten,
`learning-state` den lokalen Lernstand und `audio-player` die appweite
Audiowiedergabe. `help` und `imprint` besitzen ihre Inhalte.
`architecture-adventure` besitzt das Lesestudio, den redaktionellen Entscheidungsbaum
und die ausschließlich lokal gespeicherten Geschichten mit festen Entscheidungen.

Die [Vertikalverträge](verticals-and-boundaries.md) beschreiben die Verbindungen
im Detail. Die [Qualitätsstrategie](../quality/verification-strategy.md)
führt die automatisierten Prüfungen auf.

## Lokale Themensuche

`topics` besitzt die semantische Filterung einschließlich Editor, flüchtigem
Suchzustand und Web Worker. Ein gepinntes E5-Embeddingmodell berechnet lokal mit
CPU/WASM einen Vektor für die vollständige Eingabe. Vorbereitete Themenvektoren
gehören zu sachlichen deutschen Suchabsätzen; die Ergebnisliste behält ihre
Katalogreihenfolge. Modell, Tokenizer und Runtime liegen als beim Build geprüfte
statische Dateien auf derselben Website. Öffentliche Modellartefakte dürfen
gecacht werden. Suchergebnisse werden weder gespeichert noch übertragen. Der Worker wird
bei Abbruch, Fehler, Zeitüberschreitung oder längerer Inaktivität freigegeben.
Modell-, Tokenizer-, Runtime- oder Pooling-Wechsel benötigen eine neue versionierte
Assetadresse sowie passende Qualitätsprüfungen. Die
[Such-Spec](../changes/implemented/0080-local-ai-search.md) dokumentiert die
Auswahlregel und die akzeptierten Grenzen der Trefferqualität.

## Dauerhafte Leitplanken

Verbindlich: [Produkt/Datenschutz](../governance/durable-rules.md#produkt-und-datenschutz)
und [Architekturregeln](../governance/durable-rules.md#architektur-und-änderungen).
Geplante Datenflüsse, Speicherung, Offline- und Browserfunktionen: [Backlog](../product/story-backlog.md).
Hier nur umgesetzte wesentliche Architekturentscheidungen ergänzen.
