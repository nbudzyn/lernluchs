import { withContentUpdates, warehouseContentUpdates } from "./contentUpdates";
import type { Chapter } from "./contracts";
import { goal } from "./chapterArc";
import { warehouseFoundationArcs } from "./warehouseFoundations";
import { warehouseOperationArcs } from "./warehouseOperations";

// Die acht Wege bauen auf Entscheidungen aus derselben ersten Frühschicht auf.
const baseChapters: readonly Chapter[] = [
  {
    id: "warehouse-start",
    level: 0,
    title: "Elf Kartons auf der Palette.",
    paragraphs: [
      "Cem zieht die Folie von der Palette. Auf dem Lieferschein stehen zwölf Kartons, vor euch stehen elf. Im Lager Nordkai beginnt die Frühschicht. Mira legt ihr Funkgerät auf den Tisch: „Heute holen sie um sechzehn Uhr ab. Vorher brauche ich Zahlen, auf die ich mich verlassen kann.“",
      "Du hast mit einer Coding-KI eine kleine Java-Webanwendung gebaut. Sie liest Lieferangaben, zeigt Bestände und lässt eine eingebettete KI Abweichungen erklären. In der Vorführung hat alles gepasst. Jetzt schlägt sie vor, zwölf Kartons einzubuchen. Sie hat die erwartete Menge übernommen. Cem hat den zwölften Karton trotzdem nicht gefunden.",
      "Mira hält die Buchung an. Ihr könnt weder den fehlenden Karton herbeiprompten noch aus der Differenz auf einen Diebstahl schließen. Was gibst du deiner Coding-KI als nächsten Auftrag?",
    ],
    choices: [
      {
        id: "warehouse-define-receipt",
        title: "Festlegen, was bei einer Mengenabweichung passieren muss",
        consequence:
          "Du formulierst mit Cem konkrete Fälle: erwartete Menge, gezählte Menge, Rückfrage und bestätigte Buchung. Die KI darf keine fehlende Ware hinzuerfinden.",
        requirement: goal("ears-requirements", "requirement-patterns"),
        next: "warehouse-requirements",
      },
      {
        id: "warehouse-reproduce-receipt",
        title: "Die falsche Zwölf zuerst als roten Test festhalten",
        consequence:
          "Du gibst elf gezählte und zwölf erwartete Kartons vor. Der Test muss die ungeprüfte Übernahme der Zwölf sichtbar machen, bevor die Coding-KI den Fehler korrigiert.",
        requirement: goal("tdd-for-domain-behavior", "red-green-refactor"),
        next: "warehouse-regression",
      },
    ],
  },
  {
    id: "warehouse-requirements",
    level: 1,
    title: "Cem zählt. Die App fragt nach.",
    paragraphs: [
      "Ihr spielt den Eingang noch einmal durch. Bei elf gezählten Kartons zeigt die App die Differenz zur erwarteten Menge. Cem muss sie klären oder als offene Abweichung bestätigen lassen. Die erwartete Zwölf bleibt als Lieferangabe erhalten; sie wird nicht zum gezählten Bestand.",
      "Die erste Fassung mischt Anzeige, Mengenbuchung und KI-Zugriff in derselben Funktion. Mira will zunächst nur diese Rampe zuverlässig betreiben. Der Vertrieb möchte schon Retouren und Versand anbinden. Wo ziehst du die nächste Grenze?",
    ],
    choices: [
      {
        id: "warehouse-limit-scope",
        title: "Zuerst einen verlässlichen Wareneingang liefern",
        consequence:
          "Du vereinbarst mit Mira, welche Eingänge die kleine Lösung abdeckt und wann ein Mensch übernimmt. Retouren und Versand warten auf ihren eigenen Bedarf.",
        requirement: goal(
          "problem-understanding-and-change-boundaries",
          "scope-and-acceptance",
        ),
        next: "warehouse-small",
      },
      {
        id: "warehouse-separate-modules",
        title: "Wareneingang, Bestände und KI-Anbindung trennen",
        consequence:
          "Du lässt fachliche Module mit kleinen öffentlichen Schnittstellen bauen. Eine neue Erklärung soll keine Mengenbuchung verändern können.",
        requirement: goal(
          "module-boundaries-and-public-interfaces",
          "encapsulation",
        ),
        next: "warehouse-modules",
      },
    ],
  },
  {
    id: "warehouse-regression",
    level: 1,
    title: "Der Fehler bleibt im Test.",
    paragraphs: [
      "Der Test hält die elf gezählten Kartons fest und scheitert an der falschen Buchung. Du lässt die Coding-KI genau diesen Ablauf korrigieren. Jetzt bleibt die Differenz offen. Im Test liefert ein Modell-Double eine feste Antwort; ob das echte Modell zuverlässig erklärt, ist damit noch nicht bewiesen.",
      "Jana probiert die App am Packtisch. Nach dem Absenden verschwindet die offene Abweichung vom Bildschirm. Gleichzeitig fragt Mira nach einem Tool, das einen Umlagerungsauftrag anlegen kann. Beide Probleme sind konkret, aber der nächste Auftrag soll klein bleiben.",
    ],
    choices: [
      {
        id: "warehouse-test-browser",
        title: "Die Abweichung im Browser sichtbar halten",
        consequence:
          "Du prüfst Eingabe, Rückfrage und bestätigten Stand im durchgängigen Browserablauf mit kontrollierter Modellantwort.",
        requirement: goal("playwright-for-web-flows", "browser-flows"),
        next: "warehouse-browser",
      },
      {
        id: "warehouse-limit-tools",
        title: "Vor Buchungsaktionen die Rechte des Tools begrenzen",
        consequence:
          "Du legst fest, welche Lagerorte und Aktionen die Anwendung zulässt. Ein Modellvorschlag allein darf weder Bestand ändern noch Ware freigeben.",
        requirement: goal("agent-tool-and-mcp-permissions", "least-privilege"),
        next: "warehouse-tools",
      },
    ],
  },
  {
    id: "warehouse-small",
    level: 2,
    title: "Die Rampe bleibt überschaubar.",
    paragraphs: [
      "Cem erfasst den nächsten Eingang. Die App zeigt Erwartung und Zählung getrennt; die KI formuliert eine Rückfrage. Er prüft sie und hält die Abweichung fest. Erst die bestätigte Menge geht in die Buchung. Für diesen Ablauf brauchst du keinen Agenten, der das ganze Lager steuert.",
      "An der Pinnwand hängt eine neue Anweisung für beschädigte Verpackungen. Der Assistent kennt sie noch nicht. Du kannst erst seine bisherigen Antworten an echten Fällen messen oder die Suche gezielt um freigegebene Arbeitsanweisungen erweitern.",
    ],
    choices: [
      {
        id: "warehouse-evaluate-intake",
        title: "Den kleinen Wareneingangshelfer an echten Fällen messen",
        consequence:
          "Du vergleichst repräsentative Mengenabweichungen und Rückfragen mit erwarteten Ergebnissen. Eine gelungene Vorführung genügt nicht.",
        requirement: goal("agent-evals-and-traces", "representative-evals"),
        next: "warehouse-count",
      },
      {
        id: "warehouse-retrieve-records",
        title: "Freigegebene Lageranweisungen gezielt durchsuchen",
        consequence:
          "Du ergänzt eine Suche, die passende Textstellen mit Titel und Fundstelle liefert. Die KI erhält keine pauschale Leseberechtigung für alle Betriebsunterlagen.",
        requirement: goal(
          "java-ai-applications",
          "structured-memory-retrieval",
        ),
        next: "warehouse-records",
      },
    ],
  },
  {
    id: "warehouse-modules",
    level: 2,
    title: "Die Buchung braucht keine Meinung.",
    paragraphs: [
      "Wareneingang und Bestandsführung besitzen jetzt ihre eigenen Regeln. Die KI-Anbindung bekommt freigegebene Angaben und liefert Vorschläge. Sie darf nicht direkt in den Mengenbestand schreiben. Nach dem Umbau prüfst du dieselben Buchungsfälle wie vorher.",
      "Für strukturierte Modellantworten und ausgewählte Toolaufrufe vergleicht ihr Java-Anbindungen an einem kleinen Ablauf. Mira wartet auf eine lauffähige Erweiterung, nicht auf drei parallel betriebene Frameworks. Welche Integration erprobst du zuerst?",
    ],
    choices: [
      {
        id: "warehouse-spring",
        title: "Die Lageranbindung mit Spring AI erproben",
        consequence:
          "Du bindest Modell und freigegebene Tools hinter der kleinen Schnittstelle an und prüfst Eingaben, Ergebnisse und abgewiesene Buchungen.",
        requirement: goal("java-ai-applications", "spring-ai"),
        next: "warehouse-integration",
      },
      {
        id: "warehouse-langchain",
        title: "Die Lageranbindung mit LangChain4j erproben",
        consequence:
          "Du testest dieselbe fachliche Schnittstelle mit LangChain4j. Die Wahl der Bibliothek erweitert keine Schreibrechte im Lager.",
        requirement: goal("java-ai-applications", "langchain4j"),
        next: "warehouse-planning",
      },
    ],
  },
  {
    id: "warehouse-browser",
    level: 2,
    title: "Jana sieht die offene Differenz.",
    paragraphs: [
      "Der Browsertest gibt die Zählung ein, beantwortet die Rückfrage und prüft den noch offenen Status. Nach der Korrektur verschwindet nichts mehr. Jana kann den nächsten Karton nehmen, ohne den vorherigen Fall aus den Augen zu verlieren.",
      "Beim nächsten echten Modellaufruf deutet der Assistent einen Piepton als Beleg für eine übertragene Buchung. Auf Janas Scanner wurde zwar ein Code gelesen, in der App ist aber kein Eintrag angekommen. Gleichzeitig liegt der Wunsch nach einem freigegebenen Umbuchungsauftrag auf dem Tisch.",
    ],
    choices: [
      {
        id: "warehouse-evaluate-scans",
        title: "Die Behauptungen des Modells gesondert untersuchen",
        consequence:
          "Du nimmst erfolgreiche und fehlgeschlagene Übertragungen in die Auswertung auf. Grüne Browsertests beweisen keine korrekten Modellschlüsse.",
        requirement: goal("agent-evals-and-traces", "representative-evals"),
        next: "warehouse-scanner",
      },
      {
        id: "warehouse-approve-actions",
        title: "Buchungsaufträge an die konkrete Freigabe binden",
        consequence:
          "Du zeigst Quelle, Menge und Ziel des Vorschlags. Erst eine bestätigte Aktion darf das schreibende Tool erreichen.",
        requirement: goal(
          "agent-tool-and-mcp-permissions",
          "approval-boundaries",
        ),
        next: "warehouse-recall",
      },
    ],
  },
  {
    id: "warehouse-tools",
    level: 2,
    title: "Der Auftrag kommt zweimal an.",
    paragraphs: [
      "Die Anwendung prüft Lagerort, Menge und Berechtigung vor jedem Toolaufruf. Im Probelauf lässt du einen Umlagerungsauftrag anlegen. Dann bricht die Verbindung ab. Im Browser steht kein Ergebnis. Du weißt noch nicht, ob der Auftrag im Zielsystem angekommen ist.",
      "Jana zeigt auf zwei fast gleiche Versandkartons. „Wenn du es einfach noch mal schickst, tragen wir die Ware vielleicht zweimal aus.“ Ihr stoppt weitere Versuche. Für kurze Aufgaben könnt ihr einen klar begrenzten Ablauf bauen; längere Aufträge brauchen einen nachweisbaren Stand zur Wiederaufnahme.",
    ],
    choices: [
      {
        id: "warehouse-bound-runs",
        title: "Kurze Aufträge begrenzen und ungeklärte Fälle übergeben",
        consequence:
          "Du setzt Versuchslimit und Laufzeitgrenze. Ein unklarer Buchungsstand wird sichtbar an Mira übergeben und nicht blind wiederholt.",
        requirement: goal("coding-harness-design", "bounded-loops"),
        next: "warehouse-dispatch",
      },
      {
        id: "warehouse-resume-runs",
        title: "Bestätigte Arbeitsschritte für die Wiederaufnahme speichern",
        consequence:
          "Du hältst bestätigte Aktionen fest und lässt vor einer Wiederholung den Buchungsstand prüfen. Ein verlorener Rückkanal darf keine zweite Umlagerung erzeugen.",
        requirement: goal("coding-harness-design", "durable-runs"),
        next: "warehouse-recovery",
      },
    ],
  },
  ...warehouseFoundationArcs.flat(),
  ...warehouseOperationArcs.flat(),
];

export const warehouseChapters = withContentUpdates(
  baseChapters,
  warehouseContentUpdates,
);
