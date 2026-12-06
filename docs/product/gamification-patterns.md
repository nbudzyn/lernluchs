# Gamification: 20 Patterns und Vorschläge für Lernluchs

Stand und Quellenprüfung: 06.12.2026. Entscheidungsunterlage zur
[abgeschlossenen Recherche-Story](../changes/implemented/0104-gamification-patterns.md).
Die Ergebnisse sind abgenommen; die Vorschläge sind noch keine beschlossenen
Produktfunktionen. Eine [kurze Folgestory am Backlog-Ende](story-backlog.md#eine-passende-gamification-idee-umsetzen)
hält die spätere Auswahl und Umsetzung offen.

## Empfehlung und Bewertungsmaßstab

Zuerst **8 Fortschrittsanzeige**, **4 Missionen**, **9 Feedback** und
**16 persönliche Ziele** abstimmen; **11 Szenarien** und **10 Etappen** als
nächste Ausbaustufe betrachten. Sie können an Themen, Lernpfade, Lernchecks und
den lokalen Gelernt-Status anschließen. Für persönliche Ziele gibt es bereits
eine [Backlog-Story](story-backlog.md#lernziele-aus-dem-eigenen-fortschritt-setzen).

Leselust bedeutet hier freiwilliges Interesse, ein Thema zu beginnen und weiter
zu erkunden. Lernerfolg bedeutet korrektes Verständnis und Anwendung auf eine
neue Arbeitssituation, möglichst auch mit zeitlichem Abstand. Öffnen eines
Textes, Sammeln von Punkten und verbrachte Zeit belegen diesen Erfolg nicht.

Die Bewertungen **hoch / mittel / niedrig** sind redaktionelle Hypothesen für
Lernluchs, keine gemessenen Erfolgswahrscheinlichkeiten. Hoch: unmittelbarer
Anschluss an eine Lernhandlung; mittel: plausibler, aber indirekter Nutzen;
niedrig: überwiegend äußerer Anreiz oder geringe Passung zur Anwendung.
Priorisierung: zunächst erwarteter Lernerfolg, dann Leselust; bei ähnlichem
Nutzen bestehende Funktionen und geringe Eingriffe bevorzugen. Datenschutz und
Produktgrenzen sind Voraussetzung. Häufigkeit dient als Orientierung für die
Auswahl bekannter Patterns, nicht als zusätzlicher Wirksamkeitspunkt.

## Verbreitung: belastbare Reihenfolge und Grenzen

**[Q1](#quellen-und-grenzen)** untersucht 280 Forschungsarbeiten aus 2017–2021.
Die ersten 15 Einträge sind nach der dortigen Häufigkeit benannter und
definierter Elemente sortiert; Gleichstände sind gleichrangig. Das ist keine
Marktstatistik und keine Aussage über heutige Nutzungsanteile. Die ergänzenden
Patterns 16–20 sind in **[Q5](#quellen-und-grenzen)** als Elemente dokumentiert;
ihre Reihenfolge folgt der Lernluchs-Priorität. Es fehlt eine einheitliche
Datengrundlage für einen Häufigkeitsrang über alle 20.

| ID | Pattern und Bedeutung | Häufigkeit / Beleg |
| --- | --- | --- |
| 1 | Punkte: einzelne Leistungen zählen | Q1: 192 |
| 2 | Rangliste: Leistungen relativ zu anderen anzeigen | Q1: 152 |
| 3 | Abzeichen: sichtbare Auszeichnung für ein Kriterium | Q1: 148 |
| 4 | Missionen / Quests: begrenzte Aufgaben mit Ziel | Q1: 88 |
| 5 | Level: kumulierten Aufstieg anzeigen | Q1: 74 |
| 6 | Avatar: eigene Spielfigur darstellen | Q1: 62 |
| 7 | Kooperation: gemeinsam ein Ziel verfolgen | Q1: 59, Oberkategorie „Social“ |
| 8 | Fortschrittsbalken: Abstand zum Ziel visualisieren | Q1: 45 |
| 9 | Feedback: Rückmeldung zur Leistung geben | Q1: 41 |
| 10 | Etappen: Lernweg in Abschnitte gliedern | Q1: 38 |
| 11 | Erzählung: Aufgaben in eine Geschichte einbetten | Q1: 33 |
| 12 | Zeit-Challenge: Aufgabe zeitlich begrenzen | Q1: 27 |
| 13 | Wettbewerb: gegeneinander eine Aufgabe lösen | Q1: 23 |
| 14 | Achievements: definierte Meilensteine erreichen | Q1: 22 |
| 15 | Erfahrungspunkte / XP: dauerhafte Erfahrung aufsummieren | Q1: 22 |
| 16 | Persönliche Ziele: Ziel selbst festlegen | Q5: dokumentiert, kein vergleichbarer Rang |
| 17 | Wahlfreiheit: nächsten Weg selbst wählen | Q5: dokumentiert, kein vergleichbarer Rang |
| 18 | Quiz-Challenge: Wissen spielerisch abrufen | Q5: dokumentiert, kein vergleichbarer Rang |
| 19 | Freischaltungen: Inhalte nach Voraussetzungen öffnen | Q5: dokumentiert, kein vergleichbarer Rang |
| 20 | Belohnungen: für Leistung etwas Zusätzliches erhalten | Q5: dokumentiert, kein vergleichbarer Rang |

Die Kategorien überschneiden sich: Punkte und XP unterscheiden sich durch
Einzelleistung gegenüber dauerhaftem Erfahrungsstand; Achievements beschreiben
das erreichte Kriterium, Abzeichen dessen Darstellung. Level ist der persönliche
Rang, Etappe ein Abschnitt im Lernweg. Ranglisten zeigen einen Vergleich,
Wettbewerbe setzen eine gemeinsame Aufgabe mit Gewinnergebnis voraus. Diese
Varianten sind keine Empfehlung, mehrere parallele Zähler zu implementieren.
Feedback, Ziele und Quiz sind zugleich didaktische Grundformen; spielerisch
werden sie durch ihre konkrete Inszenierung und Einbettung.

## Je Pattern eine konkrete Lernluchs-Idee

„Jetzt abstimmen“, „danach prüfen“, „zurückstellen“ und „nicht verfolgen“ bilden
vier Prioritätsgruppen. Die vollständige Reihenfolge innerhalb der Gruppen
steht im folgenden Abschnitt. Alle Ideen sind Vorschläge des Projekts;
Quellen belegen die Pattern-Einordnung, nicht diese konkreten Produktwirkungen.

| ID | Lernluchs-Vorschlag und Anschluss | Leselust | Lernerfolg | Priorität und Grenze |
| --- | --- | --- | --- | --- |
| 1 | Nach einem Lerncheck den Sitzungsscore „4 von 5“ als Punktestand darstellen; bestehende Auswertung verwenden. | mittel | niedrig | Zurückstellen: Mehrwert gegenüber der heutigen Auswertung gering; wiederholtes Klicken nicht belohnen. |
| 2 | Als Alternative zur öffentlichen Rangliste eine private Übersicht eigener Lernpfade nach abgeschlossenem Anteil anbieten. Das wäre bewusst kein Personenranking. | niedrig | niedrig | Nicht verfolgen: echtes Ranking bräuchte fremden Lernstand; die lokale Alternative ist bereits durch 8 abgedeckt. |
| 3 | Für einen vollständig bestandenen Lernpfad ein lokal sichtbares Abzeichen mit erklärtem Kriterium vergeben. | mittel | mittel | Danach prüfen: an vorhandene Gelernt-Haken anschließen; keine Aussage über berufliche Qualifikation. |
| 4 | Eine optionale Mission „KI-Änderung sicher prüfen“ mit drei passenden Themen, einer konkreten Entscheidungsfrage und abschließendem Lerncheck anbieten. | hoch | hoch | Jetzt abstimmen: erkennbare Arbeitsaufgabe statt bloßer Checkliste; ohne Zeitlimit, Rückkehr zur freien Themenwahl jederzeit. |
| 5 | Je Lernpfad einen lokalen Erfahrungsrang anhand bestandener Themen anzeigen. | mittel | niedrig | Zurückstellen: Rang bezeichnet Aktivität, keine nachgewiesene Kompetenz; keine zusätzliche Zugangshürde. |
| 6 | Einen optionalen lokalen Luchs-Avatar für das eigene Lernprofil wählen. | mittel | niedrig | Zurückstellen: kein direkter Verständnisgewinn; abschaltbar, ohne externe Bilder oder Pflichtanimation. |
| 7 | Eine redaktionelle Paar-Mission anbieten: Zwei Menschen öffnen dieselbe öffentliche Aufgabe und vergleichen ihre begründeten Antworten mündlich. Keine gemeinsame Speicherung. | mittel | mittel | Danach prüfen: Kooperation ohne Konto möglich; der fehlende Partner begrenzt die Reichweite. Kein Chat oder gemeinsamer Fortschritt. |
| 8 | Im gewählten Lernpfad „3 von 8 Themen gelernt“ mit beschriftetem Balken und Einstieg zum nächsten offenen Thema zeigen. Nur vorhandenen lokalen Gelernt-Status zählen. | hoch | mittel | Jetzt abstimmen: Orientierung und nächster Leseschritt; Lesen oder Hören allein nicht als gelernt werten. |
| 9 | Nach einem nicht bestandenen Check aus den vorhandenen Erklärungen einen konkreten nächsten Leseschritt zum passenden Thema oder Quellenabschnitt anbieten. | mittel | hoch | Jetzt abstimmen: Erklärungen und Quellenlinks existieren bereits; Mehrwert ist die gezielte nächste Handlung. Antworten nach Abbruch weiter verwerfen. |
| 10 | Bestehende Lernpfade in wenige sichtbare Etappen gliedern, mit optionalem Einstieg oder Wiedereinstieg je Etappe. | hoch | mittel | Danach prüfen: weniger Überforderung als Hypothese; sämtliche Themen bleiben direkt erreichbar. |
| 11 | Eine kurze Geschichte „Der Agent liefert einen grünen Build mit falschem Verhalten“ mit zwei Entscheidungspunkten und quellengebundener Auflösung anbieten. | hoch | hoch | Danach prüfen: verspricht Anwendung im Arbeitskontext; redaktioneller Aufwand und fachliche Prüfung nötig. Keine generierten Antworten. |
| 12 | Optional eine selbst gewählte Kurzlernzeit anzeigen; bei Ablauf freiwillig fortsetzen. Dies ersetzt bewusst die wettbewerbliche Countdown-Challenge. | mittel | niedrig | Nicht verfolgen: wenig Zusatznutzen; Zeitdruck passt schlecht zu gründlichem Lesen. Kein automatischer Abbruch oder Punktabzug. |
| 13 | Statt eines Personenwettbewerbs eine private „Finde den Fehler“-Aufgabe mit redaktioneller Musterlösung anbieten. | mittel | mittel | Nicht als Wettbewerb verfolgen: die nützliche Alternative gehört zu 4 oder 11; keine erfundenen Gegner oder Übertragung von Ergebnissen. |
| 14 | Einen lokalen Meilenstein „Alle Themen dieses Pfads im Lerncheck bestanden“ mit überprüfbarem Kriterium und Themenübersicht anzeigen. | mittel | mittel | Danach prüfen: mit 3 zusammenführen, falls ausgewählt; bestandene Checks sind keine Garantie dauerhafter Beherrschung. |
| 15 | Für erstmals bestandene Themen lokale XP vergeben, ohne zusätzliche XP für Wiederholung desselben Checks. | mittel | niedrig | Zurückstellen: kein belegter Mehrwert neben Gelernt-Status; keine Belohnung bloßer Seitenaufrufe und kein doppeltes System mit 1/5. |
| 16 | Ein selbst gewähltes kleines Lernziel für ein Thema setzen, ändern, abschließen und nach Reload wiederfinden. | hoch | hoch | Jetzt abstimmen: bestehende Story „Lernziele aus dem eigenen Fortschritt setzen“ verwenden; Termine und Erinnerungen bleiben separate Stories. |
| 17 | Vor Beginn einer Mission zwischen „lesen“, „vorhandenen Podcast hören“ und „mit Lerncheck einsteigen“ wählen. | hoch | mittel | Danach prüfen: freie Pfadauswahl existiert; neu wäre die Wahl des Einstiegsmodus. Hörstatus und Gelernt-Status getrennt halten. |
| 18 | Einen freiwilligen Wiederholungscheck zu einem bereits gelernten Thema anbieten, mit neuen vorhandenen Fragen, soweit der Pool dies erlaubt. | mittel | hoch | Danach prüfen: bestehende Lernchecks wiederverwenden; spätere Wiederholung als Prüfidee, ohne Streak oder Entzug des Gelernt-Status. |
| 19 | Nach bestandener Mission eine zusätzliche Vertiefung prominent empfehlen; dieselbe Vertiefung bleibt auch vorher direkt erreichbar. | mittel | mittel | Zurückstellen: bewusst nur weiche Freischaltung; echte Inhaltssperren würden den freien Wissenszugang schwächen. |
| 20 | Nach einer abgeschlossenen Mission eine kurze optionale Würdigung mit Link auf ein vertiefendes Beispiel zeigen. | mittel | niedrig | Zurückstellen: keine virtuellen Waren, Zufallsbelohnungen oder exklusiven Fachinhalte; würdigen ohne zusätzliche Ablenkung. |

## Priorisierte Auswahl zur Abstimmung

1. **Jetzt abstimmen:** 8 → 4 → 9 → 16. Fortschritt erleichtert den Einstieg mit
   vorhandenem Zustand; Missionen verbinden Lesen und Anwendung; gezieltes
   Feedback macht Fehler zum nächsten Lernschritt; eigene Ziele geben Richtung.
   8 steht trotz mittlerer Lernerfolgserwartung zuerst, weil es unmittelbar auf
   den aktuellen Status aufsetzt und den geringsten neuen Ablauf benötigt.
2. **Danach prüfen:** 11 → 18 → 10 → 17 → 14/3 → 7. Szenarien und Wiederholung
   versprechen stärkeren Anwendungstransfer, brauchen aber sorgfältige Inhalte
   beziehungsweise Regeln für die Wiederholung. Etappen und Einstiegsauswahl
   unterstützen Orientierung. Meilenstein und Abzeichen gemeinsam behandeln.
   Paaraufgaben erreichen nur Lernende mit verfügbarem Gegenüber.
3. **Zurückstellen:** 19 → 20 → 1 → 6 → 5 → 15. Zunächst den Nutzen der
   Lernhandlungen klären, bevor zusätzliche Belohnungs- und Statussysteme
   entstehen. 1/5/15 höchstens als gemeinsame Alternative bewerten.
4. **Nicht als Originalpattern verfolgen:** 13 → 12 → 2. Die brauchbaren
   Alternativen stehen in der Tabelle; öffentliche Vergleiche, Zeitdruck und
   neue soziale Infrastruktur passen derzeit schlecht zu Lernluchs.

Die konkrete Auswahl wird auf Auftrag beim Refinement der Folgestory getroffen.
Dann Ziel, sichtbaren Nutzerablauf, Nicht-Ziele, Abnahmekriterien und höchstens
zwei fachliche Vertikalen je Commit bestimmen. Bereits vorhandene Ziele-,
Termin- und Erinnerungs-Stories gezielt ergänzen, nicht duplizieren. Die
Recherche ist abgeschlossen; eine Auswahl aus den Empfehlungen ist dafür
nicht mehr erforderlich.

## Wie sich die Hypothesen prüfen lassen

Für ausgewählte Ideen zunächst einen kleinen moderierten Vergleich mit dem
heutigen Ablauf durchführen. Leselust durch freiwillige Themenwahl und kurze
Selbstauskunft erfassen; Lernerfolg durch begründete Antworten auf eine neue
Arbeitssituation sowie eine freiwillige spätere Wiederholung prüfen. Gleiche
Inhalte, vergleichbare Aufgaben und mögliche Neuheitseffekte berücksichtigen.
Ein bestandener bekannter Check allein reicht als Wirksamkeitsbeleg nicht.

Die Untersuchung ist ein Vorschlag für spätere Abnahme, kein bereits erfolgter
Nachweis. Keine Analytics oder automatischen Berichte einbauen. Persönliche
Antworten und Beobachtungen bleiben lokal außerhalb von Git; in öffentlichen
Specs nur sachliche Entscheidungen festhalten. Technische Browser-Abnahme und
eine Untersuchung der Lernwirkung sind unterschiedliche Nachweise.

## Quellen und Grenzen

Alle folgenden Quellen wurden am **06.12.2026** geprüft. Englischsprachige
Forschungsquellen; keine Herstellerwerbung. Q3 ist eine Primärstudie, die
übrigen Quellen sind Forschungssynthesen. Ihre Daten sind nicht unabhängig
voneinander und werden deshalb nicht zu einer eigenen Metastatistik addiert.

| Quelle | Geprüfte Aussage | Unsicherheit / Auslassung |
| --- | --- | --- |
| **Q1:** Hallifax et al. (2023), [From Points to Progression](https://www.dfki.de/fileadmin/user_upload/import/13471__CHI_PLAY_2023__Game_Element_Properties.pdf), Tabellen 3/4 und Methodik | Basis der 15 Häufigkeitswerte; trennt Level und Etappen. | Auswahl verlangt benannte und definierte Elemente; keine Marktstichprobe. „Social“ ist breiter als Kooperation. Keine Nutzungsdaten nach 2021. |
| **Q2:** Sailer & Homner (online 2019, Band 2020), [The Gamification of Learning: a Meta-analysis](https://link.springer.com/article/10.1007/s10648-019-09498-w) | Positive mittlere Ergebnisse für kognitive, motivationale und verhaltensbezogene Zielgrößen über unterschiedliche Interventionen. | Motivation und Verhalten weniger stabil in methodisch strengerer Teilanalyse. Belegt weder einzelne Tabellenbewertungen noch Lernluchs-Wirkung. |
| **Q3, Primärquelle:** Sailer et al. (2017), [How gamification motivates](https://doi.org/10.1016/j.chb.2016.12.033) | Randomisiertes Simulationsexperiment: unterschiedliche Elementbündel sprechen unterschiedliche psychologische Bedürfnisse an. | Abstrakt/Ergebnisdarstellung geprüft; kein isolierter Effekt einzelner Elemente und kein Nachweis nachhaltigen Lernerfolgs in Lernluchs. Verlagsvolltext nicht zuverlässig abrufbar. |
| **Q4:** Almeida et al. (2023), [Negative Effects of Gamification in Education Software](https://arxiv.org/abs/2305.08346), Autorenfassung zur Zeitschriftenpublikation | Mapping berichtet unerwünschte Effekte, darunter Motivationsprobleme und schlechtere Leistungen; Anlass, Punkte und Vergleich kritisch zu prüfen. | Auswahl untersucht negative Befunde; daraus folgt keine allgemeine Schadenswahrscheinlichkeit. Abstract geprüft, keine Detailauswertung der Einzelstudien. |
| **Q5:** Pelizzari (Band 2023; Erstveröffentlichung 02.05.2024), [Gamification in higher education](https://publicatt.unicatt.it/bitstream/10807/283776/1/Gamification%20in%20higher%20education.%20A%20systematic%20literature%20review_Pelizzari_2023.pdf), Abschnitt 3.6 / Abbildung 7 | Ergänzt Ziele, Wahlfreiheit, Quiz, Freischaltungen und Belohnungen; stützt die Häufung von Punkten, Abzeichen und Ranglisten. | Suchindex-Auszüge des Originaldokuments geprüft; vollständiger Abruf nicht verfügbar. Für die fünf Ergänzungen keine präzisen Häufigkeiten übernommen. Hochschulkontext ist nicht selbstgesteuertes berufliches Lernen. |

Quellenlage und Umsetzungsideen ergeben eine begründete Auswahlhilfe. Die
Erfolgseinschätzungen bleiben bis zu einer passenden Überprüfung offen.
