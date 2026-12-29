# Glossar

Begriffe für Oberfläche, Code und aktuelle Vorgaben, einschließlich geplanter
Funktionen. Definition bedeutet nicht Umsetzung; Stories präzisieren bei Bedarf.
GUI-Beschriftungen gelten für die Oberfläche. „Nicht verwenden“ grenzt unerwünschte
Synonyme ab, ausgenommen technische Standard- und fremde Produkt-/Quellenbegriffe.
Bestehende Speicherschlüssel bleiben aus Gründen der Kompatibilität erhalten.

## Vertrag

**Englisch:** Contract
**Nicht verwenden:** Vertrag, Verträge und Zusammensetzungen wie API-Vertrag ohne konkrete Bedeutung.

Das Wort ist mehrdeutig und wird in eigenen Erklärungstexten möglichst durch
den tatsächlich gemeinten Begriff ersetzt: öffentliche Schnittstelle,
API-Spezifikation, Aufrufregeln, Datenschema, Vor- und Nachbedingungen,
Zusicherungen oder Abnahmekriterien. Technische Standardbegriffe wie
Design by Contract und Contract Testing beim ersten Auftreten erklären.
Rechtliche Verträge, Originalquellentitel und etablierte Codebezeichner bleiben erhalten.

## Frage

**Englisch:** Question
**Nicht verwenden:** Auswahlfrage.

Quellengebundene Frage mit mehreren Optionen, genau einer richtigen Antwort
und Erklärung je Option.

## Antwortoption

**Englisch:** Answer option
**Code:** AnswerOption
**Nicht verwenden:** QuestionOption; „Option“ nur als Kurzform innerhalb einer Frage.

Auswählbare Antwort mit Erklärung und Quellenbezug.

## Fragenpool

**Englisch:** Question pool

Kuratierte Sammlung quellengebundener Fragen zu einem Thema; ermöglicht
unterschiedliche Fragen bei Wiederholungen.

## Fragenpools

**Englisch:** Question pools
**Nicht verwenden:** Fragenkatalog, questionCatalog, validateQuestionCatalog.

Lernchecks-Fragenpools nach dauerhafter Themen-ID:
`questionPools`, gemeinsame Validierung `validateQuestionPools`.

## Themen

**Englisch:** Topics
**Nicht verwenden:** Katalog, Inhaltskatalog, Themenkatalog, TopicCollection.

Vertikale für öffentliche versionierte Themen, Quellen, redaktionelle Metadaten
und Anzeige; ohne persönlichen Lernstand, keine Veränderung durch Benutzereingaben.

## Alltagsanker

**Englisch:** Everyday anchor
**Code:** everydayAnchor
**GUI:** Kommt mir bekannt vor.
**Nicht verwenden:** persönliches Problem, persönlicher Anker, Einstiegsfrage, personalAnchor.

Feste redaktionelle Alltagssituation aus Lernendensicht: konkrete Schwierigkeit/
Unsicherheit, umgangssprachlich, ohne vorweggenommene Lösung.
Öffentlicher Themeninhalt, keine persönliche Eingabe oder gespeicherte Nutzererfahrung.
Zurückhaltende Randnotiz am Thema und alternative Listenansicht; Schnellfilter
durchsucht ihn in beiden Ansichten.
Beim ersten Besuch zeigt die Liste Alltagsanker; die ausdrückliche Wahl zwischen
„Themen“ und „Kommt mir bekannt vor“ bleibt als lokale Anzeigepräferenz erhalten,
unabhängig vom Lernstand.

## Kompetenzprofil

**Englisch:** Competency profile

Nachvollziehbare Darstellung bestätigter Kompetenzen je Thema, aus Themen und Lernstand abgeleitet.

## Architektur-Abenteuer

**Englisch:** Architecture adventure
**Code:** architecture-adventure

Verzweigte, redaktionell vorgegebene Geschichte über die schrittweise Entwicklung
eines Support-Assistenten mit eingebetteter KI. Der Einstieg ist eine per One-Shot
erzeugte Anwendung. Konkrete Probleme begründen die folgenden Lernentscheidungen.
Der zukünftige Baum bleibt verborgen.

## Geschichte

**Englisch:** Story

