# Story-Backlog

Dieses Backlog enthält nur geplante, noch nicht aktive Stories in vorgesehener Umsetzungsreihenfolge. Unmittelbar vor der Umsetzung erhält
jede Story eine eigene Änderungs-Spec unter
`docs/changes/active/`; danach wird sie aus dem Backlog entfernt. Die Spec dokumentiert RED → GREEN je Teil-Feature und ein Subagentenreview nach dem letzten GREEN der Story; reine Dokumentations-Stories sind vom Review ausgenommen.

Pro fachlichem Commit gelten höchstens zwei Vertikalen. Architekturausnahmen
brauchen eine eigene Spec mit Begründung und Architekturtests und heben diese Commitgrenze nicht auf. Zentrale
Dokumente werden erst mit der jeweiligen Umsetzung knapp um die dann geltenden Entscheidungen und nachgewiesenen Prüfungen ergänzt.

## GitHub-Pages-Deployment stabilisieren und Podcasts über GitHub Releases ausliefern

Als Lernender möchte ich alle Podcasts ohne GitHub-Konto direkt in Lernluchs
anhören, spulen und herunterladen. Auch bei stetig wachsendem Podcastbestand
soll die Anwendung zuverlässig auf GitHub Pages veröffentlicht werden können.

### Fehlerbild und Ziel

