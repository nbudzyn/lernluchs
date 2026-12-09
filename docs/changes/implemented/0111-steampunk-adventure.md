## Drittes ARchitektur-Abenteuer: Steampunk
Es gibt ein drittes Architektur-Abenteuer zur freien Auswahl.

Das Abenteuer spielt in einer generischen Steampunkt-Welt. Die Hauptfigur ist ein Aooaratebauer / Mechanikus / Kybernetiker / Tüftler -
er ist der einzige, der einen - anfangs etwas
unzuverlässige - Automaten programmieren kann (steht in der Welt für die KI - binde die KI-Entwicklung möglichst nahtlos in die Welt ein!).
Die einzelnen Pfade bilden jeweils eine klassische Heldenreise (mit Mentor etc. - recherchieren).
- Die Geschichte soll nicht davon ausgehen, dass Menschen entwickeln. Der Techniker

Zum Schreibstil: Lade ein Leseprobe (deutsche Übersetzung, Ausschnitt!) eines klassischen public-domain-Autors des Genres herunter und orientiere dich an an dem Stil.
Wählte passende Benennungen, schreib in der damaligen Sprache, finde Bezeichnungen / Analogien für die heutigen Herausforderungen in der KI-Entwicklung.
Denk dran: Prosa, keine Weichspülsätze! Fall nicht aus der Zeit - keine modernen Vokabeln in der Geschichte!

Auch dieses Abenteuer geht von einem Oneshot aus (dem anfänglichen Automaten), der verfeinert wird.

Pfadlänge und Häufigkeit der Verzweigungen sollte sich am ersten
Abenteuer orientieren, ggf. auch längere Pfade.

Verwende Subagenten, die sich gut auf ihre Aufgaben konzentrieren können.

## Ziel und Abnahme

Verbindliche Präzisierung: Der Baum wird eigenständig aus der Steampunk-Handlung entwickelt. Reihenfolge und Verteilung der Praxisziele dürfen weder Support noch Lagerverwaltung nachbilden. Nur Pfadlänge und Häufigkeit echter Entscheidungen dienen als Vergleich. Der frühere Entwurf mit deren Einstiegsgliederung wird ersetzt.

Drei Rettungsaufgaben eröffnen den Aufbruch: Schleusen sichern, Signalverbindung retten, Wasserwege erkunden. Jede verzweigt in zwei eigenständige Bewährungswege: Sturmflutschleuse/Pumpwerk, Signalspiegel/Kurierstation, Pegelarchiv/Vermessungsfahrt. Innerhalb jedes Wegs folgen drei weitere, handlungsabhängige Entscheidungen mit vorbereitenden Ereignissen. Die sechs Wege sind eigenständige vollständige Teilbäume mit Rückschlag, entscheidender Prüfung und Rückkehr. Praxisziele werden nach dem jeweiligen Problem zugeordnet, nicht nach Reihenfolge der Themenliste oder vorhandener Abenteuer. Die vollständige Abdeckung und eine von beiden vorhandenen Bäumen abweichende Anordnung werden getrennt geprüft.

Drittes, frei wählbares Abenteuer „Der Messingautomat“, Kennung `steampunk`, Inhaltsfassung 1. Eine fachliche Vertikale: `architecture-adventure`; App-Integrationstests und Dokumentation ergänzen. Keine neuen Abhängigkeiten, keine Migration bestehender Geschichten.

Der Mechanikus ist allein imstande, dem Räderhirn mit Musterkästen, Grenzfällen und gesiegelten Arbeitsbriefen Absichten verständlich zu machen. Der Automat fertigt seine Steuerwalzen selbst; der Mechanikus prüft und verantwortet die Freigabe. Diese Konkretisierung des abgebrochenen Backlogsatzes ist geklärt.

Jeder vollständige Weg enthält Aufbruch aus der Werkstatt, Mentor Severin, Schwellenübertritt, Bewährung mit Rückschlag, entscheidende Prüfung und Rückkehr mit einem konkreten Nutzen für die Stadt. Mindestens 12 Kapitel je Weg, vergleichbare Verzweigungshäufigkeit wie Support-Fassung 3, höchstens fünf Alternativen; keine zusammenlaufenden Wege. Alle vorhandenen Praxisziele werden sinnvoll angebunden. Erzähltexte und Wahlfolgen bleiben in der erfundenen Zeit; moderne Fachbegriffe erscheinen nur in den verknüpften Lerninhalten.