Ein lokal gespeicherter persönlicher Durchlauf des Architektur-Abenteuers mit eigenem
Namen und unveränderlichen Entscheidungen. Mehrere Geschichten können gleichzeitig
bestehen. Frühere Schritte lassen sich nachlesen; andere Entscheidungen brauchen eine
neue Geschichte. Löschen entfernt ausschließlich den gewählten Durchlauf.

## Abenteuer-Entscheidung

**Englisch:** Adventure decision

Wahl eines nächsten Schrittes mit ausdrücklichem Bezug zu einem Teilthema und
Praxisziel. Sie ist verfügbar, wenn dieses Praxisziel abgehakt oder das zugehörige
Thema gelernt ist. Gesperrte Möglichkeiten bleiben mit Themenzugang sichtbar.
Später entfernte Lernmarkierungen ändern bereits getroffene Entscheidungen nicht.
Fehlt die Voraussetzung im aktuellen Themenbestand, bleibt die Wahl mit Hinweis
spielbar.

## Abenteuerfassung

**Englisch:** Adventure edition

Veröffentlichter Stand der Schritte, Voraussetzungen und Übergänge eines Abenteuers.
Eine Geschichte behält die beim Start zugeordnete Fassung; neue Geschichten beginnen
mit der aktuellen. Unveränderte Bausteine bleiben in mehreren Fassungen identisch,
geänderte Materialblöcke erhalten eine eigene Fassung.

## Entfallene Voraussetzung

**Englisch:** Retired requirement

Praxisziel oder Thema, das im aktuellen Themenbestand nicht mehr enthalten ist, das
eine veröffentlichte Abenteuerfassung aber referenziert. Die zugehörige Wahl bleibt
mit eingefrorener Bezeichnung spielbar, erzeugt keine Sackgasse und verändert keine
Lernmarkierung.

## Landkarte

**Englisch:** Topic map
**Nicht verwenden:** unspezifisches Map; „Karte“ bezeichnet kein einzelnes Thema.

Frei navigierbare grafische Themen-/Querverbindungsansicht mit Liste als Fallback.

## Lerncheck

**Englisch:** Learning check
**Nicht verwenden:** Test, Auswahlcheck, Quiz für die Nutzerfunktion.

Durchlauf mit Fragen aus dem Pool eines Themas, Lösungserklärungen und
Wiederholungsmöglichkeit. Durchlauf und Fragenpool sind verschieden.

## Lernchecks

**Englisch:** Learning checks

Vertikale für Fragenpools, Validierung und Durchführung; Zuordnung über dauerhafte
Themen-IDs, ohne eigene Themeninhalte oder persönliche Lernstände.

## Lernstand

**Englisch:** Learning state
**Code:** learning-state, useLearningState, LearningStateNotice.
**Nicht verwenden:** Lernfortschritt, Learning progress, LearningProgress, progress als Lernstandsbezeichnung.

Persönlicher lokaler Browserzustand, etwa bestätigte Kompetenzen und Check-Ergebnisse;
von Themen getrennt und bei Inhaltsupdates erhalten.

## Bestanden

**Englisch:** Passed

Alle fünf Fragen richtig; Bestehen wird erst durch erfolgreiche Speicherung im Lernstand festgehalten.

## Gelernt

**Englisch:** Learned

Gespeicherter Themenstatus nach bestandenem Check; späteres Nichtbestehen entfernt ihn nicht.

## Thema

**Englisch:** Topic
**Nicht verwenden:** Karte, Lernkarte, Themenkarte, Lernthema, Card als Synonyme.

Fachlicher Gegenstand mit dauerhafter ID, kurzen Inhalten, Quellen und Aktualitätsangaben;
kann mehreren Lernpfaden angehören, auf der Landkarte und im Kompetenzprofil erscheinen.

## Lernpfad

**Englisch:** Learning path

Empfohlene Themenfolge zur Orientierung; sperrt keine anderen Themen.

## Technik

**Englisch:** Technique
**Code:** technique in RelevanceAssessment

Gegenstand einer Relevanzbewertung: eine Methode, Technologie oder ein Werkzeug
für die KI-unterstützte Java- oder Webentwicklung. Ein konkretes Werkzeug kann
anders bewertet sein als die übergeordnete Methode.