Der [betroffene Pages-Lauf](https://github.com/nbudzyn/lernluchs/actions/runs/50368114851)
baute erfolgreich, warnte bei 1.210.453.330 Byte und lief beim Deployment ins
Timeout. Ein ähnlich großes Artefakt war zuvor erfolgreich. Die genaue Ursache
des Timeouts ist damit offen. Allein die 104 M4A-Dateien belegen rund 1.007 MB.
Die [Pages-Grenze](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
von 1 GB muss auch bei weiteren Folgen eingehalten werden.

### Bestand übernehmen und neue Folgen veröffentlichen

- Die 104 bisherigen Dateien in Originalqualität als öffentliche
  [Release Assets](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)
  desselben Repositorys bereitstellen. Keine weiteren Anbieter. Vor dem
  Umstellen jede Zuordnung, Dateigröße, SHA-256 und anonyme Erreichbarkeit
  prüfen. Erst nach gesicherter Übernahme die bisherigen Audiodateien aus
  dem aktuellen Git-Bestand entfernen. Keine Historie umschreiben.
- Neue und geänderte Folgen über einen wiederholbaren redaktionellen Ablauf
  hinzufügen. Neue Audiodateien bleiben außerhalb von Git. In Git stehen die
  Zuordnungen mit stabilem Folgenschlüssel, Release-Tag, versioniertem
  Dateinamen, Größe und Prüfsumme. Unveränderte Folgen weiterverwenden.
  Wiederholung nach Abbruch erzeugt keine Duplikate und überschreibt nichts.
- Release-Zuordnung automatisieren. Fortlaufende Tags wie `podcasts-001`,
  höchstens 900 Dateien pro Release, bei voller oder unveränderlicher Ausgabe
  die nächste anlegen. Neue Folgen dürfen keinen erneuten Upload des Bestands
  erfordern. Berechtigungen zum Veröffentlichen bleiben auf den dafür
  vorgesehenen Ablauf beschränkt. Reguläre Builds und Tests veröffentlichen nichts.
- Den NotebookLM-Ablauf und die lokale Vorschau anpassen. Eine neue Aufnahme
  bis zur geprüften Übernahme lokal sichern. Die bisherige Absicherung vor
  dem Löschen eines Arbeitsnotebooks erhalten. Ein frischer Checkout braucht
  für Build und Tests keinen vollständigen Podcastdownload.

### Wiedergabe und Versionswechsel

- Erst nach Klick auf Abspielen oder Download die stabile öffentliche URL
  des konkreten Release Assets verwenden. Keine kurzlebigen Weiterleitungs-URLs
  speichern. Kein Login, Token oder Abruf des Release-Katalogs beim Seitenstart.
  Lokale KI-Suche und übrige Pages-Inhalte bleiben unverändert.
- Player, Download, Titel, Laufzeit und bisherige „Gehört“-Markierungen
  einschließlich `previousCompletionUrl` erhalten. Eine reine Änderung des
  Speicherorts oder der Dateiversion setzt den Lernstand nicht zurück.
- Ersatz zuerst hochladen und prüfen. Frühestens 48 Stunden nach erfolgreichem
  Pages-Deployment der neuen Zuordnung darf eine abgelöste Datei entfernt
  werden. Nur eindeutig unreferenzierte alte Versionen berücksichtigen.
  Bei Fehlschlag, Rollback oder unklarer Zuordnung behalten. Bei einer
  abgelaufenen Version erneutes Laden der Anwendung anbieten.

### Abnahme

1. Der Pages-Build enthält keine Podcastdateien. Vor dem Upload prüft CI den
   tatsächlichen Veröffentlichungsumfang, warnt mit Reserve und stoppt vor
   Überschreitung der Grenze. Ein Test belegt, dass zusätzliche Folgen nur
   Metadaten beitragen. Den ersten produktiven Pages-Lauf nach freigegebener
   Integration bis zum erfolgreichen Deployment prüfen.
2. Mit einer echten Lernluchs-Folge aus einem öffentlichen Release ohne
   Anmeldung in Chromium und Firefox Wiedergabe, Vor- und Zurückspulen,
   Fortsetzen und vollständigen Download samt Prüfsumme nachweisen. Auf einem
   Mobilbrowser gegenprüfen. Der Vorversuch mit fremdem Asset ersetzt das nicht.
3. Mit kleinen Testdaten Erstübernahme, weitere Folge, Versionswechsel,
   Übergang von Datei 900 zu 901, fehlendes oder falsches Asset, abgebrochenen
   Upload und Schutz der alten Version bei fehlgeschlagenem Deployment prüfen.
   Eine fehlende Folge beeinträchtigt weder andere Podcasts noch die Themenliste.

### Zuständigkeiten

Fachlich nur **Themen und Audioplayer** ändern. Themen besitzt Quellen,
Markierungsschlüssel und URL-Auflösung für Wiedergabe und Download.
Der Audioplayer erhält weiterhin Titel und URL und behandelt Wiedergabefehler.
Veröffentlichung, Größenprüfung und Bestandsübernahme gehören zum Build- und
Redaktionsablauf. Symbolreihenfolge, Schwerpunktfilter und Hilfe bleiben der
Schwerpunkt-Story vorbehalten.

## Fachliche Schwerpunkte an Praxiszielen erkennen und Themen danach filtern

Als Lernender möchte ich sofort erkennen, wozu eine Praktik dient, und die
Themenliste auf meine Arbeitssituation eingrenzen. Die 116 Praxisziele tragen bereits jeweils einen der drei
[fachlichen Schwerpunkte](praxisziele-vorschlaege.md#fachliche-schwerpunkte).
Nur **Themen und Hilfe** ändern. Themen besitzt Symbole, Anzeige, Auswahl
und Filterlogik. Hilfe erklärt die Symbole und zeigt ein Filterbeispiel.

### Symbole in den Themendetails

- Vor jedem Praxisziel steht zwischen Checkbox und Zieltext genau ein Symbol.
  Stift mit Funkeln steht für „Mit KI entwickeln“, ein Chip in Codeklammern
  für „KI-Anwendungen entwickeln“, ein Zahnrad mit Schild für „KI auswählen,
  betreiben und verantworten“. Die Formen bleiben einfarbig unterscheidbar.
  Im Filter dieselben Symbole mit ausgeschriebenen Namen verwenden.
- Für Praxisziele und Quellen gilt von links nach rechts immer **Medientyp →
  fachlicher Schwerpunkt → Etabliertheit**. Nur vorhandene Angaben anzeigen,
  ohne freie Plätze. Checkboxen und Abspielaktionen sind Bedienelemente.
  Auch bei lokal abspielbaren Podcasts steht das Mediensymbol vor der
  Etabliertheit und erscheint nur einmal. Quellen erhalten keinen aus dem
  Thema geratenen Schwerpunkt. Das Fortschrittssymbol der Themenliste bleibt.
- Schwerpunkt als Text für Screenreader und über eine über Tastatur und Touch
  erreichbare Legende erklären. Die Erklärung darf keinen Haken umschalten.

### Mehrfachfilter ohne zusätzliche Zeile

- Den bisherigen Einstieg „Lernpfade“ am selben Platz zu „Filter“ erweitern.
  Im geöffneten Auswahlbereich „Schwerpunkte“ und „Lernpfade“ mit separaten
  Checkboxgruppen und Zählern anbieten. Keine neue dauerhafte Leiste.
  Aktive Schwerpunkte kompakt am Einstieg kenntlich machen. Auf Desktop und
  Mobilgerät darf der geschlossene Filterbereich bei gleicher Pfadauswahl
  weder höher werden noch horizontal scrollen, auch bei drei ausgewählten Werten.
- Ein Thema passt, wenn mindestens eines seiner Praxisziele einen der
  ausgewählten Schwerpunkte hat. Keine Auswahl und Vollauswahl zeigen alle.
  Innerhalb der Gruppe gilt ODER, mit Lernpfaden, Schnellfilter und KI-Suche
  gilt UND. Themen bleiben einmalig und in bisheriger Reihenfolge sichtbar.
  Die Detailansicht zeigt weiterhin sämtliche Ziele eines passenden Themas.
- Auswahl wie die Lernpfade lokal erhalten. Zurücksetzen je Gruppe getrennt,
  „Filter aufheben“ löscht alle Filter. Escape schließt die Auswahl mit Fokus
  am Einstieg. Ein Themenlink aus dem Abenteuer öffnet auch ein durch
  die Schwerpunktwahl ausgeblendetes Thema und hebt die Filter wie bisher auf.
- Abnahme mit dem Thema zu Agentenläufen. Es erscheint bei Auswahl von
  „Mit KI entwickeln“ (74a) oder „KI-Anwendungen entwickeln“ (74b) und bei
  gemeinsamer Auswahl genau einmal. Zusätzlich einen reinen Schwerpunkt,
  leere Schnittmenge, Reload, Rücksetzen und die drei Symbolpositionen
  einschließlich Podcast auf schmalem und breitem Bildschirm prüfen.

## Projekte planen, Praxisziele entdecken und Umsetzungen festhalten

Als Entwickler möchte ich vor einer KI-unterstützten Änderung passende Praktiken
auswählen, bei Bedarf im Thema nachlesen und später festhalten, was ich tatsächlich
umgesetzt habe. Beim nächsten Projekt möchte ich sehen, wo ich damit schon Erfahrung habe.

Voraussetzung sind die 116 überarbeiteten Praxisziele mit Schwerpunkt und Rang
sowie die Themenliste mit Schwerpunktfilter.

### Ein gemeinsamer Bestand

Ein Thema enthält Teilthemen mit je einem Praxisziel. Das Praxisziel ist die
kleinste abhakbare Einheit. In der GUI reichen Thema und Praxisziel. Keine weitere
Hierarchie, keine Kopien je Projekt und keine Haken für ganze Themen.
Die Zuordnung bleibt über Themen-ID und Teilthemen-ID stabil.

Im [Glossar](glossary.md) bei Umsetzung ergänzen bzw. präzisieren
`Projekt / Project`, `Teilthema / Subtopic`, `Praxisziel / Practice goal`,
`vorgesehen / planned`, `umgesetzt / implemented` und `erreicht / completed`.
„Umgesetzt“ gilt in einem bestimmten Projekt, „erreicht“ für das Praxisziel
insgesamt. „Gelernt“ bleibt dem bestandenen Lerncheck vorbehalten.

### Projektübersicht und Auswahl

- Neuer Tab „Projekte“. Ohne Projekte direkt „Projekt anlegen“ anbieten.
  Pflichtfelder sind Name (nach Trimmen nicht leer) und Startdatum (lokal heute
  vorbelegt, ohne Uhrzeit). Nach dem Anlegen direkt die Planung öffnen.
- Projektliste nach Startdatum absteigend, bei Gleichstand nach Name.
  Je Zeile Name, Startdatum und z. B. „3 offen · 2 umgesetzt“. Name und Datum
  lassen sich bearbeiten. Löschen nach Bestätigung mit Projektname und Hinweis
  auf den Verlust seiner Zuordnungen. Abbrechen erhält alle Angaben.
- Im Projekt zuerst die eigene Liste. Im leeren Projekt „Praxisziele auswählen“
  direkt öffnen, später über dieselbe Aktion ergänzen. Keine Vorauswahl.
  Eine Auswahl wirkt sofort und lässt sich an Ort und Stelle zurücknehmen.
- „Für dich vorgeschlagen“ zeigt bis zu sechs Ziele nach dem
  [redaktionellen Rang](praxisziele-vorschlaege.md). Bei leerem Lernstand
  zuerst Rang 1–6. Die Rangfolge bevorzugt „Mit KI entwickeln“ und umfasst
  alle drei Schwerpunkte. Ab Rang 7 innerhalb der jeweiligen Gruppe
  (7–42, 43–92, 93–116) pro Runde zunächst verschiedene Themen zeigen,
  dann übrige Plätze nach Rang füllen. Kein Zufall, keine Nutzungsprofile.
- Bereits im aktuellen Projekt enthaltene, manuell angewendete oder irgendwo
  umgesetzte Ziele überspringen. Eine bloße Planung in einem anderen Projekt
  schließt nichts aus. Nach Wegfall des letzten Ausschlussgrunds ist das Ziel
  beim nächsten Öffnen wieder vorschlagsberechtigt.
- Pro Vorschlag Alltagsanker, Praxisziel, „Mehr erfahren“ und beide Haken.
  „Weitere Vorschläge“ blättert ohne Wiederholungen durch die verbleibenden
  Ziele. Gewählte Zeilen bleiben bis zum Weiterblättern stabil. Am Ende
  „Von vorn“ anbieten. Ist alles angewendet, Erfolg würdigen und zu „Bereits
  angewendet“ führen. Sind nur alle übrigen Ziele eingeplant, zur Planung führen.
- „Alle Praxisziele“ zeigt den gesamten Bestand nach Thema oder Alltagsanker.
  Suche über Anker, Thema, Teilthema und Ziel wechselt sichtbar in diese Ansicht.
  Filter „Noch nie angewendet“ und „Bereits angewendet“ berücksichtigen
  manuelle Haken und alle Projektumsetzungen. Bei letzteren die bisherigen
  Projekte anzeigen. Erneute Verwendung ist immer möglich.
- Pro Ziel zwei unabhängig bedienbare Checkboxen. „Vorgesehen“ beantwortet,
  was ich plane, „Umgesetzt“, was ich tatsächlich getan habe. Ein spontaner
  Einsatz erfordert keine nachträgliche Planung. Ein Haken ändert nie den anderen.

  | Vorgesehen | Umgesetzt | In der Projektliste der Ziele |
  | --- | --- | --- |
  | nein | nein | Nur in der Auswahl auffindbar |
  | ja | nein | Offen |
  | ja | ja | Umgesetzt |
  | nein | ja | Umgesetzt, zählt ebenfalls genau einmal |

- Beim Öffnen offene Ziele zuerst, umgesetzte darunter. Beim Abhaken bleiben
  Zeilenposition und Fokus erhalten, Zähler aktualisieren sich sofort.
  Entfällt der letzte Haken, bleibt die Zeile bis zum Verlassen der Ansicht
  zum Rückgängigmachen verfügbar. In der Auswahl bleiben alle Treffer sichtbar.
- Am Desktop stehen die Haken in beschrifteten Spalten, mobil mit sichtbaren
  Beschriftungen unter dem Ziel. Kein horizontales Scrollen. Jede Checkbox
  ist per Tastatur erreichbar und mit Ziel und Aktion eindeutig benannt.
  Ein eigener Themenlink öffnet das passende Thema bei den Praxiszielen.
  Auch bei aktivem Schwerpunktfilter ist das Ziel über den Themenlink
  erreichbar. Dafür gilt dieselbe Filteraufhebung wie beim Abenteuer.
  Zurück führt zum selben Projekt mit Auswahl, Suchtext und Leseposition.

### Schreibrechte und Abnahme

Nur **Themen und Projekte** ändern. Themen pflegt als einzige Vertikale die
öffentlichen Ziele, Schwerpunkte, Alltagsanker und Ränge. App übergibt die schmalen, nur
lesbaren Referenzen und die schon verfügbaren manuellen Markierungen an Projekte.
Projekte besitzt die Auswahl und schreibt ausschließlich seine lokalen Projekte
und Zuordnungen. Es stellt für den Wiederverwendungsfilter eine nur lesbare
Übersicht je Ziel mit den umsetzenden Projekten in Listenreihenfolge bereit.
Diese enthält auch Ziele ohne manuelle Markierung. Keine Kopien von Zieltexten
oder manuellen Haken speichern. In dieser Story bleiben Themendetails,
Lernstand und Abenteuer unverändert in ihrer bisherigen Fortschrittslogik.

1. Ohne Vorerfahrung erscheinen 1–6. Rang 1 in Projekt A umsetzen, Rang 2
   nur vorsehen, Rang 3 im Thema manuell anwenden. In B erscheinen 2, 4, 5,
   6, 7 und 8. Weitere Vorschläge wiederholen keinen Treffer.
2. Rang 1 über den Alltagsanker und „Bereits angewendet“ mit Projekt A finden,
   in B erneut vorsehen, trotz ausschließendem Schwerpunktfilter das Thema
   öffnen und zur selben Auswahl zurückkehren.
   Spontane Umsetzung, Rücknahme und beide Zähler nach Neuladen prüfen.
3. Bearbeiten, Löschabbruch und bestätigtes Löschen lassen andere Projekte
   und manuelle Haken unberührt. Bei Speicherfehlern bleibt der letzte
   gespeicherte Stand erhalten und die fehlgeschlagene Änderung wird erklärt.
   Entfallene Ziele zählen nicht mehr. Alles bleibt lokal.

Zieltermine, Erfolgsbewertungen, eigene Zielkataloge und Synchronisation sind
außerhalb dieser Story.

### GUI
Die GUI soll die professionelle Designsprache von Lernluchs konsequent fortführen. Besonderen Wert lege ich auf visuelle Konsistenz, klare Informationshierarchie, ausgewogene Proportionen, typografische Präzision, harmonisches Spacing und eine durchgängige Ikonografie. Die Oberfläche soll hochwertig, intuitiv bedienbar und platzsparend sein. Desktop- und Mobilansicht sollen wie aus einem Guss wirken.

Lass vor der Implementierung drei unabhängige Subagenten jeweils einen eigenständigen Designvorschlag als realistische High-Fidelity-Mockups (Fake-Screenshots) erstellen. Die Entwürfe sollen sich konzeptionell unterscheiden und jeweils nahtlos in die bestehende Anwendung einfügen.

Präsentiere die drei Varianten zum direkten Vergleich mit einer kurzen Bewertung und deiner Empfehlung.

Erst nach meiner ausdrücklichen Designfreigabe implementieren.

## Projektumsetzungen in Themen und Architektur-Abenteuer berücksichtigen

Als Lernender möchte ich meine Projektanwendungen im Thema wiederfinden und
dadurch passende Entscheidungen im Abenteuer freischalten. Voraussetzung ist
die öffentliche Übersicht der umsetzenden Projekte aus der Projektplanung.
Jetzt fließen diese Umsetzungen auch in den erreichten Stand ein. Die
Schwerpunktzuordnung und der Themenfilter bleiben unabhängig vom Lernstand.

### Schreibrechte und Datenfluss

Nur **Lernstand und Themen** ändern. Jede Zeile benennt den einzigen Schreiber.

| Gegenstand | Zuständigkeit | Lesezugriff und Grenze |
| --- | --- | --- |
| Teilthema, Praxisziel, Schwerpunkt, Anker und Rang | Themen, redaktionell | Zur Laufzeit nur lesbar. Projekte referenziert Themen-ID und Teilthemen-ID. |
| Pauschaler Haken „Angewendet“ | Lernstand | Themen meldet die Benutzeraktion über App. Nur Lernstand ändert seine manuelle Markierung. |
| Projekt, „Vorgesehen“ und „Umgesetzt“ | Projekte | Nur dort bearbeiten oder löschen. Themen darf zum Projekt navigieren. |
| „Erreicht“ | Lernstand berechnet den Wert bei jeder Änderung | Reiner Lesewert ohne eigenen Speicher oder Schreibbefehl. |
| Festgelegte Entscheidungen | Architektur-Abenteuer | Nur das Abenteuer schreibt seinen Verlauf. |

App verbindet ausschließlich öffentliche Eingaben und Rückmeldungen. Projekte
liefert die Übersicht der Umsetzungen. Lernstand bekommt davon nur die umgesetzten
Zielreferenzen, keine Projektnamen. Er vereinigt sie ohne Duplikate mit den
manuellen Markierungen. Lernstand weist Änderungsversuche für projektbedingt
gesperrte Haken auch bei veralteter Anzeige zurück. Die manuellen Markierungen
bleiben separat lesbar für die bestehende Projektauswahl.

Themen erhält den erreichten Stand und die zugehörigen Projektverweise zur
Anzeige. Das Abenteuer erhält den erreichten Stand über seinen bestehenden
Eingang. Keine Vertikale importiert eine andere, liest deren Speicher oder
schreibt bei ihr mit. App und Shared berechnen keine Fachregeln. Insbesondere
löst das Löschen eines Projekts keinen Schreibvorgang im Lernstand aus.

### Verhalten

- Ein Praxisziel ist erreicht, wenn der manuelle Haken gesetzt ist oder mindestens
  ein Projekt „Umgesetzt“ trägt. „Vorgesehen“ allein hat keine Wirkung auf
  Themendetails, Listensymbol, Lerncheck oder Abenteuer.
- Bei Umsetzung ist der Haken in den Themendetails gesetzt und gesperrt.
  Direkt dabei steht z. B. „Umgesetzt in Nordkai, Werkstatt und 2 weiteren“.
  Die zwei jüngsten Projekte nach derselben Sortierung wie im Tab verlinken,
  weitere aufklappbar machen. Der Hinweis erklärt, dass sich die Umsetzung
  im jeweiligen Projekt zurücknehmen lässt.
- Die manuelle Markierung bleibt unverändert gespeichert. Nach Rücknahme oder
  Löschen des letzten beitragenden Projekts ist der frühere manuelle Stand
  wieder sichtbar und editierbar. Der Themenanteil zählt jedes aktuelle Ziel einmal.
- Im Architektur-Abenteuer genügt weiterhin ein erreichtes Praxisziel oder
  ein gelerntes Thema. Noch offene Entscheidungen reagieren auf Änderungen.
  Bereits getroffene Entscheidungen und der Verlauf bleiben erhalten.

### Abnahme am Beispiel

1. Zwei Projekte anlegen. Im ersten ein Kernziel vorsehen, über die Suche
   wiederfinden und zum Thema und zurück wechseln. Erwartet wird ein offenes
   Ziel. Bei zuvor offenem Ziel und ungelerntem Thema bleibt die Wahl gesperrt.
2. Im ersten Projekt umsetzen, im zweiten dasselbe Ziel spontan umsetzen.
   Nach Neuladen zeigen beide Projekte je eine Umsetzung, die Themendetails
   beide Namen am Ziel mit unverändertem Schwerpunktsymbol, die Themenliste
   einen Beitrag und das Abenteuer die verfügbare Wahl.
3. Im ersten Projekt „Umgesetzt“ zurücknehmen. Dort ist das Ziel wieder offen,
   im Thema bleibt es gesperrt abgehakt. Zweites Projekt löschen. Jetzt ist
   das Ziel wieder frei editierbar und die noch ungetroffene Wahl wieder gesperrt.
4. Mit vorher manuell erreichtem Ziel bleibt der Haken nach dem Löschen gesetzt.
   Mit gelerntem Thema bleibt die Wahl auch ohne Haken verfügbar. Eine bereits
   getroffene Wahl bleibt in allen Fällen bestehen.
5. Bei drei Umsetzungen die zwei jüngsten Projekte und den weiteren Verweis
   prüfen. Auf Speichergrenzen prüfen, indem eine Projektänderung ausschließlich
   den Projektspeicher und eine manuelle Änderung nur den Lernstand verändert.

### GUI
Die GUI soll die professionelle Designsprache von Lernluchs konsequent fortführen. Besonderen Wert lege ich auf visuelle Konsistenz, klare Informationshierarchie, ausgewogene Proportionen, typografische Präzision, harmonisches Spacing und eine durchgängige Ikonografie. Die Oberfläche soll hochwertig, intuitiv bedienbar und platzsparend sein. Desktop- und Mobilansicht sollen wie aus einem Guss wirken.

Lass vor der Implementierung drei unabhängige Subagenten jeweils einen eigenständigen Designvorschlag als realistische High-Fidelity-Mockups (Fake-Screenshots) erstellen. Die Entwürfe sollen sich konzeptionell unterscheiden und jeweils nahtlos in die bestehende Anwendung einfügen.

Präsentiere die drei Varianten zum direkten Vergleich mit einer kurzen Bewertung und deiner Empfehlung.

Erst nach meiner ausdrücklichen Designfreigabe implementieren.

## Kreativitätstechnik Bisoziation

Wie kann Lernluchs aus seinem wachsenden, redaktionell geprüften Themenbestand
immer wieder neue, persönlich relevante Lernerlebnisse ermöglichen? Gesucht
sind eigenständige Anwendungselemente, die Leselust, Lernerfolg oder Motivation
über Monate fördern und mit wenig zusätzlicher Pflege auskommen.

### Ideen entwickeln und aussortieren

- Zehn Bisoziationspartner aus unterschiedlichen Lebensbereichen wählen, zu
  denen Menschen freiwillig zurückkehren. Je Partner den konkreten Grund für
  die wiederholte Nutzung benennen und mindestens zwei Übertragungen auf
  Lernluchs entwerfen. Zuerst Lösungen ohne LLM suchen.
- Nur tragfähige Ideen vorstellen. Die zwanzig Entwürfe sind keine Quote für
  die Ergebnisliste. Auch einen Partner vollständig verwerfen, wenn seine
  Ideen die Kriterien verfehlen. Die wichtigsten Ausschlussgründe bündeln.
- Eigenständige Erlebnisse in der Größenordnung von Themenliste, Lerncheck
  oder Architektur-Abenteuer suchen. Neue Testformate, Fragetypen und bloße
  Varianten vorhandener Bedienelemente ausschließen.
- Für kurze Pausen am Smartphone im Hochformat entwerfen. Der Kernablauf
  muss ohne Tastatureingaben und ohne präzise Ziehbewegungen funktionieren.

### Jede Idee auf ihren Nutzen prüfen

1. **Wiederkehr** – Was tue ich beim ersten und beim zwanzigsten Besuch?
   Was ändert sich durch meinen Lernstand, meine Arbeitssituation oder
   neue Themen? Wie bleibt die Funktion bei unverändertem Bestand nützlich?
2. **Lernwert** – Was kann ich danach im Entwickleralltag besser? An einem
   konkreten Beispiel zeigen, woran sich der Nutzen erkennen ließe. Warum
   lohnt sich Lernluchs gegenüber dem direkten Lesen oder einem KI-Chat?
3. **Belastbarkeit** – Welche geprüften Inhalte tragen die Idee? Welcher
   Nutzen bleibt nach einem Modellwechsel? Vermutetes Modellverhalten und
   einzelne Aufnahmen erlauben keine allgemeinen Schlüsse. Reines Beobachten
   weniger LLM-Läufe reicht als Lernziel nicht aus.
4. **Aufwand** – Entwicklung, laufenden Betrieb und redaktionelle Pflege
   getrennt grob einschätzen und begründen. Was bringt ein weiteres Thema
   automatisch, was muss eigens erstellt werden? Ideen aussortieren, deren
   Nutzen nach wenigen Durchläufen erschöpft ist oder den Aufwand nicht trägt.

### Ergebnisse für die Auswahl

Zwei getrennte, jeweils priorisierte Listen mit durchgehend eindeutigen
Nummern vorlegen. Wiederholter Nutzen und konkreter Lernwert wiegen stärker
als Neuheit. Für jede Idee Partner, übertragenes Prinzip, mobilen Ablauf,
Antworten auf die vier Prüffragen und größte Unsicherheit knapp angeben.
Erwartete Wirkungen als Hypothesen kennzeichnen.

**A – Ohne LLM (bevorzugt).** Die Funktion trägt sich ohne generative
Sprachmodelle, auch bei der laufenden Inhaltspflege. Eine etwaige Nutzung
der vorhandenen lokalen semantischen Suche ausdrücklich nennen. Ist ein
externes LLM nur optional, die eigenständig lohnende Variante hier bewerten.

**B – Externes LLM erforderlich (Ausnahme).** Nur aufnehmen, wenn der
wiederkehrende Nutzen den Entwicklungsaufwand erst mit einem externen LLM
rechtfertigt. Erklären, wo es gebraucht wird (Inhaltserstellung, laufende
Pflege oder Nutzung), warum die Variante ohne LLM nicht trägt und welche
Kosten, Datenflüsse, Qualitätskontrollen und Modellabhängigkeiten entstehen.
Keine externen Dienste anbinden oder persönliche Daten übertragen. Diese
Liste darf leer bleiben.

Der Entwickler wählt anhand der Nummern aus. Nur ausgewählte Ideen als
prüfbare User Stories in Umsetzungsreihenfolge ins Backlog aufnehmen.
Die Funktionen selbst sind nicht Teil dieses Auftrags.

### GUI
Die GUI soll die professionelle Designsprache von Lernluchs konsequent fortführen. Besonderen Wert lege ich auf visuelle Konsistenz, klare Informationshierarchie, ausgewogene Proportionen, typografische Präzision, harmonisches Spacing und eine durchgängige Ikonografie. Die Oberfläche soll hochwertig, intuitiv bedienbar und platzsparend sein. Desktop- und Mobilansicht sollen wie aus einem Guss wirken.

Lass vor der Implementierung drei unabhängige Subagenten jeweils einen eigenständigen Designvorschlag als realistische High-Fidelity-Mockups (Fake-Screenshots) erstellen. Die Entwürfe sollen sich konzeptionell unterscheiden und jeweils nahtlos in die bestehende Anwendung einfügen.

Präsentiere die drei Varianten zum direkten Vergleich mit einer kurzen Bewertung und deiner Empfehlung.

Erst nach meiner ausdrücklichen Designfreigabe implementieren.

## Worktree-Guard portabel und manipulationsgeschützt installieren

Nach einmaliger Einrichtung sollen neue Sessions Stories ohne erneute Freigabe
starten können. Pro Benutzer die zulässigen Repositories lokal registrieren.
Installation, Laufzeiten und Projektpfade auf dem Zielrechner ermitteln.
Den geprüften Guard samt Hilfsdateien und Konfiguration außerhalb beschreibbarer
Worktrees schützen. Die lokale Codex-Regel auf den absoluten, geschützten
Startaufruf begrenzen und mit dem tatsächlichen Windows-Aufruf prüfen.

Schreibbesitz, Wiederaufnahme und Schutz des Entwickler-Checkouts erhalten.
Fremde Repositories, ausgetauschte Skripte, manipulierte Argumente, Suchpfade,
Umgebungsvariablen und ausführbare Git-Konfiguration als Angriffswege testen.
Zwei Benutzer mit unterschiedlichen Ablageorten und neue Sessions abdecken.

KI-Änderungen im Repository bleiben prüfbar. Erst nach ausdrücklicher Freigabe
der geprüften Version darf ein geschütztes Update-Werkzeug sie administrativ
installieren. Freigabe an SHA-256 des vollständigen Pakets binden, Austausch
nach der Prüfung erkennen und Rückkehr zur vorherigen Version ermöglichen.

## Automatische Diagonse nach fehlgeschlagenen CI-Läufen
Bei jedem fehlgeschlagenen CI-Lauf startet automatisch eine Diagnose und meldet dem Entwickler die betroffene Prüfung samt Befund.

## Podcast Lokale KI einbinden
Den fertigen Podcast für lokale KI als Sekundärquelle einbinden, falls noch nicht enthalten.:
https://notebooklm.link.google/MeSnZ81GDllW

## NotebookLM-Audios zuverlässig übernehmen und direkte Audiolinks ermitteln

Beim Abschluss der [Zusatzfolgen](../changes/implemented/0091-complete-extra-podcasts.md)
lieferte das Kopieren zweier unterschiedlicher Audiofreigaben nochmals denselben
Kurzlink. Erst der unangemeldete Titelvergleich erkannte die falsche Zuordnung;
„In neuem Tab öffnen“ lieferte die passende direkte Artefaktadresse. Die Ursache des
Zwischenablageverhaltens ist ungeklärt. Den vorhandenen Runner
`scripts/notebooklm-podcasts.mjs` für eine verlässliche Audioübernahme erweitern,
statt je Folge improvisierte Browserbefehle auszuführen.

**Umfang:** fertiges Studio-Audio eindeutig auswählen, direkt zugehörigen Audiolink
ermitteln, lokal herunterladen und nach dem [Podcast-Ablauf](../content/notebooklm-podcasts.md)
zusätzlich integrieren. Vorhandene Podcasts und persönliche lokale Zuordnungen erhalten.

Vorhandenen Runner anpassen. Grundlage: [Podcast-Ablauf](../content/notebooklm-podcasts.md), besonders „Bei geänderter Oberfläche“.

**Akzeptanz:**
- Zwei unterschiedliche Audios ergeben jeweils den passenden Audiolink, Titel und die tatsächliche Laufzeit; ein absichtlich vertauschter oder veralteter Link verhindert die Übernahme.
- Die Ermittlung benötigt keine globale Zwischenablage. Kurzlinks und direkte Links werden anhand des tatsächlichen Ziels bewertet, nicht anhand einer einzigen angenommenen URL-Form.
- Öffentlicher Zugriff wird ohne Anmeldung geprüft. Notebook-Link, Anmeldeseite und Audio eines anderen Themas gelten nicht als erfolgreicher Nachweis.
- Download ist vor der Integration geprüft.
- Fachlicher Mehrwert: eine weitere bisher nicht integrierte deutsche Primärquellen-Folge zu einem bestehenden Thema übernehmen. Falls dafür Erzeugung nötig ist, nur einen aktuell angebotenen kostenlosen Weg verwenden; vor Start lokalen und Studio-Bestand abgleichen. Bei laufender Erzeugung bestätigten Start und lokale Übergabe festhalten, anschließend auf Fortsetzungssignal warten. Fehlende kostenlose Wege privat nachweisen, kein Upgrade oder automatisches Warten.
- Gezielte RED-/GREEN-Tests für falsche Zuordnung und Wiederaufnahme sowie ein echter Übernahme-/Browsernachweis; private Produktionsdaten bleiben außerhalb von Git.

## SAST / Semgrep
Lernluchs hat bereits Linting, Typprüfung und Architekturtests. Was fehlt, ist eine gezielte statische Sicherheitsanalyse (SAST) für den eigenen TypeScript- und React-Code. Für die statische App würde ich mit Regeln für XSS, unsichere HTML-Ausgabe und ungeprüfte URLs anfangen. Semgrep kann dafür mit lokalen Regeln, deaktivierter Telemetrie und ohne Upload der Befunde laufen.

## Secret-Scan mit Gitleaks
Ein separater Secret-Scan mit Gitleaks, würde zusätzlich versehentlich eingecheckte Schlüssel oder Tokens finden.

## Kann man Inhalte auch als pre-commiit Hook o.Ä. verlässlich algorithmisch prüfen? Und Mds auslichten
Kann man Inhalte auch als pre-commiit Hook o.Ä. verlässlich algorithmisch prüfen? Und Mds auslichten?

## Welches ist die code-mäßig größte Vertikale
Welches ist die code-mäßig größte Vertikale? Kann man den Code in zwei oder drei Vertikalen (deep modules) aufteilen, ohne dass die Wartbarkeit sinkt und der Code weniger intuitiv wird?

Ziel:
- Änderungen am Rest (nach der Ausgliederung) ist einfacher, schneller und risikoloser

## Technische Freigaben für Browsersteuerung gezielt vermeiden

Klären, wie wiederkehrende Rückfragen für Browserstart, Prozess-/Profilprüfung
und autorisierte NotebookLM-Bedienung vermieden werden können: anderes Vorgehen,
klarere Vorgaben, spezifische Ausnahme-Freigaben in der Codex-Konfiguration oder
eng begrenzte Helper-Tools prüfen. Einzelne PowerShell-/CLI-Aufrufe mussten jeweils
technisch freigegeben werden; ein bereits angemeldetes getrenntes Profil war vorhanden.
Pauschale Freigaben sind ausgeschlossen.

**Akzeptanz:**
- Ist-Aufrufweg und tatsächliche Freigabegrenze ermitteln; Konfigurationsmöglichkeiten anhand aktueller offizieller Dokumentation prüfen, keine unbekannten Optionen voraussetzen.
- Ein repräsentativer bereits fachlich autorisierter Ablauf funktioniert in zwei frischen Sessions ohne wiederholte technische Nachfrage für jeden einzelnen Steuerbefehl; verbleibende Rückfragen konkret begründen.
- Zugriff ist auf den zugeordneten Browserablauf und das bewusst gewählte Profil begrenzt. Ein belegtes/fremdes Profil oder ein nicht freigegebener Steuerbefehl wird verweigert oder bleibt rückfragepflichtig.
- Keine Übernahme von Zugangsdaten aus anderen Profilen. Erforderliche Anmeldung bleibt eine Nutzeraktion; vorhandene gültige Anmeldung darf weiterverwendet werden.
- Vorher-/Nachher-Vergleich der Rückfragen lokal nachweisen. Lokale Downloads und die Zuordnung paralleler Instanzen sind separate Stories, keine verdeckte Erweiterung dieser Freigabe.

## Node 24 für Entwicklung und CI vereinheitlichen

Node-24-Vereinheitlichung. Im Podcast-Ablauf genügte das Voranstellen des Node-
Verzeichnisses nicht für alle verschachtelten npm-Aufrufe: ein globaler Wrapper
konnte seine nebenliegende Node-Executable verwenden. Ein temporärer Delegator
stellte für die Pflichtsuite die prozessbezogene Auswahl sicher.

**Umfang:** vorhandene Node-24-Laufzeit gemäß [AGENTS.md](../../AGENTS.md) verlässlich
für Installation, Skripte, Kindprozesse, Tests und Builds verwenden. Tatsächliche
Engine-Anforderungen, Projektkonfiguration und CI vor Umsetzung prüfen; frühere
Versionsangaben sind kein aktueller Nachweis. Keine weitere lokale Node-Version
installieren, keine globalen Wrapper oder zentralen Node-Einstellungen ändern.

Keine zusätzlichen Freigabe-Rückfragen an den Benutzer für Standardprozesse (Tests...)!

**Akzeptanz:**
- Ein dokumentierter Projekteinstieg meldet die tatsächlich verwendete Node-24-Version; auch verschachtelte npm-Aufrufe und Test-Kindprozesse verwenden diese Laufzeit.
- Ein synthetischer konkurrierender globaler Wrapper führt nicht unbemerkt zur falschen Laufzeit; fehlende/ungeeignete Runtime wird vor Installation erkannt.
- `npm ci`, Audit und Pflichtsuite laufen mit der festgelegten vorhandenen Node-24-Laufzeit; keine darauf zurückzuführenden Engine-Warnungen. CI und Entwicklungsdokumentation passen zu den geprüften Anforderungen.
- Andere Projekte und die globale Node-Auswahl bleiben unverändert. Diese Story bleibt von Sicherheitspatches und der allgemeinen Freigabekonfiguration getrennt.

## Parallele Codex-Instanzen ohne gemeinsame Browserbelegung arbeiten lassen

Eine parallele Instanz meldete einen belegten DevTools-Browser und wich auf den
In-App-Browser aus. Der direkt angebundene Browser der Podcast-Arbeit war zudem
nicht angemeldet, während ein getrenntes lokales NotebookLM-Profil verwendbar war.
Browseroberfläche, Profil, Besitzer und Lebenszyklus pro Auftrag eindeutig zuordnen.
Die separate Story zur Browserfreigabe behandelt Berechtigungen, nicht diese Belegung.

**Akzeptanz:**
- Zwei gleichzeitig arbeitende Instanzen können je einen unabhängigen Browserablauf ausführen, ohne fremde Tabs zu steuern oder Profile zu übernehmen.
- Ein belegtes Profil/eine belegte Oberfläche wird vor dem Start erkannt; kontrollierter Ausweichweg oder verständliche Übergabe statt wiederholter identischer Fehlversuche.
- Anmeldung bleibt im bewusst gewählten Profil; kein Kopieren von Authentifizierungsdaten und keine Übernahme eines gleichzeitig geöffneten Profils.
- Abschluss schließt nur eigene Hilfsbrowser beziehungsweise übergibt sie ausdrücklich; die zweite Instanz bleibt benutzbar. Desktop-, In-App- und CLI-Weg nur nach Prüfung tatsächlicher Fähigkeiten einsetzen.
- Ein paralleler positiver Ablauf und eine gezielt erzeugte Belegungssituation sind lokal nachgewiesen; keine privaten Browserzuordnungen in Git.

## Portpaare für parallele Worktrees vor App- und Teststart eindeutig prüfen

Ein vorgesehenes App-Portpaar war teilweise durch einen anderen Prozess belegt;
ein anderes explizites Paar funktionierte. Die bestehende Trennung aus
[Einrichtung und Ports](../quality/worktree-setup.md#parallele-app--und-teststarts)
als verlässlichen Startablauf nutzbar machen. Keine automatische beliebige Portsuche.

**Akzeptanz:**
- Vor Installation/Start sind zugeordneter Worktree, ausdrücklich gewählter App-/E2E-Port und Belegung kompakt sichtbar; ungültige oder gleiche Ports werden abgewiesen.
- Zwei Worktrees starten App und E2E mit verschiedenen expliziten Paaren; lokale Zustände und Artefakte bleiben getrennt.
- Ein absichtlich belegter Port führt vor dem eigentlichen Lauf zu einem klaren lokalen Hinweis; kein stiller Portwechsel, fremder Server-Übernahme oder Beenden fremder Prozesse.
- Nutzer kann ein anderes freies Paar ausdrücklich wählen und denselben Ablauf danach erfolgreich starten. Keine persönlichen Präferenzen zwischen Origins kopieren.
- Bestehende Portlogik zuerst wiederverwenden; neue Hilfen müssen ihren zusätzlichen Nutzen gegenüber `.env.local` und vorhandener Validierung nachweisen.

## Schema-, Quoting- und Skriptsyntaxfehler durch geprüfte Aufrufe vermeiden

Bei der Podcast-Arbeit verursachten falsche Toolargumente, ein falsch quotierter
Windows-Pfad, eine ungültige PowerShell-Pipeline und eine zusätzliche JavaScript-
Klammer vermeidbare Fehlversuche. Wiederkehrende Abläufe über geprüfte Helfer
oder strukturierte Toolargumente ausführen. Keine beliebige allgemeine Shell-
oder JavaScript-Ausführung als neue Freigabeoberfläche schaffen.

**Akzeptanz:**
- Repräsentative Fälle mit Leerzeichen, Umlauten, Anführungszeichen, Zeilenumbrüchen, Backticks und Dollarzeichen werden verlustfrei übertragen; keine unbeabsichtigte Shell-Auswertung.
- Syntax- und Argumentfehler werden vor Browsermutation oder externem Absenden erkannt. Eine absichtlich fehlerhafte Eingabe löst keinen Teilauftrag aus.
- Für dynamisch verfügbare Tools wird das aktuell angebotene Schema verwendet; veraltete oder erfundene Felder werden vor einem produktiven Aufruf abgewiesen.
- Mindestens ein wiederkehrender NotebookLM- oder Projektprüfablauf läuft aus einer frischen Session ohne neu geschriebenen Inline-Code. Vorhandene Helfer zuerst prüfen und gezielt erweitern.
- RED → GREEN für die tatsächlichen Fehlerklassen; öffentliche Tests verwenden synthetische Daten, private Befehlsprotokolle bleiben außerhalb von Git.

## Technische Freigaben für lokale Podcast-Downloads und Zuordnungen gezielt vermeiden

Klären, wie Rückfragen für Audiodownloads und lokale Status-/Zuordnungsdateien
außerhalb des Repositorys durch einen klar begrenzten Ablageweg, spezifische
Codex-Ausnahmen oder einen Helper vermieden werden können. Diese Dateien sollen
wegen der Datenschutzvorgaben gerade nicht in Git liegen. Grundlage:
[Podcast-Ablauf](../content/notebooklm-podcasts.md) und
[Produkt und Datenschutz](../governance/durable-rules.md#produkt-und-datenschutz).
Pauschale Schreibfreigaben sind ausgeschlossen.

**Akzeptanz:**
- Gewollte Zielverzeichnisse und zulässige Dateioperationen sind explizit bestimmt; ein weiterer Download samt Statusaktualisierung gelingt in zwei frischen Sessions ohne dieselbe technische Rückfrage.
- Ein Pfad außerhalb der erlaubten Ablage, Pfad-Traversal und unbeabsichtigtes Überschreiben einer anderen Datei werden verhindert oder benötigen weiterhin Freigabe.
- Downloadabschluss, Dateityp, Größe und Prüfsumme werden geprüft, bevor die lokale Zuordnung als erfolgreich gilt; Wiederaufnahme erhält vorhandene Downloads.
- Profile, private Zuordnungen, Kontingente und Fehlerprotokolle bleiben außerhalb von Git. Ein bereits vorhandenes Audio darf für den Nachweis verwendet werden; keine Doppelproduktion nötig.
- Tatsächlich unterstützte Konfigurations-/Helper-Variante sowie ihre verbleibenden Grenzen nachvollziehbar dokumentieren; vor-/nachher gemessene Rückfragen nur lokal speichern.

## Technische Freigaben für den lokalen Worktree-Schutzstatus gezielt vermeiden

Klären, wie der vorhandene `scripts/worktree-guard.ps1` seinen lokalen Schutzstatus
außerhalb von Git verwalten kann, ohne für jede zulässige Schutzoperation erneut
nachzufragen. Diese Freigabe ist vom Git-Metadatenzugriff getrennt. Begrenzter
Statuspfad, eindeutige Helper-Befehle, klarere Vorgaben und spezifische Codex-
Ausnahmen prüfen; keine pauschale Dateisystemfreigabe.

Vorher einmal mit dem Entwickler diskutieren, was der Worktree Guard leistet und wozu er nötig ist.

**Akzeptanz:**
- `review` und ein erlaubter Start-/Fortsetzungsablauf funktionieren in zwei frischen Sessions im vorgesehenen Arbeitskontext ohne wiederholte technische Nachfrage.
- Vorhandene Schutzfälle bleiben nachweislich wirksam: fremde/unterbrochene Sperre, falsche Sitzung oder falscher Turn, geänderter Übernahme-Fingerabdruck und beschädigter Status.
- Keine Altersheuristik, kein automatisches Umgehen einer laufenden Sitzung und keine Abschwächung von `review`/`recover`; Negativfälle mit isolierten Schutzdaten prüfen.
- Schreibrechte nur für erforderliche Statusoperationen und Ablage; keine fremden Sicherungen, Entwicklerdateien oder Git-Zustände verändern.
- [Worktree-Regeln](../quality/worktrees.md) bleiben maßgeblich. Unterstützte Konfiguration und verbleibende Rückfragen konkret belegen, private Schutzdaten nicht veröffentlichen.

## Technische Freigaben für Git-Metadaten im eigenen Worktree gezielt vermeiden

Klären, wie Rückfragen für `fetch` und Staging aus dem
eigenen Worktree vermieden werden können. Bei Git-Worktrees liegen benötigte
Metadaten außerhalb des freigegebenen Arbeitsordners. Anderes Vorgehen, konkrete
Codex-Konfiguration oder eng begrenzte Git-Helfer prüfen; keine pauschale Shell-,
Git- oder Dateisystemfreigabe. Maßgeblich: [Worktree-Ablauf](../quality/worktrees.md).

**Akzeptanz:**
- Tatsächliche Metadatenpfade und erforderliche Operationen ermitteln; Entwickler-Checkout und dessen lokale `main`-Referenz bleiben geschützt.
- Ein bereits fachlich autorisierter Fetch-/Staging-Ablauf im eigenen Worktree benötigt in zwei frischen Sessions keine wiederholte technische Freigabe für dieselben zulässigen Operationen.
- Gegenproben im isolierten Testrepository: falscher Worktree, fremde Änderungen und nicht beauftragter Push/Reset werden nicht durch die Ausnahme ermöglicht; kein Force-Push.
- Manuelle Abnahme und ausdrückliche Commit-/Push-Aufträge bleiben unabhängige fachliche Schranken. Technische Zulassung ist keine Veröffentlichungsfreigabe.
- Konkrete Reichweite und lokal gemessene Änderung der Rückfragen nachweisen; weitere Codex-Konfigurationsmöglichkeiten erst anhand aktueller offizieller Quellen bestätigen.

## Wesentliche Primärquellen trotz fehlgeschlagenem NotebookLM-Websiteimport übernehmen

Die ACP-v1-Übersicht ließ sich weder als normale Dokumentationsseite noch über
die Markdown-Alternative importieren. Die Originaldateien des offiziellen
ACP-GitHub-Repositorys waren importierbar; eine zusätzliche v2-Migrationsquelle
war für die fachliche Abgrenzung sinnvoll. Siehe
[Quellenauswahl in Spec 0091](../changes/implemented/0091-complete-extra-podcasts.md).

**Umfang:** einen kontrollierten Import-Fallback im vorhandenen Podcast-Ablauf
bereitstellen. [Quellenregeln](../content/source-selection.md) gelten; der Wechsel
der technischen Darstellung darf die fachliche Quelle nicht durch eine eigene
Zusammenfassung oder Sekundärquelle ersetzen.

**Akzeptanz:**
- Ein fehlgeschlagener Websiteimport führt zu genau einem gezielt geprüften alternativen Original, nicht zu wiederholtem identischem Import oder Produktion mit einer Quellenlücke.
- Herkunft, Originaladresse und fachliche Gleichwertigkeit sind nachvollziehbar.
- Fachlicher Mehrwert: bei einem weiteren bestehenden Thema eine zusätzliche Primärquellen-Folge mit nachgewiesen vollständiger Auswahl kostenlos beauftragen, sofern möglich.
  - Auswahl durch Subagent. Bestände vorher abgleichen, keine bereits gestartete Folge erneut absenden;
  - Bestätigten Start lokal nachweisen und danach ohne Warten übergeben.

## Technische Freigaben für notwendige Netzwerkzugriffe gezielt vermeiden

Klären, wie Rückfragen für erforderliche Modelldownloads und Registry-Abfragen wie
das Pflicht-Audit durch Vorbereitung, lokale Caches, klarere Vorgaben, spezifische
Codex-Ausnahmen oder begrenzte Helper reduziert werden können. Der App-Start
scheiterte zunächst am gesperrten Modelldownload und gelang mit technischer Freigabe.
Nicht sämtliche Netzwerkzugriffe pauschal erlauben.

**Akzeptanz:**
- Benötigte Ziele, Zwecke und Datenflüsse konkret inventarisieren; Download, Registry-Prüfung und Übertragung lokaler Daten voneinander unterscheiden.
- Ein kalter Asset-Start und ein erforderliches Audit gelingen in zwei frischen Sessions ohne wiederholte technische Nachfrage für dieselbe zuvor konkret zugelassene Operation; Cache-Nutzung spart erneute Downloads.
- Nicht zugelassene Ziele und Uploads lokaler Daten bleiben blockiert oder rückfragepflichtig. Integritäts-/Versionsprüfung der Artefakte bleibt erhalten.
- Keine Konten, kostenpflichtigen APIs oder Upgrades aktivieren; keine externe Auswertung persönlicher Zustände oder Fehlerprotokolle.
- Tatsächliche Möglichkeiten der Codex-Konfiguration anhand offizieller Quellen prüfen. Wenn eine Ausnahme nicht fein genug begrenzbar ist, einen engeren Ablauf erproben statt umfassender freizugeben; Vorher-/Nachher-Nachweis lokal halten.

## Chrome-Warnung zum Automatisierungsflag einordnen und Startweg bereinigen

Beim Browserstart erschien eine Warnung zu
`--disable-blink-features=AutomationControlled`. Ein dadurch verursachter
Funktionsfehler wurde nicht nachgewiesen. Herkunft und Zweck des Flags im
tatsächlich verwendeten Startweg prüfen; weder die Warnung ignorieren noch ihr
ohne Beleg die NotebookLM-Varianten zuschreiben.

**Akzeptanz:**
- Startkomponente und wirksame Argumente nachvollziehbar ermitteln; tatsächliche Wirkung/Unterstützung anhand aktueller offizieller Quellen prüfen und Unsicherheit benennen.
- Einen unterstützten, möglichst warnungsfreien Startweg mit den benötigten Browserfunktionen erproben; keine pauschale Entfernung von Schutzfunktionen oder beliebige neue Flags.
- Vergleich vor/nach der Änderung zeigt erfolgreichen NotebookLM-/App-Ablauf und unveränderte Isolation der Profile; ein sichtbares Warnungsbanner ist kein Nachweis einer erfolgreichen Reparatur.
- Falls das Flag vom verwendeten Werkzeug nicht unterstützt konfigurierbar ist, die Grenze und einen geprüften alternativen Weg dokumentieren. Kein stilles Ändern globaler Browser- oder Fremdtoolkonfiguration.

## Story-Auftrag und Übergabe für neue Sessions eindeutig machen

Die Kurzbezeichnung „Zusatzfolgen hinzufügen“ war gegenüber „beauftragen“ und
„fertige Folgen integrieren“ mehrdeutig. Der Auftrag wurde später ausdrücklich
erweitert; eine erledigte Integrations-Folgestory stand trotzdem noch im Backlog.
Einen knappen Ablauf schaffen, der Storyidentität, Umfang und erledigte Folgearbeit
für eine neue Session verständlich macht. Das übrige Backlog nicht nebenbei verfeinern.

**Akzeptanz:**
- Eine neue Session kann anhand der dauerhaften Unterlagen eindeutig feststellen, welche erste Story gemeint ist, welche Arbeit abgeschlossen ist und welche Restarbeit tatsächlich besteht.
- Repräsentative Fälle für Beauftragung, nur Download/Integration und ausdrückliche Umfangserweiterung liefern unterschiedliche klare Arbeitsaufträge; bei entscheidender Mehrdeutigkeit bleibt eine gezielte Rückfrage erlaubt.
- Eine abgeschlossene Folgestory wird bei erweiterter Umsetzung nachvollziehbar aus dem Backlog entfernt; offene Aufgaben werden nicht versehentlich gelöscht oder als erledigt markiert.
- Bestehende aktive Arbeit, Worktree-Zuordnung und Freigabeschranken bleiben erhalten. Keine neue Aktivierung oder Implementation allein aufgrund einer Namensähnlichkeit.
- Lösung mit einem unabhängigen Übergabe-/Dokumentencheck prüfen; keine privaten Chatprotokolle oder Sessiondaten in Git übernehmen.

## Prüfzeitpunkte für redaktionelle Abschlusskorrekturen und Vertikaländerungen klären

Die bisherige Backlog-Idee „Zunächst nur Tests der jeweiligen Vertikale laufen
lassen?“ hier mit konkretem Anlass fortführen: Eine späte reine Ankerkorrektur
erforderte nach den geltenden Regeln erneut die vollständige Pflichtsuite,
Modelltests und E2E. Frühe gezielte Prüfungen, redaktionelle Abnahme und gültige
Abschlussnachweise sinnvoll aufeinander abstimmen. Bestehende Vorgaben nicht
stillschweigend lockern.

**Akzeptanz:**
- Eine nachvollziehbare Prüfmatrix unterscheidet Dokumentation, reine Nachweis-/Archivänderung, Alltagsanker-/Suchtextänderung und Produktlogik; Abhängigkeiten und Gültigkeit früherer grüner Nachweise sind ausdrücklich berücksichtigt.
- An konkreten Beispielen zeigen, wann zunächst Vertikaltests genügen, wann Such-/Modellprüfungen betroffen sind und welche vollständigen Gates vor Commit erforderlich bleiben.
- Einen Ablauf für frühe redaktionelle Rückmeldung erproben, der vermeidbare Wiederholungen reduziert; eine späte Änderung darf dennoch keinen ungültigen Nachweis als aktuell erscheinen lassen.
- Unveränderte Prüfungen werden nicht ohne Grund wiederholt; relevante Änderungen, Fehler und unklarer Stand lösen die begründeten Prüfungen weiterhin aus.
- Erforderliche Regeländerungen zuerst mit dem Entwickler entscheiden und ausdrücklich dokumentieren. Keine Tests streichen, Sicherheitsgates umgehen oder manuelle Abnahme durch Automation ersetzen.


## Ausstehende NotebookLM-Podcasts aus den Primärquellen erzeugen
- Ausstehende NotebookLM-Podcasts aus den Primärquellen erzeugen

## End-to-End-Tests bleiben manchmal mit Time-out hängen
End-to-End-Tests bleiben manchmal mit Time-out hängen. Welche genau? Lässt sich das Problem lösen? Oder lassen sich die "stabilen"
End-to-End-Tests als eigener Run starten und die "instabilen" separat, so dass Laufzeit gespart wird, falls die instabilen hängenbleiben.

Die Zeit durch hängende oder doppelt ausgeführte End-to-End-Tests soll reduziert werden.
An den generellen Testregeln soll sich nichts ändern.
Es sollen möglichst wenige Freigaben vom Benutzer erforderlich sein (möglichst alles in Sandbox erlaubt).
Wenn sich eine andere (stabilere) Technologie anbietet, mit dem Entwickler diskutieren!

## Modellartefakte einmal herunterladen und über Worktrees hinweg lokal wiederverwenden

Die für die lokale KI-Suche benötigten Modell- und Tokenizer-Artefakte werden
rechnerweit für denselben Benutzer außerhalb von Git und der Worktrees gecacht,
beispielsweise unter `%LOCALAPPDATA%\Lernluchs\model-cache`. Neue Worktrees und
parallele Entwicklung verwenden vorhandene, geprüfte Artefakte wieder, statt sie
erneut herunterzuladen. Fehlen sie auf einem anderen Rechner oder nach einer
Modelländerung, lädt die Vorbereitung sie automatisch herunter.

- Identität durch die gepinnten SHA-256-Prüfsummen; vorhandene Dateien vor Nutzung
  prüfen. Versionen dürfen nebeneinander bestehen. Beschädigte oder unvollständige
  Dateien gelten nicht als Cachetreffer.
- Parallele Erststarts koordinieren denselben Download mit einer pro Artefakt
  wirksamen Sperre. Wartende Prozesse verwenden danach das geprüfte Ergebnis.
  Download in eine temporäre Datei, Prüfung und erst dann atomare Veröffentlichung;
  Abbruch und sichere Wiederaufnahme ohne beschädigten gemeinsamen Cache abdecken.
- Modell und Tokenizer aus dem Cache in den jeweiligen Worktree kopieren. Keine
  gemeinsam beschreibbaren Laufzeitdateien, Symlinks oder gekoppelten `node_modules`.
  ONNX-Runtime-Dateien stammen weiterhin aus der jeweiligen Installation.
- Den Suchindex pro Worktree aus dessen Inhalten und Implementierungsstand erzeugen;
  unterschiedliche Story-Stände dürfen ihre Indizes nicht gegenseitig überschreiben.
- Bestehende geeignete lokale Artefakte nach Prüfsummenprüfung zur Erstbefüllung
  nutzen können. Mit vollständigem Cache muss die Vorbereitung offline funktionieren.
- Wiederkehrende manuelle Freigaben vermeiden: im Einrichtungsablauf eine enge,
  dauerhafte Schreibberechtigung für den Cache und die nötigen Download-Berechtigungen
  vorsehen, einschließlich tatsächlich benötigter Weiterleitungsziele. Die wirksame
  Codex-/Windows-Sandbox-Konfiguration prüfen und dokumentieren. Keine globalen
  Vollzugriffe; `approval_policy = "never"` allein ermöglicht keinen blockierten
  Download. Extern erzwungene Einschränkungen verständlich melden.
- Keine persönlichen Lernstände, Suchtexte oder Fehlermeldungen im Cache oder in Git.
  Keine neue Abhängigkeit ohne begründete Freigabe.

Abnahme: erster Start mit leerem Cache lädt jedes Artefakt einmal; weiterer Worktree
und Offline-Start laden nichts nach. Zwei parallele Starts teilen den Download,
behalten getrennte Indizes und liefern gültige Dateien. Beschädigung und Abbruch
führen zu sicherer Wiederherstellung; neue Modellrevisionen verwenden die richtigen
Prüfsummen. Einrichtung auf einem frischen Rechner und anschließende Läufe ohne
wiederkehrende manuelle Freigaben nachweisen. RED → GREEN, genau ein fokussiertes
Subagentenreview und grüne Pflichtsuite.

## Spracheingabe für Codex probieren
Spracheingabe für Codex probieren
- Verlässlichkeit, Tokenverbrauch
- Separates Tool ("Whisper")?

## Prüfen, dass Hooks auch ohne Einträge im .codex-USER-Verzeichnis funktionieren
Prüfen, dass Hooks auch ohne Einträge im .codex-USER-Verzeichnis funktionieren

## Content Lists zu Beginn aller Guideline-Dateien?
List of Contents am Beginn aller Guideline-Dateien?
- Oder nur bei solchen, die (absehbar) eine bestimmte Größe überschreiten (werden)?
- Vorher abschätzen: Spart Tokens?
- NICHT beim Story-Backlog! (Soll leicht manuell pflegbar bleiben)

## Risiken bei Verwendung von nmp möglichst auf 0 reduzieren
Verwendung von nmp prüfen, ggf. regulieren
Welche Risiken bestehen? Wie können wir effizient arbeiten und trotzdem den Risiken begegnen?

## Redaktionelle Metadaten ausdünnen
Status in den redaktionellen Metadaten eines jeden Themas entfernen - auch aus der Anwendung insgesamt.
- Oder wird der Status aktuell fachlich verwendet?

"Wiedervorlage" intern erhalten - aber aus der Themen-Detailanzeige entfernen.

Anzeige von veröffentlicht und fachlich geprüft ändern: "September 2026".

Der Entwickler hat außerdem alle Podcast-Links am 11.10.2026 geprüft (manuell - NICHT erneut prüfen!) - setze das Prüfdatum (checkedAt) auf diesen Tag (wenn es nicht schon auf später steht).

## NF: Akteure klar benennen

Statt User oder Benutzer oder Nutzer wollen wir zukünftig differenzieren:

- Der Lernende: Der Nutzer der installierten Anwendung
- Der Entwickler: Der menschliche User, der die Entwicklung dieser Anwendung steuert
- Die KI: Das LLM, hier in der Regel Codex, die große Teile der Entwicklung durchführt

Bezeichnungen überall IN DER DOKUMENTATION umbenennen. Auch ins glossar eintragen, auch mit englischen Übersetzungen.
- NICHT in der Oberfläche umbenennen!
- NICHTS in den bereits umgesetzten Stories umbenennen!

## OWASP Dependency Check einbinden

OWASP Dependency Check einbinden?
- Bringt uns das was? Oder haben wir schon etwas, das das Problem löst?

- Immer? Nach jeder Änderung von... was? Am Ende vor dem Commit? Vor jedem install...?

Keine Abhängigkeiten ins Netz hochladen!!

## Prozess schärfen, ggf. vereinfachen
Prozess schärfen, ggf. vereinfachen
- Entwickeln immer in dem Workspace, der für die Session gewählt wurde?
- Vorher immer den aktuellen Stand holen?
- Immer in einem separaten Branch entwickeln?
- Nach dem manuellen Test (also am Ende) den Branch auf origin/main rebasen / mergen?
- Am Ende automatisch nach origin/main pushen?
  - Noch einmal Tests laufen lassen, falls rebaset oder speziell gemergt wurde?
  - Sicherstellen, dass auch bei mehreren parellel laufenden Sessions der Push nichts überschreibt?
- Workspace des Entwicklers immer unangetastet lassen?

## Visuelle Gestaltung über Vertikalen vereinheitlichen
Nach visueller Bestandsaufnahme gemeinsame Farben, Schriftrollen,
Überschriften-Zeilenhöhen, Fokusmarkierungen und wiederkehrende Bedienelemente
vereinheitlichen. Aufgabenbezogene Layouts und Abstände bewusst erhalten.
Zentrale Gestaltungsvorgaben mit lokalen Komponentenstilen verwenden.
Mindestens Themen, Hilfe, Impressum und Lernchecks prüfen; Umfang vor Aktivierung
abstimmen und die Grenze von zwei Vertikalen je Commit einhalten.

## Teach Skill von Matt Pocock einbinden und nutzen
Teach Skill von Matt Pocock einbinden und nutzen

## Vor dem Refinement: Explore-Phase
Vor dem Refinement: Explore-Phase? (In separatem Agenten, um im Tokens zu sparen und Context Rot im Hauptagenten zu vermeiden?)
- Die Explore Phase soll liefern, wie es gerade ist. (Sofern überhaupt nötig.)
- Die Ermittlung von Vorschlägen und der Blick auf die Projektvorgaben liegt beim Hauptagenten.

Abwägung: Um wieviel erhöht sich der Gesamtaufwand?
- Wenn der Subagent alle Projektvorgaben erneut lesen muss - oder wenn der Hauptagent ohnehin alles lesen muss - dann wäre das eher eine Verschlechterung?

## Generell Subagenten für Kontextintensive Aufgaben einsetzen, wenn danach weitergearbeitet werden soll - oder für klar eingegrenzte Aufgaben, die Fokus brauchen
Generell Subagenten für Kontextintensive Aufgaben einsetzen, wenn danach weitergearbeitet werden soll - oder für klar eingegrenzte Aufgaben, die Fokus brauchen
- Zusätzlichen Context-Bedarf reduzieren.

## Regelmäßige Aktivitäten planen und zeitgesteuert auf Ausführung hinweisen

- Generell überlegen: Vielleicht eine Liste der regelmäßigen Aktivitäten machen, die einmal täglich geprüft und dann während der Entwicklung
  vorgeschlagen wird?
    - z.B.:
        - Auf Secrets prüfen (z.B. mit TruffleHog?!)
        - Links (Primärquellen und Sekundärquellen) auf Erreichbarkeit und Sicherheitsrisiken prüfen, ggf. ersetzen (Themen höchstens
          minimal anpassen; Fragen bleiben gleich)
        - Aktualisierung der Inhalte prüfen
        - Auf personenbezogene Daten prüfen und anbieten, sie zu entfernen oder zu anonymisieren

Vielleicht eine eigene Datei, die dann durchgegangen wird, wenn ein Kalenderdatum, DAS IN DER ZENTRALEN DOKU STEHT, erreicht oder
überschritten ist? (Dieses Kalenderdatum muss dann nach der Abarbeitung weitergesetzt werden.)

## NF: Regelmäßig nachfragen

Regelmäßig nachfragen:

- Können wir ein gecodetes kleines Tool gebrauchen, dass dir beim nächsten Mal bei Aufgabe X hilft?
- Würde uns ein eigener Skill helfen?
- Sollte man die Doku fürs nächste Mal anpassen, um Zeit / Tokens zu sparen?

## Nichtbestehen auf Wunsch lokal speichern

Hat der User einen Lerncheck zu Ende durchgeführunt und NICHT bestanden, erhält er beim Verlassen der Übersicht eine Rückfrage: "Thema auf
nicht bestanden zurücksetzen?"

- (NUR) wenn der User das bestätigt, wird das Bestehen dieses Themas lokal wieder gelöscht. Alle anderen Elemente des Lernstands bleiben
  erhalten!

Der Browser-E2E-Test deckt Nichtbestehen mit und ohne Löschen des Lernstands UND DEN ERHALT ANDERER, BEREITS BESTANDENER THEMEN ab.

Außerdem werden alle Begriffe im Glossar mit genau einem englischen Begriff ergänzt (sofern noch nicht vorhanden). Betroffene englische
Bezeichner werden innerhalb der beiden Vertikalen vereinheitlicht, ohne Fachlogik zu ändern.

Vertikalen: Lernchecks, Lernstand

## Sicherstellen, dass Architektur oder Bibliotheken nicht unbemerkt geändert werden

Sicherstellen, dass Architektur oder Bibliotheken nicht unbemerkt geändert werden. Möglicherweise gewisse Architekturen, Bibliotheken oder
Toolaufrufe verbieten?

## Bereits gestellte Fragen je Thema lokal merken

Die App merkt sich auf dem Gerät je Thema, welche Fragen bereits gestellt wurden. Neue Durchläufe bevorzugen ausschließlich noch nicht
gestellte Fragen, bis der Pool des Themas ausgeschöpft ist. Danach beginnt ein neuer Zyklus. Innerhalb eines Durchlaufs erscheint keine
Frage doppelt.

Die spätere Änderungs-Spec legt fest, wann eine abgebrochene Frage als gestellt gilt, wie ein Rest von weniger als fünf Fragen mit dem
nächsten Zyklus verbunden wird und wie veraltete Fragen-IDs nach Änderungen an Themen oder Fragenpools behandelt werden. Ohne gespeicherten Stand bleibt der
Fragenablauf nutzbar. Browser-E2E-Tests prüfen mehrere Durchläufe, Ausschöpfung, Neustart und Abbruch.

Vertikalen: Themen, Lernchecks

Dokumentation nach Umsetzung: Lokale Fragehistorie und Zyklusregel knapp in Produktstand und Architektur ergänzen.

## Themen auf einer Landkarte erkunden

Die sechs Grundlagenthemen erscheinen als frei navigierbare grafische Landkarte mit fachlichen Querverbindungen. Lernende können jedes Thema
ohne Sperre auswählen. Die vorhandene zugängliche Liste bleibt als Fallback nutzbar, auch wenn die Grafik ausfällt. Die Landkarte liest
Themen und bestätigten Lernstand nur über kleine öffentliche Verträge und delegiert Änderungen an die zuständige Vertikale.
Browser-E2E-Tests prüfen Auswahl, Querverbindung und Listenfallback.

Falls wir inzwischen den 01.12.2026 oder später haben, werden in dieser Story die Quellen der vorhandenen Themen zu `AGENTS.md`,
Research/Plan/Tasks und OpenSpec erneut fachlich geprüft und bei Bedarf aktualisiert. - Falls Datum noch nicht erreicht, dann diesen Auftrag
in die nächste Story verschieben.

Vertikalen: Themen, Landkarte

Dokumentation nach Umsetzung: Landkarte, Fallback und Vertikalgrenzen knapp in Produktstand und Architektur ergänzen.

## App installieren und Kernabläufe offline nutzen

Nach dem ersten erfolgreichen Laden ist die öffentliche GitHub-Pages-App installierbar und zeigt offline Landkarte, Liste, Themen,
Lernchecks und bereits bestätigten Fortschritt. Der versionierte Service-Worker-Cache hält App und Themen einschließlich Fragen je Build
zusammen; Updates mischen keine Build-Stände und überschreiben keinen lokalen Fortschritt. Der öffentliche Build enthält nur App und
Themen, keine persönlichen Daten oder extern nachgeladenen Laufzeitressourcen. Externe Quellen können offline als nicht verfügbar
erscheinen und öffnen sich nur nach bewusster Aktion. Browser- und PWA-Prüfungen decken Erstladen, Offline-Nutzung und kontrollierte Updates
ab. Die neuen PWA-/Offline-Gates werden nach grünem Nachweis in der Qualitätsstrategie dokumentiert.

Vertikale: PWA/Zuverlässigkeit

Dokumentation nach Umsetzung: Installation, Offline-Grenzen, Cache-Strategie und tatsächlich grüne Prüfungen knapp in Produktstand,
Architektur und Qualitätsstrategie ergänzen.

## Kernabläufe und Release auf Zielbrowsern abnehmen

Die vollständige Pflichtsuite ist grün: Lint, Typen, Inhalts- und Schema-Validierung, bekannte Schwachstellen und unzulässige Lizenzen, Produktionsbuild sowie PWA-/Offline-Prüfung. Insbesondere werden
Querverbindungen, Themen und Metadaten, Bestehen und Nichtbestehen mit anderem Fragensatz, bestätigter Fortschritt über Reload,
Offline-Nutzung geprüft. Der GitHub-Pages-Release durchläuft dieselben Pflichtprüfungen; ein fehlendes oder fehlschlagendes Gate verhindert die Veröffentlichung.
GitHub Dependency Review und Dependabot ergänzen die Abhängigkeitsprüfung; Updates werden getrennt getestet und bewusst freigegeben.

Installation und Kernabläufe werden zusätzlich auf Samsung Internet/Android, Chrome und Firefox unter Windows 11 sowie Safari auf einem
aktuellen iPhone geprüft. Browser, Version, Ablauf und Ergebnis werden in der Änderungs-Spec beziehungsweise dem Release-Nachweis
dokumentiert. Die bereits eingerichtete GitHub-Pages-Bereitstellung wird mit der installierbaren Version erneut geprüft. Nach grünem
Nachweis beschreibt die Qualitätsstrategie die tatsächlich eingerichteten Gates und Geräteprüfungen.

Dokumentation nach Umsetzung: Unterstützte Browser, nachgewiesene Abläufe und Release-Gates knapp in Produktstand und Qualitätsstrategie
ergänzen.

## Aktualisierte und ersetzte Themen nachvollziehen

Lernende erkennen bei einem geänderten oder ersetzten Thema das geänderte fachliche Prüfdatum.

Vertikale: Themen

## Persönliche Hinweise zu Themen festhalten

Lernende können zu einem Thema eine lokale Notiz oder einen Fehler- und Aktualitätshinweis festhalten und später wiederfinden. Hinweise
enthalten Themen-ID, Datum und kurze Begründung; sie bleiben ohne bewussten Export auf dem Gerät und gelangen nicht nach Git. Browser-Tests
prüfen Speichern, Wiederfinden und Trennung von den öffentlichen Themen.

Vertikalen: Themen, Lernstand

Dokumentation nach Umsetzung: Lokale Hinweise und ihren Datenfluss knapp in Produktstand, Architektur und redaktioneller Richtlinie
ergänzen.

## Lernziele aus dem eigenen Fortschritt setzen

Lernende können für ein Thema ein persönliches Ziel setzen, ändern und abschließen. Das Ziel zeigt den bestätigten Fortschritt, ohne ihn zu
ersetzen, und bleibt nach Reload erhalten. Browser-Tests prüfen diese Abläufe.

Vertikalen: Lernstand, Lernziele

Dokumentation nach Umsetzung: Lernziele und ihre Beziehung zum Fortschritt knapp in Produktstand und Architektur ergänzen.

## Termine für Lernziele planen

Lernende können einem Ziel einen lokalen Termin geben, ändern oder entfernen und fällige Ziele in der App erkennen. Termine werden nicht
öffentlich übertragen. Browser-Tests prüfen Fälligkeit und Änderungen.

Vertikale: Lernziele

Dokumentation nach Umsetzung: Terminverhalten knapp in Produktstand und Architektur ergänzen.

## Erinnerungen für fällige Lernziele einstellen

Lernende können für ein Ziel eine Erinnerung ein- und ausschalten. Fällige Erinnerungen erscheinen beim Öffnen der App, ohne Zeitdruck oder
Streaks. Browser-Tests prüfen Anzeige und Abschalten.

Vertikale: Lernziele

Dokumentation nach Umsetzung: Erinnerungsregeln knapp in Produktstand und Architektur ergänzen.

## Mutation Testing einführen?

Mutation Testing einführen?

## Benachrichtigungen für Erinnerungen erlauben

Lernende können Benachrichtigungen für bestehende Erinnerungen ausdrücklich aktivieren und wieder deaktivieren. Ohne Berechtigung bleiben
Erinnerungen in der App sichtbar. Die Änderungs-Spec klärt Browserunterstützung und den gewählten Mechanismus; Tests prüfen Zustimmung und
Fallback.

Vertikalen: Lernziele, PWA/Zuverlässigkeit

Dokumentation nach Umsetzung: Berechtigungen, unterstützte Browser und Fallback knapp in Produktstand, Architektur und Qualitätsstrategie
ergänzen.

## Persönliche Daten exportieren und wiederherstellen

Lernende können Fortschritt, Ziele und Hinweise bewusst als Datei exportieren und auf einem Gerät wieder importieren. Vor dem Import sehen
sie, welche Daten ersetzt oder zusammengeführt würden, und bestätigen die Aktion. Ungültige Dateien verändern keine vorhandenen Daten.
Browser-Tests prüfen Export, Vorschau, Import und Fehlerfall.

Vertikalen: Lernstand, PWA/Zuverlässigkeit

Dokumentation nach Umsetzung: Exportformat, Importregeln und Datenschutz knapp in Produktstand und Architektur ergänzen.

## Persönlichen Zustand ohne Login zwischen Geräten synchronisieren

Lernende können ihren bestätigten persönlichen Zustand bewusst zwischen Geräten abgleichen, ohne Login oder serverseitige
Benutzerverwaltung. Die Änderungs-Spec prüft vor der Implementierung eine sichere, praktikable Lösung und legt Zustimmung,
Konfliktbehandlung, Löschung und Ausfallverhalten fest. Die bestehende lokale Nutzung bleibt unabhängig von einer Verbindung möglich.
Browser-Tests prüfen Abgleich, Konflikt und Offline-Fallback.

Vertikalen: Lernstand, PWA/Zuverlässigkeit

Dokumentation nach Umsetzung: Tatsächlichen Datenfluss, Grenzen und Sicherheitsentscheidung knapp in Produktstand und Architektur ergänzen.

## Das Ergebnis eines Themas vor dem Einstieg erkennen

Lernende sehen beim Öffnen eines Themas, welche konkrete Entscheidung oder
Tätigkeit sie danach besser beherrschen, und wählen passend zu ihrer Arbeit.

**Randbedingungen.** Lernziel und Alltagsanker ergänzen sich. Das Lernziel
benennt das Ergebnis, der Alltagsanker die Ausgangssituation.

**Architektur.** Themen besitzt das öffentliche Lernziel und seine Anzeige.
Bestehende Themen bleiben auch ohne nachgepflegtes Lernziel lesbar.

## Bei einer konkreten Aufgabe gezielt zwischen Treffern wählen

Lernende grenzen eine ergebnislose oder zu breite Suche ein und finden einen
passenden Einstieg, etwa für die Abnahme einer KI-unterstützten Änderung.

**Randbedingungen.** Die Hilfe berücksichtigt aktive Filter und bietet bei
unabhängig geprüften Beispielsuchen nachvollziehbare nächste Schritte.

**Architektur.** Themen leitet die Hinweise aus lokalem Filterzustand ab.
Suchtexte bleiben flüchtig, und das Modell liefert weiterhin Themenfilter.

## Aus einem Lernpfad direkt in die nächste Lerneinheit starten

Lernende sehen bei einem gewählten Lernpfad den nächsten sinnvollen Einstieg
und können ihn öffnen, ohne die Themenfolge selbst rekonstruieren zu müssen.

**Randbedingungen.** Die Empfehlung nutzt die kuratierte Reihenfolge und den
Status „Gelernt“. Ein Thema kann übersprungen werden, und ein vollständig
gelernter Pfad bietet einen verständlichen Abschluss.

**Architektur.** Themen bestimmt die Empfehlung aus der Pfadfolge und
übergebenen Themen-IDs. Lernstand bleibt Eigentümer des gespeicherten Status.

## Bei einer Lerncheck-Erklärung direkt zum passenden Beleg springen

Lernende gelangen von einer Erklärung möglichst direkt zur belegenden Passage
und können nachvollziehen, weshalb eine Antwort zutrifft oder fehlgeht.

**Randbedingungen.** Redaktionell geprüfte Abschnitte oder Audiozeitpunkte
werden angezeigt, wenn sie stabil referenzierbar sind. Andernfalls bleibt die
Quellenseite mit einem verständlichen Fundstellenhinweis erreichbar.

**Architektur.** Lernchecks besitzt die Fundstellen der Erklärungen und
verwendet den bestehenden Vertrag für Themenquellen.

## Neue und fachlich geänderte Themen als Kurzüberblick lesen

Lernende überblicken seit einem gewählten Zeitraum, was fachlich hinzugekommen
ist und welche Änderungen ihre Arbeit betreffen.

**Randbedingungen.** Baut auf [Aktualisierte und ersetzte Themen nachvollziehen](#aktualisierte-und-ersetzte-themen-nachvollziehen)
auf. Jede gezeigte Änderung hat eine kurze redaktionelle Einordnung und führt
zum Thema. Eine erneute Prüfung ohne fachliche Änderung löst keinen Eintrag aus.

**Architektur.** Themen leitet den Überblick aus öffentlichen
Änderungsinformationen ab. Die Auswahl des Zeitraums ist flüchtig.

## Für ein freies Zeitfenster eine passende Lerneinheit finden

Lernende wählen ein Zeitbudget und finden einen klar abgegrenzten Einstieg,
den sie lesen oder hören können, etwa fünf Minuten vor dem nächsten Termin.

**Randbedingungen.** Das Ergebnis nennt Dauer und Medium je Angebot und macht sichtbar, wenn
nichts in die gewählte Zeit passt.

**Architektur.** Themen kombiniert Dauer und Medium mit den bestehenden
Filtern. Das Zeitbudget bleibt flüchtig.

## Einen begonnenen Podcast an der letzten Stelle fortsetzen

Lernende hören eine unterbrochene Folge nach einem Reload oder späteren
App-Start an ihrer letzten Position weiter.

**Randbedingungen.** Gilt für mitgelieferte Folgen. Lernende starten die
Wiedergabe selbst und können jederzeit zum Anfang springen.

**Architektur.** Audioplayer besitzt die lokale Hörposition je stabiler
Folgenidentität. Eine neue Fassung darf keinen unpassenden alten Zeitwert
übernehmen. Die Quellenmarkierung bleibt eigenständig.

## Aus dem Podcast zum behandelten Abschnitt springen

Lernende springen zu einem fachlichen Kapitel einer mitgelieferten Folge und
können gezielt eine Erklärung anhören oder wiederholen.

**Randbedingungen.** Einstieg mit einer Folge, deren Redaktion die
Kapitelbezeichnungen und Zeitmarken am tatsächlich ausgelieferten Audio prüft.
Die Kapitel sind auch per Tastatur bedienbar.

**Architektur.** Themen besitzt die öffentlichen Kapitelangaben. Audioplayer
übernimmt die Wiedergabeposition über einen kleinen öffentlichen Vertrag.

## Die Kernaussage einer Folge im Transkript nachschlagen

Lernende finden Fachbegriffe, Codebezeichner und Kernaussagen einer Folge als
lesbaren Text und können sich beim Hören abschnittsweise orientieren.

**Randbedingungen.** Einstieg mit einer redaktionell geprüften Abschrift zu
einer ausgelieferten Folge. Fachbegriffe und Referenzen sind am Audio geprüft.

**Architektur.** Themen liefert das Transkript als statischen Inhalt zur
passenden Audiofassung aus. Die Anzeige setzt keinen Player voraus.

## Den nächsten Praxisschritt nach einem Thema ausprobieren

Lernende wenden eine Methode an einem überschaubaren Beispiel an, etwa indem
sie für eine KI-unterstützte Änderung überprüfbare Abnahmekriterien formulieren.

**Randbedingungen.** Eine erste Aufgabe enthält Ausgangssituation, erwartetes
Ergebnis und Kriterien zur eigenen Prüfung. Sie funktioniert mit einem
bereitgestellten Beispiel ohne Zugang zu einem KI-Dienst.

**Architektur.** Themen besitzt die öffentliche Aufgabe. Arbeitsergebnisse
verbleiben bei den Lernenden. Der Status „Gelernt“ bleibt an den Lerncheck gebunden.

## Eine Entscheidung mit einem ausgearbeiteten Beispiel vergleichen

Lernende vergleichen nach einer eigenen Entscheidung zwei plausible
Lösungswege und erkennen, wann welcher Weg im Projekt passt.

**Randbedingungen.** Baut auf [Den nächsten Praxisschritt nach einem Thema ausprobieren](#den-nächsten-praxisschritt-nach-einem-thema-ausprobieren)
auf. Die Beispiele erläutern Voraussetzungen und Folgen am selben Fall.
Lernende können den Vergleich selbst aufdecken.

**Architektur.** Themen besitzt Beispiele und Kriterien. Die Ansicht braucht
weder Eingabespeicherung noch KI-Bewertung.

## Leicht verwechselbare Methoden anhand einer Arbeitssituation unterscheiden

Lernende vergleichen ähnliche Methoden an einer Entscheidung aus ihrem Alltag
und erkennen, welche Vorgehensweise zu ihrem Problem passt.

**Randbedingungen.** Der erste Vergleich nennt Gemeinsamkeiten, entscheidende
Unterschiede und Grenzen und verweist auf die zugehörigen Themen und Belege.

**Architektur.** Themen pflegt den redaktionellen Vergleich über stabile
Themen-IDs und leitet die Auswahl aus den öffentlichen Inhalten ab.

## Vor einem anspruchsvollen Thema fehlende Grundlagen erkennen

Lernende sehen vor dem Einstieg, welches Vorwissen ihnen beim Verständnis hilft,
und gelangen mit einem Schritt zur passenden Grundlage.

**Randbedingungen.** Empfohlenes Vorwissen wird begründet und bleibt optional.
Beziehungen spiegeln fachliche Voraussetzungen wider, auch über Lernpfade hinweg.

**Architektur.** Themen besitzt und validiert die Referenzen. Ziele müssen
existieren, und die fachlichen Voraussetzungen dürfen keine Zyklen bilden.

## Eine Methode zum Einsatz im eigenen Projekt mitnehmen

Lernende kopieren eine kurze, quellengebundene Checkliste zu einer Methode und
können sie beim nächsten Review oder bei einer Planung direkt verwenden.

**Randbedingungen.** Die erste Checkliste benennt konkrete Prüfschritte,
Geltungsbereich und Fundstelle. Kopieren ist eine bewusste Aktion.

**Architektur.** Themen besitzt die Checkliste und ihre Quellenbezüge. Die
App speichert keine Kopie des Zwischenablageinhalts.

## Einen fälligen Technikstand vor der Anwendung einordnen

Lernende erkennen bei einer zeitabhängigen Empfehlung, worauf sich die
fachliche Prüfung bezog und wo sie eine neuere Aussage selbst überprüfen können.

**Randbedingungen.** Redaktionell eingeordnete Versions- oder Geltungsbereiche
und Primärquellen sind bei den betroffenen Aussagen sichtbar. Eine fällige
Prüfung wird als solche gekennzeichnet.

**Architektur.** Themen besitzt Prüfdatum und Geltungsbereich in strukturierten
öffentlichen Metadaten. Die App fragt externe Quellen beim Anzeigen nicht ab.

## Nach einem Lerncheck gezielt die eigene Verständnislücke schließen

Lernende öffnen nach einer falschen Antwort gezielt den passenden
Themenabschnitt und können ihr Verständnis im nächsten Durchlauf prüfen.

**Randbedingungen.** Der Hinweis ergibt sich aus den konkreten Antworten des
abgeschlossenen Durchlaufs und führt zu einem redaktionell geprüften Abschnitt.

**Architektur.** Lernchecks leitet den Hinweis aus dem flüchtigen Ergebnis ab.
Themen besitzt die Einstiegspunkte. App verbindet beide über stabile Referenzen.

## Ein hilfreiches Thema für den nächsten Arbeitstag vormerken

Lernende merken ein Thema direkt beim Lesen vor und finden es später in einer
lokalen Merkliste wieder, etwa zur Vorbereitung auf ein Review.

**Randbedingungen.** Themen lassen sich hinzufügen und entfernen. Die Liste
bleibt nach einem Reload erhalten und funktioniert für jeden Lernstand.

**Architektur.** Lernstand besitzt die lokale Merkliste nach Themen-ID. Themen
stellt die Aktionen und die Anzeige über Props bereit.

## Eine gehörte Folge mit einem kurzen Lerncheck abschließen

Lernende öffnen nach dem Hören direkt den passenden Lerncheck und prüfen, ob sie
die im Podcast behandelten Konzepte verstanden haben.

**Randbedingungen.** Die Aktion erscheint nur für Folgen mit redaktionell
bestätigter Abdeckung durch einen vorhandenen Lerncheck. Lernende starten den
Check bewusst.

**Architektur.** Themen pflegt die öffentliche Zuordnung zur Themen-ID.
Verfügbarkeit und Bewertung verbleiben bei Lernchecks. App verbindet die Aktion
mit dem vorhandenen Einstieg.

## Einen kompakten Aktualitätsüberblick anhören

Lernende hören in einer kurzen Folge, welche fachlichen Änderungen seit der
letzten Ausgabe wichtig sind und bei welchen Themen sich Vertiefung lohnt.

**Randbedingungen.** Baut auf [Neue und fachlich geänderte Themen als Kurzüberblick lesen](#neue-und-fachlich-geänderte-themen-als-kurzüberblick-lesen)
auf. Die erste Ausgabe deckt einen angegebenen Zeitraum ab und verlinkt auf
nachlesbare Änderungen, Themen und Belege.

**Architektur.** Themen liefert Ausgabe und Zuordnungen als versionierte
öffentliche Inhalte. Audioplayer nutzt den vorhandenen Wiedergabevertrag.

## Mit einem kurzen Einstieg passende Lernpfade finden

Lernende wählen anhand ihrer aktuellen Aufgabe und ihres Vorwissens einen
passenden Lernpfad und erhalten einen nachvollziehbaren ersten Schritt.

**Randbedingungen.** Wenige freiwillige Auswahlen genügen, und die Empfehlung
nennt ihren Grund. Lernende können weiter frei in Themen und Pfaden navigieren.

**Architektur.** Themen besitzt die redaktionelle Zuordnung von Auswahl und
Pfad. Die Angaben sind flüchtig, und die Auswertung läuft lokal.

## Gelerntes nach einer Pause gezielt auffrischen

Lernende sehen nach längerer Pause eine kurze Auswahl bereits gelernter Themen
zur Wiederholung und können direkt einen Lerncheck öffnen.

**Randbedingungen.** Die Empfehlung erklärt ihr Auswahlkriterium. Bestehende
Einträge ohne Datum behalten „Gelernt“ und werden nicht als fällig dargestellt.

**Architektur.** Lernstand besitzt die lokalen Bestätigungszeitpunkte und
Wiederholungsregel. Themen erhält eine schmale Ergebnisliste für die Anzeige.

## Mitgelieferte Folgen bewusst für unterwegs bereithalten

Lernende wählen Folgen für eine Fahrt aus und sehen vorab, welche bereits
vollständig heruntergeladen und ohne Verbindung abspielbar sind.

**Randbedingungen.** Baut auf [App installieren und Kernabläufe offline nutzen](#app-installieren-und-kernabläufe-offline-nutzen)
auf. Auswahl, Speicherbedarf, Abbruch, erneuter Versuch und Entfernen sind
sichtbar. Nur vollständig verfügbare Dateien werden als offline abspielbar angezeigt.

**Architektur.** Die Offline-Funktion verwaltet den versionierten Mediencache.
Audioplayer spielt die bereitgestellte Fassung über seinen öffentlichen Vertrag.

## Einen vollständigen Entwicklungsfall als Lernprojekt durchspielen

Lernende führen an einem Beispiel eine KI-unterstützte Änderung vom Auftrag bis
zur Abnahme durch und verbinden die Methoden aus den einzelnen Themen.

**Randbedingungen.** Der erste Fall enthält Ausgangslage, Arbeitsmaterial,
Zwischenentscheidungen und prüfbare Abnahmekriterien. Er ist mit
bereitgestellten KI-Beispielausgaben ohne externes Konto durchführbar.

**Architektur.** Themen besitzt den statischen Fall und stabile
Themenreferenzen. Die Arbeit am Fall bleibt bei den Lernenden.