Auswahl, Quellenanzeige, Freischaltung, Abschluss, Neuladen und getrennte Verläufe aller drei Abenteuer funktionieren im vorhandenen Studio. Altgeschichten bleiben lesbar. Keine externe Laufzeitverbindung und keine Änderung persönlicher Datenformate.

## Quellen und redaktionelle Entscheidungen

Prüftag: 2026-12-09. Jules Verne, „Zwanzigtausend Meilen unter’m Meer“, erster Band, „Der Nautilus“, historische deutsche Hartleben-Ausgabe (Projekt Gutenberg nennt 1903): https://projekt-gutenberg.org/authors/jules-verne/books/zwanzigtausend-meilen-unterm-meer-erster-band/chapter/12/ . Gelesene Stilprobe: sachliche Vermessung erstaunlicher Apparate, Materialdetails, höfliche direkte Rede und Entdeckungen im Handlungsablauf. Eigenständige Prosa, keine Übernahme von Handlung oder Figuren. Verne ist ein Vorläufer des heutigen Steampunk, keine historische Selbstbezeichnung.

Joseph Campbell Foundation: https://www.jcf.org/learn/joseph-campbell-heros-journey . Aufbruch, Initiation und Rückkehr sind der Kern; zusätzliche Motive sind Varianten, keine zwingend immer identische Stufenfolge. Mentor und entscheidende Prüfung werden für diese Story auf jedem Weg ausdrücklich gestaltet. Keine Behauptung über universelle Gültigkeit für alle Kulturen.

Die technischen Lernziele werden durch fiktive mechanische Analogien erzählt, nicht als historische Tatsachen oder reale Bauanleitungen. Quellen der bestehenden Lerninhalte bleiben maßgeblich; deren Fachbehauptungen werden nicht erweitert. Risiko: Analogien dürfen reale Berechtigungsgrenzen, Tests mit festen Antworten und die gesonderte Prüfung tatsächlicher Automatenantworten nicht verwischen.

## Nachweise

RED, GREEN, einmaliges fokussiertes Code-Subagentenreview und eigener Browsernachweis sind erfolgt; die Ergebnisse stehen unten. Manuelle Nutzerabnahme sowie Commit- und Veröffentlichungsfreigabe sind erfolgt.

RED des ersten Entwurfs: Katalog und Praxiszieldeckung scheitern fachlich am fehlenden dritten Abenteuer: 0 bestanden, 2 fehlgeschlagen, 3 übersprungen; 32,13 s; Exitcode 1. Auswahl-/Speichertest: 0 bestanden, 1 fehlgeschlagen, 8 übersprungen; 2,43 s; Exitcode 1 (statt Steampunk entsteht eine Supportgeschichte). Node 24.22.1 verwendet.

Historischer deutscher Verne-Ausschnitt heruntergeladen und gelesen: 6500 Zeichen aus „Der Nautilus“, lokal im temporären Verzeichnis; kein vollständiger Roman und keine Übernahme fremder Prosa in die Erzählung.

Eigenständige Anordnung, RED: 0 bestanden, 1 fehlgeschlagen, 1 übersprungen; 2,17 s; Exitcode 1. Der erste Entwurf hatte dieselben Wahlgruppen wie Support (Anteil 100 %). Die neue Regression vergleicht die Zuordnung alternativer Praxisziele gegen beide bestehenden Abenteuer und verlangt weniger als 25 % gleiche Wahlgruppen sowie einen anderen Einstieg. Nach Neuentwurf des Einstiegs gezieltes GREEN: 1 bestanden, 1 übersprungen; 1,84 s; Exitcode 0. Die noch ausstehenden Bewährungsbögen müssen den vollständigen Graph- und Deckungsnachweis zusätzlich bestehen.

