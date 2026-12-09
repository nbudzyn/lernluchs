import type { Chapter, Requirement } from "./contracts";

type Scene = { title: string; text: string };
type Option = {
  title: string;
  consequence: string;
  requirement: Requirement;
  next: string;
};
type Decision = {
  id: string;
  preparation: readonly [Scene, Scene];
  title: string;
  text: string;
  options: readonly Option[];
};
type Ending = { id: string; title: string; text: string };

function operationStory(
  entryId: string,
  prefix: string,
  introduction: readonly [Scene, Scene],
  decisions: readonly Decision[],
  endings: readonly Ending[],
): Chapter[] {
  const decisionIds = new Set(decisions.map((decision) => decision.id));
  function destination(id: string) {
    return `${prefix}-${id}${decisionIds.has(id) ? "-before" : ""}`;
  }
  function event(id: string, scene: Scene, next: string): Chapter {
    return {
      id,
      level: 3,
      title: scene.title,
      paragraphs: [scene.text],
      choices: [],
      continuation: { id: `${id}-continue`, next },
    };
  }
  return [
    event(entryId, introduction[0], `${prefix}-arrival`),
    event(`${prefix}-arrival`, introduction[1], destination(decisions[0].id)),
    ...decisions.flatMap((decision) => [
      event(
        destination(decision.id),
        decision.preparation[0],
        `${prefix}-${decision.id}-discovery`,
      ),
      event(
        `${prefix}-${decision.id}-discovery`,
        decision.preparation[1],
        `${prefix}-${decision.id}`,
      ),
      {
        id: `${prefix}-${decision.id}`,
        level: 3,
        title: decision.title,
        paragraphs: [decision.text],
        choices: decision.options.map((option) => ({
          id: `${prefix}-${decision.id}-${option.requirement.subtopicId}`,
          title: option.title,
          consequence: option.consequence,
          requirement: option.requirement,
          next: destination(option.next),
        })),
      },
    ]),
    ...endings.map((ending) => ({
      id: destination(ending.id),
      level: 3,
      title: ending.title,
      paragraphs: [ending.text],
      choices: [],
    })),
  ];
}

