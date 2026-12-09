## Zweites Architektur-Abenteuer
Beim Einstieg kann man zwischen zwei Architektur-Abenteuern wählen.
- Das bestehende
- Ein zweites

Das zweite Abenteuer spielt in einem Logistik-Kontext, z.B. Lagerverwaltung. Es kommen sehr realistische Ereignisse aus der Lagerpraxis vor
(recherchieren). Recherchiere außerdem ein paar typische Verläufe von Geschichten (Konflikte, Story Points, Spannungsverlauf etc.) und
lege die Pfade nach einigen von diesen Mustern an.

Auch das zweite Abenteuer verwendet alle bestehenden Praxisziele. Pfadlänge und Häufigkeit der Verzweigungen sollte sich am ersten
Abenteuer orientieren, ggf. auch längere Pfade.

Orientiere dich an der Sprache des ersten Abenteuers, vermeide aber abstrakte Formeln - sprich kraftvoll, klar und konkret.
Keine Weichspülsätze: Dies ist Prosa, kein Phsyikbuch.

Verwende Subagenten, die sich gut auf ihre Aufgaben konzentrieren können.

Denk bei der Strukturierung daran:
- Später wird es weitere Themen, weitere Lernchecks (wo aktuell welche fehlen) und weitere Praxisziele geben.

Ändere die GUI nicht mehr als notwendig. Keine zusätzlichen Metadaten-Felder - jedenfalls keine sichtbaren.

Siehst du Migrationsaufwand der lokalen Daten? Falls ja, können die lokalen Abenteuerdaten (NUR DIE!!!) einmalig verworfen werden.


## Ziel, Umfang und Entscheidungen

Zwei Abenteuer zur Wahl beim Anlegen: Support-Assistent und Lagerverwaltung.
Nur Vertikale `architecture-adventure` und deren App-Integrationstests ändern.
Keine neuen Themen, Lernchecks, Praxisziele oder Abhängigkeiten.
Arbeitsort: dauerhafter Codex-Worktree; Branch `codex/second-architecture-adventure`; Basis `8426c31`.

Ein optionaler interner Abenteuerbezeichner trennt Inhalte und gespeicherte Wege.
Fehlender Bezeichner bedeutet Support; dessen Inhaltsfassungen 1–3 bleiben unverändert.
Inhaltsversionen gelten je Abenteuer. Keine Datenmigration oder Löschung erforderlich.
Nur Abenteuerwahl, passende Überschriften und die bestehende Quellenanzeige ergänzen;
keine zusätzlichen sichtbaren Metadatenfelder.

Das Lagerabenteuer verwendet alle 96 aktuellen Praxisziele aus 48 Themen.
Zukünftige Ziele müssen durch vollständige Deckungsprüfungen je Abenteuer auffallen.
Vergleich: Support V3 hat 194 Kapitel, 47 Entscheidungen (44 binär, 3 ternär),
96 Ereignisse, 51 Enden; 16 Pfade mit 12 und 35 mit 15 Kapiteln.
Lagerpfade sollen mindestens 12 und höchstens 30 Kapitel umfassen,
mehrere echte Verzweigungen, maximal fünf Alternativen und höchstens 20 Prozent
Einzeloptionen haben. Wege werden nicht zusammengeführt.
Erzählmuster: Rätsel/Erkenntnis, scheinbare Rettung mit Umkehr und aufgebauter
Zielkonflikt vor einem vereinbarten Abholfenster.
Risiken: unplausible Lagerprozesse, abstrakte Zielzuordnung und Vermischung von
Geschichten; Quellenprüfung, redaktionelle Durchsicht, Graph-/Zieltests und
Speicher-/Browsernachweise sichern diese ab.

## Quellenprüfung vor Implementierung

Geprüft 2026-12-09 durch Recherche-Subagenten. Figuren, Mengen, Uhrzeiten und
betriebliche Regeln sind fiktiv. Quellen belegen Prozesse, keine Fehlerquoten.

