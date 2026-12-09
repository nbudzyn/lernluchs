import type { Chapter } from "./contracts";
import { goal, chapterArc } from "./chapterArc";

export const warehouseOperationArcs: readonly Chapter[][] = [
  chapterArc(
    "warehouse-scanner",
    [
      {
        title: "Der Scanner piept. Die Zeile bleibt leer.",
        text: "Cem hebt im Wareneingang den Scanner. Ein Piepton, dann noch einer. Auf dem Bildschirm fehlen beide Kartons. Neben ihm steht die Palette mit zwölf Packstücken; im Empfang stehen zehn. Du hältst die Testauswertung des Lagerassistenten daneben. Ihre guten Durchschnittswerte erklären diesen Widerspruch nicht.",
      },
      {
        title: "Jana wartet auf den letzten Karton.",
        text: "Jana braucht einen der fehlenden Kartons für einen Auftrag. Cem zeigt ihn ihr auf der Palette. Mira hält die Entnahme zurück, bis Empfang und Zuordnung geklärt sind. Du sicherst die Testeingaben und die angezeigten Ergebnisse. Der Assistent soll die belegten Buchungen erklären, keine Kartons dazuerfinden.",
      },
    ],
    [
      {
        id: "investigate",
        events: [
          {
            title: "Lesen und Ankommen sind zwei Schritte.",
            text: "Cem wiederholt den Versuch mit einem gekennzeichneten Testkarton. Der Scanner erkennt den Code, doch die Empfangsansicht ändert sich nicht. Du notierst Uhrzeit, Kennung und sichtbaren Stand. Die Waren auf der echten Palette bleiben davon unberührt.",
          },
          {
            title: "Der Lagerassistent nennt die falsche Erklärung.",
            text: "Auf die Frage nach den zwei fehlenden Buchungen verweist der Assistent auf eine alte Anleitung zum Gerätewechsel. Cem hat keinen Scanner gewechselt. Im Java-Projekt gibt es mehrere Empfangsadapter; du weißt noch nicht, welcher Daten und Anleitungen an die Antwort liefert.",
          },
        ],
        title: "Wie verfolgst du den falschen Hinweis?",
        text: "Du hast einen wiederholbaren Softwarefall und Cems Beobachtung getrennt festgehalten. Willst du zuerst den Codeweg oder den tatsächlichen Toolaufruf des Assistenten untersuchen?",
        options: [
          {
            goal: goal("codegraphs-for-large-repos", "codegraph"),
            action:
              "Den Weg vom Empfangsadapter bis zur Antwort im Codegraphen verfolgen",
            consequence:
              "Du findest die Java-Aufrufer, die Scannerbestätigungen laden und Anleitungen auswählen. Damit grenzt du den betroffenen Datenweg ein, ohne aus der Bildschirmmeldung auf den physischen Bestand zu schließen.",
            target: "source",
          },
          {
            goal: goal("agent-evals-and-traces", "trace-analysis"),
            action:
              "Suchparameter, Toolantwort und Antwortentwurf dieses Versuchs aufzeichnen",
            consequence:
              "Im Trace siehst du, welche Empfangsdaten und Textstellen das Modell erhalten hat. Du vergleichst diese Rückgaben mit dem Testfall statt dem überzeugenden Wortlaut der Antwort zu vertrauen.",
            target: "change",
          },
        ],
      },
      {
        id: "source",
        events: [
          {
            title: "Die Karte führt zum alten Adapter.",
            text: "Der Codegraph endet bei einem Empfangsadapter, der noch eine alte Anleitungsdatei auswählt. Du korrigierst die Auswahl im Testprojekt. Der Assistent meldet nun fehlende Übertragungsbelege statt einen angeblichen Gerätewechsel. Cem und Mira klären die echten Empfangsbuchungen im vorhandenen Ablauf.",
          },
          {
            title: "Im Handbuch steht ein anderer Name.",
            text: "Die Projektbeschreibung nennt einen Adapter, den der Code nicht mehr verwendet. Außerdem fehlen in der Auswertung Fälle, in denen ein gelesener Code ohne bestätigte Übertragung bleibt. Jana zeigt auf den Testbericht: „Diesen Fall hätten wir gebraucht.“",
          },
        ],
        title: "Was soll beim nächsten Adapterwechsel auffallen?",
        text: "Der belegte Anleitungsfehler ist behoben. Du kannst nun widersprüchliche Projektinformationen auflösen oder die Auswertung um fehlende und widersprüchliche Belege erweitern.",
        options: [
          {
            goal: goal("codegraphs-for-large-repos", "complementary-access"),
            action:
              "Handbuch, Begriffssuche und tatsächliche Codeverwendungen abgleichen",
            consequence:
              "Du vergleichst die beschriebenen Empfangsschritte mit den Aufrufern im Editor. Die Textsuche liefert fachliche Begriffe, der Codegraph die Verbindungen; erst zusammen zeigen sie die veraltete Anbindung.",
            target: "maintenance",
          },
          {
            goal: goal("agent-evals-and-traces", "regression-feedback"),
            action:
              "Fehlende Übertragung und veraltete Anleitungen als feste Prüffälle ergänzen",
            consequence:
              "Du ergänzt Fälle mit bestätigten, fehlenden und widersprüchlichen Empfangsbelegen. Künftige Auswertungen müssen den Unterschied erkennen und dürfen einen Karton nicht allein wegen eines Pieptons als gebucht erklären.",
            target: "regression-end",
          },
        ],
      },
      {
        id: "change",
        events: [
          {
            title: "Der Trace zeigt die alte Datei.",
            text: "Der Toolaufruf enthält die erwartete Empfangskennung, liefert aber die ausgemusterte Anleitung zurück. Du korrigierst die Dateiauswahl und wiederholst den Softwarefall. Der neue Entwurf benennt die Beleglücke. Die echte Palette hat Cem inzwischen mit Mira abgeglichen.",
          },
          {
            title: "Im selben Patch steckt ein Modellwechsel.",
            text: "Neben der Dateiauswahl hat die Coding-KI einen Modellnamen und die Behandlung unbestätigter Buchungen geändert. Der Auftrag betraf nur die Anleitung. Du hältst den Patch zurück: Eine falsche Übertragungsanzeige darf nicht durch einen unbemerkten Umbau der Antwortregeln ersetzt werden.",
          },
        ],
        title: "Welchen Teil des Patches klärst du zuerst?",
        text: "Für die Übernahme fehlen eine nachvollziehbare Versionsliste und die Prüfung des vereinbarten Umfangs. Du wählst einen begrenzten nächsten Auftrag.",
        options: [
          {
            goal: goal("model-and-api-lifecycle", "lifecycle-inventory"),
            action:
              "Modellkennung, API, SDK und angekündigte Ablösungen mit Fundstellen erfassen",
            consequence:
              "Du liest die tatsächlich verwendeten Kennungen aus der Konfiguration und hältst die zugehörigen Anbieterangaben fest. Aus dem stillen Modellwechsel wird ein eigener Wartungsauftrag mit überprüfbarem Ausgangsstand.",
            target: "release",
          },
          {
            goal: goal(
              "review-and-accept-ai-generated-changes",
              "review-perspectives",
            ),
            action:
              "Den Patch gegen Auftrag, fachliche Grenzen und Projektregeln prüfen",
            consequence:
              "Du prüfst Datenweg, Fehlermeldung und unbeauftragte Änderungen einzeln. Der Assistent darf fehlende Empfangsbelege erklären; die Entscheidung über die echte Buchung bleibt bei den dafür vorgesehenen Personen und Programmschritten.",
            target: "review-end",
          },
        ],
      },
      {
        id: "maintenance",
        events: [
          {
            title: "Zwei Adapter führen dieselbe Liste.",
            text: "Beim Abgleich findest du doppelte Aufrufe für die Anleitungsdateien. Ein Adapter verwendet noch eine ältere Bibliotheksanbindung. Du markierst die betroffenen Java-Dateien. Der aktuelle Empfang bleibt auf dem bereits geprüften Weg; die Wartung beginnt in einer Projektkopie.",
          },
          {
            title: "Drei Arbeiten passen nicht in einen Blindflug.",
            text: "Ein neues Hilfspaket könnte die Anbindung verkürzen. Zu einem vorhandenen Paket liegt eine Sicherheitsmeldung vor. Außerdem wiederholt sich derselbe veraltete Aufruf an vielen Stellen. Du legst drei getrennte Aufträge an, statt alles vor der nächsten Abholung umzubauen.",
          },
        ],
        title: "Welche Wartung führst du begrenzt vor?",
        text: "Die Empfangsfrage des heutigen Tages ist geklärt. Du nimmst eine der drei Entwicklungsarbeiten auf; die anderen behalten eine benannte Zuständigkeit.",
        options: [
          {
            goal: goal(
              "dependency-security-assessment",
              "dependency-selection",
            ),
            action:
              "Das Hilfspaket gegen direkte Anbindung, Lizenz und Pflegeaufwand abwägen",
            consequence:
              "Du setzt denselben Empfangsfall mit beiden Anbindungen um und begründest den zusätzlichen Nutzen. Ein kürzeres Beispiel allein reicht nicht aus, um eine neue Abhängigkeit in die Lageranwendung aufzunehmen.",
            target: "dependency-end",
          },
          {
            goal: goal(
              "dependency-security-assessment",
              "vulnerability-triage",
            ),
            action:
              "Die Sicherheitsmeldung an Version, erreichbarer Funktion und Eingaben prüfen",
            consequence:
              "Du ermittelst, ob der betroffene Code im Empfangsadapter tatsächlich verwendet wird, und dokumentierst verbleibende Unsicherheit. Daraus folgen konkrete Dringlichkeit und Behebung statt pauschaler Entwarnung.",
            target: "advisory-end",
          },
          {
            goal: goal(
              "refactorings-and-migrations-with-openrewrite",
              "recipe-migration",
            ),
            action:
              "Die wiederkehrenden Java-Aufrufe mit einem geprüften OpenRewrite-Rezept ändern",
            consequence:
              "Du erprobst das Rezept an einer Kopie, liest die geänderten Stellen und prüfst insbesondere den Empfang ohne Übertragungsbestätigung. Sonderfälle bleiben sichtbar und werden einzeln kontrolliert.",
            target: "recipe-end",
          },
        ],
      },
      {
        id: "release",
        events: [
          {
            title: "Der Kandidat macht aus einer Lücke Gewissheit.",
            text: "Du lässt beide Modellfassungen denselben festen Fall erklären. Die neue Fassung nennt den Karton bereits eingebucht, obwohl die Toolantwort keine Bestätigung enthält. Die bisherige Fassung benennt die fehlende Rückmeldung. Für den Vergleich habt ihr weder Ware bewegt noch Bestände geändert.",
          },
          {
            title: "Mira will einen belastbaren nächsten Stand.",
            text: "Die Versionsprüfung zeigt, dass die bisherige Fassung für den geplanten Pilot noch unterstützt wird. Mira braucht keinen Modellwechsel um jeden Preis. Du legst die korrigierte bisherige Fassung und den noch fehlerhaften Kandidaten mit ihren Prüfergebnissen nebeneinander.",
          },
        ],
        title: "Welchen Stand bereitest du zur Übernahme vor?",
        text: "Ein neues Modell braucht einen belegten Vergleich und einen Rückfallweg. Auch die korrigierte bisherige Fassung wird erst nach den vereinbarten Prüfungen übernommen.",
        options: [
          {
            goal: goal("model-and-api-lifecycle", "evaluated-migration"),
            action:
              "Den Modellwechsel an festen Empfangsfällen, Kriterien und Rückfallweg prüfen",
            consequence:
              "Du ergänzt klare Anweisungen zu fehlenden Belegen und vergleichst die Antworten erneut. Der Kandidat kommt nur weiter, wenn er die vereinbarten Kriterien erfüllt; die bisherige Fassung bleibt als geprüfter Rückfall verfügbar.",
            target: "migration-end",
          },
          {
            goal: goal(
              "review-and-accept-ai-generated-changes",
              "verified-acceptance",
            ),
            action:
              "Die korrigierte bisherige Fassung mit Tests und unabhängigem Review abnehmen",
            consequence:
              "Du stellst die Reviewhinweise selbst nach, prüfst fehlende und doppelte Rückmeldungen und führst den Bildschirmablauf mit Cem vor. Die Übernahme bezieht sich genau auf diesen geprüften Stand.",
            target: "acceptance-end",
          },
        ],
      },
    ],
    [
      {
        id: "regression-end",
        title: "Das Piepen reicht der Auswertung nicht mehr.",
        paragraphs: [
          "Du spielst die alte Anleitungsdatei im Gegencheck ein. Die neue Auswertung meldet den falschen Hinweis. Nach der Korrektur nennt der Assistent die fehlende Übertragungsbestätigung. Cem zeigt Mira die inzwischen abgeglichenen Empfangsbuchungen; erst danach geht der benötigte Karton an Jana. Dokumentationspflege bleibt ein eigener Auftrag.",
        ],
      },
      {
        id: "review-end",
        title: "Die Buchung wird nicht herbeigeredet.",
        paragraphs: [
          "Im bereinigten Patch bleibt die Auskunft bei den vorhandenen Belegen. Der unbeauftragte Umbau der Antwortregeln ist entfernt. Du lässt den Modellwechsel gesondert klären. Cem und Mira bestätigen den echten Empfang im vorgesehenen Ablauf; Jana erhält ihren Karton. Die behobene Anleitung hat keinen neuen Buchungsweg eingeschmuggelt.",
        ],
      },
      {
        id: "dependency-end",
        title: "Der zusätzliche Helfer muss etwas leisten.",
        paragraphs: [
          "Der Vergleich nennt Nutzen, Lizenz und Folgekosten beider Anbindungen. Nur ein begründetes, freigegebenes Paket darf in den Änderungsvorschlag. Die Sicherheitsmeldung und die übrigen Aufrufe bleiben separate Aufgaben. Im Lager läuft der geprüfte Empfang weiter; der Assistent bezeichnet einen fehlenden Beleg weiterhin als fehlenden Beleg.",
        ],
      },
      {
        id: "advisory-end",
        title: "Die Warnung hat eine konkrete Adresse.",
        paragraphs: [
          "Neben dem Paketnamen stehen die eingesetzte Version, die betroffene Verwendung und offene Fragen. Du ordnest die Behebung und nötige Begrenzung des Pilots zu. Die übrige Wartung ist noch nicht erledigt. Cem muss seine Palette nicht nach einem KI-Satz beurteilen: Für die heutige Entnahme liegen die menschlich abgeglichenen Buchungen vor.",
        ],
      },
      {
        id: "recipe-end",
        title: "Jeder geänderte Aufruf liegt offen.",
        paragraphs: [
          "Du kontrollierst die Rezeptänderungen und den einzeln behandelten Sonderfall. Die Empfangstests bestehen; ohne Übertragungsbeleg wird keine Buchung behauptet. Paketwahl und Sicherheitsmeldung behalten eigene Aufträge. Jana nimmt den von Cem freigegebenen Karton mit, während du den kleinen, geprüften Wartungsvorschlag zur weiteren Abnahme bereitstellst.",
        ],
      },
      {
        id: "migration-end",
        title: "Die neue Fassung lässt die Lücke stehen.",
        paragraphs: [
          "Der erneut geprüfte Kandidat unterscheidet den gelesenen Code von der bestätigten Buchung. Die vereinbarten Fälle und der Rückfallweg sind dokumentiert, bevor ihr ihn übernehmt. Mira liest den Entwurf: „Jetzt weiß ich, was noch fehlt.“ Die tatsächliche Warenlage hat Cem vor Ort geklärt. Das Modell hat ihre Prüfung nicht ersetzt.",
        ],
      },
      {
        id: "acceptance-end",
        title: "Der geprüfte Adapter bleibt am Empfang.",
        paragraphs: [
          "Tests und unabhängiges Review bestätigen die begrenzte Korrektur. Ein nachgestellter Hinweis hat noch eine unklare Fehlermeldung aufgedeckt; auch sie ist geprüft behoben. Der neue Modellkandidat wartet auf seinen eigenen Auftrag. Cem scannt den nächsten Testkarton und sieht die passende Rückmeldung. Mira übernimmt den belegten Stand.",
        ],
      },
    ],
  ),
  chapterArc(
    "warehouse-recall",
    [
      {
        title: "Die Nachricht nennt Charge L24.",
        text: "Mira kommt mit einer Rückrufnachricht an den Packtisch. Betroffen ist Charge L24. Zwei Kartons stehen laut Buchung im Regal, einer wartet im Versand. Jana legt den bereits gepackten Auftrag zur Seite. Die Artikelnummer allein sagt ihr noch nicht, welche Packungen betroffen sind.",
      },
      {
        title: "Die Liste ändert sich unter Miras Hand.",
        text: "Der Assistent bereitet eine Übersicht der belegten Chargenbewegungen vor. Während Mira sie liest, trifft eine weitere bestätigte Buchung ein. Die Zahl ändert sich, der Bestätigungsknopf bleibt gleich. Du stoppst die Softwarefreigabe. Mira und Jana prüfen die echten Packungen im bestehenden Rückrufablauf.",
      },
    ],
    [
      {
        id: "approval",
        events: [
          {
            title: "Zwei Listen, ein Knopf.",
            text: "Du hältst beide Fassungen der Testübersicht fest. In der zweiten steht ein anderer Versandauftrag. Der Dialog zeigt weder Fassungskennung noch die Änderung. Wer jetzt bestätigt, kann nicht erkennen, welche Zuordnung das Programm anschließend verwenden wird.",
          },
          {
            title: "Die Bestätigung braucht einen Gegenstand.",
            text: "Mira will Chargenkennung, zugeordnete Packstücke und geplanten Programmschritt gemeinsam sehen. Im Servercode findest du daneben den Aufruf, der den geprüften Rückrufvermerk speichert. Vorschau und Aufruf müssen dieselbe Fassung betreffen; ein schöner Knopf reicht dafür nicht.",
          },
        ],
        title: "Wo beginnst du mit der Absicherung?",
        text: "Die echte Charge wird weiter vor Ort geprüft. Du verbesserst entweder die gemeinsame Vorschau oder den durchgängigen Programmablauf für ihre Bestätigung.",
        options: [
          {
            goal: goal("ui-design-system-workflow", "design-components"),
            action:
              "Eine gemeinsame Vorschau für Charge, Packstücke, Fassung und Bestätigung entwerfen",
            consequence:
              "Du baust wiederverwendbare Komponenten mit eindeutigen Eingaben und prüfbarer vollständiger Übersicht. Eine geänderte Liste muss als neue Fassung erkennbar sein und erneut bestätigt werden.",
            target: "preview",
          },
          {
            goal: goal("automation-value-and-gates", "controlled-workflow"),
            action:
              "Rechte, aktuelle Fassung und erlaubten Speicherschritt auf dem Server prüfen",
            consequence:
              "Du bindest die Bestätigung an die konkrete Übersicht und prüfst sie vor der Speicherung erneut. Ein direkter Aufruf ohne die nötigen Nachweise wird abgewiesen, auch wenn die Oberfläche umgangen wird.",
            target: "connection",
          },
        ],
      },
      {
        id: "preview",
        events: [
          {
            title: "L24 steht über den zugeordneten Packstücken.",
            text: "Die umgesetzte Vorschau zeigt Charge, Buchungsquellen und Fassungskennung zusammen. Du vergleichst sie mit festen Testdaten. Ändert sich eine Zuordnung, verliert die alte Bestätigung ihre Gültigkeit. Mira kann eine fragliche Buchung markieren, ohne die Übersicht zu bestätigen.",
          },
          {
            title: "Beim Warten verschwindet die letzte Zeile.",
            text: "Du verzögerst die Antwort und vergrößerst die Schrift. Der Knopf bleibt während des Ladens aktiv; die letzte Packstückkennung rutscht unter den Dialogrand. Jana versucht abzulehnen und erreicht den Knopf mit der Tastatur nicht. Du hältst beide Fehler fest.",
          },
        ],
        title: "Wie prüfst du die korrigierte Vorschau?",
        text: "Die gefundenen Fehler werden vor der Freigabe behoben. Du vertiefst entweder die Zustände der Komponenten oder die sichtbare und bedienbare Umsetzung.",
        options: [
          {
            goal: goal("ui-design-system-workflow", "component-states"),
            action:
              "Leere, ladende, geänderte und fehlgeschlagene Übersichten mit Testdaten zeigen",
            consequence:
              "Du führst die Zustände einzeln vor und prüfst, wann die Bestätigung gesperrt bleibt. Ein fehlgeschlagener Abruf darf keine alte Liste als aktuelle Rückrufübersicht ausgeben.",
            target: "states-end",
          },
          {
            goal: goal("ui-design-system-workflow", "visual-review"),
            action:
              "Schmale Ansicht, große Schrift, Beschriftungen und Tastaturablauf kontrollieren",
            consequence:
              "Du prüfst mit Mira vollständige Kennungen, Fokus und Ablehnen ohne Maus. Die korrigierte Oberfläche muss auch die letzte betroffene Position lesbar und die Entscheidung erreichbar halten.",
            target: "accessibility-end",
          },
        ],
      },
      {
        id: "connection",
        events: [
          {
            title: "Die alte Fassung wird zurückgewiesen.",
            text: "Du sendest im Test eine Bestätigung für die überholte Liste. Der Server lehnt sie ab. Die aktuelle bestätigte Fassung lässt sich dagegen speichern. Mira arbeitet unterdessen ihre reale Packstückliste ab; die technische Probe trifft keine Entscheidung über ungesehene Ware.",
          },
          {
            title: "Die Buchungssuche ist sofort da, die Recherche dauert.",
            text: "Für die nächste Erweiterung bietet das Team zwei Zugänge an: eine gezielte Suche in freigegebenen Chargenbuchungen und einen Agenten, der widersprüchliche Belege als längeren Auftrag untersucht. Der zweite kann Rückfragen stellen und später antworten. Ihr wählt nach dem konkreten Bedarf.",
          },
        ],
        title: "Welchen Anschluss braucht die nächste Untersuchung?",
        text: "Eine Buchung abfragen und einen längeren Rechercheauftrag führen verlangen unterschiedliche Verbindungen. Keine davon erhält die Befugnis, die physische Charge selbst zu beurteilen.",
        options: [
          {
            goal: goal("agent-protocol-integration", "tool-protocol"),
            action:
              "Die begrenzte Suche nach Chargenbuchungen als MCP-Tool anbinden",
            consequence:
              "Du legst Parameter, Rückgaben und Datenzugriff des Tools fest und prüfst sie mit bekannten Buchungen. Die Anwendung behält die Prüfung der aktuellen Bestätigung vor dem Speichern.",
            target: "tool-result",
          },
          {
            goal: goal("agent-protocol-integration", "agent-protocol"),
            action:
              "Die längere Belegrecherche als A2A-Auftrag mit Rückfragen und Ergebnis führen",
            consequence:
              "Du ordnest laufende Arbeit, Rückfragen, Abbruch und Ergebnis einer konkreten Recherchekennung zu. Ein Rechercheergebnis bleibt ein prüfbarer Vorschlag auf Grundlage seiner genannten Belege.",
            target: "diagnosis",
          },
        ],
      },
      {
        id: "tool-result",
        events: [
          {
            title: "Die Liefernotiz enthält spitze Klammern.",
            text: "In den festen Testbuchungen steht ein Liefervermerk mit HTML-Zeichen. Eine weitere Notiz enthält eine fremde Internetadresse. Beides stammt aus Textfeldern außerhalb eurer Kontrolle. Du beobachtest, an welchen Stellen die Vorschau den Text und die Toolausführung die Adresse verarbeitet.",
          },
          {
            title: "Ein Vermerk darf keinen Befehl auslösen.",
            text: "Du nimmst diese Eingabeformen aus dem begrenzten Pilot, bis die betroffenen Grenzen geprüft sind. Mira erhält ihre Chargenbelege weiter über den bisherigen Weg. Für die Entwicklung trennst du Browserausgabe und Netzwerkzugriff; derselbe Liefertext ist auf beiden Wegen nur Eingabedatum.",
          },
        ],
        title: "Welche Grenze führst du am Gegenbeispiel vor?",
        text: "Der begrenzte Pilot benötigt weder ausführbares Liefertext-HTML noch beliebige Netzwerkziele. Du wählst eine der beiden Absicherungen für die nächste gezielte Umsetzung.",
        options: [
          {
            goal: goal("web-xss-and-safe-dom", "safe-output"),
            action:
              "Liefernotizen als sicheren Text und nur erlaubte Linkziele ausgeben",
            consequence:
              "Du prüfst die tatsächlichen DOM-Ausgabestellen mit HTML-Zeichen und unerlaubten Links. Text bleibt Text; eine Adresse wird nicht allein deshalb zu einem nutzbaren Link, weil sie in einem Beleg steht.",
            target: "output-end",
          },
          {
            goal: goal("coding-harness-design", "harness-boundaries"),
            action:
              "Tools, lesbare Daten und erreichbare Netzwerkziele technisch begrenzen",
            consequence:
              "Du beschränkst die Ausführungsumgebung und prüfst den verbotenen Aufruf zur fremden Adresse. Die erlaubte Chargensuche muss weiterhin funktionieren; eine Anweisung im Prompt ersetzt diese Grenze nicht.",
            target: "sandbox-end",
          },
        ],
      },
      {
        id: "diagnosis",
        events: [
          {
            title: "Das Ergebnis gehört zur alten Liste.",
            text: "Während die Recherche läuft, wird eine Packstückzuordnung nach menschlicher Prüfung korrigiert. Der Agent antwortet später auf die vorherige Fassung. Du zeigst die Herkunft deutlich und verwendest das Ergebnis nicht zur Bestätigung der neuen Liste.",
          },
          {
            title: "Der Editorwechsel löst den Produktfehler nicht.",
            text: "Für die Korrektur möchte das Team einen anderen Coding-Agenten im Editor erproben. Daneben bleibt die fachliche Aufgabe offen, Rechercheergebnisse ihren Fassungen zuzuordnen. Du trennst beide Aufträge. Mira kontrolliert verspätete Ergebnisse bis zur Produktkorrektur selbst.",
          },
        ],
        title: "Welchen Auftrag bearbeitest du zuerst?",
        text: "Du kannst die Entwicklungsverbindung begrenzt erproben oder die erlaubten Schritte der Rückrufübersicht ausdrücklich festlegen. Die offene Produktfrage bleibt in beiden Fällen sichtbar.",
        options: [
          {
            goal: goal("agent-protocol-integration", "client-protocol"),
            action:
              "Editor und Coding-Agent über die gemeinsam unterstützte ACP-Fassung verbinden",
            consequence:
              "Du prüfst Version, Projektdateien und Befehlsrechte an einer kleinen Änderung der Fassungshinweise. Die Verbindung im Editor erweitert weder die Produktrechte noch den Zugriff auf reale Lagerdaten.",
            target: "editor-end",
          },
          {
            goal: goal("coding-harness-design", "explicit-transitions"),
            action:
              "Recherche, Änderung, Ablehnen, Bestätigung und Speicherung als erlaubte Schritte modellieren",
            consequence:
              "Du bindest Ergebnisse und Bestätigungen an ihre Fassungen. Verspätete Antworten, Abbruch und eine nachträgliche Änderung bekommen eigene geprüfte Übergänge statt stiller Sonderbehandlung.",
            target: "states-model-end",
          },
        ],
      },
    ],
    [
      {
        id: "states-end",
        title: "Die unvollständige Liste bleibt unbestätigt.",
        paragraphs: [
          "Beim verzögerten Abruf bleibt der Bestätigungsknopf gesperrt. Ein Fehler zeigt keine alte Liste als neue an; nach einer Änderung braucht die neue Fassung ein neues Ja. Du gibst nur den auch serverseitig geprüften Ablauf frei. Mira legt ihre vor Ort bestätigten Packstückangaben daneben und kann den passenden Rückrufvermerk speichern.",
        ],
      },
      {
        id: "accessibility-end",
        title: "Jana erreicht auch das Nein.",
        paragraphs: [
          "Jana liest alle Kennungen mit großer Schrift und lehnt die Testübersicht per Tastatur ab. Es wird nichts gespeichert. Mira bestätigt danach die passende, vor Ort abgeglichene Fassung. Die Übersicht gibt ihre Entscheidung eindeutig wieder. Weitere Integrationen warten, bis ihre eigenen Prüfungen vorliegen.",
        ],
      },
      {
        id: "output-end",
        title: "Die Liefernotiz bleibt eine Liefernotiz.",
        paragraphs: [
          "Die HTML-Zeichen erscheinen lesbar im Textfeld. Der unerlaubte Link wird nicht angeboten; im Pilot bleiben fremde Netzwerkziele weiterhin gesperrt. Mira kann den Buchungsbeleg mit der geprüften Packstückliste vergleichen und die aktuelle Übersicht bestätigen. Aus der Notiz eines Lieferanten ist kein ausführbarer Teil der Anwendung geworden.",
        ],
      },
      {
        id: "sandbox-end",
        title: "Die Suche bleibt bei den freigegebenen Belegen.",
        paragraphs: [
          "Der Gegencheck zur fremden Adresse scheitert an der technischen Grenze. Die erlaubte Suche liefert ihre bekannten Chargenbuchungen. Zusätzliche Ausgabeformen bleiben bis zur gesonderten Prüfung draußen. Jana bringt Mira die geprüften Packstückkennungen; erst ihr Abgleich macht aus der gefundenen Buchung einen brauchbaren Teil des heutigen Rückrufablaufs.",
        ],
      },
      {
        id: "editor-end",
        title: "Der Helfer arbeitet am Hinweis, nicht an der Charge.",
        paragraphs: [
          "Du kontrollierst die kleine Anzeigeänderung aus dem Editor. Unerlaubte Befehle bleiben gesperrt; reale Lagerdaten sind für diesen Entwicklungsversuch nicht nötig. Mira ordnet die noch nicht automatisch behandelten Rechercheergebnisse weiter manuell zu. Der Produktfehler bleibt ein eigener Auftrag. Die heute bestätigte Liste beruht auf ihren geprüften Angaben.",
        ],
      },
      {
        id: "states-model-end",
        title: "Die verspätete Antwort bestätigt nichts.",
        paragraphs: [
          "Du änderst die Testliste während der Recherche. Das spätere Ergebnis bleibt sichtbar an der alten Fassung und kann die neue nicht freigeben. Mira kann ablehnen, neu recherchieren oder die aktuelle Liste nach ihrem Abgleich bestätigen. Jana sieht, welche Packstücke tatsächlich betroffen sind. Der nächste Schritt ist durch den Anwendungscode geprüft.",
        ],
      },
    ],
  ),
  chapterArc(
    "warehouse-dispatch",
    [
      {
        title: "Die Abholung ist für 16 Uhr vereinbart.",
        text: "Es ist 15:18 Uhr am Nordkai. Vier Aufträge stehen bereit, zwei warten noch auf Teile. Jana öffnet einen Karton zur letzten Kontrolle: Statt der kleinen Ausführung liegt die große darin. Die Verpackungen sehen fast gleich aus. Mira hält diesen Auftrag zurück; die übrigen dürfen nach ihrer Prüfung weiter.",
      },
      {
        title: "Ein guter Test hat den falschen Auftrag geprüft.",
        text: "Du sollst die Meldung für vertauschte Varianten in der Packansicht verbessern. Die Coding-KI meldet Erfolg, doch ihr Beispiel zeigt eine Retoure statt einer Kommissionierung. Jana korrigiert den echten Karton im bestehenden Ablauf. Die Softwareänderung bleibt bis zur passenden Prüfung zurückgehalten.",
      },
    ],
    [
      {
        id: "repeat",
        events: [
          {
            title: "Klein und groß liegen auf dem Tisch.",
            text: "Jana legt die beiden Varianten neben die Bestellung. Du baust daraus feste Entwicklungsdaten mit unterschiedlichen Artikelkennungen. Die Prüfschritte müssen den bestellten und den gepackten Artikel vergleichen; ein ähnliches Verpackungsfoto entscheidet nichts.",
          },
          {
            title: "Die nächste Änderung wird wieder so ähnlich sein.",
            text: "Mira erwartet weitere kleine Korrekturen an der Packansicht. Die Coding-KI braucht jedes Mal den konkreten Auftrag, den passenden Prüffall und die Übernahmegrenze. Du kannst diese Arbeit beschreiben oder zuerst mit einem begrenzten Versuch messen, wie viel Automatisierung hier hilft.",
          },
        ],
        title: "Wie bereitest du die wiederkehrende Entwicklungsarbeit vor?",
        text: "Bis die Meldung geprüft ist, vergleicht Jana die Varianten im vorhandenen Ablauf. Du organisierst die Entwicklung, ohne die Abholung von einem ungeprüften Patch abhängig zu machen.",
        options: [
          {
            goal: goal("agent-skills-and-commands", "skill-procedure"),
            action:
              "Eine Skill-Anleitung für Variantenfehler mit Dateien, Prüfschritten und Abnahme schreiben",
            consequence:
              "Du beschreibst einen wiederverwendbaren Ablauf und erprobst ihn am kleinen Packfehler. Die Anleitung nennt den richtigen Entwicklungsfall und verlangt, offene Prüfungen ehrlich zurückzumelden.",
            target: "instructions",
          },
          {
            goal: goal("automation-value-and-gates", "automation-pilot"),
            action:
              "Einen begrenzten Pilot mit Vergleich, Aufwand und menschlicher Übernahme durchführen",
            consequence:
              "Du legst Ausgangsfall, Messgrößen und Abbruchbedingungen fest. Du zählst Kontrolle und Nacharbeit mit, statt aus der schnellen ersten Codeantwort einen Zeitgewinn abzuleiten.",
            target: "pilot",
          },
        ],
      },
      {
        id: "instructions",
        events: [
          {
            title: "Die Anleitung nennt den richtigen Karton.",
            text: "Die Coding-KI findet mit der neuen Anleitung den Kommissionierfall. Sie schlägt eine Meldung mit bestellter und gescannter Variante vor. Beim Prüfen entdeckst du aber einen geplanten Schreibzugriff auf echte Versanddaten. Für diese Entwicklungsaufgabe braucht sie nur Testdaten.",
          },
          {
            title: "In der Kurzfassung fehlt ein entscheidender Satz.",
            text: "Die verdichtete Auftragsnotiz lässt Miras Vorgabe weg, dass ein Mensch den echten Versandauftrag freigibt. Die vollständige Anforderung enthält sie noch. Du hältst den Vorschlag an und markierst die fehlende Aussage sowie den unnötigen Datenzugriff als getrennte Probleme.",
          },
        ],
        title: "Was sicherst du als Nächstes ab?",
        text: "Der verdächtige Vorschlag wird nicht ausgeführt. Du kannst jetzt die technischen Rechte begrenzen oder die Auftragsverdichtung mit den verbindlichen Originalstellen korrigieren.",
        options: [
          {
            goal: goal("agent-skills-and-commands", "rules-and-permissions"),
            action:
              "Skill-Schritte, Projektregeln und technisch gewährte Rechte getrennt festlegen",
            consequence:
              "Du begrenzt Dateizugriff und Befehle auf das Entwicklungsprojekt mit Testdaten. Die Skill-Anleitung beschreibt das Vorgehen; echte Rechner- und Datenrechte werden in der Umgebung durchgesetzt.",
            target: "rights-end",
          },
          {
            goal: goal("token-efficiency-tools", "context-compression"),
            action:
              "Die Kurzfassung an den Originalanforderungen prüfen und kritische Grenzen erhalten",
            consequence:
              "Du stellst die menschliche Versandfreigabe und den Testdatenumfang wieder her und verlinkst die genauen Originalstellen. Bei Unklarheit muss die Coding-KI nachlesen, statt die fehlende Vorgabe zu erraten.",
            target: "summary-end",
          },
        ],
      },
      {
        id: "pilot",
        events: [
          {
            title: "Der erste Versuch produziert viel Text.",
            text: "Die Coding-KI liefert einen langen Suchbericht und kopiert eine vorhandene Vergleichsfunktion in die Packansicht. Der eigentliche Variantenfehler bleibt zwischen den Meldungen verborgen. Du hältst die Suchmenge und den entstandenen Doppelcode fest; beides kostet beim Prüfen Zeit.",
          },
          {
            title: "Mira teilt die heutige Lieferung.",
            text: "Die geklärten Aufträge gehen in die bereitgestellte Reihe für die Abholung. Einer der wartenden Aufträge bleibt nach Miras Entscheidung für eine spätere Lieferung zurück. Damit könnt ihr die Softwarefrage gründlich bearbeiten. Die KI muss keine fehlenden Teile herbeireden, um 16 Uhr zu retten.",
          },
        ],
        title: "Wo verringerst du den unnötigen Entwicklungsaufwand?",
        text: "Du wählst zwischen begrenzten Toolausgaben und der Wiederverwendung des vorhandenen Vergleichs. Der Pilot bewertet weiterhin den passenden Kommissionierfall.",
        options: [
          {
            goal: goal("token-efficiency-tools", "output-compression"),
            action:
              "Such- und Prüfausgaben auf die konkrete Frage begrenzen und Details erreichbar halten",
            consequence:
              "Du verlangst betroffene Stellen, Ergebnis und offene Punkte; vollständige Fehlerdetails bleiben bei einem Fehler verfügbar. Die Coding-KI findet die Variantenprüfung, ohne seitenlange unpassende Treffer in den Auftrag zu tragen.",
            target: "blocking",
          },
          {
            goal: goal("token-efficiency-tools", "code-reuse"),
            action:
              "Den vorhandenen Artikelvergleich prüfen und statt der Kopie wiederverwenden",
            consequence:
              "Du vergleichst Eingaben und Fehlerrückgaben der bestehenden Funktion mit dem Packfall. Nur wenn ihr Schnittstelle passt, nutzt du sie erneut und entfernst den Doppelcode; die Variantenprüfung bleibt fachlich nachvollziehbar.",
            target: "result",
          },
        ],
      },
      {
        id: "blocking",
        events: [
          {
            title: "Die kurze Ausgabe zeigt jetzt den roten Fall.",
            text: "Der begrenzte Bericht zeigt klar: Der Test für eine falsche Variante schlägt noch fehl. Trotzdem möchte die Coding-KI ihren Auftrag als fertig melden. Du stoppst den Abschluss. Die Kürze der Ausgabe hat den Fehler sichtbar gemacht, aber noch keine Prüfung erzwungen.",
          },
          {
            title: "Ein Satz im Auftrag hält kein Programm an.",
            text: "Du lässt denselben Fehler in einer Projektkopie absichtlich stehen. Für den nächsten Versuch muss entweder der Abschluss an ein bestandenes Prüfergebnis gebunden sein oder der vereinbarte Übergang die Prüfung automatisch auslösen. Mira arbeitet weiterhin mit dem unveränderten Packablauf.",
          },
        ],
        title: "Wie erzwingst du die vereinbarte Prüfung?",
        text: "Der Entwicklungsversuch darf den roten Variantenfall nicht übergehen. Du setzt eine technische Sperre am Abschluss oder einen überprüften Hook am passenden Ereignis um.",
        options: [
          {
            goal: goal(
              "deterministic-agent-verification-gates",
              "blocking-gates",
            ),
            action:
              "Das Fertigmelden technisch an die bestandenen Pflichtprüfungen binden",
            consequence:
              "Du baust die Sperre in das ausführende Programm und führst den absichtlich roten Variantenfall vor. Erst nach Korrektur und bestandenen Prüfungen darf der Auftrag diesen Abschluss erreichen.",
            target: "gate-end",
          },
          {
            goal: goal("deterministic-agent-verification-gates", "event-hooks"),
            action:
              "Die relevante Änderung über einen Hook prüfen und den Übergang bei Fehler sperren",
            consequence:
              "Du wählst das auslösende Ereignis und prüfst Fehlerweitergabe und Sperrwirkung am falschen Artikelvergleich. Ein Hook zählt erst als Nachweis, wenn die vorgesehene Änderung ihn tatsächlich auslöst.",
            target: "hook-end",
          },
        ],
      },
      {
        id: "result",
        events: [
          {
            title: "Eine Vergleichsfunktion genügt.",
            text: "Die wiederverwendete Funktion unterscheidet kleine und große Variante mit festen Kennungen. Du kontrollierst die Aufrufer und entfernst die Kopie. Die Tests bestehen. Die frühere grüne Änderung am Retourenfall hätte den ursprünglichen Auftrag trotzdem verfehlt.",
          },
          {
            title: "Fertig ist mehr als ein grüner Satz.",
            text: "Du legst Miras Auftrag neben den Patch: Die Packansicht muss den Variantenfehler anzeigen. Ein Browsercheck steht noch aus. Für den Pilot könnt ihr jetzt die Rückmeldung gezielt verdichten oder die gesamte Aufgabenbewertung so schärfen, dass ein falscher Arbeitsgegenstand durchfällt.",
          },
        ],
        title: "Wie machst du das Ergebnis prüfbar?",
        text: "Der Codevergleich passt zum Packfall. Du wählst zwischen einer knappen vollständigen Rückmeldung und der Bewertung des ganzen Agentenauftrags an seinem tatsächlichen Ziel.",
        options: [
          {
            goal: goal("token-efficiency-tools", "concise-responses"),
            action:
              "Änderung, betroffenen Fall, Prüfergebnis und offenen Browsercheck knapp zurückmelden",
            consequence:
              "Du verlangst eine kurze Rückmeldung mit den nötigen Fundstellen und klarer Restarbeit. So kannst du die richtige Packmeldung prüfen, ohne eine allgemeine Erfolgserzählung durchsuchen zu müssen.",
            target: "answer-end",
          },
          {
            goal: goal(
              "deterministic-agent-verification-gates",
              "eval-complement",
            ),
            action:
              "Den gesamten Agentenauftrag zusätzlich nach Zieltreue und nötiger Nacharbeit bewerten",
            consequence:
              "Du wertest aus, ob der Patch die Kommissionierung statt der Retoure verbessert und die vereinbarten Grenzen einhält. Grüne Einzelprüfungen bleiben nötig, ersetzen diese Aufgabenbewertung aber nicht.",
            target: "task-end",
          },
        ],
      },
    ],
    [
      {
        id: "rights-end",
        title: "Die Anleitung greift nicht nach echten Aufträgen.",
        paragraphs: [
          "Ein erlaubter Testdatenzugriff gelingt, der Zugriff auf reale Versanddaten wird technisch blockiert. Die unvollständige Kurznotiz bleibt bis zur Korrektur gesperrt. Jana hat den vertauschten Artikel im bestehenden Ablauf korrigiert. Um 16 Uhr fährt die geprüfte Teillieferung ab; Mira hat den wartenden Rest mit dem Vertrieb abgestimmt.",
        ],
      },
      {
        id: "summary-end",
        title: "Der wichtige Satz steht wieder im Auftrag.",
        paragraphs: [
          "Die Kurzfassung nennt die menschliche Versandfreigabe und führt zu den Originalanforderungen. Du prüfst, dass der nächste Vorschlag genau den Packfehler mit Testdaten behandelt. Die genauere Ordnung der Entwicklungsrechte bleibt ein eigener Auftrag. Miras geprüfte Teillieferung erreicht die vereinbarte Abholung; der Rest wartet offen benannt.",
        ],
      },
      {
        id: "gate-end",
        title: "Rot heißt: Dieser Auftrag endet noch nicht.",
        paragraphs: [
          "Die absichtlich falsche Variantenprüfung blockiert den Abschluss. Nach der Reparatur und den bestandenen Pflichtprüfungen lässt das Programm ihn zu. Du führst den begrenzten Packfall noch im Browser vor. Mira braucht für die heutige Abholung keinen ungeprüften Patch: Ihre vorbereitete Teillieferung fährt pünktlich, der offene Rest bleibt sichtbar.",
        ],
      },
      {
        id: "hook-end",
        title: "Die Änderung löst die Prüfung wirklich aus.",
        paragraphs: [
          "Der falsche Vergleich startet über den Hook die vorgesehene Prüfung und sperrt den Übergang. Der korrigierte Vergleich besteht. Andere Übergänge bleiben bis zur eigenen Absicherung unter menschlicher Kontrolle. Jana zeigt dir den richtig gepackten Karton. Er geht mit Miras geprüfter Teillieferung um 16 Uhr hinaus.",
        ],
      },
      {
        id: "answer-end",
        title: "Vier klare Angaben reichen zur Kontrolle.",
        paragraphs: [
          "Die Rückmeldung nennt Packansicht, Variantenvergleich, bestandene Tests und den offenen Browsercheck. Du führst diesen Check durch: Die falsche Größe wird angezeigt, die richtige akzeptiert. Eine umfassendere Aufgabenbewertung bleibt offen. Mira hat währenddessen den Versand geordnet. Die abgeholte Teillieferung ist ein brauchbares Ergebnis, kein vertuschter Rückstand.",
        ],
      },
      {
        id: "task-end",
        title: "Der richtige Fehler ist behoben.",
        paragraphs: [
          "Die Aufgabenbewertung lässt den alten Retourenpatch trotz seiner grünen Tests durchfallen. Der korrigierte Packpatch trifft das vereinbarte Ziel; du hältst Kontrolle und Nacharbeit im Pilotvergleich fest. Jana erkennt den Variantenhinweis. Draußen schließt der Fahrer die Türen der vereinbarten Abholung. Der fehlende Rest hat einen abgestimmten nächsten Termin.",
        ],
      },
    ],
  ),
  chapterArc(
    "warehouse-recovery",
    [
      {
        title: "Der zurückgekehrte Karton ist noch kein freier Bestand.",
        text: "Cem stellt eine Retoure auf den Prüftisch. Im Karton liegt die richtige Artikelnummer, aber ein Zubehörteil fehlt. Mira lässt die Einheit prüfen, bevor sie wieder als verfügbar geführt wird. Der Lagerassistent soll nur den belegten Bearbeitungsstand erklären; den Zustand des Inhalts hat Cem festgestellt.",
      },
      {
        title: "Nach dem Abbruch steht der Vermerk noch da.",
        text: "Die Verbindung zur Retourenansicht bricht ab. Nach der Wiederaufnahme erscheint derselbe bestätigte Prüfvermerk; es ist kein zweiter entstanden. Für den nächsten Entwicklungsauftrag fehlen eine verständliche Abbruchanzeige und weitere Prüffälle. Du trennst diese Arbeiten, während die Retoure am Prüftisch bleibt.",
      },
    ],
    [
      {
        id: "work",
        events: [
          {
            title: "Eine Anzeige und eine Reihe von Unterbrechungen.",
            text: "Auf dem ersten Auftragsblatt steht, welchen bestätigten Schritt Cem nach einem Abbruch sehen soll. Auf dem zweiten stehen feste Prüffälle für unterbrochene Speicherung. Beide Arbeiten verwenden denselben Retourenstatus, liefern aber unterschiedliche Ergebnisse.",
          },
          {
            title: "Zwei Agenten sparen nicht automatisch Zeit.",
            text: "Das Team will Anzeige und Prüffälle parallel entwickeln. Du zeichnest die gemeinsame Schnittstelle und die spätere Prüfung auf. Rückfragen, Zusammenführen und Nacharbeit kosten ebenfalls Zeit. Für den kleinen Retourenauftrag könnt ihr klare Teilaufträge vergeben oder diese Annahme erst kontrolliert vergleichen.",
          },
        ],
        title: "Wie organisierst du die nächste Entwicklungsrunde?",
        text: "Die physische Retoure bleibt in menschlicher Prüfung. Du organisierst ausschließlich die Softwarearbeit an Rückmeldung und Wiederaufnahme.",
        options: [
          {
            goal: goal("parallel-agent-task-boundaries", "delegation-contract"),
            action:
              "Anzeige und Prüffälle mit eigenen Ergebnissen, Dateien, Tools und Abnahme delegieren",
            consequence:
              "Du gibst jedem Coding-Agenten einen begrenzten Auftrag und die nötigen Schnittstellenbeschreibungen. Die gemeinsame Übernahmeentscheidung und die Prüfung des vollständigen Retourenablaufs bleiben bei dir.",
            target: "ownership",
          },
          {
            goal: goal(
              "compare-parallel-and-serial-agent-work",
              "controlled-comparison",
            ),
            action:
              "Serielle und parallele Bearbeitung unter gleichen Anforderungen vergleichen",
            consequence:
              "Du erfasst Ergebnisqualität, Kosten und gesamte Zeit einschließlich Rückfragen und Nacharbeit an vergleichbaren Aufgaben. Ein früherer Start allein ist kein Beleg für einen besseren Entwicklungsablauf.",
            target: "comparison",
          },
        ],
      },
      {
        id: "ownership",
        events: [
          {
            title: "Beide zeigen auf dieselbe Statusfunktion.",
            text: "Die Anzeige braucht den bestätigten Schritt; die Prüffälle brauchen denselben Stand nach einem Abbruch. Beide Agenten wollen die gemeinsame Rückgabe erweitern. Du hältst sie vor den Änderungen an und legst Eingaben, erlaubte Zustände und Fehlerfälle nebeneinander.",
          },
          {
            title: "Die Schnittstelle bekommt eine zuständige Person.",
            text: "Ihr klärt, dass die Anzeige eine Retourenkennung übergibt und einen ausdrücklich beschriebenen Status erhält. Niemand erweitert die Schnittstelle heimlich für seinen Teilauftrag. Danach entscheidest du, wie Dateibesitz und getrennte Arbeitsverzeichnisse den vereinbarten Ablauf stützen.",
          },
        ],
        title: "Welche Trennung setzt du jetzt konkret durch?",
        text: "Die gemeinsame Schnittstelle ist geklärt. Du vertiefst entweder Zuständigkeiten und Konfliktstopps oder richtest die getrennte Bearbeitung in eigenen Git-Arbeitsverzeichnissen ein.",
        options: [
          {
            goal: goal("parallel-agent-task-boundaries", "ownership-and-stop"),
            action:
              "Dateibesitz, Schnittstellenentscheidung und Stopps bei Konflikten festlegen",
            consequence:
              "Du ordnest die Dateien eindeutig zu. Braucht ein Agent andere Eingaben oder Rückgaben, hält er zur Klärung an, bevor er den gemeinsam genutzten Retourenstatus verändert.",
            target: "development",
          },
          {
            goal: goal(
              "git-worktrees-for-isolated-changes",
              "isolated-checkouts",
            ),
            action:
              "Die geklärten Teilaufträge in getrennten Git-Worktrees und Branches bearbeiten",
            consequence:
              "Jeder Agent arbeitet in seinem eigenen Projektordner; Tests, lokale Server und Ausgaben bleiben dort zugeordnet. Die gemeinsame Historie erlaubt anschließend die bewusste Prüfung und Übernahme der Änderungen.",
            target: "worktrees-end",
          },
        ],
      },
      {
        id: "comparison",
        events: [
          {
            title: "Die Rückfragen stehen mit auf der Uhr.",
            text: "Im parallelen Versuch sind die ersten Patches früher da, beim Zusammenführen fehlt aber ein gemeinsamer Fehlerzustand. Der serielle Versuch wartet länger auf den zweiten Auftrag. Du zählst die Klärung mit und vergleichst beide fertigen Ergebnisse an denselben Erwartungen.",
          },
          {
            title: "Der zweite Abbruch legt einen Fehler frei.",
            text: "Im Test wird die Verbindung zweimal kurz nacheinander unterbrochen. Danach stehen zwei Prüfvermerke zu derselben Bestätigung in der Retourenansicht. Cem soll sich auf den bestätigten Schritt verlassen können. Du begrenzt den betroffenen Ablauf und stellst den Fehler mit festen Antworten nach.",
          },
        ],
        title: "Wie sicherst du die Fortsetzung der Reparatur?",
        text: "Im betroffenen Fall kontrolliert Mira vorhandene Vermerke vor einem erneuten Versuch. Du beginnst selbst mit dem belegten Fehler oder übergibst ihn mit bestätigtem Arbeitsstand.",
        options: [
          {
            goal: goal("bug-triage-and-pr-automation", "triage-and-regression"),
            action:
              "Den doppelten Vermerk einordnen und zuerst als fehlschlagenden Regressionstest festhalten",
            consequence:
              "Du beschreibst Auswirkung und genaue Unterbrechungsfolge, hältst den Fehler mit festen Antworten rot fest und lässt erst danach die Wiederaufnahme korrigieren. Die echte Retoure wird dafür nicht erneut gebucht.",
            target: "commit",
          },
          {
            goal: goal("agent-context-handoffs", "handoff"),
            action:
              "Auftrag, Belege, Prüfstand, offene Reparatur und nächsten Schritt bestätigt übergeben",
            consequence:
              "Du trennst die funktionierende erste Wiederaufnahme vom offenen Doppelabbruch. Der übernehmende Coding-Agent nennt den verstandenen Fehler und den begrenzten nächsten Schritt, bevor er weiterarbeitet.",
            target: "handoff-end",
          },
        ],
      },
      {
        id: "development",
        events: [
          {
            title: "Die Anzeige greift hinter die vereinbarte Tür.",
            text: "Im ersten Patch liest die Retourenanzeige direkt eine interne Speicherklasse. Der vereinbarte Statusaufruf wäre ausreichend. Gleichzeitig verwendet das Beispiel für die Wiederaufnahme eine Funktion aus einer anderen Bibliotheksversion. Du markierst beide Stellen, bevor jemand den Patch übernimmt.",
          },
          {
            title: "Auch die Übernahme hat noch Arbeit offen.",
            text: "Die Agenten liefern ihre begrenzten Patches mit bisherigen Testergebnissen. Für die gemeinsame Freigabe fehlen der Versionsabgleich und die Kontrolle der Abhängigkeiten. Du hältst diese Punkte im Änderungsvorschlag fest und wählst einen nächsten Auftrag, statt den ganzen Stand als fertig zu melden.",
          },
        ],
        title: "Welches Entwicklungsproblem bearbeitest du zuerst?",
        text: "Der bisherige Retourenablauf bleibt bestehen. Du klärst passende Dokumentation, die Java-Abhängigkeiten oder den nachvollziehbaren Weg der begrenzten Änderung zur Übernahme.",
        options: [
          {
            goal: goal(
              "versioned-library-docs-with-context7",
              "versioned-docs",
            ),
            action:
              "Mit Context7 die passende Versionsdokumentation suchen und am Original prüfen",
            consequence:
              "Du vergleichst installierte Version, benötigte Wiederaufnahmefunktion und Originalbeispiel. Die Coding-KI erhält ein zum Projekt passendes Beispiel statt einer geratenen API aus einem fremden Versionsstand.",
            target: "documentation-end",
          },
          {
            goal: goal("archunit-for-java-architecture", "architecture-tests"),
            action:
              "Erlaubte Java-Abhängigkeiten und Zyklenfreiheit mit ArchUnit absichern",
            consequence:
              "Du formulierst Prüfungen für den öffentlichen Statusaufruf und verbotene Zugriffe auf Speicherinterna. Ein absichtlich unerlaubter Import muss scheitern, bevor du den bereinigten Patch erneut prüfst.",
            target: "architecture-end",
          },
          {
            goal: goal("bug-triage-and-pr-automation", "branch-review-pr"),
            action:
              "Den begrenzten Patch über Branch, Review und Pull Request mit Nachweisen führen",
            consequence:
              "Du verbindest Auftrag, Code und Prüfergebnisse im Änderungsvorschlag. Offene Versions- und Architekturfragen bleiben benannt; ihre fehlenden Nachweise sperren die vorgesehene Übernahme.",
            target: "pr-end",
          },
        ],
      },
      {
        id: "commit",
        events: [
          {
            title: "Der neue Test zeigt zweimal denselben Vermerk.",
            text: "Der Regressionstest schlägt genau am doppelten Eintrag fehl. Nach der Korrektur verwendet die Wiederaufnahme den bereits bestätigten Schritt. Der neue Test und die bisherigen Fälle bestehen. Du führst die Unterbrechungsfolge anschließend mit Cem in der Testansicht vor.",
          },
          {
            title: "Neben dem Fix liegt ein unfertiger Suchversuch.",
            text: "Im Projektordner liegt auch ein Experiment für die Suche nach Retourengründen. Es gehört nicht zum Doppelabbruch. Die vorgeschlagene Commitnachricht lautet nur „Lagerupdate“. Du willst später erkennen können, was dieser gespeicherte Stand genau repariert und welche Arbeit noch offen war.",
          },
        ],
        title: "Wie bereitest du den begrenzten Commit vor?",
        text: "Der Fix ist geprüft, das Suchexperiment bleibt getrennt. Du führst entweder die genaue Auswahl vor oder hältst die logisch zusammengehörige Reparatur mit verständlicher Nachricht fest.",
        options: [
          {
            goal: goal("focused-git-commits", "selective-staging"),
            action:
              "Nur Fehlerbehebung, Regressionstest und zugehörigen Nachweis gezielt stagen",
            consequence:
              "Du liest die ausgewählten Dateien und nötigen Teiländerungen vor dem Commit. Das unfertige Suchexperiment bleibt außerhalb; im vorgemerkten Stand liegt nur die geprüfte Reparatur der Wiederaufnahme.",
            target: "staging-end",
          },
          {
            goal: goal("focused-git-commits", "coherent-commit"),
            action:
              "Die zusammengehörige Reparatur mit Anlass und neuem Verhalten im Commit beschreiben",
            consequence:
              "Du kontrollierst den getrennten Umfang und benennst den konkreten Effekt: Nach zwei Abbrüchen entsteht bei der Wiederaufnahme kein zweiter Prüfvermerk. Das Experiment erhält keinen Platz in diesem Commit.",
            target: "commit-end",
          },
        ],
      },
    ],
    [
      {
        id: "worktrees-end",
        title: "Die getrennten Patches treffen sich in einer Prüfung.",
        paragraphs: [
          "Du prüfst Anzeige und Unterbrechungsfälle aus den eigenen Arbeitsverzeichnissen gemeinsam. Offene Änderungen bleiben auf ihren Branches. Cem erkennt in der getesteten Ansicht den bestätigten Schritt nach dem Abbruch. Die zurückgekehrte Einheit bleibt bis zur abgeschlossenen Warenprüfung gesondert behandelt; eine bessere Statusanzeige macht das fehlende Zubehör nicht vollständig.",
        ],
      },
      {
        id: "handoff-end",
        title: "Die nächste Person kennt den zweiten Abbruch.",
        paragraphs: [
          "Der übernehmende Agent nennt den offenen Regressionstest, die zwei Unterbrechungen und Miras vorläufige Kontrolle. Du bestätigst den begrenzten nächsten Auftrag. Die Reparatur ist damit noch nicht fertig, aber der belegte Fehler geht nicht verloren. Cem kann die Retoure mit dem vorhandenen Verfahren weiterprüfen, ohne einem doppelt angezeigten Vermerk zu vertrauen.",
        ],
      },
      {
        id: "documentation-end",
        title: "Das Beispiel passt zur eingebauten Bibliothek.",
        paragraphs: [
          "Das am Original geprüfte Beispiel verwendet die verfügbare Funktion; der begrenzte Test bestätigt sie im Projekt. Speicherzugriff und vollständige Übernahme behalten eigene offene Schritte. Cem arbeitet mit der bisherigen geprüften Ansicht weiter. Auf seinem Prüftisch wartet die unvollständige Retoure weiterhin auf ihre fachliche Entscheidung.",
        ],
      },
      {
        id: "architecture-end",
        title: "Die Anzeige fragt nach Status, nicht nach Speicherinterna.",
        paragraphs: [
          "Der absichtlich verbotene Import lässt die ArchUnit-Prüfung scheitern. Im bereinigten Patch verwendet die Anzeige nur den vereinbarten Statusaufruf; die betroffenen Prüfungen bestehen. Versionsfrage und Übernahme bleiben getrennt offen. Du zeigst Cem den Vorschlag mit festen Daten, ohne einen neuen Zugang zu internen Speicherklassen einzuführen.",
        ],
      },
      {
        id: "pr-end",
        title:
          "Der Änderungsvorschlag verschweigt die offenen Prüfungen nicht.",
        paragraphs: [
          "Im Pull Request stehen Auftrag, Code und bisheriger Prüfstand zusammen. Die offene Versionsfrage und der unerlaubte Speicherzugriff verhindern noch die Übernahme. Mira sieht, welche Kontrolle fehlt; Cem nutzt den bestehenden Retourenablauf. Die sauber vorbereitete Entwicklungsarbeit ist ein überprüfbarer Vorschlag und kein vorgetäuschter Produktabschluss.",
        ],
      },
      {
        id: "staging-end",
        title: "Nur die Wiederaufnahme liegt im vorgemerkten Stand.",
        paragraphs: [
          "Du liest die ausgewählte Fehlerbehebung, den Regressionstest und den passenden Nachweis. Das Suchexperiment ist nicht enthalten. Zwei Abbrüche erzeugen im geprüften Fall genau einen Vermerk. Cem erkennt den bestätigten Schritt in der Testansicht. Die zusammengehörige Reparatur ist zum gesonderten Speichern vorbereitet; die physische Warenprüfung bleibt seine eigene Aufgabe.",
        ],
      },
      {
        id: "commit-end",
        title: "Die Nachricht nennt den doppelten Vermerk.",
        paragraphs: [
          "Der begrenzte Commit erklärt Anlass und Wirkung der Reparatur. Das unfertige Suchexperiment ist getrennt geblieben. Du unterbrichst den Testauftrag zweimal: Nach der Wiederaufnahme steht genau ein bestätigter Vermerk da. Cem zeigt Mira das weiterhin fehlende Zubehör. Der Softwarestand ist klar, und über den nächsten Weg der Retoure entscheiden die Menschen anhand ihrer Prüfung.",
        ],
      },
    ],
  ),
];
