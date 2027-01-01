---
name: design-vertical-slice-architecture
description: Fachliche Vertikalen entwerfen, Abhängigkeiten und öffentliche Verträge abgrenzen.
---

- Pro Anwendungsfall Eigentümer für Regeln, Daten und Anzeige bestimmen. App komponiert, Vertikalen nutzen eigene Interna, gemeinsame Basis und externe Bibliotheken. Gemeinsame Basis kennt keine Vertikale. Auch Typen und Tests einbeziehen.
- Fremde Daten und Aktionen über schmale Verträge der konsumierenden Seite einspeisen. App verbindet die Beteiligten explizit. Gemeinsame Typen und Validierung dürfen keine fachlichen Abkürzungen schaffen.
- [Deep Modules](https://web.stanford.edu/~ouster/cgi-bin/book.php) an gekapselter Funktionalität je Schnittstellenkomplexität messen. Durchreichen ohne Kapselung vermeiden. Ungültige Zustände möglichst unausdrückbar machen.
- Modulgrenze und Laufzeitinstanz unterscheiden. Zustand pro Wirkungsbereich an definierter Stelle erzeugen. Zweite Instanz über dieselbe Fabrik testen.
- Erlaubte und verbotene Verbindungen mit Architekturtests absichern. Ausnahmen begründen und gezielt testen.
