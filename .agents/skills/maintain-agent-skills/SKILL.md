---
name: maintain-agent-skills
description: Wiederkehrende Umwege auswerten, Agenten-Skills anlegen, aktualisieren oder vereinfachen.
---

## Erkenntnis einordnen

- Welcher Schritt war vermeidbar? Wann funktioniert das bessere Verfahren? Einzelfälle ohne dauerhaften Nutzen weglassen.
- Bewusste Verfahrensänderungen mit dem Entwickler abstimmen. Lokale Befehle, Pflichten und Ausnahmen in den Projektregeln halten.
- Übertragbare Abläufe im passenden Skill verbessern. Überholtes ersetzen, Doppelungen entfernen. Nur für eigenständig nutzbare Aufgaben einen neuen Skill anlegen.

## Ordner gestalten

- Unter `.agents/skills/<name>/SKILL.md` nur `name` und `description` im YAML-Kopf. Ordner und Name identisch, Englisch, handlungsorientiert, Kleinbuchstaben mit Bindestrichen. Erforderliche Technologie im Namen nennen.
- Beschreibung mit Aufgabe und Auslöser, Anweisungen knapp auf Deutsch in Stichpunkten. Keine Projekt-, Rechner- oder Benutzerbezüge.
- Benötigte Dateien im eigenen Ordner relativ verlinken. Keine anderen Skills voraussetzen. Gemeinsame Ressourcen trennen oder zusammengehörige Schritte in einem Skill belassen.

## Prüfen

- Jeden Ordner einzeln an einer Aufgabe mit anderer Technik und Anforderungsquelle durchspielen. Metadaten, Verweise, Erkennung und betroffene Skripte prüfen.
- Pflichtabläufe im Projekt direkt verlinken. Regelabdeckung und Textumfang vorher und nachher vergleichen. Qualität vor Kürze.
- Bei jeder Änderung die Skill-Übersicht des Projekts mitpflegen. Je Skill Problem, Vorgehen, Werkzeuge und Link prüfen. Umbenennungen und entfernte Skills nachziehen.