| Aussage | Primärquelle | Grenze |
| --- | --- | --- |
| Empfangene Mengen können von erwarteten abweichen. | [Oracle Wareneingang](https://docs.oracle.com/en/industries/retail/store-inventory-op-cloud/latest/rsoug/direct-store-delivery.htm) | Produktbeispiel, keine allgemeine Prozessvorschrift. |
| Zählungen vergleichen physischen und gebuchten Bestand. | [Oracle Cycle Count](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/famml/cycle-count.html) | Abweichungsursache separat klären. |
| Varianten, Lagerorte und Abholfenster beeinflussen Kommissionierung. | [DHL Picking and packing](https://www.dhl.com/discover/en-br/logistics-advice/picking-and-packing) | Anbieterberatung, keine allgemeinen Quoten. |
| Chargendaten unterstützen gezielte Rückrufe. | [GS1 2D Guideline](https://ref.gs1.org/guidelines/2d-in-retail/) | Artikelnummer ist keine Chargennummer; keine Rechtspflichten erfinden. |
| Lesen und Übertragen eines Scans können unterschiedlich scheitern. | [Zebra LI4278 Guide](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/li4278-qsg-en.pdf) | Gerätabhängig; Piepton kein allgemeiner Übertragungsnachweis. |
| Retouren brauchen Prüfung vor ihrer weiteren Verwendung. | [DHL Returns](https://www.dhl.com/discover/en-us/global-logistics-advice/essential-guides/guide-for-b2b-e-commerce-returns) | Zurückgekehrte Ware nicht automatisch verkaufbar. |
| Erkenntnis und Umkehr aus der Handlung entwickeln. | [Aristoteles Poetics X–XI](https://classics.mit.edu/Aristotle/poetics.1.1.html) | Redaktionelle Übertragung, kein empirischer Lernnachweis. |
| Etablierte Ziele und Wissensvorsprung bauen Spannung auf. | [Hitchcock My own methods](https://www.bfi.org.uk/sight-and-sound/features/alfred-hitchcock-my-own-methods) | Countdown ist die eigene Anwendung. |

## Abnahme

- Beide Abenteuer beim Anlegen wählen, parallel benennen/fortsetzen/einzeln löschen.
- Themenbesuch, Freischaltung, Weiterlesen, feste Entscheidungen und Browser-Zurück funktionieren im Lagerabenteuer.
- Jedes öffentliche Praxisziel in jedem Abenteuer erreichbar; endlicher vollständiger Baum, vergleichbare Länge/Verzweigungen.
- Alte Geschichten behalten Inhalt und Entscheidungen. Unbekannte Abenteuer/Versionen und fremde Entscheidungs-IDs werden abgewiesen.
- Speicherung/Zurücksetzen ausschließlich im Abenteuereintrag; andere lokale Daten bleiben erhalten.
- Aussagekräftiger lokaler Browserablauf und vollständige Pflichtsuite auf endgültigem Stand; manuelle Nutzerprüfung vor Commit.

## Umsetzung und Nachweise

RED: Drei gezielte Unit-/Komponententests fehlgeschlagen: Lagergeschichten
verwenden noch den Support-Einstieg, Abenteuerwahl fehlt, Lagerbaum fehlt.
0 bestanden, 3 fehlgeschlagen, 6 übersprungen; 6,05 s; Exitcode 1.
Die erweiterte App-Deckungsprüfung scheitert für das Lager an fehlenden
Praxiszielbezügen: 0 bestanden, 1 fehlgeschlagen, 2 übersprungen; 4,51 s; Exitcode 1.
Ein vorangegangener Testaufbaufehler (JSX-Dateiendung) wurde vor diesem fachlichen RED korrigiert.

GREEN: 28 Unit-/Komponententests bestanden, 4,75 s, Exitcode 0.
Enthalten sind Graph-/Sprachprüfung, vollständige Praxiszieldeckung je Abenteuer,
Abenteuerwahl, Altbestand und Speicherrundlauf aller 51 vollständigen Lagerwege.
Gezielte Desktop-/Mobil-E2E: 13 bestanden, 1 kontextbedingt übersprungen,
15,97 s, Exitcode 0. Der neue Lagerablauf prüft Themenfreischaltung,
Browser-Zurück/Vorwärts, Abschluss, Neuladen und isoliertes Löschen neben Altgeschichten.

Einmaliges Code-Subagentenreview gegen Basis `8426c31`: geänderte Vertikale,
neue Katalog-/Kapiteldateien, Tests und App-E2E geprüft. Zwei Vorschläge umgesetzt:
gemeinsamer interner Generator `chapterArc.ts` für Lager- und Support-Foundation-Bögen,
mit expliziter historischer Wahl-ID-Funktion; zwei Grammatikfehler korrigiert.
Keine Vorschläge abgelehnt, keine zweite Reviewrunde. Vollständiger lokaler
Vorher-/Nachher-Vergleich aller erzeugten Kapitel: Support unverändert;
Lager ausschließlich die zwei erwarteten Grammatikkorrekturen, Exitcode 0.

OSV-Lockfile-Prüfung mit frisch geladener öffentlicher npm-Datenbank und
lokalem Scanner 2.7.1 ausschließlich offline bestanden: 16,87 s, Exitcode 0.

Im ersten vollständigen Lauf meldete die bestehende Architekturprüfung den
englischen Namensbestandteil `Catalog` in Imports. Die neue Inhaltsdefinition
heißt deshalb `adventures.ts`; Verhalten und Architekturregeln bleiben unverändert.

Endgültiger Stand nach Einstiegskorrektur: `npm run check` grün, 108,93 s, Exitcode 0:
319 Unit-/Komponententests (84,59 s), 42 Inhaltsprüfungen (3,45 s),
Formatierung, Type-Aware-Lint, Typprüfung, Runner-Selbsttests,
Importgrenzen/statische Modulverbindungen, Lizenzen und Produktionsbuild bestanden.
Geänderter Arbeitsstand inklusive neuer Dateien: genau eine fachliche Vertikale;
Whitespace-Prüfung grün, Exitcode 0.

Beide aktuellen Abenteuer haben je 194 Kapitel, 47 Entscheidungen,
96 Erzählereignisse und 51 Enden auf 12–15 Schritte langen Wegen.
Das Lagerabenteuer deckt alle 96 Praxisziele ab.

Lokaler Browsernachweis: Chrome, eigener Server aus dem zugeordneten Worktree
auf `http://127.0.0.1:5473/`, isolierter Testkontext. Support- und Lagergeschichte
angelegt, Lagerwahl/Überschrift/Quellenanzeige geprüft; gesperrte EARS-Wahl über
Themenbesuch und Praxiszielmarkierung freigeschaltet, Entscheidung getroffen,
Browser-Zurück mit festem Verlauf und nach Neuladen den nächsten besuchten
Schritt geöffnet. Desktop und schmales Fenster visuell geprüft, keine
horizontale Überbreite. Persönliche Nutzerdaten wurden dafür nicht verwendet.

Abschließende vollständige Desktop-/Mobil-Chromium-E2E: 113 bestanden,
1 kontextbedingt übersprungen; 121,59 s; Exitcode 0.
Dokumentationsprüfung nach Archivierung: 1 bestanden; 1,99 s; Exitcode 0.
Der zusätzliche Firefox-Nachweis gehört gemäß Qualitätsstrategie zum CI-Lauf.

Manuelle Nutzerabnahme und Abschlussfreigabe erfolgt; dabei Korrektur des
leeren Einstiegsbereichs beauftragt: Text, Überschrift und Quellen müssen vor
der ersten Geschichte der gewählten Abenteuerart folgen.
RED der Korrektur: 0 bestanden, 1 fehlgeschlagen, 7 übersprungen;
2,52 s; Exitcode 1. Nach Lagerwahl erscheint noch der Support-Einstieg.
Die Auswahl wird als gemeinsamer UI-Zustand geführt; bei geöffneten Geschichten
bleiben deren Inhalte und Quellen maßgeblich. Keine zweite Reviewrunde.

GREEN der Einstiegskorrektur: 8 Komponententests bestanden, 2,78 s, Exitcode 0.
Die erneuten vollständigen Pflichtprüfungen sind oben am endgültigen Stand dokumentiert.
Lokaler Chrome-Nachweis auf `http://127.0.0.1:5473/`: in frischem isoliertem
Kontext vor der ersten Geschichte Lagerverwaltung gewählt. Sofort erscheinen
„Dein Lager. Dein Weg.“, „Die Palette stimmt nicht.“ und die Lagerquellen;
der Support-Einstieg ist verschwunden. Es wird dabei keine Geschichte gespeichert.

## Abschluss

Manuelle Abnahme und Freigabe für Commit und Veröffentlichung erfolgt.
Die Spec wird mit der fertigen Änderung archiviert. Keine fachlichen Restarbeiten offen.
