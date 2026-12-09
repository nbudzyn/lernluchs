import type { Chapter, Requirement } from "./contracts";

type Scene = {
  id: string;
  title: string;
  paragraphs: readonly string[];
  action: string;
  consequence: string;
  requirement: Requirement;
};

function operationArc(
  entryId: string,
  scenes: readonly Scene[],
  ending: { id: string; title: string; paragraphs: readonly string[] },
): Chapter[] {
  return [
    ...scenes.map((scene, index) => ({
      id: index === 0 ? entryId : scene.id,
      level: index + 3,
      title: scene.title,
      paragraphs: scene.paragraphs,
      choices: [
        {
          id: `${scene.id}-action`,
          title: scene.action,
          consequence: scene.consequence,
          requirement: scene.requirement,
          next: scenes[index + 1]?.id ?? ending.id,
        },
      ],
    })),
    { ...ending, level: scenes.length + 3, choices: [] },
  ];
}

// Die vier Fortsetzungen teilen weder Kapitel noch Abschlüsse miteinander.
export const operationArcs: readonly Chapter[][] = [
  operationArc(
    "evaluated-ending",
    [
      {
        id: "eval-repository-map",
        title: "Der gute Durchschnitt versteckt einen schlechten Fall.",
        paragraphs: [
          "Deine Auswertung sieht ordentlich aus. Dann dreht eine Kollegin ihren Bildschirm zu dir: „Diese Antwort gehört zu einem anderen Kunden.“ Der Assistent hat offenbar die falschen Unterlagen erhalten. Im Java-Projekt findest du mehrere Klassen, die Tickets suchen. Welche davon hat die Anfrage deiner Kollegin verarbeitet?",
          "Du öffnest einen Codegraphen: eine Karte der Klassen und ihrer Aufrufe. Vom Eingang der Support-Anfrage aus verfolgst du, welche Suchfunktion der Server tatsächlich aufruft.",
        ],
        action: "Den fehlerhaften Ablauf im Codegraphen verfolgen",
        consequence:
          "Du verfolgst die Aufrufe vom Eingang der Anfrage bis zur Suche nach Kundenunterlagen. Damit findest du die Klassen, in denen der Fehler liegen kann.",
        requirement: {
          topicId: "codegraphs-for-large-repos",
          subtopicId: "codegraph",
        },
      },
      {
        id: "eval-find-contract",
        title: "Ein ähnlicher Name ist noch kein Aufrufer.",
        paragraphs: [
          "Die Aufrufkarte führt dich zur Funktion für die Kundensuche. Doch wer ist hier der „Kunde“: die Person, die eine Frage stellt, oder das Unternehmen, dem die Unterlagen gehören? Du suchst nach dieser Unterscheidung in den Projektdokumenten. Die Suche nach ähnlichen Bedeutungen findet den ursprünglichen Entwurf, obwohl dort andere Wörter stehen.",
          "Du legst Entwurf und Code nebeneinander. Im Editor lässt du dir anzeigen, wer die Suchfunktion aufruft und welche Kennung dabei übergeben wird. Jetzt kannst du prüfen, wo die Trennung zwischen Unternehmen verloren geht.",
        ],
        action:
          "Die Fundstelle im Text mit den Aufrufern im Editor vergleichen",
        consequence:
          "Du vergleichst die beabsichtigte Kundentrennung mit den übergebenen Suchparametern. Die Aufrufer im Editor zeigen, an welcher Stelle die Unternehmenskennung fehlt.",
        requirement: {
          topicId: "codegraphs-for-large-repos",
          subtopicId: "complementary-access",
        },
      },
      {
        id: "eval-trace-cause",
        title: "Die falsche Antwort beginnt vor dem Modell.",
        paragraphs: [
          "Du spielst die Anfrage mit erfundenen Kundendaten nach und zeichnest die einzelnen Toolaufrufe auf. Diese Aufzeichnung, der Trace, zeigt: Der Support-Agent ruft die richtige Suche auf. In den Suchparametern fehlt jedoch die Kennung des Unternehmens. Deshalb erhält er Unterlagen, die er für diese Anfrage nicht sehen darf.",
          "Du hältst Suchauftrag, übergebene Kennungen und gefundene Unterlagen getrennt fest. Die Anwendung muss den Zugriff auf die Daten prüfen. Eine Anweisung an das Modell, besser aufzupassen, würde die fehlende Zugriffsprüfung nicht reparieren.",
        ],
        action: "In der Aufzeichnung den falschen Suchauftrag finden",
        consequence:
          "Die aufgezeichnete Anfrage zeigt, welche Kennung fehlt und welche Unterlagen deshalb zurückkommen. Damit kann die Coding-KI die Suchparameter und die Zugriffsprüfung gezielt korrigieren.",
        requirement: {
          topicId: "agent-evals-and-traces",
          subtopicId: "trace-analysis",
        },
      },
      {
        id: "eval-regression-set",
        title: "Dieser Fehler soll einen festen Platz bekommen.",
        paragraphs: [
          "Die korrigierte Suche liefert für die Anfrage deiner Kollegin nur noch erlaubte Unterlagen. „Und wenn beide Kunden gleich heißen?“, fragt sie. Du ergänzt weitere Prüffälle: ähnliche Namen, fehlende Zugriffsrechte und eine Frage, zu der es gar keinen Beleg gibt.",
          "Du notierst für jeden Fall, welche Unterlagen der Assistent erhalten darf und wann er nachfragen muss. Diese Fälle laufen bei späteren Änderungen erneut. So wird der entdeckte Fehler zu einem festen Teil deiner Auswertung.",
        ],
        action:
          "Den Fehler und seine Varianten dauerhaft in die Auswertung aufnehmen",
        consequence:
          "Du prüfst die neuen Anfragen bei jeder relevanten Änderung erneut. Ein guter Durchschnitt kann nun nicht mehr verdecken, dass der Assistent fremde Unterlagen erhält oder eine nötige Rückfrage auslässt.",
        requirement: {
          topicId: "agent-evals-and-traces",
          subtopicId: "regression-feedback",
        },
      },
      {
        id: "eval-lifecycle-notice",
        title: "Die Nachricht kommt mitten in den Pilotbetrieb.",
        paragraphs: [
          "Gerade als der Fehler behoben ist, kommt eine Nachricht des Anbieters: Die verwendete Modellfassung wird abgelöst. In deiner Konfiguration steht nur ein Sammelname für das Modell. Die Bibliothek für die Modellaufrufe ist ebenfalls älter. „Welche Fassung läuft bei uns eigentlich?“, fragt deine Kollegin. Niemand weiß es sicher.",
          "Du sammelst die genaue Modellkennung, die Version der Programmierschnittstelle und die Version der verwendeten SDK-Bibliothek. Dazu kommen das erwartete Antwortformat und die Originalmeldung des Anbieters. Erst mit dieser Liste planst du die Umstellung.",
        ],
        action: "Die eingesetzten Modell- und API-Versionen erfassen",
        consequence:
          "Die Liste zeigt, welche Modellfassung und Bibliothek die Anwendung verwendet und wer ihre Ablösung betreut. Die Ankündigung ist mit der Meldung des Anbieters belegt.",
        requirement: {
          topicId: "model-and-api-lifecycle",
          subtopicId: "lifecycle-inventory",
        },
      },
      {
        id: "eval-dependency-choice",
        title: "Ein bequemes Paket bringt einen ganzen Rucksack mit.",
        paragraphs: [
          "Die Coding-KI schlägt ein Hilfspaket für die neue Modellanbindung vor. Im Beispiel ist die Antwort mit wenigen Zeilen abgerufen. Doch dein Assistent braucht von den vielen angebotenen Funktionen nur zwei. Du öffnest die Paketliste: Mit dem Helfer würden weitere Bibliotheken in deine Anwendung kommen.",
          "Du prüfst Lizenz, Pflege und die zusätzlich benötigten Pakete. Daneben legst du eine Lösung, die das SDK direkt verwendet. Welche davon löst euren kleinen Support-Fall mit vertretbarem Aufwand?",
        ],
        action: "Die Abhängigkeit am tatsächlichen Einsatz bewerten",
        consequence:
          "Du vergleichst beide Anbindungen am selben Support-Fall und hältst Nutzen, Lizenz und Pflegeaufwand fest. Du wählst die Lösung, deren zusätzliche Pakete du für diesen Einsatz begründen kannst.",
        requirement: {
          topicId: "dependency-security-assessment",
          subtopicId: "dependency-selection",
        },
      },
      {
        id: "eval-advisory",
        title: "Der Scanner liefert eine Meldung, noch keine Entscheidung.",
        paragraphs: [
          "Die Prüfung der Pakete meldet eine bekannte Schwachstelle. Betroffen ist eine Bibliothek, die ein anderes Paket mitbringt. Sie enthält einen Parser, also Code zum Einlesen und Zerlegen von Daten. Aus der Meldung geht noch nicht hervor, ob dein Support-Server diese Funktion überhaupt aufruft.",
          "Du öffnest die Originalmeldung, vergleichst die Versionsnummern und verfolgst die Aufrufer. Können Kundeneingaben den betroffenen Code erreichen? Mit diesen Antworten entscheidest du, wie dringend die Bibliothek ersetzt oder aktualisiert werden muss.",
        ],
        action:
          "Den Schwachstellenfund nach Wirkung und Erreichbarkeit einordnen",
        consequence:
          "Du hältst fest, welche Funktion betroffen ist, ob deine Anwendung sie nutzt und welche Daten dort ankommen können. Daraus leitest du den nächsten Behebungsschritt ab; ungeklärte Punkte bleiben ausdrücklich offen.",
        requirement: {
          topicId: "dependency-security-assessment",
          subtopicId: "vulnerability-triage",
        },
      },
      {
        id: "eval-recipe",
        title: "Vierzig gleiche Änderungen sind ein Muster.",
        paragraphs: [
          "Für die neue Bibliotheksfassung muss derselbe Aufruf an vierzig Stellen angepasst werden. Die Coding-KI hat die ersten drei Stellen unterschiedlich umgeschrieben. Du suchst ein passendes OpenRewrite-Rezept: eine festgelegte Regel, die diese wiederkehrende Codeänderung ausführt. An einer Projektkopie prüfst du, ob die Regel zu eurem bisherigen Code passt.",
          "Du lässt zunächst wenige Stellen ändern und vergleichst alten und neuen Code. Einen Sonderfall markierst du für die einzelne Prüfung, bevor du das Rezept auf die übrigen Stellen anwendest.",
        ],
        action:
          "Die wiederholte Transformation mit einem geprüften Rezept ausführen",
        consequence:
          "OpenRewrite führt die passende wiederkehrende Änderung aus. Du liest alle geänderten Codestellen und prüfst mit den vorhandenen Tests, ob die betroffenen Support-Abläufe weiterhin funktionieren.",
        requirement: {
          topicId: "refactorings-and-migrations-with-openrewrite",
          subtopicId: "recipe-migration",
        },
      },
      {
        id: "eval-model-switch",
        title: "Der neue Kandidat klingt sicherer, als er ist.",
        paragraphs: [
          "Die neue Modellanbindung läuft. Du gibst „Ich komme nicht rein“ ein. Das neue Modell empfiehlt sofort ein neues Konto, obwohl der Assistent in diesem Fall nachfragen sollte. Deine Kollegin erkennt die Antwort wieder: „Genau das hatten wir doch am Anfang schon.“ Die erfolgreiche Verbindung zum Anbieter hat das alte Problem nicht gelöst.",
          "Du vergleichst beide Modellfassungen an den vereinbarten Prüffragen und kontrollierst die Anweisungen zur Rückfrage. Die bisher freigegebene Fassung hältst du als Rückfall bereit, solange der Anbieter sie noch unterstützt.",
        ],
        action:
          "Die Umstellung auf das neue Modell an Freigabekriterien und einer Rückfalllösung prüfen",
        consequence:
          "Du prüfst Rückfragen, Belege und Antwortformat mit der neuen Fassung. Erst wenn die vereinbarten Anforderungen erfüllt sind, gibst du sie frei; andernfalls bleibst du vorerst bei der verfügbaren alten Fassung.",
        requirement: {
          topicId: "model-and-api-lifecycle",
          subtopicId: "evaluated-migration",
        },
      },
      {
        id: "eval-review",
        title: "Der grüne Lauf kennt deinen Auftrag nicht.",
        paragraphs: [
          "Alle ausgewählten Prüfungen sind grün. Beim Vergleich von altem und neuem Code fällt dir dennoch etwas auf: Die Coding-KI hat neben der Modellanbindung auch die Übergabe an einen Menschen geändert. Dafür gab es keinen Auftrag. „Das sah einfacher aus“, lautet ihre Begründung.",
          "Du legst den Auftrag und die vereinbarten Anforderungen neben die Codeänderungen. Für jede Änderung fragst du: Gehört sie zur Umstellung auf das neue Modell? Passt sie zum gewünschten Support-Verhalten und zu euren Projektregeln?",
        ],
        action: "Die Änderung aus mehreren Reviewperspektiven prüfen",
        consequence:
          "Du nimmst die unbeauftragte Änderung an der menschlichen Übergabe zurück. Bei den übrigen Codestellen prüfst du, ob sie die vereinbarte Umstellung auf das neue Modell richtig und nach euren Projektregeln umsetzen.",
        requirement: {
          topicId: "review-and-accept-ai-generated-changes",
          subtopicId: "review-perspectives",
        },
      },
      {
        id: "eval-acceptance",
        title: "Eine zweite Person bleibt am kritischen Fall hängen.",
        paragraphs: [
          "Deine Kollegin prüft die Änderung unabhängig und fragt: „Was sieht jemand, wenn wir gar keinen Beleg finden?“ Du führst den Fall vor. Auf dem Bildschirm steht nur „Fehler“. Du lässt die Meldung verständlich machen, führst die betroffenen Tests erneut aus und zeigst ihr den Ablauf noch einmal.",
          "Sie kann nun erkennen, dass Unterlagen fehlen und ein Mensch übernehmen muss. Du hältst fest, welche Tests du ausgeführt hast und wie ihr den Hinweis geprüft habt. Danach entscheidet ihr, ob diese Fassung übernommen wird.",
        ],
        action: "Die Übernahme anhand der ausgeführten Nachweise entscheiden",
        consequence:
          "Du gehst den gemeldeten Fall selbst durch und führst die erforderlichen Tests aus. Die Entscheidung zur Übernahme stützt sich auf den geprüften Ablauf und die vereinbarten Anforderungen.",
        requirement: {
          topicId: "review-and-accept-ai-generated-changes",
          subtopicId: "verified-acceptance",
        },
      },
    ],
    {
      id: "eval-release-ending",
      title: "Die schwierige Anfrage bleibt auf dem Tisch.",
      paragraphs: [
        "Am Montag öffnet deine Kollegin wieder die Anfrage mit den ähnlichen Kundennamen. Der Assistent erhält nur Unterlagen des richtigen Unternehmens. Wo ein Beleg fehlt, fragt er nach. Ihr lest den Entwurf und öffnet die zugehörigen Fundstellen. „Jetzt sehe ich, woher die Antwort kommt“, sagt sie und gibt den Text weiter.",
        "Die neue Modellfassung ist für den vereinbarten Einsatz freigegeben. Die Fehlerfälle bleiben in eurer Auswertung. In der Wartungsliste steht, wer die nächste Ankündigung des Anbieters prüft. Du klappst den Laptop zu; die offene Anfrage deiner Kollegin ist beantwortet.",
      ],
    },
  ),
  operationArc(
    "approval-ending",
    [
      {
        id: "approval-preview-design",
        title: "Dein Ja gilt dem falschen Ticket.",
        paragraphs: [
          "Das Ticket wartet auf dein Ja. Während der Bestätigungsdialog offen ist, ergänzt der Assistent im Hintergrund den Text. „Moment, den Satz habe ich nicht freigegeben“, sagt deine Kollegin. Du stoppst den Versand. Der Dialog muss zeigen, welchen Inhalt ihr gerade bestätigt.",
          "Du zeichnest eine Ticketvorschau mit Empfänger, vollständigem Text und Fassungsnummer. Diese Anzeige soll zusammen mit den Schaltflächen zum Bestätigen und Ablehnen wiederverwendbar sein.",
        ],
        action: "Eine wiederverwendbare Ticketvorschau entwerfen",
        consequence:
          "Du entwirfst die gemeinsame Anzeige für Ticketinhalt, Empfänger und Bestätigung. Die Coding-KI erhält eine Skizze, auf der zu sehen ist, welches Ticket der angezeigte Knopf freigibt.",
        requirement: {
          topicId: "ui-design-system-workflow",
          subtopicId: "design-components",
        },
      },
      {
        id: "approval-preview-states",
        title: "Der schönste Entwurf zeigt keinen Fehlerzustand.",
        paragraphs: [
          "Die erste Ticketvorschau sieht gut aus. Dann lässt du den Server im Test langsamer antworten: Der alte Freigabeknopf bleibt aktiv, obwohl der neue Text noch lädt. Mit einem langen Betreff verschwindet außerdem der Empfänger aus dem Blick.",
          "Du zeigst dem Team die Anzeige mit leeren Feldern, beim Laden, nach einer Änderung und nach einem Fehler. Für jeden Fall besprecht ihr, was sichtbar sein muss und ob der Versandknopf bedienbar sein darf.",
        ],
        action: "Die Ticketvorschau beim Laden, Ändern und bei Fehlern prüfen",
        consequence:
          "Du prüfst die umgesetzte Anzeige mit den verschiedenen Testtickets. Die Schaltfläche gibt nur die vollständig angezeigte aktuelle Fassung frei.",
        requirement: {
          topicId: "ui-design-system-workflow",
          subtopicId: "component-states",
        },
      },
      {
        id: "approval-hostile-title",
        title: "Im Betreff steht plötzlich HTML.",
        paragraphs: [
          "Du gibst einem Testticket den Betreff „<b>Passwort vergessen</b>“. Die Vorschau zeigt ihn fett an, statt die eingegebenen Zeichen zu zeigen. Dein Browser interpretiert die Kundenangabe als HTML. So könnten auch gefährlichere Eingaben in die Anzeige gelangen.",
          "Du lässt den Betreff über eine sichere Textausgabe anzeigen. Bei Links prüft die Anwendung zusätzlich das Ziel. Dass der Assistent einen Text in seinen Entwurf aufgenommen hat, macht ihn noch nicht vertrauenswürdig.",
        ],
        action:
          "Kundenangaben als Text und Links mit geprüften Zielen anzeigen",
        consequence:
          "Die Anzeige verwendet sichere DOM-Schnittstellen des Browsers für Text. Du prüfst die tatsächlich verwendeten Textfelder und Links mit Eingaben, die sonst als HTML oder unerlaubtes Linkziel behandelt würden.",
        requirement: {
          topicId: "web-xss-and-safe-dom",
          subtopicId: "safe-output",
        },
      },
      {
        id: "approval-accessible-review",
        title: "Ohne Maus verschwindet die letzte Kontrolle.",
        paragraphs: [
          "Du willst ein Ticket ohne Maus ablehnen. Beim Drücken der Tabulatortaste springt die Markierung hinter den Dialog; du findest den Ablehnen-Knopf nicht mehr. Neben dir vergrößert ein Kollege die Schrift. Nun schiebt sich ein Platzhalter über den Empfängernamen.",
          "Ihr geht den Ablauf im Browser gemeinsam durch. Du ersetzt die Platzhalter durch echte Beispieldaten und lässt Tastaturreihenfolge, Beschriftungen und Abstände korrigieren. Danach versucht ihr das Bestätigen und Ablehnen erneut.",
        ],
        action:
          "Lesbarkeit, Interaktion und Barrierefreiheit der Freigabe prüfen",
        consequence:
          "Du prüfst, ob Empfänger und Inhalt lesbar bleiben und alle Schaltflächen mit der Tastatur erreichbar sind. Bestätigen und Ablehnen funktionieren auch mit vergrößerter Schrift und auf einem schmalen Bildschirm.",
        requirement: {
          topicId: "ui-design-system-workflow",
          subtopicId: "visual-review",
        },
      },
      {
        id: "approval-tool-connection",
        title: "Das Ticketsystem bekommt eine neue Schnittstelle.",
        paragraphs: [
          "Das Team des Ticketsystems bietet eine neue Anbindung über MCP an. Dieses Protokoll beschreibt, wie dein Assistent Tools finden und aufrufen kann. Das Angebot enthält sowohl eine Ticketsuche als auch das Anlegen neuer Tickets. „Kann er jetzt einfach senden?“, fragt deine Kollegin.",
          "Du bindest zuerst die Suche an und prüfst, welche Kennungen sie erwartet und welche Ticketdaten sie zurückgibt. Die Anwendung kontrolliert weiterhin den Datenzugriff. Den Aufruf zum Anlegen eines Tickets lässt sie erst nach eurer Bestätigung des konkreten Entwurfs zu.",
        ],
        action: "Ticketsuche und Ticketanlage kontrolliert über MCP anbinden",
        consequence:
          "Der Support-Assistent kann die MCP-Tools verwenden. Du prüfst Eingaben, Rückgaben und Fehler; die Anwendung erzwingt dabei weiterhin Datenzugriff und die Bestätigung vor dem Versand.",
        requirement: {
          topicId: "agent-protocol-integration",
          subtopicId: "tool-protocol",
        },
      },
      {
        id: "approval-specialist-task",
        title: "Der Spezialist antwortet später.",
        paragraphs: [
          "Bei schwierigen Fällen hilft ein Diagnose-Agent des Fachteams. Du schickst ihm einen Testfall zu einem wiederholt gesperrten Konto. Zuerst fragt er nach der genauen Fehlermeldung. Seine Diagnose kommt erst später. Dein Support-Assistent darf die erste Rückfrage nicht schon als fertiges Ergebnis anzeigen.",
          "Du erprobst dafür A2A, ein Protokoll für Nachrichten und Aufgaben zwischen Agenten. Du verfolgst, welcher Auftrag noch läuft, welcher eine Rückfrage hat und welcher ein Ergebnis liefert. Über das daraus vorbereitete Ticket entscheidet weiterhin ein Mensch.",
        ],
        action:
          "Den Diagnose-Agenten mit klar erkennbaren Aufträgen und Ergebnissen verbinden",
        consequence:
          "Du verbindest die beiden Agenten über A2A und ordnest Rückfragen und Ergebnisse dem jeweiligen Auftrag zu. Mit Testfällen prüfst du auch einen Fehler und den Abbruch eines laufenden Auftrags.",
        requirement: {
          topicId: "agent-protocol-integration",
          subtopicId: "agent-protocol",
        },
      },
      {
        id: "approval-transition-map",
        title: "Zwei Antworten treffen in falscher Reihenfolge ein.",
        paragraphs: [
          "Du änderst einen Ticketentwurf, während der Diagnose-Agent noch arbeitet. Seine Antwort trifft danach ein und erscheint neben der neuen Fassung. „Aber die Diagnose gehört noch zum alten Text“, sagt deine Kollegin. Auf dem Bildschirm ist das nicht zu erkennen.",
          "Du zeichnest auf, welche Schritte aufeinander folgen dürfen: Entwurf erstellen, Diagnose anfragen, Ergebnis prüfen, Ticket freigeben und senden. Zu jeder Diagnose speichert die Anwendung, auf welche Entwurfsfassung sie sich bezieht. Du markierst auch Ablehnen und Abbrechen als eigene Möglichkeiten.",
        ],
        action:
          "Die Schritte und Übergänge des Ablaufs ausdrücklich modellieren",
        consequence:
          "Die Anwendung ordnet jede Diagnose ihrer Entwurfsfassung zu. Du prüfst die erlaubte Reihenfolge ebenso wie Ablehnen, Abbrechen und ein verspätetes Ergebnis zu einem inzwischen geänderten Ticket.",
        requirement: {
          topicId: "coding-harness-design",
          subtopicId: "explicit-transitions",
        },
      },
      {
        id: "approval-harness-wall",
        title: "Ein Diagnoseversuch will ins freie Netz.",
        paragraphs: [
          "Beim Test will der Support-Agent eine Internetadresse aus einer Kundenanfrage öffnen. Sie gehört zu keinem freigegebenen Dienst. Würde die Anwendung den Aufruf ausführen, könnten Daten den vorgesehenen Support-Ablauf verlassen. Du brichst den Versuch ab.",
          "Du legst in der Ausführungsumgebung fest, welche Tools, Dateien und Netzwerkziele erreichbar sind. Die Anwendung prüft außerdem, welche Aktion im aktuellen Schritt erlaubt ist. Eine Anweisung im Modellprompt allein würde den unerlaubten Aufruf nicht verhindern.",
        ],
        action: "Tools, Daten und Netzwerkzugriff technisch begrenzen",
        consequence:
          "Du prüfst, dass die abgeschottete Ausführungsumgebung den Aufruf zur fremden Adresse blockiert. Danach gehst du die erlaubte Ticketsuche und den bestätigten Versand erneut durch.",
        requirement: {
          topicId: "coding-harness-design",
          subtopicId: "harness-boundaries",
        },
      },
      {
        id: "approval-editor-agent",
        title: "Der Editor braucht eine andere Verbindung.",
        paragraphs: [
          "Für die nächste Änderung an der Ticketanzeige möchte dein Team einen anderen Coding-Agenten im vorhandenen Editor nutzen. Ihr wollt ihm dort einen Auftrag geben und seine Änderungen an den Projektdateien sehen. Das betrifft eure Entwicklungsarbeit; der Support-Chat erhält dadurch kein neues Tool.",
          "Du erprobst ACP, das Protokoll zwischen Editor und Coding-Agent. Vorher prüfst du, welche Protokollfassung beide unterstützen. Du legst fest, welche Projektdateien der Coding-Agent lesen und ändern darf und welche Befehle er ausführen kann.",
        ],
        action:
          "Editor und Coding-Agent über die passende ACP-Revision verbinden",
        consequence:
          "Du verbindest Editor und Coding-Agent über die gemeinsam unterstützte ACP-Fassung. An einer kleinen Anzeigeänderung prüfst du die angezeigten Codeänderungen und den Zugriff auf Projektdateien und Befehle.",
        requirement: {
          topicId: "agent-protocol-integration",
          subtopicId: "client-protocol",
        },
      },
      {
        id: "approval-enforced-workflow",
        title: "Der Schnellweg lässt die Prüfung aus.",
        paragraphs: [
          "Du probierst den Versandaufruf direkt aus, ohne den Bestätigungsdialog zu öffnen. Der Server legt das Ticket trotzdem an. Im Team wird es still. „Dann schützt uns der Knopf ja gar nicht“, sagt deine Kollegin. Die Anzeige war abgesichert, der Serveraufruf noch nicht.",
          "Du lässt den Server vor dem Anlegen des Tickets prüfen, ob der Nutzer die Aktion ausführen darf und genau diese Fassung bestätigt hat. Abgelaufene, abgelehnte und nachträglich geänderte Entwürfe weist er zurück. Danach versuchst du den direkten Aufruf erneut.",
        ],
        action: "Pflichtprüfungen und Freigabe am riskanten Übergang erzwingen",
        consequence:
          "Du prüfst, dass nur ein berechtigter Nutzer eine aktuell bestätigte Ticketfassung senden kann. Direkte Aufrufe ohne Bestätigung und Aufrufe für geänderte oder abgelehnte Entwürfe scheitern vor der Ticketanlage.",
        requirement: {
          topicId: "automation-value-and-gates",
          subtopicId: "controlled-workflow",
        },
      },
    ],
    {
      id: "approval-desk-ending",
      title: "Diesmal weißt du, wozu du Ja sagst.",
      paragraphs: [
        "Auf dem Bildschirm stehen Empfänger, Text und Fassung des Tickets nebeneinander. Die Diagnose gehört sichtbar zu diesem Entwurf. Du änderst einen Satz; die alte Freigabe verfällt. Ihr lest die neue Fassung und bestätigt sie erneut. Im Verlauf erscheint der Versand genau dieses Tickets.",
        "Deine Kollegin übernimmt die nächste Anfrage mit der Tastatur. Sie liest den Entwurf und lehnt ihn ab. Es wird kein Ticket angelegt. „Gut, ich will vorher noch etwas nachfragen“, sagt sie. Du bleibst neben ihr sitzen, bis der passende Entwurf fertig ist und von ihr bestätigt beim Empfänger ankommt.",
      ],
    },
  ),
  operationArc(
    "bounded-ending",
    [
      {
        id: "bounded-repeatable-skill",
        title: "Der kurze Auftrag wird jeden Morgen neu erklärt.",
        paragraphs: [
          "Nach dem Verbindungsabbruch schaust du im Ticketsystem nach: Das Ticket wurde bereits angelegt. Die Anwendung verhindert einen zweiten Schreibversuch für denselben Auftrag. Du begrenzt Dauer und Versuche; bleibt das Ergebnis unklar, übernimmt ein Mensch. Dein Support-Assistent bleibt bei diesem kurzen Ablauf. Bei seiner Weiterentwicklung erklärst du der Coding-KI jedoch jeden Morgen dieselbe Arbeit: Fehler nachstellen, passende Tests wählen und die Codeänderungen prüfen. Heute hat sie die Vorbereitung ausgelassen. Du verlierst den halben Vormittag mit der Fehlersuche.",
          "Du schreibst das wiederkehrende Vorgehen als Skill auf, eine abrufbare Arbeitsanleitung für die Coding-KI. Testbefehle und Beispiele verlinkst du beim jeweiligen Schritt. Diese Anleitung liegt im Entwicklungsprojekt; sie ist keine Anweisung für den Support-Chat.",
        ],
        action: "Die wiederkehrende Entwicklungsprozedur als Skill verwenden",
        consequence:
          "Die Coding-KI arbeitet die geprüfte Anleitung ab. Die Beispiele und Testbefehle liest sie erst beim jeweiligen Schritt; du musst ihr die gesamte Vorbereitung nicht jedes Mal neu erklären.",
        requirement: {
          topicId: "agent-skills-and-commands",
          subtopicId: "skill-procedure",
        },
      },
      {
        id: "bounded-skill-rights",
        title: "Die Anleitung ist kein Generalschlüssel.",
        paragraphs: [
          "In der Skill-Anleitung steht „Tests ausführen“. Deine Kollegin fragt: „Darf der Coding-Agent dann jeden Befehl auf dem Rechner starten?“ Du öffnest die Einstellungen der Entwicklungsumgebung. Die Anleitung beschreibt den gewünschten Arbeitsschritt; welche Dateien und Befehle erreichbar sind, muss die Umgebung gesondert begrenzen.",
          "Du trennst drei Dinge: dauerhafte Regeln des Projekts, die einzelnen Schritte der Arbeitsanleitung und die technisch erlaubten Zugriffe. Ein Satz in der Anleitung kann dem Coding-Agenten keine zusätzlichen Rechnerrechte geben. Der Support-Chat liest diese Entwicklungsanleitung nicht.",
        ],
        action:
          "Projektregeln, Skill-Verfahren und Toolrechte getrennt festlegen",
        consequence:
          "Du legst Projektregeln und Skill-Anleitung getrennt ab und begrenzt Dateizugriff und Befehle in der Entwicklungsumgebung. Danach prüfst du einen erlaubten Testaufruf und einen gesperrten Zugriff.",
        requirement: {
          topicId: "agent-skills-and-commands",
          subtopicId: "rules-and-permissions",
        },
      },
      {
        id: "bounded-output",
        title: "Zwanzig Seiten Grün verdecken eine rote Zeile.",
        paragraphs: [
          "Beim nächsten Testlauf scrollen lange Listen bestandener Prüfungen vorbei. Die Coding-KI meldet „alles erledigt“. Am Ende des Protokolls findest du jedoch einen fehlgeschlagenen Test. Du stoppst die Änderung und öffnest seine vollständige Fehlermeldung.",
          "Du lässt erfolgreiche Prüfungen knapp zusammenfassen. Fehlerdetails und Exitcode, die Kennzahl des Prozessergebnisses, müssen erhalten bleiben. Das vollständige Protokoll bleibt erreichbar, damit du die Kurzfassung mit dem Original vergleichen kannst.",
        ],
        action: "Toolausgaben gezielt verdichten und gegen das Original prüfen",
        consequence:
          "Du vergleichst kurze und vollständige Ausgabe. Die fehlgeschlagene Prüfung und ihr Exitcode bleiben erkennbar; wiederholte Erfolgsmeldungen nehmen weniger Platz ein.",
        requirement: {
          topicId: "token-efficiency-tools",
          subtopicId: "output-compression",
        },
      },
      {
        id: "bounded-context",
        title: "Die Zusammenfassung hat das wichtigste Nein verloren.",
        paragraphs: [
          "Für einen neuen Arbeitslauf erhält die Coding-KI eine Zusammenfassung des bisherigen Auftrags. Darin steht, der Support-Assistent dürfe Tickets automatisch schließen. Du öffnest die ursprüngliche Anforderung: „Tickets bleiben offen, bis ein Mensch sie schließt.“ Beim Kürzen ist genau diese Grenze verloren gegangen.",
          "Du korrigierst die Zusammenfassung und verlinkst die Originalanforderung. Ebenso gehst du die bisherigen Entscheidungen und offenen Fragen durch. Die Coding-KI kann die genauen Formulierungen vor der nächsten Änderung erneut nachlesen.",
        ],
        action:
          "Den bisherigen Auftrag mit verlinkten Originalstellen zusammenfassen",
        consequence:
          "Du prüfst die Kurzfassung an den ursprünglichen Anforderungen und Entscheidungen. Ihre Fundstellen bleiben verlinkt; insbesondere das Verbot des automatischen Schließens ist wieder eindeutig.",
        requirement: {
          topicId: "token-efficiency-tools",
          subtopicId: "context-compression",
        },
      },
      {
        id: "bounded-answer",
        title: "Eine Antwort ohne nächsten Schritt kostet wieder Zeit.",
        paragraphs: [
          "Die Coding-KI liefert eine lange Erklärung zum behobenen Fehler. Du suchst darin, welche Datei sie geändert hat und ob der Test zum automatischen Schließen ausgeführt wurde. Nach zwei Absätzen weißt du es noch immer nicht.",
          "Du bittest um eine kurze Rückmeldung: Was verhält sich jetzt anders? Welche Prüfungen liefen mit welchem Ergebnis? Was ist noch offen? Danach kannst du entscheiden, ob du den sichtbaren Ablauf selbst prüfst oder zuerst einen fehlenden Test brauchst.",
        ],
        action: "Die Agentenantwort auf die benötigten Informationen begrenzen",
        consequence:
          "Die kurze Antwort nennt geänderte Dateien, Verhalten, ausgeführte Prüfungen und offene Arbeit. Du vergleichst sie mit dem Arbeitsstand, bevor du den nächsten Schritt freigibst.",
        requirement: {
          topicId: "token-efficiency-tools",
          subtopicId: "concise-responses",
        },
      },
      {
        id: "bounded-reuse",
        title: "Die dritte ähnliche Hilfsfunktion fällt dir auf.",
        paragraphs: [
          "Du liest die geänderten Codestellen und entdeckst eine neue Funktion für Fehlerhinweise. Im selben Modul gibt es bereits eine, die aus einem Fehlercode eine verständliche Meldung macht. „Warum haben wir das jetzt zweimal?“, fragst du die Coding-KI.",
          "Ihr prüft die vorhandene Funktion mit dem neuen Fehlerfall. Sie liefert genau die benötigte Meldung. Du lässt die zusätzliche Funktion entfernen und den neuen Aufrufer an die vorhandene anschließen.",
        ],
        action: "Die passende vorhandene Funktion wiederverwenden",
        consequence:
          "Der neue Aufrufer verwendet die vorhandene Funktion für Fehlerhinweise. Ein Test zeigt, dass sie auch den neuen Fehlercode richtig behandelt.",
        requirement: {
          topicId: "token-efficiency-tools",
          subtopicId: "code-reuse",
        },
      },
      {
        id: "bounded-automation-pilot",
        title: "Die Abkürzung muss ihren Preis zeigen.",
        paragraphs: [
          "Fehler nachstellen, Tests auswählen, Codeänderungen prüfen: Diese Vorbereitung ist inzwischen so klar, dass du Teile automatisch starten lassen kannst. „Spart uns das wirklich Zeit?“, fragt deine Kollegin. Ihr wählt vergleichbare kleine Aufgaben und bearbeitet sie mit und ohne die Hilfe.",
          "Du misst vom Auftrag bis zum geprüften Ergebnis. Auch den Aufwand für das Lesen der Codeänderungen und nötige Korrekturen hältst du im Protokoll des Versuchs fest. Erst danach entscheidest du, ob ihr die Hilfe für solche Aufgaben weiterverwendet.",
        ],
        action:
          "Die automatische Vorbereitung an vergleichbaren Aufgaben ausprobieren",
        consequence:
          "Du vergleichst Zeitaufwand und Ergebnisqualität einschließlich Kontrolle und Nacharbeit. Damit kannst du begründen, ob die automatische Vorbereitung bei diesen Aufgaben hilft.",
        requirement: {
          topicId: "automation-value-and-gates",
          subtopicId: "automation-pilot",
        },
      },
      {
        id: "bounded-blocking-gates",
        title: "Ein roter Test darf nicht nur eine Nachricht sein.",
        paragraphs: [
          "Beim Versuch meldet die Coding-KI einen fehlgeschlagenen Test und will die Änderung trotzdem als fertig markieren. Die Fehlermeldung ist richtig angekommen; nur hält sie den Ablauf nicht auf. Du öffnest das Programm, das die Arbeitsschritte des Agenten startet und ihre Ergebnisse auswertet.",
          "Dort lässt du vor dem Fertigmelden die Pflichtprüfungen ausführen und ihre Exitcodes auswerten. Du baust absichtlich einen bekannten Fehler ein: Solange eine Prüfung scheitert, muss das Programm den nächsten Schritt blockieren.",
        ],
        action:
          "Pflichtprüfungen mit auswertbaren Exitcodes blockierend verankern",
        consequence:
          "Das ausführende Programm stoppt bei einer fehlgeschlagenen Pflichtprüfung. Du prüfst beide Fälle: Der absichtliche Fehler blockiert das Fertigmelden; nach der Korrektur lässt sich der Schritt wieder ausführen.",
        requirement: {
          topicId: "deterministic-agent-verification-gates",
          subtopicId: "blocking-gates",
        },
      },
      {
        id: "bounded-event-hooks",
        title: "Die letzte Änderung kam nach dem letzten Test.",
        paragraphs: [
          "Nach den bestandenen Tests ändert die Coding-KI noch eine Zeile im Code zum Einlesen der Daten. Die kleine Korrektur verändert versehentlich das Ergebnis. Der vorherige Testlauf sagt nichts über diese neue Zeile aus.",
          "Du richtest einen Hook ein: eine festgelegte Reaktion auf ein Ereignis im Arbeitsablauf. Nach einer solchen Codeänderung startet er die vorgesehenen Prüfungen. Schlägt eine fehl, darf die Änderung nicht als geprüft fertiggemeldet werden.",
        ],
        action: "Die festgelegte Prüfung durch einen Ereignis-Hook auslösen",
        consequence:
          "Du änderst die betreffende Zeile absichtlich falsch. Der Hook startet die Prüfung; ihr Fehler blockiert das Fertigmelden. Nach der Korrektur prüfst du den erfolgreichen Ablauf erneut.",
        requirement: {
          topicId: "deterministic-agent-verification-gates",
          subtopicId: "event-hooks",
        },
      },
      {
        id: "bounded-task-evaluation",
        title: "Grün kann immer noch am Bedarf vorbeigehen.",
        paragraphs: [
          "Die Prüfungen blockieren fehlerhaften Code zuverlässig. Trotzdem bearbeitet die Coding-KI bei einem Probeauftrag die falsche Meldung: Sie verbessert den Text für ein gesperrtes Konto, obwohl du die Meldung bei fehlenden Unterlagen ändern wolltest. Der Code funktioniert, die Aufgabe ist nicht erledigt.",
          "Du ergänzt typische Arbeitsaufträge mit klaren Erwartungen an das Ergebnis. Beim Auswerten prüfst du zusätzlich, ob der Agent den richtigen Fall bearbeitet, beim vereinbarten Umfang bleibt und wie viel Nacharbeit entsteht.",
        ],
        action:
          "Zusätzlich typische Agentenaufträge am gewünschten Ergebnis prüfen",
        consequence:
          "Du prüfst die Auftragserfüllung zusätzlich zu den festen Codeprüfungen. Unklare Anforderungen oder ein unpassendes Ergebnis gehen zur menschlichen Klärung zurück.",
        requirement: {
          topicId: "deterministic-agent-verification-gates",
          subtopicId: "eval-complement",
        },
      },
    ],
    {
      id: "bounded-morning-ending",
      title: "Am nächsten Morgen bleibt der Auftrag klein.",
      paragraphs: [
        "Du gibst der Coding-KI einen neuen kleinen Fehlerfall. Sie liest die nötigen Projektdateien und startet die vorgesehenen Prüfungen. Dann fragt sie: „Soll diese Meldung auch erscheinen, wenn nur ein einzelner Beleg fehlt?“ Du beantwortest die Frage, bevor sie den Code ändert.",
        "Nebenan liest deine Kollegin den Antwortentwurf des Support-Assistenten. Sie ergänzt einen Satz und verschickt ihn selbst. Du nimmst deinen Kaffee vom Fensterbrett. Auf deinem Bildschirm steht ein klarer Änderungsauftrag; auf ihrem eine beantwortete Kundenfrage.",
      ],
    },
  ),
  operationArc(
    "durable-ending",
    [
      {
        id: "durable-delegation",
        title: "Nach der Wiederaufnahme warten zwei unabhängige Aufgaben.",
        paragraphs: [
          "Dein Support-Assistent setzt den unterbrochenen Auftrag fort, ohne das Ticket noch einmal anzulegen. Für den nächsten Versuch fehlen dir zwei Dinge: eine verständliche Fehleranzeige und Prüffälle für die Wiederaufnahme. „Können wir das getrennt bearbeiten?“, fragt deine Kollegin.",
          "Du schreibst zwei Aufträge für unterstützende Coding-Agenten. Jeder bekommt die nötigen Dateien und Anforderungen, erlaubte Tools und ein überprüfbares Ergebnis. Die Entscheidung, wie beide Ergebnisse zusammen in die Anwendung kommen, bleibt bei dir.",
        ],
        action:
          "Die unabhängigen Teilaufträge mit klaren Ergebnissen delegieren",
        consequence:
          "Du vergibst zwei begrenzte Teilaufträge an Subagents, also unterstützende Agenten. Beide wissen, welche Dateien sie benötigen und woran du ihr Ergebnis prüfen wirst; ihre Ergebnisse führst du selbst zusammen.",
        requirement: {
          topicId: "parallel-agent-task-boundaries",
          subtopicId: "delegation-contract",
        },
      },
      {
        id: "durable-ownership",
        title: "Beide wollen dieselbe Datei ändern.",
        paragraphs: [
          "Vor dem Start wollen beide Agenten dieselbe Funktion ändern: Sie erhält eine Auftragskennung und liefert zurück, ob der Auftrag läuft, fehlgeschlagen oder abgeschlossen ist. Die Fehleranzeige und die Prüffälle hängen von dieser Rückgabe ab. Zwei unterschiedliche Änderungen würden nicht zusammenpassen.",
          "Du legst Eingabe und Rückgabe der Funktion zunächst fest und teilst die übrigen Dateien eindeutig zu. Braucht einer der Agenten eine andere Rückgabe, soll er anhalten und fragen. Wer eine Datei bearbeiten darf, darf damit nicht automatisch die gemeinsam genutzte Schnittstelle ändern.",
        ],
        action: "Dateibesitz, Entscheidungen und Stopps vorab festlegen",
        consequence:
          "Du legst fest, wer welche Datei ändern darf und wer über die gemeinsame Schnittstelle entscheidet. Bei einem Konflikt stoppen die Teilaufträge zur Klärung, bevor sie widersprüchlichen Code schreiben.",
        requirement: {
          topicId: "parallel-agent-task-boundaries",
          subtopicId: "ownership-and-stop",
        },
      },
      {
        id: "durable-worktrees",
        title: "Ein gemeinsamer Ordner ist keine getrennte Werkbank.",
        paragraphs: [
          "Du bereitest für die beiden Aufträge eigene Git-Worktrees vor: getrennte Projektordner desselben Repositorys, jeder mit einem eigenen Branch. Beide Agenten beginnen beim gleichen gespeicherten Stand, ändern aber nicht dieselben Dateien auf der Festplatte.",
          "Vor dem Start prüfst du die Ordnerzuordnung. Jeder Testlauf und lokale Server arbeitet im passenden Ordner und mit eigenen Ausgabedateien. Später musst du weiterhin kontrollieren, ob Fehleranzeige und Prüffälle fachlich zusammenpassen.",
        ],
        action: "Die Änderungen in getrennten Git-Worktrees bearbeiten",
        consequence:
          "Die Agenten arbeiten in getrennten Ordnern und Branches mit gemeinsamer Git-Historie. Du vergleichst anschließend ihre Codeänderungen und prüfst die zusammengeführte Anwendung.",
        requirement: {
          topicId: "git-worktrees-for-isolated-changes",
          subtopicId: "isolated-checkouts",
        },
      },
      {
        id: "durable-versioned-docs",
        title: "Das Beispiel gehört zur nächsten Version.",
        paragraphs: [
          "Ein Coding-Agent zeigt dir ein kurzes Beispiel für die neue Fehleranzeige. Du versuchst es im Projekt; die verwendete Bibliotheksfunktion existiert dort nicht. Das Beispiel gehört zur nächsten Version. Du suchst mit Context7 nach der Anleitung für die Bibliotheksversion, die eure Anwendung tatsächlich verwendet.",
          "Du öffnest auch die Originaldokumentation des Herstellers und vergleichst die Fundstellen. Erst dann entscheidet ihr, ob ihr mit der vorhandenen Version weiterarbeitet oder ein eigenes begrenztes Update vereinbart.",
        ],
        action:
          "Die Versionsdokumentation mit Context7 suchen und am Original prüfen",
        consequence:
          "Du prüfst die Versionsnummer und die benötigte Funktion in der Originaldokumentation. Der Agent erhält ein Beispiel, das zum vereinbarten Bibliotheksstand passt.",
        requirement: {
          topicId: "versioned-library-docs-with-context7",
          subtopicId: "versioned-docs",
        },
      },
      {
        id: "durable-handoff",
        title: "Die Ablösung braucht mehr als „fast fertig“.",
        paragraphs: [
          "Ein Teilauftrag wird vor dem letzten Testlauf an einen anderen Coding-Agenten übergeben. Die erste Notiz lautet „fast fertig“. Du öffnest die geänderten Dateien und fragst: „Welche Tests fehlen noch? Und warum gibt die Funktion diesen neuen Status zurück?“ Die Notiz beantwortet beides nicht.",
          "Du lässt Auftrag, gelesene Fundstellen, getroffene Entscheidungen und ausgeführte Tests zusammenstellen. Offene Prüfungen stehen getrennt davon. Der übernehmende Agent beschreibt, was er verstanden hat und welchen Schritt er als Nächstes ausführt.",
        ],
        action:
          "Die Fortsetzung mit belegtem Stand und bestätigter Übernahme übergeben",
        consequence:
          "Die Übergabe zeigt, welcher Code fertig ist und welche Tests noch fehlen. Du kontrollierst an der Rückmeldung des übernehmenden Agenten, ob er denselben Auftrag und den offenen Schritt verstanden hat.",
        requirement: {
          topicId: "agent-context-handoffs",
          subtopicId: "handoff",
        },
      },
      {
        id: "durable-comparison",
        title: "Mehr Aktivität ist noch kein besseres Ergebnis.",
        paragraphs: [
          "Die beiden Ergebnisse sind zusammengeführt. „Mit zwei Agenten sind wir bestimmt immer schneller“, sagt jemand. Du schaust auf die Zeit, die ihr für Rückfragen und gemeinsame Korrekturen gebraucht habt. Ein einzelner Auftrag reicht für diese Schlussfolgerung nicht aus.",
          "Ihr wählt vergleichbare Aufgaben mit denselben Anforderungen. Einmal arbeitet ein Agent die Schritte nacheinander ab, einmal bearbeiten mehrere Agenten getrennte Teile. Du erfasst Ergebnisqualität, Kosten und die gesamte Zeit einschließlich eurer Kontrolle und Nacharbeit.",
        ],
        action:
          "Serielle und parallele Arbeit unter gleichen Anforderungen vergleichen",
        consequence:
          "Du vergleichst die fertigen Ergebnisse und den gesamten Aufwand beider Arbeitsweisen. Die Schlussfolgerung gilt für die untersuchten Aufgaben; Rückfragen, Kontrolle und Korrekturen zählen mit.",
        requirement: {
          topicId: "compare-parallel-and-serial-agent-work",
          subtopicId: "controlled-comparison",
        },
      },
      {
        id: "durable-returning-bug",
        title: "Der Fehler zeigt sich erst nach dem zweiten Abbruch.",
        paragraphs: [
          "Beim nächsten gemeinsamen Versuch zeigt deine Kollegin auf zwei gleiche Tickets. Ihr habt den Auftrag zweimal kurz hintereinander unterbrochen. Ein einzelner Abbruch war geprüft; diese Folge noch nicht. Du notierst die genauen Schritte und stellst sie mit festen Antworten des Ticketsystems nach.",
          "Bevor die Coding-KI repariert, schreibst du einen Test für genau diese Folge. Er schlägt wegen des doppelten Eintrags fehl. Dieser Regressionstest soll später melden, wenn derselbe Fehler zurückkommt.",
        ],
        action:
          "Den doppelten Eintrag nachstellen und zuerst als Test festhalten",
        consequence:
          "Der neue Test zeigt den doppelten Eintrag nach zwei Abbrüchen. Erst danach lässt du die Coding-KI die Stelle ändern, an der der Auftrag nach dem zweiten Abbruch erneut gestartet wird.",
        requirement: {
          topicId: "bug-triage-and-pr-automation",
          subtopicId: "triage-and-regression",
        },
      },
      {
        id: "durable-pr-route",
        title: "Der dringende Fix braucht einen erkennbaren Weg.",
        paragraphs: [
          "Die Reparatur betrifft nur wenige Zeilen. „Können wir das schnell übernehmen?“, fragt deine Kollegin. Du legst den begrenzten Fehlerauftrag auf einen eigenen Branch. Im Pull Request, dem Vorschlag zur Übernahme der Änderung, sollen Fehlerfall, Korrektur und Tests zusammen lesbar sein.",
          "Du gehst den Weg Schritt für Schritt durch: Fehler nachstellen, Code ändern, Tests ausführen, unabhängig prüfen und über die Übernahme entscheiden. Ein automatisch gesetzter Status darf einen ausgelassenen Prüfschritt nicht verdecken.",
        ],
        action: "Den begrenzten Fix über Branch, Review und PR führen",
        consequence:
          "Der Pull Request verknüpft den Fehlerauftrag mit den geänderten Codestellen und den Testergebnissen. Vor der Übernahme prüft ihr, ob die vorgesehenen Schritte tatsächlich erfolgt sind.",
        requirement: {
          topicId: "bug-triage-and-pr-automation",
          subtopicId: "branch-review-pr",
        },
      },
      {
        id: "durable-staging",
        title: "Im Arbeitsbaum liegt auch der nächste Versuch.",
        paragraphs: [
          "Beim Vorbereiten der Reparatur entdeckst du im Projektordner auch eine unfertige Änderung an der Auswertung. Sie gehört zu einem anderen Auftrag. Wenn du jetzt alle geänderten Dateien für den Commit auswählst, landet dieses Experiment zusammen mit der Fehlerbehebung in der Historie.",
          "Du wählst nur die Dateien und einzelnen Änderungen aus, die zur Reparatur gehören. Dieses gezielte Vorbereiten heißt Staging. Danach liest du noch einmal genau den Code, der für den Commit vorgemerkt ist.",
        ],
        action: "Nur die zusammengehörigen Änderungen gezielt stagen",
        consequence:
          "Für den Commit sind nur Fehlerbehebung, zugehöriger Test und der passende Nachweis vorgemerkt. Das unfertige Experiment bleibt außerhalb; du kontrollierst die ausgewählten Änderungen vor dem Commit.",
        requirement: {
          topicId: "focused-git-commits",
          subtopicId: "selective-staging",
        },
      },
      {
        id: "durable-coherent-change",
        title: "Die Nachricht soll den Fehler erklären.",
        paragraphs: [
          "Die ausgewählten Codeänderungen beheben genau den doppelten Eintrag nach zwei Abbrüchen. Als Commitnachricht schlägt die Coding-KI „Agentenupdate“ vor. Du stellst dir vor, wie ihr in einigen Wochen nach dieser Reparatur sucht. Die Nachricht würde euch kaum helfen.",
          "Du beschreibst Anlass und Ergebnis: Nach zwei Abbrüchen legt die Wiederaufnahme kein zweites Ticket mehr an. Der gespeicherte Commit enthält genau diese zusammengehörige Änderung und lässt sich ohne das unfertige Experiment verstehen.",
        ],
        action:
          "Die fachlich zusammengehörige Änderung aussagekräftig festhalten",
        consequence:
          "Du gibst dem zusammengehörigen Commit eine Nachricht, an der Fehler und neues Verhalten erkennbar sind. Vor dem Speichern kontrollierst du noch einmal die ausgewählten Dateien und Änderungen.",
        requirement: {
          topicId: "focused-git-commits",
          subtopicId: "coherent-commit",
        },
      },
      {
        id: "durable-architecture-check",
        title: "Die Abkürzung steckt noch im Import.",
        paragraphs: [
          "Bei der letzten Codeprüfung fällt auf: Die Java-Klasse für die Anzeige greift direkt auf eine interne Speicherklasse zu. Eigentlich sollte sie nur eine Auftragskennung übergeben und den Auftragsstatus zurückbekommen. So müsste sie bei der nächsten Speicheränderung erneut angepasst werden.",
          "Du lässt den direkten Zugriff entfernen. Mit ArchUnit prüfst du anschließend die erlaubten Abhängigkeiten im Java-Code: Welche Klassen dürfen welche Schnittstellen verwenden, und wo sind gegenseitige Abhängigkeiten verboten? Zum Gegencheck baust du den unerlaubten Import kurz wieder ein. Die Prüfung muss dann scheitern.",
        ],
        action: "Die erlaubten Java-Modulabhängigkeiten mit ArchUnit absichern",
        consequence:
          "Die ArchUnit-Prüfung meldet den absichtlich unerlaubten Zugriff auf die Speicherklasse. Nach seiner Entfernung bestehen Architekturprüfung und Verhaltenstests für die Wiederaufnahme.",
        requirement: {
          topicId: "archunit-for-java-architecture",
          subtopicId: "architecture-tests",
        },
      },
    ],
    {
      id: "durable-shift-ending",
      title: "Die nächste Schicht kann übernehmen.",
      paragraphs: [
        "Du unterbrichst den Versuch noch einmal zweimal an derselben Stelle. Nach der Wiederaufnahme steht genau ein Ticket im System. Deine Kollegin für die nächste Schicht sieht den Auftrag, das bereits angelegte Ticket und die noch offene Rückfrage. Sie muss den Stand nicht aus verstreuten Chatnachrichten zusammensuchen.",
        "Die Reparatur ist geprüft und in einem verständlichen Commit festgehalten. Neben eurem Vergleich paralleler und serieller Arbeit stehen auch die gemessenen Zeiten für Kontrolle und Nacharbeit. Deine Kollegin setzt sich an den Support-Platz. „Ich habe alles, du kannst gehen“, sagt sie. Heute kommst du pünktlich nach Hause.",
      ],
    },
  ),
];