## Einsatzkontext

**Englisch:** Usage context
**Code:** context in RelevanceAssessment

Aufgabe und relevante Umgebung, für die eine Technik bewertet wird. Eine
Version gehört dazu, wenn sie die Einsatzmöglichkeiten wesentlich verändert.
Dieselbe Technik kann in verschiedenen Einsatzkontexten anders eingeordnet sein.

## Relevanzbewertung

**Englisch:** Relevance assessment
**Code:** RelevanceAssessment, relevanceAssessments; Quellenreferenz relevanceId

Zentrale redaktionelle Einordnung einer Technik in einem Einsatzkontext mit
Kategorie, Kurzbegründung, Belegen und Prüftag. Alle Quellen mit derselben
Referenz zeigen dieselbe Bewertung, unabhängig von Medium, Quellenalter und
Primär-/Sekundärstatus. Sie gilt für alle Lernenden gleich und beschreibt
den Lernnutzen der Technik im angegebenen Kontext.

## Relevanzkategorie

**Englisch:** Relevance category
**Code:** RelevanceCategory, relevanceCategories

Eine von sechs Einordnungen innerhalb einer Relevanzbewertung:

| GUI | Code | Bedeutung |
| --- | --- | --- |
| Grundlagenwissen | foundation | Über Werkzeuge und Modellgenerationen hinweg nützlich. |
| Bewährt | established | Mehrere unabhängige Praxiseinsätze belegen den Nutzen für die Aufgabe. |
| Im Aufwind | rising | Praxiseinsatz und Verbreitung nehmen zu; erste belastbare Nutzenbelege liegen vor. |
| Experimentell | experimental | Prototypen oder Pilotversuche zeigen Potenzial; Erfahrung im verlässlichen Alltagseinsatz fehlt noch. |
| Verliert an Bedeutung | declining | Ablösung, Abkündigung oder anhaltend rückläufige Nutzung ist belegt. |
| Noch offen | open | Belege fehlen, widersprechen sich oder passen nicht zu Version und Aufgabe. |

Die Kategorien verbinden Lernnutzen und Beleglage; sie bilden keine
durchgehende Rangskala. „Noch offen“ bezeichnet eine Erkenntnisgrenze.

## Relevanzsymbol

**Englisch:** Relevance indicator
**Code:** RelevanceIndicator

Aufklappbares Symbol an einer Quelle, das die Relevanzkategorie ihrer Technik
anzeigt. Die Form und der zugängliche Kategoriename vermitteln die Einordnung.
Öffnen zeigt Technik, Einsatzkontext, Begründung, Prüftag und vorhandene Belege.

## Lernempfehlung

**Englisch:** Learning recommendation

Redaktioneller Hinweis, wann sich das Studium einer Technik lohnt, etwa
„zuerst lernen“, „bei dieser Aufgabe lernen“ oder „begrenzt erproben“.
Er steht in der Kurzbegründung der Relevanzbewertung. Die dabei beschriebene
Lernpriorität richtet sich nach Aufgabe, übertragbarem Nutzen und Beleglage.
Es gibt dafür kein eigenes Datenfeld und keine Berechnung aus dem persönlichen
Lernstand. Konkrete Themenfolgen werden als Lernpfad bezeichnet.

## Beleg

**Englisch:** Evidence
**Code:** evidence in RelevanceAssessment

Verlinkte Veröffentlichung, Studie, dokumentierter Praxiseinsatz oder
Originaldokumentation, die eine Aussage der Relevanzbewertung stützt oder
deren Unsicherheit erklärt. Sie kann zugleich Lernquelle sein. Eine Lernquelle
allein belegt noch keine Verbreitung und keinen Trend.

## Prüftag

**Englisch:** Review date
**Code:** checkedAt

Datum der letzten fachlichen Prüfung eines Inhalts, einer Quelle oder einer
Relevanzbewertung. Bei einer Relevanzbewertung bezeichnet es den Stand der
geprüften Belege; es ist vom Veröffentlichungsdatum einer Quelle zu unterscheiden.

## Primärquelle

**Englisch:** Primary source

Originalveröffentlichung oder Urheberdokumentation zur eigenen Methode, zum
Produkt oder Vorgehen; belegt die ursprüngliche Aussage unmittelbar.