Vollständiges gezieltes GREEN: 36 Unit-/Komponententests bestanden; 7,76 s; Exitcode 0. Graph, Sprache, eigenständige Praxiszielanordnung, vollständige Deckung aller 96 Ziele, Wahl/Vorschau und Speicherung aller 51 vollständigen Wege neben Altgeschichten geprüft. Neuer Baum: 193 Kapitel, 46 Entscheidungen, 96 Erzählereignisse, 51 getrennte Abschlüsse; jeder Weg 14 Leseschritte.

Gezielte Desktop-/Mobil-Chromium-E2E: 17 bestanden, 1 kontextbedingt übersprungen; 18,06 s; Exitcode 0. Neue Steampunk-Geschichte neben Support, Themenbesuch/Freischaltung, Browser-Zurück/Vorwärts, vollständiger Abschluss, Neuladen und isoliertes Löschen mit erhaltenem Lernzustand geprüft.

Genau ein fokussiertes Code-Subagentenreview gegen Basis `3f9d641` durchgeführt: Story-Diff und alle neuen Dateien, Katalog-/Speicherintegration, Praxiszielanordnung, Erzählpfade sowie Fowler-Smells. Keine belegbaren Funde oder Korrekturvorschläge; keine zweite Reviewrunde. Kritische Analogien wurden mitbetrachtet (feste Proben gegenüber wirklichen Antworten, durchgesetzte Rechte, Wirkungsklärung vor Wiederholung).

Endgültige vollständige lokale `check`-Suite grün: 151,25 s; Exitcode 0. 326 Unit-/Komponententests bestanden (114,42 s), 42 Inhaltsprüfungen (3,65 s); Formatierung, Type-Aware-Lint, Typprüfung, Runner-Selbsttests, Importgrenzen/statische Modulverbindungen, Lizenzprüfung und Produktionsbuild bestanden. Node 24.22.1, prozessbezogene npm-/npx-Delegatoren und dynamisch ermittelter SWC-Cache verwendet.

OSV-Lockfile-Scan mit aktueller öffentlicher npm-Datenbank und vorhandenem Scanner 2.7.1 ausschließlich offline bestanden: 1 Lockfile; 13,27 s; Exitcode 0. Keine Abhängigkeiten geändert. Geänderter Stand einschließlich unversionierter Dateien: genau eine fachliche Vertikale; Whitespace-Prüfung bestanden, Exitcode 0.

Eigener Browsernachweis: Chromium mit vorhandenem Playwright, isolierter synthetischer Kontext auf `http://127.0.0.1:5573/`. Steampunk-Vorschau, Auswahl und beide Quellen geprüft. Dritte Einstiegswahl zunächst gesperrt, über Themenbesuch und Praxiszielmarkierung freigeschaltet. Vermessungsfahrt gewählt; Browser-Zurück zeigt den unveränderlichen bisherigen Schritt, Vorwärts die gewählte Fortsetzung. Den gesamten 14-schrittigen Weg bis „Die Pinne gehört Ada“ gelesen; nach Neuladen bleibt derselbe Abschluss erhalten. Desktop (1440 px) und Smartphone (390 px) visuell geprüft, keine horizontale Überbreite. Eigener Prüfbrowser geschlossen; lokale App bleibt für die manuelle Abnahme verfügbar. Keine persönlichen Nutzerdaten verwendet.

Abschließende vollständige Desktop-/Mobil-Chromium-E2E: 115 bestanden, 1 kontextbedingt übersprungen; 105,01 s; Exitcode 0. Den zusätzlichen Firefox-Nachweis liefert gemäß Qualitätsstrategie der CI-Lauf des späteren Commits.

Dokumentationsprüfung am fertigen Stand: 1 bestanden; 1,73 s; Exitcode 0. Geänderte Dokumentation inhaltlich auf neue Auswahl, unabhängige Baumstruktur und erhaltene Speicherverträge geprüft.

## Abschluss

Implementierung, Review und lokale Pflichtprüfungen abgeschlossen. Manuelle Nutzerabnahme sowie ausdrückliche Commit- und Veröffentlichungsfreigabe erfolgt. Die Spec wird mit der fertigen Änderung archiviert. Keine fachlichen Restarbeiten offen.
