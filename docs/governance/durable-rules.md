# Dauerhafte Vorgaben

Verbindliche Produkt-, Datenschutz-, Architektur- und Abhängigkeitsregeln.
Änderungen erfordern eine ausdrücklich dokumentierte Architekturentscheidung.
Handlungsschranken: [AGENTS.md](../../AGENTS.md); Pflichtlektüre je Aufgabe: [Index](../INDEX.md).

## Produkt und Datenschutz

- Öffentliche, statische App auf GitHub Pages; kein Login und keine serverseitige Benutzerverwaltung.
- Persönlicher Zustand bleibt bis zu einer eigens spezifizierten, nutzergesteuerten Synchronisation auf dem jeweiligen Gerät, außerhalb von Git.
- Konto-, Nutzungs-, Tarif-, Budget-, Kontingent- und Rücksetzangaben externer Dienste, Warteschlangendaten und Abbruchnachweise, Anmeldedaten, Browserprofile, private Zuordnungen und Fehlermeldungen bleiben lokal außerhalb von Git. Öffentliche Arbeitsnachweise enthalten nur fachliche Ergebnisse und offene Aufgaben, keine Rückschlüsse auf diese Angaben.
- Keine Analytics, Tracker, Analyse-/Marketing-Cookies, Telemetrie, externen Fonts oder extern nachgeladenen Laufzeit-Skripte.
- Externe Quellen und Videos öffnen sich nur nach bewusster Nutzeraktion.
- Öffentliche Inhalte und persönlicher Zustand bleiben getrennt. Themen sind nur lesbar; Benutzereingaben ändern sie nicht.
- Die App enthält keinen KI-Schlüssel. Ausschließlich die Themensuche darf ein
  lokal im Browser laufendes Embeddingmodell aufrufen; Eingaben bleiben auf dem
  Gerät. Modell und Laufzeitdateien werden von derselben Website ausgeliefert,
  keine Cloudinferenz oder externen Laufzeit-Skripte. Das Modell erzeugt keine
  Antworten und kann keine Funktionen auslösen.

## Architektur und Änderungen

[Vertikale Architektur](../../.agents/skills/design-vertical-slice-architecture/SKILL.md) und
[TypeScript-Grenzen](../../.agents/skills/enforce-typescript-module-boundaries/SKILL.md) gelten einschließlich Typen und Tests.

- Fachlogik, Daten und Anzeige gehören der Vertikale. `src/app` komponiert nur über `index.ts` (UI) und optional `data.ts` (UI-frei) sowie Shared. Schmale Props, Callbacks und JSX-Eingaben gehören der konsumierenden Vertikale.
- Shared enthält nur Datentypen, IDs und Validierung. Vertikalen importieren nur eigene Module, Shared und externe Bibliotheken.
- Im Produktcode nur statische Importe und feste dynamische Pfade. Kein CommonJS, `eval`, `Function` oder Dateisuche zur Registrierung. Nur `import.meta.env` für Umgebungskonfiguration. Typabhängigkeiten auch in Tests statisch mit `import type`.
- Farben, Schriftrollen und Grundstile gelten gemeinsam. Layout und Komponentenstile bleiben lokal; Vertikal-CSS referenziert keine fremden Vertikal-Klassen. Übergebene Inhalte werden durch eigene Container positioniert.
- Architekturausnahmen benötigen eine eigene Spec, Begründung und zusätzliche automatisierte Architekturtests.

## Abhängigkeiten und Sicherheit

- Minimale, etablierte, aktiv gepflegte Open-Source-Abhängigkeiten; ungewöhnliche Bibliotheken vermeiden.
- Neue Bibliotheken in der Spec begründen: Nutzen, Wartung, Lizenz, Datenschutz und Sicherheitslage.
- Sicherheitsupdates dürfen zusammen mit fachlichen Änderungen eingecheckt werden. Reguläre Abhängigkeitsupdates bleiben in separaten Commits. Alle Updates testen, kein automatischer Merge.
- Eigener Code: Apache-2.0.