## Sekundärquelle

**Englisch:** Secondary source

Fremde Zusammenfassung, Erklärung oder Bewertung; ordnet Primärquellen ein,
ersetzt sie nicht als Beleg der ursprünglichen Aussage.

## Medientyp

**Englisch:** Media type
**Code:** mediaType

Form einer Quelle: Text (`text`), Audio (`audio`) oder Video (`video`). Bestimmt
die Beschriftung der Quellenmarkierung, unabhängig von Primär- oder Sekundärquelle.

## Quellenmarkierung

**Englisch:** Source completion
**Code:** useSourceCompletion, completedSourceUrls
**GUI:** Gelesen / Gehört / Gesehen, abhängig vom Medientyp.
**Nicht verwenden:** konsumiert als Bezeichnung der Quellenmarkierung.

Manuell gesetzter, lokal gespeicherter Zustand je Quellen-URL. Die Markierung
lässt sich zurücksetzen und gilt für dieselbe URL über Themen hinweg. Öffnen
einer Quelle setzt sie nicht; sie ist unabhängig vom Themenstatus „Gelernt“.

## Vertikale

**Englisch:** Vertical

Abgegrenzte fachliche Verantwortung, etwa Themen, Lernchecks oder Lernstand;
begrenzt Änderungsumfang und Datenbesitz.

## Projekt

**Englisch:** Project

Lokaler Arbeitszusammenhang mit Name und Startdatum. Zuordnungen verbinden
ein Projekt mit Praxiszielen über Themen-ID und Teilthemen-ID.

## Vorgesehen

**Englisch:** Planned

Das Praxisziel ist für dieses Projekt geplant. Ohne Umsetzung zählt es als offen.

## Umgesetzt

**Englisch:** Implemented

Das Praxisziel wurde in diesem Projekt angewendet. Der Haken ist unabhängig
von der Planung. Eine spontane Umsetzung zählt ebenfalls einmal.

## Erreicht

**Englisch:** Completed

Ein Praxisziel gilt insgesamt als erreicht, wenn es manuell markiert oder in
mindestens einem Projekt umgesetzt wurde. Projektauswahl, Themenanteil und
Abenteuer berücksichtigen beide Nachweise. Solange eine Umsetzung vorliegt,
ist der Haken im Thema gesperrt. Danach gilt wieder die bisherige manuelle
Markierung. Gelernt bleibt dem bestandenen Lerncheck vorbehalten.

## Teilthema

**Englisch:** Subtopic
**Code:** Subtopic, subtopics.

Redaktionell abgegrenzter Teil des Kernkonzepts eines Themas mit dauerhaftem,
innerhalb des Themas eindeutigem Bezeichner. Titel und Praxisziel können sprachlich
angepasst werden, ohne diese Identität zu ändern. Neue oder fachlich anders
zugeschnittene Teilthemen erhalten neue IDs. Teilthemen sind unabhängig von Quellen
und können später weitere Funktionen tragen.

## Praxisziel

**Englisch:** Practice goal
**Code:** practiceGoal.
**GUI:** Praxisziele.

Kleinste einzeln abhakbare Anwendung einer Praktik. Jedes Teilthema hat genau ein Praxisziel. Markierungen lassen sich
zurücknehmen und bleiben ausschließlich lokal, getrennt von Quellenmarkierungen
und bestandenen Lernchecks. Sie sind eine Selbsteinschätzung, kein Kompetenznachweis.
Das Listensymbol zeigt den Anteil erreichter aktueller Ziele ab dem ersten erreichten
Ziel; ein voller Kreis mit Häkchen bedeutet, dass alle aktuellen Ziele erreicht sind.

## Relevanzbezug

**Englisch:** Relevance reference
**Code:** relevanceId, relevanceIds.

Verweis auf eine zentrale Bewertung einer Technik in einem Einsatzkontext.
Eine Quelle hat einen Relevanzbezug, ein Teilthema kann mehrere haben. Mehrere
Teilthemen dürfen dieselbe Bewertung verwenden. Die Bewertungs-ID ist keine
Teilthemen-ID und bestimmt weder den Zuschnitt noch die Zahl der Praxisziele.
