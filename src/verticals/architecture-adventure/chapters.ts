import type { Chapter } from "./contracts";

// Szenen sind fiktiv. Fachliche Einordnung und Primärquellen: aktive Story-Spec.
export const chapters: readonly Chapter[] = [
  {
    id: "one-shot",
    level: 0,
    title: "Ein Prompt. Und plötzlich eine App.",
    paragraphs: [
      "Am Bildschirm wartet die nächste Support-Anfrage. Wieder sucht jemand dieselbe Antwort zur Anmeldung. Du öffnest deinen Coding-Assistenten und tippst einen Prompt: „Bau mir einen Support-Assistenten mit eingebetteter KI. Er soll die FAQ durchsuchen, Rückfragen stellen und Antworten entwerfen.“ Kein Plan, keine Tests. Einfach machen lassen.",
      "Kurz darauf läuft die erzeugte Java-Webanwendung auf deinem Rechner. Die eingebettete KI fragt über ein Tool die häufig gestellten Fragen ab und formuliert eine Antwort. Der Zugangsschlüssel für den KI-Dienst liegt nur auf dem Server. Der Browser erhält ihn nicht. Du probierst eine bekannte Frage. Die Antwort passt. Vielleicht braucht KI-Entwicklung wirklich nur diesen einen Prompt?",
      "Dann kommt: „Ich komme nicht rein.“ Der Agent schlägt vor, ein neues Konto anzulegen. Gemeint war aber ein gesperrtes bestehendes Konto. Du lässt die KI nachbessern. Jetzt klappt dieser Fall – doch eine zuvor passende Antwort hat sich verändert. Woran machst du den nächsten Schritt fest?",
    ],
    choices: [
      {
        id: "clarify-behavior",
        title: "Erst klären, was eine gute Antwort ist",
        consequence:
          "Du hältst an Beispielen fest, wann der Assistent nachfragen und was seine Antwort enthalten soll. Erst danach gibst du der Coding-KI den nächsten Änderungsauftrag.",
        requirement: {
          topicId: "ears-requirements",
          subtopicId: "requirement-patterns",
        },
        next: "requirements",
      },
      {
        id: "reproduce-failure",
        title: "Den Fehler zuerst reproduzierbar machen",
        consequence:
          "Du hältst den falschen Ablauf als Test fest und änderst danach gezielt das Verhalten.",
        requirement: {
          topicId: "tdd-for-domain-behavior",
          subtopicId: "red-green-refactor",
        },
        next: "regression",
      },
    ],
  },
  {
    id: "requirements",
    level: 1,
    title: "„Hilfreich“ reicht als Anforderung nicht.",
    paragraphs: [
      "Du legst die missverständliche Anfrage neben zwei eindeutige Beispiele. Bei „Ich komme nicht rein“ soll der Assistent nachfragen. Findet er in den häufig gestellten Fragen keine passende Antwort, soll er das sagen. Seine Antwort erscheint zunächst nur als Vorschlag. Du prüfst den Text, verbesserst ihn bei Bedarf und versendest ihn selbst. Jetzt hat deine Coding-KI überprüfbare Beispiele für ihren nächsten Änderungsauftrag.",
      "Die nächste Änderung wird kleiner. Du prüfst die Beispiele erneut; eine einzelne gute Antwort gilt dir nicht mehr als Nachweis für alle Fragen. Im Prototyp liegen Oberfläche, Modellzugriff und FAQ-Suche allerdings noch dicht beieinander. Für den nächsten Bedarf hast du zwei Möglichkeiten.",
    ],
    choices: [
      {
        id: "keep-small",
        title: "FAQ-Suche und geprüfte Antwortvorschläge zuverlässig machen",
        consequence:
          "Du begrenzt den Auftrag auf die Suche in den häufig gestellten Fragen und einen Antwortvorschlag, den ein Mensch prüft und versendet. Genau diesen Ablauf sicherst du ab.",
        requirement: {
          topicId: "problem-understanding-and-change-boundaries",
          subtopicId: "scope-and-acceptance",
        },
        next: "small-workflow",
      },
      {
        id: "separate-modules",
        title: "Wachsende Aufgaben durch Modulgrenzen trennen",
        consequence:
          "FAQ-Suche und Modellanbindung ändern sich bereits unabhängig voneinander. Du gibst jedem Modul eine kleine öffentliche Schnittstelle mit klaren Eingaben und Ergebnissen.",
        requirement: {
          topicId: "module-boundaries-and-public-interfaces",
          subtopicId: "encapsulation",
        },
        next: "modules",
      },
    ],
  },
  {
    id: "regression",
    level: 1,
    title: "Der Fehler bekommt einen Namen.",
    paragraphs: [
      "Für den Test ersetzt du den echten Modellaufruf durch eine feste Testantwort, ein Modell-Double. Der neue Test zeigt: Bei einer mehrdeutigen Anfrage fehlt die Rückfrage. Er schlägt fehl. Erst danach lässt du die Coding-KI die kleinste passende Änderung schreiben. Der Test wird grün.",
      "Der Test mit der festen Antwort prüft deinen Anwendungscode, nicht die Qualität des echten Modells. Trotzdem hast du erstmals einen Fehlerfall, den du gezielt wiederholen kannst. Beim Ausprobieren von Hand fällt dir nun auf: Manche Rückfragen verschwinden vom Bildschirm. Gleichzeitig möchte jemand, dass der Assistent Tickets im Supportsystem anlegt. Was braucht dein Projekt zuerst?",
    ],
    choices: [
      {
        id: "test-visible-flow",
        title: "Den sichtbaren Browserablauf absichern",
        consequence:
          "Du prüfst Anfrage, Rückfrage und Antwortentwurf als durchgängigen Ablauf.",
        requirement: {
          topicId: "playwright-for-web-flows",
          subtopicId: "browser-flows",
        },
        next: "browser-flow",
      },
      {
        id: "constrain-tools",
        title: "Vor dem Ticket-Tool die Rechte begrenzen",
        consequence:
          "Aus einer Antwort würde eine Aktion. Du klärst zuerst erlaubte Daten und notwendige Freigaben.",
        requirement: {
          topicId: "agent-tool-and-mcp-permissions",
          subtopicId: "least-privilege",
        },
        next: "tools",
      },
    ],
  },
  {
    id: "small-workflow",
    level: 2,
    title: "Klein genug, um es zu verstehen.",
    paragraphs: [
      "Jemand stellt eine Frage. Der Assistent durchsucht die häufig gestellten Fragen und fragt bei Unklarheiten nach. Anschließend schlägt er einen Antworttext vor, den du prüfst, bei Bedarf verbesserst und selbst versendest. Auf diese Schritte begrenzt du den Ablauf. Komplizierte Fälle übernimmst du selbst. Deine Coding-KI soll jeweils nur eine überschaubare Änderung daran umsetzen.",
      "Noch brauchst du keine autonome Bearbeitung ganzer Tickets. Für diese kleine Lösung willst du entweder die häufigsten Fragen systematisch auswerten oder bei belegtem Wissensbedarf weitere Dokumente erschließen. Beide Wege kosten Arbeit – welcher löst gerade dein Problem?",
    ],
    choices: [
      {
        id: "evaluate-small",
        title: "Den begrenzten Assistenten auswerten und dabei bleiben",
        consequence:
          "Du vergleichst echte Modellantworten anhand repräsentativer Testanfragen und klarer Erfolgsmaßstäbe.",
        requirement: {
          topicId: "agent-evals-and-traces",
          subtopicId: "representative-evals",
        },
        next: "small-ending",
      },
      {
        id: "retrieve-documents",
        title: "Gezielt freigegebene Dokumente hinzunehmen",
        consequence:
          "Die häufig gestellten Fragen reichen nicht mehr aus. Du ergänzt eine passende Suche in freigegebenen Dokumenten. Der Antwortvorschlag zeigt den Dokumenttitel und die verwendete Textstelle mit einem Link zum Nachlesen.",
        requirement: {
          topicId: "java-ai-applications",
          subtopicId: "structured-memory-retrieval",
        },
        next: "knowledge-ending",
      },
    ],
  },
  {
    id: "modules",
    level: 2,
    title: "Die nächste Änderung bleibt in ihrem Modul.",
    paragraphs: [
      "Du lässt die Coding-KI FAQ-Suche, Antworterstellung und Oberfläche in eigene Module aufteilen. Ein Modul muss nicht wissen, wie ein anderes seine Daten speichert. Es ruft nur dessen kleine öffentliche Schnittstelle auf, etwa mit einer Suchfrage, und erhält passende Treffer zurück. Tests prüfen nach dem Umbau dieselben Erwartungen wie vorher.",
      "Inzwischen brauchst du mehrere Tools und strukturiert auswertbare Modellantworten. Die bisherige Anbindung würde dafür immer mehr eigenen Verbindungscode verlangen. Du prüfst zwei alternative Java-Integrationen an demselben kleinen Ablauf. Auf diesem Weg wählst du eine davon; beide parallel einzubauen löst hier kein zusätzliches Problem.",
    ],
    choices: [
      {
        id: "choose-spring",
        title: "Mit Spring AI integrieren",
        consequence:
          "Du bindest Modellaufrufe und ausgewählte Tools mit Spring AI an. Dein Support-Modul verwendet dafür weiterhin dieselbe kleine Schnittstelle mit klaren Eingaben und Ergebnissen.",
        requirement: {
          topicId: "java-ai-applications",
          subtopicId: "spring-ai",
        },
        next: "spring-ending",
      },
      {
        id: "choose-langchain",
        title: "Mit LangChain4j integrieren",
        consequence:
          "Du bindest Modellaufrufe und ausgewählte Tools mit LangChain4j an. Du prüfst, ob deine bestehende kleine Schnittstelle damit die vereinbarten Ergebnisse liefert.",
        requirement: {
          topicId: "java-ai-applications",
          subtopicId: "langchain4j",
        },
        next: "langchain-ending",
      },
    ],
  },
  {
    id: "browser-flow",
    level: 2,
    title: "Die Rückfrage bleibt auf dem Bildschirm.",
    paragraphs: [
      "Du lässt einen Browsertest die Anfrage eingeben, auf die Rückfrage antworten und den Entwurf prüfen. Mit kontrollierter Modellantwort wird der Darstellungsfehler zuverlässig sichtbar. Nach der Korrektur läuft der Test durch. Browserprüfung und fachliche Tests sichern nun unterschiedliche Teile desselben Nutzens ab.",
      "Die echte KI kann weiterhin andere Antworten liefern. Für den begrenzten Einsatz möchtest du entweder diese Qualität genauer untersuchen oder den nächsten Wunsch angehen: ein Ticket anlegen, nachdem ein Mensch den Vorschlag geprüft hat.",
    ],
    choices: [
      {
        id: "evaluate-responses",
        title: "Modellantworten gesondert auswerten",
        consequence:
          "Du ergänzt repräsentative Anfragen und untersuchst Fehlverhalten statt aus grünen Browsertests auf Modellqualität zu schließen.",
        requirement: {
          topicId: "agent-evals-and-traces",
          subtopicId: "representative-evals",
        },
        next: "evaluated-ending",
      },
      {
        id: "approve-tickets",
        title: "Tickets erst nach ausdrücklicher Freigabe anlegen",
        consequence:
          "Du baust die Anwendung so, dass sie das Ticket-Tool erst nach deiner Bestätigung des konkreten Vorschlags aufrufen kann.",
        requirement: {
          topicId: "agent-tool-and-mcp-permissions",
          subtopicId: "approval-boundaries",
        },
        next: "approval-ending",
      },
    ],
  },
  {
    id: "tools",
    level: 2,
    title: "Ein Entwurf wird noch nicht zur Aktion.",
    paragraphs: [
      "Bisher kann der Assistent über ein Tool passende FAQ-Einträge abfragen. Nun soll ein weiteres Tool Tickets anlegen. Du legst fest, welche Felder es ausfüllen und in welchem Bereich es schreiben darf. Die Anwendung prüft diese Grenzen vor jedem Aufruf. Ein Satz im Prompt wie „Lege nur erlaubte Tickets an“ wäre dafür keine ausreichende Sperre.",
      "Eine Testanfrage führt den Agenten zu mehreren Toolaufrufen. Dann bricht die Verbindung ab. Du weißt nicht, ob schon ein Ticket angelegt wurde. Jetzt liegt die nächste Entscheidung zwischen einem bewusst begrenzten kurzen Ablauf und verlässlicher Wiederaufnahme längerer Arbeit.",
    ],
    choices: [
      {
        id: "bounded-run",
        title: "Den Auftrag kurz und begrenzt halten",
        consequence:
          "Du legst fest, nach wie vielen Versuchen oder welcher Laufzeit der Auftrag abbricht. Dann sieht ein Mensch den bisherigen Stand und übernimmt den ungeklärten Fall.",
        requirement: {
          topicId: "coding-harness-design",
          subtopicId: "bounded-loops",
        },
        next: "bounded-ending",
      },
      {
        id: "durable-run",
        title: "Längere Arbeit nachvollziehbar wiederaufnehmen",
        consequence:
          "Du speicherst den erreichten Arbeitsschritt und bestätigte Ticketaktionen. Vor einer Wiederholung prüft die Anwendung, ob das Ticket bereits angelegt wurde.",
        requirement: {
          topicId: "coding-harness-design",
          subtopicId: "durable-runs",
        },
        next: "durable-ending",
      },
    ],
  },
  {
    id: "small-ending",
    level: 3,
    title: "Für diesen Bedarf ist es genug.",
    paragraphs: [
      "Du legst dem Assistenten typische und mehrdeutige Fragen vor. Manche Antworten passen, andere brauchen neue Beispiele oder eine klarere Übergabe an dich. Du hältst diese Grenzen fest und überprüfst Änderungen daran. Der kleine Support-Assistent bleibt bei Recherche und Entwurf.",
      "Für den vereinbarten Einsatz endet dein Weg hier. Kein zusätzlicher Dienst macht diese Lösung automatisch besser. Du hast aus dem One-Shot einen begrenzten, überprüften Ablauf gemacht. Andere Entscheidungen erkundest du mit einer neuen Geschichte.",
    ],
    choices: [],
  },
  {
    id: "knowledge-ending",
    level: 3,
    title: "Mehr Wissen, mit sichtbaren Grenzen.",
    paragraphs: [
      "Der Assistent findet nun auch passende Abschnitte aus freigegebenen Dokumenten. Neben dem Antwortvorschlag stehen der Dokumenttitel, die verwendete Textstelle und ein Link zum Nachlesen. Du prüfst, ob die Aussage dort wirklich belegt ist, ob der Nutzer das Dokument sehen darf und was bei fehlenden Belegen passiert. Eine gefundene Passage macht die daraus erzeugte Antwort nicht automatisch richtig.",
      "Der zusätzliche Suchschritt löst einen konkreten Wissensbedarf. Für neue Datenquellen würdest du Zugriff und Qualität erneut prüfen. Dein Weg endet mit einem recherchierenden Support-Assistenten, dessen Antworten weiterhin Entwürfe bleiben.",
    ],
    choices: [],
  },
  {
    id: "spring-ending",
    level: 3,
    title: "Ein Java-Weg mit Spring AI.",
    paragraphs: [
      "Du bindest Modell und Tools mit Spring AI an. Die Schnittstelle deines Support-Moduls bleibt klein; Fachregeln, Berechtigungsprüfung und Freigabe bleiben Aufgaben deiner Anwendung. Du prüfst die Integration mit kontrollierten Antworten und ausgewählten echten Modellanfragen.",
      "Für diese Geschichte bleibt Spring AI die gewählte Integration. LangChain4j gehört zu einem anderen Weg. Das Framework nimmt dir Verbindungscode ab, aber weder die fachliche Abnahme noch die Verantwortung für ausgeführte Aktionen.",
    ],
    choices: [],
  },
  {
    id: "langchain-ending",
    level: 3,
    title: "Ein Java-Weg mit LangChain4j.",
    paragraphs: [
      "Du bindest Modell und Tools mit LangChain4j an. Die Schnittstelle deines Support-Moduls bleibt klein; Fachregeln, Berechtigungsprüfung und Freigabe bleiben Aufgaben deiner Anwendung. Du prüfst die Integration mit kontrollierten Antworten und ausgewählten echten Modellanfragen.",
      "Für diese Geschichte bleibt LangChain4j die gewählte Integration. Spring AI gehört zu einem anderen Weg. Entscheidend ist, ob der gewählte Baustein deinen konkreten Ablauf verständlich und überprüfbar unterstützt.",
    ],
    choices: [],
  },
  {
    id: "evaluated-ending",
    level: 3,
    title: "Ein guter Durchlauf ist erst der Anfang.",
    paragraphs: [
      "Der Ablauf im Browser funktioniert. Daneben prüfst du echte Modellantworten auf typische Anfragen: Fragt der Assistent bei Unklarheiten nach? Stützt die angezeigte Textstelle seine Aussage? Klingt er sicher, obwohl ein Beleg fehlt? Diese Fragen untersuchst du getrennt von Fehlern bei der Darstellung.",
      "Die Ergebnisse zeigen, was der begrenzte Assistent schon leistet und wo ein Mensch übernehmen muss. Du setzt ihn innerhalb dieser Grenzen ein. Der Weg endet mit überprüfbarem Verhalten; eine Garantie für jede künftige Anfrage hast du damit nicht.",
    ],
    choices: [],
  },
  {
    id: "approval-ending",
    level: 3,
    title: "Das Ticket wartet auf dein Ja.",
    paragraphs: [
      "Der Assistent bereitet ein Ticket vor. Du siehst Inhalt und Ziel und gibst die konkrete Aktion frei. Erst dann darf die Anwendung das schreibende Tool aufrufen. Ablehnen und fehlende Berechtigung sind eigene geprüfte Fälle.",
      "Dein Support-Assistent recherchiert und bereitet Arbeit vor; du behältst die Entscheidung über diese Aktion. Der zusätzliche Kontrollschritt folgt aus der neuen Schreibfunktion. Für diesen Einsatz ist der Weg abgeschlossen.",
    ],
    choices: [],
  },
  {
    id: "bounded-ending",
    level: 3,
    title: "Der Agent darf auch aufhören.",
    paragraphs: [
      "Du gibst jedem Auftrag einen klaren Erfolgsnachweis und begrenzt Dauer und Versuche. Bei ausbleibendem Fortschritt übernimmt ein Mensch. Vor einer erneuten Schreibaktion prüft die Anwendung, ob sie bereits erfolgt ist; ein weiterer Prompt allein verhindert kein doppeltes Ticket.",
      "Für deinen kurzen Support-Ablauf reicht diese Begrenzung zunächst. Du baust keine langlebige Orchestrierung auf Vorrat. Deine Geschichte endet mit einem Assistenten, dessen Grenzen Teil der Anwendung sind.",
    ],
    choices: [],
  },
  {
    id: "durable-ending",
    level: 3,
    title: "Nach dem Abbruch weißt du, wo es weitergeht.",
    paragraphs: [
      "Du hältst den Ablaufzustand getrennt vom Gesprächswissen fest. Bestätigte Toolaktionen bleiben nachvollziehbar; wiederholte Ausführung muss von der Anwendung erkannt oder unschädlich gemacht werden. Du prüfst Abbruch und Wiederaufnahme gerade an der Grenze zum Ticket-System.",
      "Nach dem nächsten Verbindungsabbruch beginnt der Assistent nicht blind von vorn. Diese zusätzliche Architektur löst deinen beobachteten Betriebsfall. Der Weg endet hier: mit begrenzten Rechten, nachvollziehbarem Zustand und menschlicher Übernahme bei ungeklärtem Ergebnis.",
    ],
    choices: [],
  },
];