export const revisedOperationArcs: readonly Chapter[][] = [
  operationStory(
    "evaluated-ending",
    "v3-eval",
    [
      {
        title: "Der Durchschnitt sieht gut aus.",
        text: "Du zeigst dem Support-Team die Auswertung eures begrenzten Assistenten. Viele Antworten passen. Eine Kollegin bleibt bei einer Anfrage hängen: „Diese Anmeldeanleitung gilt seit letzter Woche nicht mehr.“ Du legst die Antwort neben die neue freigegebene Anleitung.",
      },
      {
        title: "Zwei Anleitungen für dieselbe Frage.",
        text: "Im Projekt liegen die alte und die neue Anleitung. Auf dem Bildschirm sieht die Antwort weiterhin überzeugend aus. Du nimmst den betroffenen Fall aus der automatischen Bearbeitung und notierst Anfrage, Antwort und die erwartete Fundstelle. Jetzt könnt ihr ihn untersuchen, ohne weitere falsche Entwürfe zu verwenden.",
      },
    ],
    [
      {
        id: "investigate",
        preparation: [
          {
            title: "Die Kollegin zeigt den genauen Ablauf.",
            text: "Deine Kollegin gibt dieselbe Frage noch einmal ein. Du hältst fest, wann sie die neue Anleitung freigegeben hat und welcher Entwurf danach entstand. Die neue Datei ist lesbar; ihr wisst noch nicht, ob die Suche sie verwendet hat.",
          },
          {
            title: "Eine Stelle im Code, viele mögliche Ursachen.",
            text: "Im Java-Projekt gibt es mehrere Suchklassen. Zugleich kann der Assistent verschiedene Suchtools aufrufen. Du könntest zunächst die tatsächlichen Codeverbindungen verfolgen oder die Toolaufrufe dieses einen fehlerhaften Versuchs aufzeichnen.",
          },
        ],
        title: "Wo suchst du nach der falschen Anleitung?",
        text: "Der alte Text ist ein konkreter Anhaltspunkt. Welchen Zugang wählst du zuerst, um herauszufinden, wie er in die Antwort kam?",
        options: [
          {
            title:
              "Die beteiligten Klassen und Aufrufe im Codegraphen verfolgen",
            consequence:
              "Du verwendest eine Aufrufkarte des Projekts und findest die Funktionen, die Anleitungen laden und an die Antworterstellung weitergeben.",
            requirement: {
              topicId: "codegraphs-for-large-repos",
              subtopicId: "codegraph",
            },
            next: "source",
          },
          {
            title:
              "Den fehlerhaften Versuch mit seinen Toolaufrufen aufzeichnen",
            consequence:
              "Du wertest den Trace aus: Toolwahl, Suchparameter und zurückgegebene Textstellen. Damit siehst du, was das Modell tatsächlich erhalten hat.",
            requirement: {
              topicId: "agent-evals-and-traces",
              subtopicId: "trace-analysis",
            },
            next: "change",
          },
        ],
      },
      {
        id: "source",
        preparation: [
          {
            title: "Die Aufrufkarte endet bei einer Dateiliste.",
            text: "Die Klassenkarte führt dich zu einer Liste erlaubter Anleitungsdateien. Darin steht noch die alte Datei. Du korrigierst die Liste mit dem Support-Team und prüfst die Anfrage erneut. Nun erhält der Assistent die neue Anleitung.",
          },
          {
            title: "Der Fehlerfall ist gelöst, die Frage bleibt.",
            text: "„Wieso hat das niemand bemerkt?“, fragt deine Kollegin. Eine Projektbeschreibung verwendet andere Dateinamen als der Code. In der bisherigen Auswertung fehlte außerdem jede Frage zur geänderten Anmeldung. Ihr könnt an einer dieser beiden Ursachen weiterarbeiten.",
          },
        ],
        title: "Was soll beim nächsten Update früher auffallen?",
        text: "Für den gefundenen Fehler habt ihr einen geprüften Fix. Willst du jetzt die widersprüchlichen Fundstellen im Projekt klären oder die Auswertung um diese Fehlerfamilie erweitern?",
        options: [
          {
            title:
              "Projektbeschreibung und tatsächliche Codeverwendungen abgleichen",
            consequence:
              "Du suchst nach der fachlichen Bedeutung der Dateiliste und vergleichst die Textfundstellen mit den Aufrufern im Editor. Dabei prüfst du auch den alten Bibliotheksstand.",
            requirement: {
              topicId: "codegraphs-for-large-repos",
              subtopicId: "complementary-access",
            },
            next: "maintenance",
          },
          {
            title:
              "Veraltete und widersprüchliche Anleitungen als Prüffälle aufnehmen",
            consequence:
              "Du ergänzt Anfragen zu alten, neuen und fehlenden Belegen. Bei späteren Änderungen wertest du diese Fälle erneut aus und erkennst ähnliche Rückschritte.",
            requirement: {
              topicId: "agent-evals-and-traces",
              subtopicId: "regression-feedback",
            },
            next: "regression-end",
          },
        ],
      },
      {
        id: "change",
        preparation: [
          {
            title: "Die Aufnahme zeigt den alten Text.",
            text: "In der Aufzeichnung steht der richtige Suchaufruf, aber seine Antwort enthält die alte Anleitung. Du korrigierst die verwendete Dateiliste und prüfst den Fall mit deiner Kollegin. Erst jetzt vergleicht ihr die übrigen Codeänderungen des letzten Updates.",
          },
          {
            title: "Zusammen mit dem Text wurde die Modellanbindung geändert.",
            text: "In der Änderung steckt mehr als die neue Anleitung: Die Coding-KI hat auch einen Modellnamen ersetzt und die menschliche Übergabe geändert. Welche Modellfassung jetzt läuft, ist noch unklar. Du markierst die beiden Fragen getrennt.",
          },
        ],
        title: "Welche Änderung untersuchst du zuerst?",
        text: "Der Anleitungsfehler ist behoben. Für die weitere Freigabe willst du entweder den technischen Versionsstand klären oder die Änderungen streng gegen den vereinbarten Auftrag prüfen.",
        options: [
          {
            title:
              "Modellkennung, API- und SDK-Versionen mit ihren Fundstellen erfassen",
            consequence:
              "Du erfasst den tatsächlichen Versionsstand und die angekündigten Ablösungen. Daraus wird ein eigener, begrenzter Wartungsauftrag.",
            requirement: {
              topicId: "model-and-api-lifecycle",
              subtopicId: "lifecycle-inventory",
            },
            next: "release",
          },
          {
            title:
              "Die Codeänderungen mit Auftrag, Anforderungen und Projektregeln vergleichen",
            consequence:
              "Du prüfst jede Änderung aus mehreren Blickwinkeln und nimmst die unbeauftragte Änderung an der menschlichen Übergabe zurück.",
            requirement: {
              topicId: "review-and-accept-ai-generated-changes",
              subtopicId: "review-perspectives",
            },
            next: "review-end",
          },
        ],
      },
      {
        id: "maintenance",
        preparation: [
          {
            title: "Eine alte Bibliothek erklärt die doppelten Namen.",
            text: "Beim Vergleich von Anleitung und Code findest du zwei Fassungen derselben Bibliotheksanbindung. Eine stammt aus dem ersten One-Shot, die andere aus einem späteren Versuch. Du sammelst die betroffenen Dateien und verwendeten Paketversionen.",
          },
          {
            title: "Drei begrenzte Wartungsaufträge liegen auf dem Tisch.",
            text: "Für die neue Anbindung steht ein Hilfspaket zur Wahl. Zu einem mitgelieferten Paket gibt es eine Sicherheitsmeldung. Außerdem muss derselbe Aufruf an vielen Stellen angepasst werden. Ihr trennt diese Arbeiten, damit kein großer ungeprüfter Umbau daraus wird.",
          },
        ],
        title: "Welchen Wartungsauftrag nimmst du als Nächstes an?",
        text: "Die aktuelle Anleitung ist wieder korrekt angebunden. Für die weitere Pflege wählst du einen klar begrenzten Auftrag; die anderen bleiben mit zuständiger Person offen.",
        options: [
          {
            title:
              "Das Hilfspaket nach Nutzen, Lizenz und Pflegeaufwand auswählen",
            consequence:
              "Du vergleichst das Paket mit der direkten SDK-Anbindung am selben Support-Fall und begründest den benötigten zusätzlichen Umfang.",
            requirement: {
              topicId: "dependency-security-assessment",
              subtopicId: "dependency-selection",
            },
            next: "dependency-end",
          },
          {
            title:
              "Die Sicherheitsmeldung am tatsächlich eingesetzten Code prüfen",
            consequence:
              "Du vergleichst betroffene Version, Funktion und mögliche Eingaben. Daraus leitest du die Dringlichkeit und den nächsten Behebungsschritt ab.",
            requirement: {
              topicId: "dependency-security-assessment",
              subtopicId: "vulnerability-triage",
            },
            next: "advisory-end",
          },
          {
            title:
              "Die wiederkehrende Codeänderung mit OpenRewrite durchführen",
            consequence:
              "Du prüfst ein passendes Rezept an einer Projektkopie, liest alle geänderten Codestellen und führst die betroffenen Tests aus.",
            requirement: {
              topicId: "refactorings-and-migrations-with-openrewrite",
              subtopicId: "recipe-migration",
            },
            next: "recipe-end",
          },
        ],
      },
      {
        id: "release",
        preparation: [
          {
            title: "Die Liste macht die Ablösung greifbar.",
            text: "Du hast die genaue Modellkennung und die Bibliotheksversion gefunden. Der Anbieter unterstützt die bisherige Fassung noch für euren begrenzten Einsatz. Daneben liegt eine neue Fassung bereit, die noch nicht fachlich abgenommen ist.",
          },
          {
            title: "Eine Verbindung ist noch keine Freigabe.",
            text: "Die neue Fassung beantwortet eine mehrdeutige Frage sofort, statt nachzufragen. Die alte Fassung verhält sich wie vereinbart, braucht aber ebenfalls eine nachvollziehbare Übernahmeentscheidung für den korrigierten Stand. Du zeigst beide Ergebnisse dem Team.",
          },
        ],
        title: "Welche Fassung prüfst du für die Freigabe?",
        text: "Ihr könnt den neuen Kandidaten gezielt für die Migration untersuchen oder zuerst die korrigierte, weiterhin unterstützte Fassung vollständig abnehmen.",
        options: [
          {
            title:
              "Die Umstellung auf das neue Modell an Prüffragen, Freigabekriterien und einer Rückfalllösung prüfen",
            consequence:
              "Du vergleichst beide Fassungen, passt die Anweisungen zur Rückfrage an und gibst den neuen Kandidaten nur bei erfüllten Kriterien frei.",
            requirement: {
              topicId: "model-and-api-lifecycle",
              subtopicId: "evaluated-migration",
            },
            next: "migration-end",
          },
          {
            title:
              "Die korrigierte Fassung mit Tests und unabhängigem Review abnehmen",
            consequence:
              "Du prüfst Hinweise selbst nach, führst die erforderlichen Tests aus und entscheidest anhand des vorgeführten Support-Ablaufs über die Übernahme.",
            requirement: {
              topicId: "review-and-accept-ai-generated-changes",
              subtopicId: "verified-acceptance",
            },
            next: "acceptance-end",
          },
        ],
      },
    ],
    [
      {
        id: "regression-end",
        title: "Die alte Anleitung fällt diesmal auf.",
        text: "Du legst für einen Gegencheck die alte Dateiliste ein. Eure neue Auswertung meldet den falschen Beleg. Nach der Korrektur passt die Antwort wieder. Deine Kollegin liest den freigegebenen Text und beantwortet die Kundenanfrage. Den Abgleich der Projektdokumentation habt ihr als eigenen Auftrag notiert; dieser Fehler kann inzwischen nicht mehr still im Durchschnitt verschwinden.",
      },
      {
        id: "review-end",
        title: "Die menschliche Übergabe bleibt erhalten.",
        text: "Du zeigst deiner Kollegin die bereinigten Codeänderungen. Die neue Anleitung ist eingebunden; bei offenen Fragen übernimmt weiterhin ein Mensch. „Genau das hatten wir vereinbart“, sagt sie. Die unklare Modellkennung bleibt als begrenzter Wartungsauftrag auf eurer Liste. Ihr beantwortet die Anfrage mit dem geprüften Stand und beendet das unkontrollierte Nachbessern.",
      },
      {
        id: "dependency-end",
        title: "Die Paketliste hat einen Grund.",
        text: "Du hältst den Vergleich beider Anbindungen neben das Testergebnis. Jedes übernommene Paket hat einen begründeten Nutzen für euren Support-Fall; unnötige Helfer bleiben draußen. Die Sicherheitsmeldung und die wiederkehrenden Aufrufe haben eigene nächste Schritte. Deine Kollegin erhält die aktuelle Anleitung als Antwortentwurf. Sie liest ihn und schickt ihn ab.",
      },
      {
        id: "advisory-end",
        title: "Aus der Warnung wird ein klarer Auftrag.",
        text: "Neben der Sicherheitsmeldung stehen nun die betroffene Version, eure Verwendung und die noch offenen Fragen. Ihr entscheidet über die konkrete Behebung und begrenzt den Einsatz bis zu ihrer Prüfung entsprechend. Die alte Anleitungsdatei wird nicht mehr verwendet. Deine Kollegin kann den aktuellen Entwurf prüfen; niemand muss den Scannerfund entweder blind ignorieren oder erraten.",
      },
      {
        id: "recipe-end",
        title: "Vierzig Änderungen lassen sich nachlesen.",
        text: "Du gehst die von OpenRewrite geänderten Stellen durch. Die Tests bestätigen den vereinbarten Support-Ablauf, ein markierter Sonderfall ist einzeln geprüft. Die Wahl des Hilfspakets und die Sicherheitsmeldung bleiben getrennte Aufträge. Auf dem Bildschirm deiner Kollegin steht die neue Anmeldeanleitung. Sie legt den passenden Beleg daneben und beantwortet die wartende Anfrage.",
      },
      {
        id: "migration-end",
        title: "Die neue Fassung fragt nach.",
        text: "Du gibst „Ich komme nicht rein“ erneut ein. Die freigegebene neue Fassung fragt nach dem betroffenen Konto und verwendet die aktuelle Anleitung. Ihr habt den Kandidaten mit den vereinbarten Fällen geprüft und den verfügbaren Rückfallweg festgehalten. Deine Kollegin nickt: „Jetzt können wir damit arbeiten.“ Sie übernimmt den Antwortentwurf und schließt die offene Anfrage.",
      },
      {
        id: "acceptance-end",
        title: "Der geprüfte Stand darf bleiben.",
        text: "Die korrigierte Fassung besteht die vereinbarten Prüfungen. Einen Hinweis zum fehlenden Beleg habt ihr selbst nachgestellt und die Meldung verständlich gemacht. Ihr übernehmt diesen Stand; der neue Modellkandidat wartet auf seinen eigenen Migrationsauftrag. Deine Kollegin liest die Antwort mit der richtigen Anleitung. Die heutige Kundenanfrage kann endlich weiter.",
      },
    ],
  ),
  operationStory(
    "approval-ending",
    "v3-approval",
    [
      {
        title: "Das Ticket wartet auf dein Ja.",
        text: "Der Assistent hat ein Ticket vorbereitet. Während deine Kollegin den Bestätigungsdialog liest, ergänzt er den Text. „Moment, den Satz habe ich nicht gesehen.“ Ihr stoppt den Versand und legt beide Fassungen nebeneinander.",
      },
      {
        title: "Ein Knopf und zwei Fassungen.",
        text: "Im Dialog fehlt die Fassungsnummer. Ihr könnt nicht erkennen, welchen Text die Bestätigung betrifft. Bis das geklärt ist, bleibt der Versand gesperrt. Deine Kollegin übernimmt die aktuelle Kundenanfrage im bisherigen Ticketsystem.",
      },
    ],
    [
      {
        id: "approval",
        preparation: [
          {
            title: "Ihr ändert den Ticketentwurf erneut.",
            text: "Du öffnest ein Testticket und lässt den Assistenten einen zweiten Entwurf vorbereiten. Der Text ändert sich, der Dialog bleibt gleich. Du notierst die Schritte und die beiden Fassungen.",
          },
          {
            title: "Die Anzeige und der Server müssen zusammenpassen.",
            text: "Im UI-Entwurf skizzierst du die sichtbare Ticketvorschau. Daneben öffnest du den Code des Aufrufs, mit dem der Server ein Ticket anlegt. Beides muss dieselbe bestätigte Fassung betreffen.",
          },
        ],
        title: "Wo beginnst du mit der Absicherung?",
        text: "Du kannst zuerst die sichtbare Bestätigung verständlich entwerfen oder die serverseitigen Schritte und Prüfungen durchgängig absichern. Der Versand bleibt bis zur nötigen Prüfung begrenzt.",
        options: [
          {
            title:
              "Eine gemeinsame Anzeige für Inhalt, Empfänger und Bestätigung entwerfen",
            consequence:
              "Du gestaltest wiederverwendbare Komponenten für Vorschau und Bestätigung. Ihre Eingaben enthalten Empfänger, vollständigen Text und Fassungsnummer.",
            requirement: {
              topicId: "ui-design-system-workflow",
              subtopicId: "design-components",
            },
            next: "preview",
          },
          {
            title:
              "Die aktuelle Bestätigung vor der serverseitigen Ticketanlage erzwingen",
            consequence:
              "Du prüfst am Server Nutzerrecht, bestätigte Fassung und erlaubten Schritt. Ein direkter Aufruf ohne diese Nachweise darf kein Ticket anlegen.",
            requirement: {
              topicId: "automation-value-and-gates",
              subtopicId: "controlled-workflow",
            },
            next: "connection",
          },
        ],
      },
      {
        id: "preview",
        preparation: [
          {
            title: "Die neue Vorschau zeigt den richtigen Text.",
            text: "Die Coding-KI setzt deine Skizze um. Du vergleichst Empfänger und Fassungsnummer mit dem vorbereiteten Ticket. Änderst du den Text, muss die Bestätigung neu eingeholt werden.",
          },
          {
            title: "Im langsamen Versuch taucht der nächste Fehler auf.",
            text: "Du verzögerst die Serverantwort: Der alte Knopf bleibt aktiv. Deine Kollegin probiert die Tastatur; die Markierung springt hinter den Dialog. Ihr haltet beide Beobachtungen fest, bevor ihr weiterarbeitet.",
          },
        ],
        title: "Welche Anzeigeprüfung vertiefst du?",
        text: "Die beiden Fehler werden behoben. Für die Abnahme willst du entweder die verschiedenen Lade- und Fehlerzustände systematisch zeigen oder die Bedienung und Lesbarkeit genauer prüfen.",
        options: [
          {
            title:
              "Die umgesetzte Vorschau mit Lade-, Änderungs- und Fehlerzuständen zeigen",
            consequence:
              "Du stellst leere, wartende und geänderte Entwürfe mit festen Testdaten dar und prüfst, wann die Bestätigung bedienbar sein darf.",
            requirement: {
              topicId: "ui-design-system-workflow",
              subtopicId: "component-states",
            },
            next: "states-end",
          },
          {
            title:
              "Tastatur, Beschriftungen, Schriftvergrößerung und schmale Ansicht prüfen",
            consequence:
              "Du gehst Bestätigen und Ablehnen mit echten Beispieldaten durch und korrigierst Lesbarkeit, Tastaturreihenfolge und überdeckte Angaben.",
            requirement: {
              topicId: "ui-design-system-workflow",
              subtopicId: "visual-review",
            },
            next: "accessibility-end",
          },
        ],
      },
      {
        id: "connection",
        preparation: [
          {
            title: "Der direkte Aufruf scheitert jetzt.",
            text: "Du versuchst die Ticketanlage ohne aktuelle Bestätigung. Der Server weist sie zurück. Nach eurer Bestätigung derselben Fassung funktioniert der begrenzte Test. Nun ist der nächste Integrationswunsch dran.",
          },
          {
            title: "Zwei Angebote des Fachteams.",
            text: "Das Fachteam bietet eine sofortige Suche nach vorhandenen Tickets und einen Diagnose-Agenten für längere Untersuchungen an. Für euren nächsten Pilot braucht ihr einen dieser Zugänge, nicht beide auf Vorrat.",
          },
        ],
        title: "Welche Hilfe braucht euer nächster Support-Fall?",
        text: "Für bekannte Fälle genügt eine gezielte Suche. Bei schwierigen Fällen ist ein eigener Diagnoseauftrag mit Rückfragen und späterem Ergebnis nötig. Ihr wählt den passenden Bedarf.",
        options: [
          {
            title: "Die Ticketsuche als Tool über MCP anbinden",
            consequence:
              "Du verwendest MCP für den Toolaufruf und prüfst Suchparameter, Rückgaben und Datenzugriff. Die Bestätigung vor der Ticketanlage bleibt Aufgabe der Anwendung.",
            requirement: {
              topicId: "agent-protocol-integration",
              subtopicId: "tool-protocol",
            },
            next: "tool-result",
          },
          {
            title:
              "Den Diagnose-Agenten mit A2A-Aufträgen und Ergebnissen verbinden",
            consequence:
              "Du verbindest Agenten über A2A und ordnest Rückfragen, laufende Arbeit, Abbruch und Ergebnis einem konkreten Diagnoseauftrag zu.",
            requirement: {
              topicId: "agent-protocol-integration",
              subtopicId: "agent-protocol",
            },
            next: "diagnosis",
          },
        ],
      },
      {
        id: "tool-result",
        preparation: [
          {
            title: "Die Suche liefert mehr als einfachen Text.",
            text: "Im Test erscheint ein Ticketbetreff mit HTML-Zeichen. Eine andere Testanfrage enthält eine fremde Internetadresse. Beides sind Kundendaten, die weder Browser noch Anwendung ungeprüft ausführen dürfen.",
          },
          {
            title: "Du trennst Anzeige und Zugriff.",
            text: "Du hältst die unbekannten Inhalte aus dem Pilot fern und zeigst dem Team die beiden Wege: Text gelangt in die Vorschau, Adressen könnten zu Netzwerkaufrufen führen. Ihr wählt eine Grenze für die nächste gezielte Prüfung.",
          },
        ],
        title: "Welche Grenze prüfst du zuerst am echten Gegenbeispiel?",
        text: "Nicht benötigte Eingabeformen und externe Zugriffe bleiben gesperrt. Du entscheidest, welche Absicherung du jetzt für den nächsten begrenzten Einsatz umsetzt und vorführst.",
        options: [
          {
            title:
              "Kundenangaben mit sicheren Text- und Linkausgaben darstellen",
            consequence:
              "Du verwendest sichere DOM-Schnittstellen des Browsers und prüfst HTML-Zeichen sowie unerlaubte Linkziele an den tatsächlichen Ausgabestellen.",
            requirement: {
              topicId: "web-xss-and-safe-dom",
              subtopicId: "safe-output",
            },
            next: "output-end",
          },
          {
            title:
              "Tools, Daten und erreichbare Netzwerkziele technisch begrenzen",
            consequence:
              "Du begrenzt die Ausführungsumgebung und prüfst, dass der Aufruf zur fremden Adresse blockiert wird, während die erlaubte Ticketsuche weiter funktioniert.",
            requirement: {
              topicId: "coding-harness-design",
              subtopicId: "harness-boundaries",
            },
            next: "sandbox-end",
          },
        ],
      },
      {
        id: "diagnosis",
        preparation: [
          {
            title: "Die Diagnose trifft nach einer Textänderung ein.",
            text: "Der Diagnose-Agent antwortet auf die alte Ticketfassung. Ihr zeigt das Ergebnis zunächst nur als solche an und bestätigt nichts automatisch. Für die dauerhafte Lösung braucht die Anwendung eine klare Zuordnung der Schritte.",
          },
          {
            title: "Auch die Entwicklung braucht einen passenden Anschluss.",
            text: "Das Team will für diese Arbeit einen anderen Coding-Agenten im vorhandenen Editor verwenden. Du trennst die beiden Aufträge: den Ablauf im Support-Produkt modellieren und die Entwicklungsumgebung anbinden. Bis zur Produktkorrektur werden Diagnosen manuell geprüft.",
          },
        ],
        title: "Welchen der getrennten Aufträge bearbeitest du jetzt?",
        text: "Ihr könnt zuerst den Ablauf der Diagnose im Produkt ausdrücklich festlegen oder die begrenzte Entwicklungsverbindung erproben. Eine neue Editoranbindung gibt dem Support-Chat keine zusätzlichen Tools.",
        options: [
          {
            title:
              "Editor und Coding-Agent über die gemeinsam unterstützte ACP-Fassung verbinden",
            consequence:
              "Du prüfst ACP-Version, Projektdateizugriff und Befehlsrechte an einer kleinen Anzeigeänderung. Den offenen Produktablauf behaltet ihr als eigenen Auftrag.",
            requirement: {
              topicId: "agent-protocol-integration",
              subtopicId: "client-protocol",
            },
            next: "editor-end",
          },
          {
            title:
              "Entwurf, Diagnose, Freigabe und Versand ausdrücklich modellieren",
            consequence:
              "Du legst erlaubte Schritte und Rückgaben fest und bindest jedes Diagnoseergebnis an seine Entwurfsfassung. Auch Ablehnen, Abbrechen und verspätete Ergebnisse bekommen eigene Fälle.",
            requirement: {
              topicId: "coding-harness-design",
              subtopicId: "explicit-transitions",
            },
            next: "states-model-end",
          },
        ],
      },
    ],
    [
      {
        id: "states-end",
        title: "Der wartende Knopf bleibt still.",
        text: "Du verzögerst die Serverantwort noch einmal. Während der Text lädt, lässt sich nichts bestätigen. Nach einer Änderung zeigt die Vorschau die neue Fassung und fordert ein neues Ja an. Deine Kollegin erkennt jeden der geprüften Zustände wieder. Den Versand gebt ihr nur für den bereits serverseitig kontrollierten Ablauf frei; offene Integrationswünsche bleiben draußen.",
      },
      {
        id: "accessibility-end",
        title: "Ablehnen funktioniert auch ohne Maus.",
        text: "Deine Kollegin geht den Dialog mit der Tastatur durch. Empfänger und Text bleiben bei vergrößerter Schrift sichtbar. Sie lehnt den Testentwurf ab; es wird kein Ticket angelegt. Beim nächsten passenden Entwurf bestätigt sie die angezeigte Fassung. Du bleibst neben ihr, bis das Ticket angekommen ist. Der heutige Pilot braucht keine weiteren Funktionen.",
      },
      {
        id: "output-end",
        title: "Die Zeichen bleiben Zeichen.",
        text: "Du öffnest den Testbetreff erneut. Die HTML-Zeichen erscheinen als Text; ein unerlaubtes Linkziel wird nicht als nutzbarer Link angeboten. Deine Kollegin liest den freigegebenen Entwurf und bestätigt ihn. Externe Netzwerkaufrufe gehören weiterhin nicht zu diesem Pilot. Die Ticketsuche liefert die benötigte Hilfe, ohne aus Kundentexten ausführbare Anweisungen zu machen.",
      },
      {
        id: "sandbox-end",
        title: "Die fremde Adresse bleibt unerreichbar.",
        text: "Der Testaufruf zur unbekannten Adresse scheitert an der technischen Begrenzung. Die erlaubte Ticketsuche funktioniert weiterhin. Kundentexte zeigt der begrenzte Pilot nur über die bereits geprüfte einfache Anzeige; zusätzliche Darstellungsformen warten auf ihren eigenen Nachweis. Deine Kollegin findet den passenden Vorgang und bereitet ihre Antwort vor. Kein neues Tool muss dafür ins freie Netz.",
      },
      {
        id: "editor-end",
        title: "Der neue Helfer bleibt im Entwicklungsprojekt.",
        text: "Im Editor siehst du die kleine Anzeigeänderung des Coding-Agenten und prüfst die betroffenen Dateien. Nicht freigegebene Befehle bleiben gesperrt. Im Support-Produkt werden Diagnosen weiterhin manuell ihrer Ticketfassung zugeordnet. Deine Kollegin prüft den aktuellen Fall und bestätigt das Ticket selbst. Die neue Entwicklungsverbindung ist erprobt, ohne eine ungelöste Produktfunktion vorzutäuschen.",
      },
      {
        id: "states-model-end",
        title: "Die verspätete Diagnose hat einen Platz.",
        text: "Du änderst den Testentwurf, während der Diagnoseauftrag läuft. Seine spätere Antwort wird der alten Fassung zugeordnet und gibt die neue nicht frei. Deine Kollegin kann das Ergebnis nachlesen, einen neuen Auftrag starten oder ablehnen. Beim passenden aktuellen Ergebnis bestätigt sie das konkrete Ticket. Die Reihenfolge ist sichtbar und vom Anwendungscode geprüft.",
      },
    ],
  ),
  operationStory(
    "bounded-ending",
    "v3-bounded",
    [
      {
        title: "Nach dem Abbruch schaust du zuerst nach.",
        text: "Im Ticketsystem steht das Ticket bereits. Die Anwendung verhindert einen zweiten Schreibversuch für denselben Auftrag. Dauer und Versuche sind begrenzt; bleibt ein Ergebnis ungeklärt, übernimmt ein Mensch. Dein Support-Assistent bleibt bei diesem kurzen Ablauf.",
      },
      {
        title: "Die nächste Änderung beginnt wieder von vorn.",
        text: "Am nächsten Morgen erklärst du der Coding-KI erneut, wie sie einen Fehler nachstellen und die passenden Tests finden soll. Heute lässt sie die Vorbereitung aus. Du verbringst den Vormittag damit, eine unnötig große Codeänderung zu sortieren.",
      },
    ],
    [
      {
        id: "repeat",
        preparation: [
          {
            title:
              "Die Projektanleitung beschreibt immer dieselbe Vorbereitung.",
            text: "Du gehst den letzten Auftrag durch: Fehler nachstellen, betroffene Dateien suchen, Tests auswählen, geänderten Code prüfen. Diese Schritte wiederholen sich. Nur die jeweiligen Dateien und Prüffälle wechseln.",
          },
          {
            title: "Erst eine Anleitung oder zuerst ein Versuch?",
            text: "Deine Kollegin möchte den Ablauf automatisieren. Du fragst, welche Schritte bereits klar genug sind und wie ihr den Nutzen messen würdet. Ihr nehmt zwei kleine vergleichbare Änderungsaufträge aus der Wartungsliste.",
          },
        ],
        title: "Wie gehst du die wiederkehrende Arbeit an?",
        text: "Du kannst die bewährte Vorbereitung zunächst als abrufbare Arbeitsanleitung festhalten oder eine begrenzte automatische Vorbereitung mit Zeitmessung ausprobieren.",
        options: [
          {
            title:
              "Die Vorbereitung als Skill mit gezielt geladenen Hilfen verwenden",
            consequence:
              "Du beschreibst das Verfahren für die Coding-KI und verlinkst Beispiele und Testbefehle beim passenden Schritt. Die Anleitung gehört zum Entwicklungsprojekt, nicht zum Support-Chat.",
            requirement: {
              topicId: "agent-skills-and-commands",
              subtopicId: "skill-procedure",
            },
            next: "instructions",
          },
          {
            title:
              "Die automatische Vorbereitung an vergleichbaren Aufgaben pilotieren",
            consequence:
              "Du vergleichst Bearbeitung mit und ohne die Hilfe. Die Zeitmessung umfasst Vorbereitung, Kontrolle, Korrekturen und das fertige Ergebnis.",
            requirement: {
              topicId: "automation-value-and-gates",
              subtopicId: "automation-pilot",
            },
            next: "pilot",
          },
        ],
      },
      {
        id: "instructions",
        preparation: [
          {
            title: "Die Coding-KI findet den richtigen Test.",
            text: "Beim nächsten Auftrag liest die Coding-KI die neue Skill-Anleitung und öffnet erst dann die verlinkten Beispiele. Die Vorbereitung ist nachvollziehbar. Deine Kollegin bleibt am Satz „Tests ausführen“ hängen.",
          },
          {
            title: "Eine Anleitung lässt noch zwei Fragen offen.",
            text: "„Darf sie damit jeden Befehl ausführen?“, fragt deine Kollegin. Gleichzeitig entdeckt ihr in einer gekürzten Auftragsnotiz ein falsches Ziel: Der Support-Assistent dürfe Tickets automatisch schließen. Im Original ist das ausdrücklich untersagt.",
          },
        ],
        title: "Welche Schwachstelle behebst du zuerst?",
        text: "Bis zur Klärung bleiben die bisherigen technischen Zugriffsgrenzen bestehen und das automatische Schließen ist aus. Du wählst, welchen Teil der Arbeitsvorbereitung du jetzt verlässlich ordnest.",
        options: [
          {
            title:
              "Projektregeln, Skill-Schritte und technische Rechte getrennt festlegen",
            consequence:
              "Du trennst dauerhafte Projektregeln von der Arbeitsanleitung. Die Entwicklungsumgebung bestimmt gesondert, welche Dateien und Befehle erreichbar sind.",
            requirement: {
              topicId: "agent-skills-and-commands",
              subtopicId: "rules-and-permissions",
            },
            next: "rights-end",
          },
          {
            title:
              "Den bisherigen Auftrag mit verlinkten Originalstellen verdichten",
            consequence:
              "Du korrigierst die falsche Zusammenfassung und prüfst Entscheidungen und offene Fragen am Original. Die genauen Anforderungen bleiben erneut abrufbar.",
            requirement: {
              topicId: "token-efficiency-tools",
              subtopicId: "context-compression",
            },
            next: "summary-end",
          },
        ],
      },
      {
        id: "pilot",
        preparation: [
          {
            title: "Die Uhr läuft auch während der Kontrolle.",
            text: "Der automatische Versuch startet schnell. Danach liest du lange Ausgaben und findest eine zusätzliche Funktion, die es im Projekt schon gibt. Die Nacharbeit dauert länger als erwartet. Du notierst sie mit, statt die Messung nach dem Agentenlauf zu beenden.",
          },
          {
            title: "Die rote Zeile steht ganz unten.",
            text: "In vielen bestandenen Prüfungen versteckt sich ein fehlgeschlagener Test. Daneben zeigt dir die Coding-KI ihre neue Funktion zum Formatieren von Fehlerhinweisen. Du kannst zuerst die Rückmeldungen der Tools verbessern oder den unnötigen Code beseitigen.",
          },
        ],
        title: "Wo verringerst du die unnötige Arbeit?",
        text: "Der Pilot bleibt begrenzt. Für den nächsten Versuch wählst du einen konkreten Ansatz, dessen Wirkung du wieder prüfen kannst.",
        options: [
          {
            title:
              "Toolausgaben knapp halten und gegen das vollständige Protokoll prüfen",
            consequence:
              "Du verdichtest wiederholte Erfolgsmeldungen. Fehlerdetails, Exitcodes und der Weg zum vollständigen Original bleiben erhalten.",
            requirement: {
              topicId: "token-efficiency-tools",
              subtopicId: "output-compression",
            },
            next: "blocking",
          },
          {
            title:
              "Die passende vorhandene Funktion für Fehlerhinweise wiederverwenden",
            consequence:
              "Du prüfst die vorhandene Funktion mit dem neuen Fehlerfall und ersetzt die zusätzliche Implementierung durch ihren Aufruf.",
            requirement: {
              topicId: "token-efficiency-tools",
              subtopicId: "code-reuse",
            },
            next: "result",
          },
        ],
      },
      {
        id: "blocking",
        preparation: [
          {
            title: "Die Fehlermeldung ist jetzt deutlich.",
            text: "Die Kurzfassung zeigt den fehlgeschlagenen Test und seinen Exitcode. Trotzdem will die Coding-KI den Auftrag als fertig markieren. Du hältst an: Eine gut sichtbare Meldung blockiert den nächsten Schritt noch nicht.",
          },
          {
            title: "Ein Programm muss das Ergebnis auswerten.",
            text: "Du öffnest das Programm, das die Arbeitsschritte startet. Außerdem zeigt der Ablauf eine zweite Lücke: Eine Codeänderung nach dem letzten Test kann dessen Nachweis veralten lassen. Ihr grenzt die beiden technischen Prüfaufträge ab.",
          },
        ],
        title: "Wo verankerst du die Pflichtprüfung?",
        text: "Du kannst die Prüfung am Übergang zum Fertigmelden erzwingen oder den passenden Ereignisauslöser für neue Änderungen absichern. Der andere offene Punkt bleibt ausdrücklich Teil der begrenzten weiteren Arbeit.",
        options: [
          {
            title:
              "Vor dem Fertigmelden die Pflichtprüfungen und ihre Exitcodes auswerten",
            consequence:
              "Das ausführende Programm blockiert den Schritt, wenn eine Pflichtprüfung scheitert. Du prüfst den absichtlichen Fehler ebenso wie den erfolgreichen Lauf danach.",
            requirement: {
              topicId: "deterministic-agent-verification-gates",
              subtopicId: "blocking-gates",
            },
            next: "gate-end",
          },
          {
            title:
              "Nach dem festgelegten Ereignis einen prüfenden Hook auslösen",
            consequence:
              "Du richtest die feste Reaktion auf die Änderung ein und prüfst, dass sie die vorgesehene Prüfung startet und bei Fehlern den vorgesehenen Schritt sperrt.",
            requirement: {
              topicId: "deterministic-agent-verification-gates",
              subtopicId: "event-hooks",
            },
            next: "hook-end",
          },
        ],
      },
      {
        id: "result",
        preparation: [
          {
            title: "Der zusätzliche Code ist verschwunden.",
            text: "Die vorhandene Funktion behandelt den neuen Fehlercode richtig. Der Test besteht. Die Coding-KI liefert dir eine lange Erklärung; du suchst darin die geänderte Datei und die noch offene Prüfung.",
          },
          {
            title: "Ein technisch guter Auftrag kann der falsche sein.",
            text: "Beim Nachlesen stellt sich heraus: Die Coding-KI hat die Meldung bei gesperrtem Konto verbessert, obwohl du die Meldung für fehlende Unterlagen ändern wolltest. Du nimmst die falsche Änderung zurück und hältst die gewünschte Aufgabe genau fest.",
          },
        ],
        title: "Wie prüfst du künftig besser, was zurückkommt?",
        text: "Du kannst die Rückmeldung so begrenzen, dass Ergebnis und offene Arbeit klar erkennbar sind, oder typische vollständige Agentenaufträge mit festgelegten Maßstäben bewerten.",
        options: [
          {
            title:
              "Antworten auf Verhalten, Prüfergebnis und offenen Schritt begrenzen",
            consequence:
              "Du prüfst die knappe Rückmeldung gegen den Arbeitsstand. Geänderte Dateien, Verhalten, Tests und offene Arbeit bleiben erkennbar, Wiederholungen entfallen.",
            requirement: {
              topicId: "token-efficiency-tools",
              subtopicId: "concise-responses",
            },
            next: "answer-end",
          },
          {
            title:
              "Die Codeprüfungen durch repräsentative Agentenaufträge ergänzen",
            consequence:
              "Du bewertest zusätzlich Auftragserfüllung, eingehaltenen Umfang und nötige Nacharbeit. Technisch bestandene Tests ersetzen diese Auswertung nicht.",
            requirement: {
              topicId: "deterministic-agent-verification-gates",
              subtopicId: "eval-complement",
            },
            next: "task-end",
          },
        ],
      },
    ],
    [
      {
        id: "rights-end",
        title: "Die Anleitung öffnet keine fremden Dateien.",
        text: "Du startest einen erlaubten Testaufruf. Ein versuchter Zugriff außerhalb der freigegebenen Projektdateien wird dagegen blockiert. Die Coding-KI findet ihre Arbeitsschritte in der Skill-Anleitung; ihre Rechnerrechte kommen aus der Entwicklungsumgebung. Die falsche Auftragsnotiz ist zur Korrektur markiert und wird nicht verwendet. Deine Kollegin beantwortet den heutigen Support-Fall weiterhin im begrenzten Ablauf.",
      },
      {
        id: "summary-end",
        title: "Das wichtige Nein bleibt lesbar.",
        text: "In der neuen Kurzfassung steht wieder eindeutig, dass ein Mensch Tickets schließt. Daneben führt ein Link zur genauen Originalanforderung. Die Coding-KI liest sie vor der nächsten Änderung nach. Die technischen Zugriffsgrenzen bleiben unverändert, ihre genauere Ordnung hat einen eigenen Auftrag. Du beantwortest eine konkrete Rückfrage und musst keinen halben Umbau zurückbauen.",
      },
      {
        id: "gate-end",
        title: "Der rote Test hält den Ablauf an.",
        text: "Du baust den bekannten Fehler absichtlich ein. Das ausführende Programm verweigert das Fertigmelden. Nach der Korrektur und den erneut bestandenen Pflichtprüfungen darf die Coding-KI den Schritt beenden. Im begrenzten Versuch kontrollierst du spätere Änderungen weiterhin vor der Übernahme. Im Prüfprotokoll des Versuchs stehen nun die gemessenen Zeiten und das Ergebnis der getesteten Sperre.",
      },
      {
        id: "hook-end",
        title: "Die Änderung löst die vereinbarte Prüfung aus.",
        text: "Du änderst die betreffende Zeile erneut falsch. Der Hook startet die vorgesehene Prüfung; ihr Fehler blockiert den vorgesehenen Schritt. Nach der Korrektur funktioniert der Ablauf wieder. Weitere Übergänge werden vorerst manuell kontrolliert. Deine Kollegin schaut auf den Versuch: „Jetzt sehe ich, wann wirklich geprüft wird.“ Ihr beendet den Pilot mit klar benannter weiterer Arbeit.",
      },
      {
        id: "answer-end",
        title: "Die kurze Antwort lässt sich prüfen.",
        text: "Die Coding-KI nennt die richtige Datei, die korrigierte Meldung, das Testergebnis und den offenen Browsercheck. Du vergleichst diese Rückmeldung mit dem Code und führst den Browsercheck selbst aus. Die Meldung für fehlende Unterlagen stimmt nun. Eine umfassendere Bewertung ganzer Agentenaufträge bleibt ein eigener Schritt. Für die heutige Änderung weißt du, was fertig ist.",
      },
      {
        id: "task-end",
        title: "Die richtige Meldung zählt.",
        text: "Du wertest den Probeauftrag anhand der festgehaltenen Erwartungen aus. Die frühere Änderung am falschen Support-Fall hätte ihn trotz grüner Tests nicht bestanden. Die korrigierte Arbeit trifft nun den gewünschten Fall. Du notierst auch die nötige Nacharbeit. Nebenan liest deine Kollegin einen Antwortentwurf; auf deinem Bildschirm steht ein überprüfter Änderungsauftrag statt einer allgemeinen Erfolgsmeldung.",
      },
    ],
  ),
  operationStory(
    "durable-ending",
    "v3-durable",
    [
      {
        title: "Die Wiederaufnahme findet den bestätigten Schritt.",
        text: "Nach dem Verbindungsabbruch prüft der Support-Assistent den gespeicherten Ablaufstand. Das bestätigte Ticket bleibt erhalten; ein neuer Versuch legt es nicht noch einmal an. Deine Kollegin erkennt, an welcher Rückfrage sie übernehmen muss.",
      },
      {
        title: "Für den nächsten Versuch fehlen zwei Dinge.",
        text: "Die Wiederaufnahme soll eine verständlichere Fehleranzeige bekommen. Außerdem braucht ihr weitere Prüffälle für unterbrochene Aufträge. Deine Kollegin schlägt vor, die Entwicklungsarbeit auf unterstützende Coding-Agenten zu verteilen.",
      },
    ],
    [
      {
        id: "work",
        preparation: [
          {
            title: "Du trennst Anzeige und Prüffälle.",
            text: "Auf einem Blatt beschreibst du, was ein Mensch nach einem Abbruch sehen soll. Auf einem zweiten stehen die zu prüfenden Unterbrechungen. Beide Aufgaben verwenden denselben gespeicherten Auftragsstatus, haben aber unterschiedliche Ergebnisse.",
          },
          {
            title: "Schneller starten ist noch kein Vergleich.",
            text: "„Zwei Agenten sind bestimmt schneller“, sagt jemand. Du markierst die gemeinsame Prüfung und mögliche Rückfragen auf dem Plan. Ihr könnt die Aufträge konkret verteilen oder zunächst mit vergleichbaren Aufgaben herausfinden, ob die Aufteilung hier hilft.",
          },
        ],
        title: "Wie organisierst du die nächste Entwicklungsarbeit?",
        text: "Die Wiederaufnahme funktioniert im begrenzten bisherigen Fall. Für die Weiterentwicklung wählst du entweder klare Teilaufträge oder einen kontrollierten Vergleich beider Arbeitsweisen.",
        options: [
          {
            title:
              "Unabhängige Teilaufträge mit Dateien, Tools und Abnahme vergeben",
            consequence:
              "Du gibst unterstützenden Coding-Agenten klare Ergebnisse, benötigte Unterlagen und erlaubte Tools. Die gemeinsame Übernahmeentscheidung bleibt bei dir.",
            requirement: {
              topicId: "parallel-agent-task-boundaries",
              subtopicId: "delegation-contract",
            },
            next: "ownership",
          },
          {
            title:
              "Serielle und parallele Arbeit unter gleichen Anforderungen vergleichen",
            consequence:
              "Du erfasst Qualität, Kosten und gesamte Zeit einschließlich Rückfragen, Kontrolle und Nacharbeit an vergleichbaren Aufgaben.",
            requirement: {
              topicId: "compare-parallel-and-serial-agent-work",
              subtopicId: "controlled-comparison",
            },
            next: "comparison",
          },
        ],
      },
      {
        id: "ownership",
        preparation: [
          {
            title: "Beide Aufträge wollen dieselbe Funktion ändern.",
            text: "Die Agenten zeigen auf die Funktion für den Auftragsstatus. Sie erhält eine Auftragskennung und liefert zurück, ob der Auftrag läuft, fehlgeschlagen oder abgeschlossen ist. Beide möchten ihre Rückgabe für den eigenen Teilauftrag erweitern.",
          },
          {
            title: "Ihr haltet vor dem ersten Edit an.",
            text: "Du legst die erwarteten Eingaben und Rückgaben nebeneinander. Weder zwei widersprüchliche Änderungen noch zufällige Dateikollisionen sollen entstehen. Die gemeinsamen Anforderungen werden zuerst geklärt; danach steht die Organisation der getrennten Arbeit an.",
          },
        ],
        title: "Welche Trennung setzt du jetzt konkret durch?",
        text: "Du kannst die Zuständigkeiten und Konfliktstopps vertiefen oder die geklärten Änderungen auf getrennte Git-Arbeitsverzeichnisse verteilen. Die gemeinsame Schnittstelle wird auf keinem Weg beliebig geändert.",
        options: [
          {
            title:
              "Dateibesitz, Entscheidungsrechte und Stopps für Konflikte festlegen",
            consequence:
              "Du ordnest Dateien und die gemeinsame Schnittstellenentscheidung zu. Braucht ein Teilauftrag andere Eingaben oder Rückgaben, hält er zur Klärung an.",
            requirement: {
              topicId: "parallel-agent-task-boundaries",
              subtopicId: "ownership-and-stop",
            },
            next: "development",
          },
          {
            title:
              "Die Änderungen in getrennten Git-Worktrees und Branches bearbeiten",
            consequence:
              "Die Agenten erhalten eigene Projektordner mit gemeinsamer Repository-Historie. Tests, lokale Server und Ausgabedateien bleiben dem jeweiligen Ordner zugeordnet.",
            requirement: {
              topicId: "git-worktrees-for-isolated-changes",
              subtopicId: "isolated-checkouts",
            },
            next: "worktrees-end",
          },
        ],
      },
      {
        id: "comparison",
        preparation: [
          {
            title: "Du zählst auch die Rückfragen mit.",
            text: "Die parallelen Teilaufträge starten früher. Beim Zusammenführen braucht ihr zusätzliche Klärungen; der serielle Versuch hat andere Wartezeiten. Du hältst beide Ergebnisse und den vollständigen Aufwand fest.",
          },
          {
            title: "Eine zweite Unterbrechung verändert den Fall.",
            text: "Beim gemeinsamen Prüfen entstehen nach zwei kurz aufeinanderfolgenden Abbrüchen zwei Tickets. Der einzelne Abbruch war geprüft, diese Folge noch nicht. Gleichzeitig soll eine andere Coding-KI die Bearbeitung übernehmen. Ihr braucht einen sauberen Fehlerfall und eine brauchbare Übergabe.",
          },
        ],
        title: "Womit sicherst du die Fortsetzung ab?",
        text: "Bis zur Reparatur übernimmt ein Mensch den betroffenen Auftrag und prüft vorhandene Tickets vor einem erneuten Versuch. Du wählst, ob du jetzt selbst den Regressionstest beginnst oder den belegten Stand zur weiteren Bearbeitung übergibst.",
        options: [
          {
            title:
              "Den doppelten Eintrag nachstellen und zuerst als fehlschlagenden Test festhalten",
            consequence:
              "Du ordnest den Bug ein und stellst zwei Abbrüche mit festen Antworten nach. Erst nach dem fehlschlagenden Test lässt du die konkrete Wiederaufnahme korrigieren.",
            requirement: {
              topicId: "bug-triage-and-pr-automation",
              subtopicId: "triage-and-regression",
            },
            next: "commit",
          },
          {
            title:
              "Auftrag, belegte Fakten, Prüfstand und offene Punkte bestätigt übergeben",
            consequence:
              "Du trennst erledigte Arbeit und offenen Fehler. Der übernehmende Agent beschreibt, was er verstanden hat und welchen begrenzten Schritt er als Nächstes ausführt.",
            requirement: {
              topicId: "agent-context-handoffs",
              subtopicId: "handoff",
            },
            next: "handoff-end",
          },
        ],
      },
      {
        id: "development",
        preparation: [
          {
            title: "Die vereinbarte Rückgabe steht fest.",
            text: "Die Agenten wissen, welche Datei sie bearbeiten dürfen und wann sie fragen müssen. Beim ersten kleinen Versuch bleiben drei konkrete Fragen übrig: eine unbekannte Bibliotheksfunktion, ein direkter Speicherzugriff und der Weg zur Übernahme der Änderung.",
          },
          {
            title: "Aus drei Fragen werden drei begrenzte Aufträge.",
            text: "Das Funktionsbeispiel passt offenbar zur falschen Bibliotheksversion. Die Anzeige sollte nur eine Auftragskennung übergeben und den Status erhalten, greift aber tiefer auf den Speicher zu. Für die Übernahme fehlen noch die verknüpften Nachweise. Du trennst diese Arbeiten.",
          },
        ],
        title: "Welchen Auftrag bearbeitest du zuerst?",
        text: "Die nicht gewählten Punkte bleiben mit Zuständigkeit offen; bis zur nötigen Prüfung wird keine betroffene Änderung übernommen. Du entscheidest dich für einen überprüfbaren nächsten Schritt.",
        options: [
          {
            title:
              "Mit Context7 die passende Versionsdokumentation suchen und am Original prüfen",
            consequence:
              "Du vergleichst Bibliotheksversion und benötigte Funktion in der Originaldokumentation. Die Coding-KI bekommt ein Beispiel, das zum vereinbarten Stand passt.",
            requirement: {
              topicId: "versioned-library-docs-with-context7",
              subtopicId: "versioned-docs",
            },
            next: "documentation-end",
          },
          {
            title:
              "Erlaubte Java-Abhängigkeiten und Zyklenfreiheit mit ArchUnit prüfen",
            consequence:
              "Du formulierst Prüfungen zu Schnittstellen und Abhängigkeiten. Ein absichtlich unerlaubter Import muss scheitern; nach seiner Entfernung laufen die Prüfungen wieder durch.",
            requirement: {
              topicId: "archunit-for-java-architecture",
              subtopicId: "architecture-tests",
            },
            next: "architecture-end",
          },
          {
            title:
              "Die begrenzte Änderung über Branch, Review und Pull Request führen",
            consequence:
              "Du verknüpfst Auftrag, Codeänderungen und Testergebnisse. Die vorgesehene Übernahme bleibt gesperrt, solange nötige Prüfschritte fehlen.",
            requirement: {
              topicId: "bug-triage-and-pr-automation",
              subtopicId: "branch-review-pr",
            },
            next: "pr-end",
          },
        ],
      },
      {
        id: "commit",
        preparation: [
          {
            title: "Der neue Test zeigt das doppelte Ticket.",
            text: "Der Test schlägt aus dem erwarteten Grund fehl. Die Coding-KI korrigiert die Wiederaufnahme nach dem zweiten Abbruch. Danach bestehen der neue Test und die bisherigen Fälle. Du führst den Versuch mit deiner Kollegin noch einmal durch.",
          },
          {
            title: "Neben dem Fix liegt ein unfertiges Experiment.",
            text: "Im Projektordner findest du auch geänderten Code für die Auswertung. Er gehört nicht zur Reparatur. Die vorgeschlagene Commitnachricht lautet bloß „Agentenupdate“. Ihr wollt später klar erkennen können, was dieser gespeicherte Stand tatsächlich behebt.",
          },
        ],
        title: "Wie bereitest du den zusammengehörigen Commit vor?",
        text: "Die Reparatur ist geprüft. Du kannst jetzt die genaue Dateiauswahl vorführen oder den fachlich abgegrenzten Commit mit einer verständlichen Nachricht fertigstellen. Das andere Experiment soll auf beiden Wegen getrennt bleiben.",
        options: [
          {
            title:
              "Nur zusammengehörige Dateien und nötige Teiländerungen gezielt stagen",
            consequence:
              "Du merkst Fehlerbehebung, Test und Nachweis für den Commit vor und liest die ausgewählten Codeänderungen. Das unfertige Experiment bleibt außerhalb.",
            requirement: {
              topicId: "focused-git-commits",
              subtopicId: "selective-staging",
            },
            next: "staging-end",
          },
          {
            title:
              "Die logisch zusammengehörige Änderung mit aussagekräftiger Nachricht festhalten",
            consequence:
              "Du kontrollierst den getrennten Umfang und beschreibst den Anlass und das neue Verhalten: Nach zwei Abbrüchen entsteht bei der Wiederaufnahme kein zweites Ticket.",
            requirement: {
              topicId: "focused-git-commits",
              subtopicId: "coherent-commit",
            },
            next: "commit-end",
          },
        ],
      },
    ],
    [
      {
        id: "worktrees-end",
        title: "Zwei Werkbänke, ein bewusst geprüfter Stand.",
        text: "Beide Coding-Agenten zeigen ihre Änderungen aus den getrennten Projektordnern. Du führst die geprüften Teile zusammen und kontrollierst Fehleranzeige und Wiederaufnahme gemeinsam. Offene Arbeiten bleiben auf ihren eigenen Branches. Deine Kollegin sieht beim nächsten Abbruch, welcher Schritt bestätigt ist und was sie noch klären muss. Kein fremder Testlauf hat eure Dateien überschrieben.",
      },
      {
        id: "handoff-end",
        title: "Die nächste Person muss den Stand nicht erraten.",
        text: "Der übernehmende Coding-Agent nennt die beiden Abbrüche, den noch fehlenden Regressionstest und die vorläufige menschliche Übernahme. Du bestätigst den begrenzten nächsten Auftrag. In der nächsten Support-Schicht ist erkennbar, welche Tickets bereits existieren. Die offene Reparatur wird nicht als fertig ausgegeben; trotzdem geht weder der belegte Fehler noch der bisherige Arbeitsstand verloren.",
      },
      {
        id: "documentation-end",
        title: "Das Beispiel passt zur eingebauten Version.",
        text: "Die gefundene Originaldokumentation zeigt die tatsächlich verfügbare Funktion. Ihr prüft das angepasste Beispiel im Projekt. Der direkte Speicherzugriff und die vollständige Übernahme haben eigene offene Prüfschritte; die betroffene Änderung bleibt bis dahin zurückgehalten. Deine Kollegin arbeitet mit dem bisherigen begrenzten Stand weiter. Die Coding-KI muss keine API mehr aus einem fremden Versionsbeispiel erraten.",
      },
      {
        id: "architecture-end",
        title: "Die Anzeige braucht keine Speicherinterna.",
        text: "Der absichtlich verbotene Import lässt die ArchUnit-Prüfung scheitern. Nach seiner Entfernung übergibt die Anzeige nur die Auftragskennung und verarbeitet den zurückgegebenen Status. Die passenden Tests sind grün. Offene Versions- und Übernahmefragen bleiben als getrennte Arbeit sichtbar. Du zeigst deiner Kollegin die verständlichere Fehleranzeige, ohne sie von internen Speicherklassen abhängig zu machen.",
      },
      {
        id: "pr-end",
        title: "Der Vorschlag zeigt, was noch fehlt.",
        text: "Im Pull Request stehen Auftrag, Codeänderungen und die bisher ausgeführten Tests zusammen. Die offene Versionsfrage und die nötige Prüfung des Speicherzugriffs sind benannt; die Übernahme wartet darauf. Deine Kollegin kann den Vorschlag lesen und gezielt nachfragen. Der Support arbeitet währenddessen mit dem bisherigen Stand. Eine optimistische Statusmeldung ersetzt keinen der fehlenden Schritte.",
      },
      {
        id: "staging-end",
        title: "Im vorgemerkten Stand liegt nur die Reparatur.",
        text: "Du liest die für den Commit ausgewählten Änderungen: die Korrektur der Wiederaufnahme, ihr Test und der zugehörige Nachweis. Das Experiment an der Auswertung ist nicht enthalten. Beim erneuten Versuch mit zwei Abbrüchen entsteht genau ein Ticket. Deine Kollegin kann den Fall übernehmen; du kannst die zusammengehörige Reparatur jetzt gesondert speichern lassen.",
      },
      {
        id: "commit-end",
        title: "Die Nachricht erklärt den zweiten Abbruch.",
        text: "In der Historie steht eine begrenzte, verständlich beschriebene Reparatur. Das unfertige Experiment ist getrennt geblieben. Du unterbrichst den Testauftrag zweimal; nach der Wiederaufnahme steht genau ein Ticket im System. Deine Kollegin sieht den bestätigten Schritt und die noch offene Rückfrage. „Ich habe alles, du kannst gehen“, sagt sie. Heute kommst du pünktlich nach Hause.",
      },
    ],
  ),
];
