import type { Chapter } from "./contracts";

type Step = {
  id: string;
  topicId: string;
  subtopicId: string;
  title: string;
  scene: string;
  action: string;
  consequence: string;
};

function arc(
  startId: string,
  steps: readonly Step[],
  ending: { title: string; paragraphs: readonly string[] },
): Chapter[] {
  const chapterId = (index: number) =>
    index === 0 ? startId : `${startId}-${steps[index].id}`;
  const endId = `${startId}-resolved`;
  return [
    ...steps.map((step, index) => ({
      id: chapterId(index),
      level: 3 + index,
      title: step.title,
      paragraphs: [step.scene],
      choices: [
        {
          id: `${startId}-${step.id}-act`,
          title: step.action,
          consequence: step.consequence,
          requirement: {
            topicId: step.topicId,
            subtopicId: step.subtopicId,
          },
          next: index + 1 < steps.length ? chapterId(index + 1) : endId,
        },
      ],
    })),
    {
      id: endId,
      level: 3 + steps.length,
      ...ending,
      choices: [],
    },
  ];
}

const small = arc(
  "small-ending",
  [
    {
      id: "responsibility",
      topicId: "human-ai-responsibility",
      subtopicId: "responsibilities",
      title: "Am Montag sitzt ein Mensch daneben.",
      scene:
        "Deine Auswertung der typischen Fragen ist fertig. Der Assistent sucht passende FAQ-Einträge und schlägt eine Antwort vor; ein Mensch prüft und versendet sie. Am Montag soll Lea aus dem Support ihn erstmals benutzen. Sie fragt: „Wenn ich einen falschen Entwurf verschicke, wer merkt das?“ Auf deinem Bildschirm steht noch der Name der Coding-KI als Autor der letzten Änderung. Lea wartet auf eine Antwort von dir. Bevor sie das Programm im Alltag benutzt, müsst ihr festlegen, wer es freigibt, betreibt und bei schwierigen Fällen übernimmt.",
      action: "Mit Lea Zweck, Grenzen und Verantwortliche festhalten",
      consequence:
        "Du vereinbarst mit Lea den begrenzten Einsatz. Ihr benennt Menschen für Freigabe, Betrieb und fachliche Rückfragen; die Coding-KI übernimmt keine dieser Rollen.",
    },
    {
      id: "control",
      topicId: "human-ai-responsibility",
      subtopicId: "human-control",
      title: "Ein Entwurf klingt zu sicher.",
      scene:
        "Lea liest die Vereinbarung und öffnet einen Testfall. Die eingebettete KI behauptet, ein gesperrtes Konto werde morgen automatisch freigeschaltet. In der FAQ steht das nicht. Du kennst die betreffende Seite; Lea sucht noch danach. Ihr öffnet sie neben dem Antwortvorschlag. „Mensch prüft“ hilft Lea erst, wenn sie den Dokumenttitel, die verwendete Textstelle und einen Link zum Nachlesen sieht. Gemeinsam legt ihr fest, welche Aussagen sie vor dem Versand prüfen muss und wann sie den Fall selbst bearbeitet.",
      action:
        "Belege zur Antwort anzeigen und festlegen, wann Lea selbst übernimmt",
      consequence:
        "Lea vergleicht den Antwortvorschlag mit der angezeigten Textstelle. Fehlt ein Beleg oder bleibt die Anfrage unklar, bearbeitet sie den Fall selbst. Versendet wird erst nach ihrer Prüfung.",
    },
    {
      id: "discovery",
      topicId: "problem-understanding-and-change-boundaries",
      subtopicId: "discovery",
      title: "Die erste echte Schicht sieht anders aus.",
      scene:
        "In der ersten begleiteten Schicht kommt kaum eine deiner vorbereiteten Fragen vor. Lea bearbeitet Fragen zur Anmeldung, zur Änderung der Benutzerrolle und zu einem internen Freigabeprozess. Der Assistent antwortet ausführlich, obwohl sie meist nur die passende Fundstelle braucht. Dein bisheriger Erfolg verschwindet dadurch nicht; er galt für andere Anfragen. Du schließt den Editor und setzt dich zu Lea. Für den nächsten kleinen Ausbau willst du den tatsächlichen Bedarf verstehen, bevor die Coding-KI wieder etwas baut.",
      action:
        "Leas Aufgabe, Zielgruppe und gewünschtes Ergebnis beobachten und klären",
      consequence:
        "Du hältst beobachtete Arbeit und Leas Rückmeldung getrennt von deinen Annahmen fest. Das nächste Ziel lautet: die richtige Fundstelle schneller finden und erklären können.",
    },
    {
      id: "language",
      topicId: "domain-language-and-complexity",
      subtopicId: "domain-language",
      title: "Ein Konto ist nicht immer ein Zugang.",
      scene:
        "Mit dem geklärten Ziel siehst du die Beispiele neu. Im Code bedeutet „account“ ein Kundenkonto, in einer FAQ aber eine Zugangsberechtigung. Lea nennt beides manchmal Zugang. Deine Coding-KI hat die Wörter an mehreren Stellen austauschbar verwendet. Du willst keinen großen Fachmodell-Umbau. Zuerst braucht ihr für die wenigen Begriffe des Suchablaufs dieselbe Bedeutung in Gespräch, Anforderung, Test und Code. Sonst würdet ihr den nächsten Fehler erneut unter einem anderen Namen reparieren.",
      action:
        "Kundenkonto und Zugangsberechtigung gemeinsam definieren und Bezeichner angleichen",
      consequence:
        "Du legst ein kleines Begriffsglossar an und lässt die Coding-KI die betroffenen Bezeichner und Tests konsistent ändern. Fachlich verschiedene Dinge bleiben unterscheidbar.",
    },
    {
      id: "reuse",
      topicId: "domain-language-and-complexity",
      subtopicId: "simple-responsibilities",
      title: "Eine weitere Suche steht schon im Diff.",
      scene:
        "Nach der Begriffsklärung lässt du die Trefferanzeige anpassen. Im Änderungsvorschlag der Coding-KI taucht eine neue Suche auf. Lea öffnet die vorhandene interne FAQ-Suche: Sie liefert schon passende Textstellen und prüft, welche davon der angemeldete Nutzer sehen darf. Du hattest sie beim schnellen Prototyp übersehen. Eine weitere Suche müsste diese Regeln erneut umsetzen. Du hältst die Änderung an und schaust mit Lea nach, was der Support-Assistent zur vorhandenen Suche tatsächlich hinzufügen soll.",
      action:
        "Vorhandene FAQ-Suche nutzen und Antwortaufbereitung davon abgrenzen",
      consequence:
        "Du rufst die kleine Schnittstelle der vorhandenen Suche mit Suchfrage und Nutzerkennung auf und erhältst erlaubte Treffer zurück. Der Assistent bereitet diese für seinen Antwortvorschlag auf; die Suche prüft weiterhin die Zugriffsrechte.",
    },
    {
      id: "observe",
      topicId: "design-and-legacy-specification",
      subtopicId: "observed-behavior",
      title: "Die alte Suche hat eine Eigenheit.",
      scene:
        "Die Wiederverwendung ist vereinbart. Beim Anschließen meldet dein Test für einen archivierten Artikel plötzlich einen Treffer, den du nicht erwartet hast. Die Coding-KI schlägt vor, ihn herauszufiltern. Lea hält dagegen: Manche archivierten Anleitungen werden für Altfälle noch gebraucht. Du weißt noch nicht, ob die bisherige Suche diese Fälle absichtlich anders behandelt. Bevor du vermeintlich aufräumst, brauchst du beobachtbares Verhalten und ein Gespräch über dessen Zweck.",
      action:
        "Archivfälle untersuchen und das beobachtete Verhalten als Beispiele festhalten",
      consequence:
        "Du protokollierst Eingaben und Ergebnisse ohne personenbezogene Daten. Lea bestätigt den Altfall; die Coding-KI ändert keine bloß vermutete Fehlfunktion.",
    },
    {
      id: "sketch",
      topicId: "design-and-legacy-specification",
      subtopicId: "design-sketch",
      title: "Zwei Treffer, aber nur einer gilt heute.",
      scene:
        "Die Archivregel ist verstanden. Nun erscheinen ein aktueller und ein alter Artikel zur gleichen Anmeldung. Auf dem Bildschirm sehen beide gleich aus: nur Titel und Text. Lea kann nicht erkennen, welche Anleitung für den Kunden gilt. Du nimmst ein Blatt Papier und zeichnest die Trefferanzeige neu. Daneben notiert ihr zwei Fälle: einen neuen Kunden und einen Kunden mit altem Zugang. Welche Angaben müssen in jedem Treffer stehen, damit Lea die passende Anleitung wählen kann?",
      action: "Trefferdaten, Auswahlablauf und Gegenbeispiele skizzieren",
      consequence:
        "Du zeichnest Archivstatus und Geltungsbereich in die Trefferanzeige und skizzierst die Auswahl in Pseudocode. Lea prüft beide Kundenfälle. Danach soll die Coding-KI die Suchergebnisse um die benötigten Felder ergänzen.",
    },
    {
      id: "rules",
      topicId: "standards-and-constraint-rationale",
      subtopicId: "applicable-rules",
      title: "„Machen wir immer so“ hilft hier nicht.",
      scene:
        "Im Review fragt ein Kollege, warum ein archivierter Treffer überhaupt gezeigt werden darf. Ein anderer möchte die Kennzeichnung nur als Farbe darstellen. Beide berufen sich auf „unsere Standards“. Du öffnest die Projektdokumentation: Die Regeln stehen an verschiedenen Orten und gelten für unterschiedliche Fälle. Euer kleiner Assistent braucht nachvollziehbare Regeln für Zugriffsgrenzen, fachliche Gültigkeit und verständliche Kennzeichnung, nicht eine Sammlung unprüfbarer Gewohnheiten.",
      action:
        "Anwendbare Regeln mit Zweck, Geltungsbereich und Fundstelle dokumentieren",
      consequence:
        "Du verlinkst die einschlägigen Projektregeln und begründest ihre Anwendung. Unklare Vorgaben klärst du mit den Verantwortlichen, statt sie als Standard zu erfinden.",
    },
    {
      id: "constraints",
      topicId: "standards-and-constraint-rationale",
      subtopicId: "enforced-constraints",
      title: "Die Kennzeichnung fehlt im nächsten Vorschlag.",
      scene:
        "Die Regeln sind geklärt, und die erste Umsetzung zeigt den Archivstatus als Text. In der nächsten Änderung entfernt die Coding-KI das Feld wieder, um die Anzeige zu vereinfachen. Dir fällt es beim Lesen des Diffs auf. In der Spec steht zwar, dass jeder Treffer seinen Status mitliefern und anzeigen muss. Diese Vorgabe lässt sich aber auch automatisch prüfen. Du suchst einen Test, der das fehlende Feld bemerkt, ohne Farben und Abstände festzuschreiben.",
      action:
        "Pflichtfelder der Suchergebnisse und die Archivkennzeichnung automatisch prüfen",
      consequence:
        "Ein Test prüft die Pflichtfelder der Suchergebnisse; ein weiterer prüft die sichtbare Kennzeichnung am Archivbeispiel. Fehlt der Status, schlägt die Prüfung fehl und die Änderung wird nicht übernommen.",
    },
    {
      id: "countercheck",
      topicId: "llm-fallibility-and-counterchecks",
      subtopicId: "counterchecks",
      title: "Ein letzter Satz hält dich auf.",
      scene:
        "Die Prüfungen sind grün. Im Änderungstext versichert die Coding-KI, die neue Kennzeichnung mache falsche Antworten unmöglich. Du denkst an Leas ersten Entwurf zur Kontosperre. Sichtbare Gültigkeit hilft beim Prüfen, beweist aber keine korrekte Modellantwort. Vor der Freigabe gehst du diese Aussage an ihrer Quelle, am Testumfang und an einem bewusst irreführenden Beispiel durch. Gerade die überzeugende Formulierung darf deinen begrenzten Nachweis nicht größer machen, als er ist.",
      action:
        "Die Erfolgsaussage an Quellen, Tests und einem Gegenbeispiel prüfen",
      consequence:
        "Du streichst die unbelegte Garantie. Der Gegenfall bestätigt die Grenze: Lea prüft weiterhin den Entwurf; freigegeben wird nur die nachgewiesene Trefferhilfe.",
    },
  ],
  {
    title: "Lea findet die richtige Stelle.",
    paragraphs: [
      "Am Ende der nächsten Schicht ruft Lea dich zu sich. Ein alter Kunde fragt nach einem Zugang, dessen Regeln inzwischen geändert wurden. Der Assistent zeigt die passende archivierte Anleitung mit ihrem Geltungsbereich. Lea liest die Fundstelle, korrigiert einen Satz im Entwurf und verschickt ihre Antwort. Diesmal kannst du erklären, weshalb dieser Ablauf hilfreich ist und wo seine Grenze liegt.",
      "Ihr gebt die begrenzte Trefferhilfe für den vereinbarten Einsatz frei. Die übrigen Fälle bleiben bei Menschen. Du schließt den Editor, während Lea schon die nächste Anfrage öffnet. Aus dem schnellen One-Shot ist kein allwissender Helfer geworden, sondern ein Arbeitsmittel, auf dessen Grenzen ihr euch verlassen könnt.",
    ],
  },
);

const knowledge = arc(
  "knowledge-ending",
  [
    {
      id: "docs",
      topicId: "project-documentation-and-checklists",
      subtopicId: "linked-knowledge",
      title: "Der Link führt ins Leere.",
      scene:
        "Dein Assistent durchsucht jetzt auch freigegebene Dokumente. Beim Probelauf klickst du auf den Beleg unter einer Antwort: Seite nicht gefunden. Die Anleitung liegt inzwischen unter einer neuen Dokumentadresse. Als ihr sie öffnet, findet ihr in derselben Datei Bedienhinweise, eine alte Schnittstellenbeschreibung und die Begründung einer Sonderregel. Niemand weiß, welcher Abschnitt noch gilt. Du lässt vorerst keine weiteren Ordner einlesen. Mit der Dokumentverantwortlichen sortierst du die Texte danach, was jemand dort nachschlagen oder lernen soll.",
      action:
        "Anleitung, Referenz und Erklärung trennen und über stabile Links verbinden",
      consequence:
        "Ihr trennt Bedienanleitung, Schnittstellenreferenz und Begründung in kurze Dokumente und repariert die Links. Der Assistent kann nun auf den passenden Dokumenttitel und die verwendete Textstelle verweisen.",
    },
    {
      id: "done",
      topicId: "project-documentation-and-checklists",
      subtopicId: "definition-of-done",
      title: "„Fertig“ sind plötzlich drei Zustände.",
      scene:
        "Die getrennten Dokumente liegen zur Prüfung bereit. Die Coding-KI meldet „Fertig“, weil sie die Dateien geschrieben hat. Dein Kollege meint damit, dass sich das Programm fehlerfrei bauen lässt. Die Dokumentverantwortliche hat die neue Anleitung noch nicht gelesen. Du legst die drei Rückmeldungen nebeneinander. Was davon muss erledigt sein, bevor ihr diese Änderung gemeinsam als fertig anseht? Ihr sammelt funktionierende Links, den passenden Geltungsbereich, richtige Suchtreffer und eine fachlich geprüfte Anleitung.",
      action:
        "Eine konkrete Definition of Done für Dokumente und Suchablauf vereinbaren",
      consequence:
        "Du hältst erforderliche Prüfungen und fachliche Abnahme fest. Der Abschluss verlangt die vereinbarten Nachweise; ein erzeugter Text allein zählt nicht als fertig.",
    },
    {
      id: "bundle",
      topicId: "open-knowledge-format",
      subtopicId: "knowledge-bundle",
      title: "Eine richtige Aussage verliert ihre Herkunft.",
      scene:
        "Die Dokumentverantwortliche bestätigt die Sonderregel. Du fragst nach ihrer Begründung; sie muss dafür ein altes Gespräch suchen. Verlässt die Dokumentverantwortliche das Team, könnte die Erklärung verloren gehen. Ihr wählt deshalb einen kleinen Fachausschnitt für ein OKF-Bundle: Textdateien mit Quellen, Prüfangaben und einem gemeinsamen Versionsstand. Mehrere Personen sollen daran weiterarbeiten können. Die Angaben machen sichtbar, woher eine Aussage stammt und wer sie geprüft hat. Ob sie fachlich stimmt, müsst ihr weiterhin selbst prüfen.",
      action:
        "Den gepflegten Fachausschnitt als OKF-Bundle mit Quellen und Metadaten strukturieren",
      consequence:
        "Du hältst Wissen, Quellenbezüge und Prüfmetadaten versioniert zusammen. Nach inhaltlichen Änderungen prüft ihr erneut; das Bundle ersetzt weder Tests noch Zugriffsrechte.",
    },
    {
      id: "instructions",
      topicId: "agents-md",
      subtopicId: "project-instructions",
      title: "Die Coding-KI beginnt wieder bei null.",
      scene:
        "Das Bundle ist geprüft. Beim nächsten Auftrag verändert die Coding-KI einen Fachtext und trägt selbst eine menschliche Prüfung ein. Ihr hattet ihr nur im vorherigen Chat erklärt, wer das darf. Du öffnest AGENTS.md im Projektordner. Dort soll die Coding-KI künftig zuerst nachlesen: Wo liegen die Fachtexte? Mit welchem Befehl baut sie das Programm? Welche Tests soll sie ausführen? Und wer muss eine fachliche Änderung prüfen? Ihr haltet ausdrücklich fest, dass die KI keine menschliche Prüfung bescheinigen darf.",
      action:
        "AGENTS.md mit Einstieg, Prüfablauf und Zuständigkeiten im Projekt verwenden",
      consequence:
        "Du trägst die Projektpfade, die konkreten Build- und Testbefehle und die Zuständigkeit für Fachprüfungen in AGENTS.md ein. Beim nächsten kleinen Auftrag prüfst du, ob die Coding-KI zuerst diese Datei liest und die passenden Prüfungen ausführt.",
    },
    {
      id: "linked-rules",
      topicId: "agents-md",
      subtopicId: "linked-rules",
      title: "Die Einstiegsdatei wird zum Handbuch.",
      scene:
        "Nach einigen Aufträgen enthält AGENTS.md mehrere Bildschirmseiten mit Regeln für Suche, Java und Dokumentpflege. Die Coding-KI liest alles, obwohl sie nur einen Link reparieren soll. Du scrollst durch die Datei und erkennst das Problem der früheren Sammeldatei wieder. Die Detailregeln sollen auffindbar bleiben. Du ordnest sie eigenen Dokumenten zu und schreibst zu jedem Link, wann die Coding-KI ihm folgen soll, etwa: „Bei Änderungen an Fachtexten lies zuerst die Regeln für Dokumentpflege.“",
      action:
        "Detailregeln gezielt auslagern und im Einstieg nach Leseanlass verlinken",
      consequence:
        "Build- und Testbefehle sowie gemeinsame Regeln bleiben in AGENTS.md. Die Detailregeln stehen in verlinkten Dokumenten mit einem klaren Leseanlass. Am Probeauftrag prüfst du, ob die Coding-KI die richtigen Abschnitte findet.",
    },
    {
      id: "research",
      topicId: "research-plan-tasks",
      subtopicId: "research",
      title: "Welche Schnittstellenbeschreibung gilt überhaupt?",
      scene:
        "Beim Probeauftrag zeigt dir die Coding-KI zwei Beschreibungen derselben Schnittstelle. Sie nennen unterschiedliche Pflichtfelder; eine trägt kein Freigabedatum. Welche Fassung unterstützt der laufende Dienst? Die Dokumentverantwortliche nennt dir den zuständigen Entwickler. Du sammelst die Fundstellen, fragst ihn nach dem ausgelieferten Stand und prüfst eine Beispielanfrage samt Antwort. Was ihr dabei nicht klären könnt, bleibt als offene Frage stehen. Die Coding-KI soll daraus keine vermeintliche Tatsache für die Anleitung machen.",
      action:
        "Die gültige Schnittstellenfassung ermitteln und offene Fragen festhalten",
      consequence:
        "Du verlinkst die bestätigte Schnittstellenbeschreibung mit ihren Ein- und Ausgaben. Die ungeklärte Ausnahme bleibt ausdrücklich offen. Die Coding-KI erhält die geprüften Fundstellen für ihren nächsten Auftrag.",
    },
    {
      id: "tasks",
      topicId: "research-plan-tasks",
      subtopicId: "plan-and-tasks",
      title: "Aus einem Link wird eine kleine Migration.",
      scene:
        "Die Recherche zeigt: Mehrere Dokumente beschreiben noch das alte Antwortformat. Auch der Parser, der die Antwortdaten einliest, erwartet die alten Felder. Du legst die bestätigten Unterschiede nebeneinander. Erst soll ein Testbeispiel das Problem zeigen. Danach kann die Coding-KI den Parser anpassen und zuletzt die Texte berichtigen. Für jeden kleinen Auftrag notierst du, wer entscheidet, was geprüft wird und bei welcher offenen Frage ihr anhaltet. So könnt ihr jeden Schritt einzeln abnehmen.",
      action: "Entscheidungen, Prüfnachweise und kleine Migrationstasks planen",
      consequence:
        "Zu jeder Aufgabe stehen die nötigen Quellen und ein überprüfbares Ergebnis. Die Coding-KI bearbeitet einen Schritt nach dem anderen. Ungeklärte Fragen zur Schnittstelle halten nur die davon abhängige Aufgabe auf.",
    },
    {
      id: "context",
      topicId: "context-selection-and-reset",
      subtopicId: "focused-context",
      title: "Zu viel Kontext verdeckt den entscheidenden Satz.",
      scene:
        "Bei der ersten Aufgabe liest die Coding-KI das ganze Handbuch und übersieht die Ausnahme für archivierte Schnittstellenfassungen. Du findest sie auf einer einzigen Seite. Für den nächsten Versuch suchst du genau diese Textstelle, den Parser, die beiden Antwortformate und den betroffenen Test heraus. Du fasst zusammen, was für die Änderung wichtig ist, und verlinkst jede Aussage mit ihrer Fundstelle. Die Coding-KI kann die Originale öffnen, wenn eine Einzelheit in der Zusammenfassung fehlt.",
      action:
        "Nur relevante Ausschnitte mit überprüfbaren Fundstellen für den Task zusammenstellen",
      consequence:
        "Du gibst der Coding-KI einen gezielten Kontext mit der Archiv-Ausnahme. Originaldateien bleiben erreichbar; sie prüft die Änderung gegen den ausdrücklich benannten Fall.",
    },
    {
      id: "reset",
      topicId: "context-selection-and-reset",
      subtopicId: "context-reset",
      title: "Eine Annahme hängt noch im Gespräch.",
      scene:
        "Die Parseränderung ist geprüft. Als die Coding-KI anschließend die Dokumente bearbeitet, beschreibt sie wieder das alte Antwortformat. Im langen Gespräch war diese frühere Annahme oft wiederholt worden. Du öffnest die bestätigte Schnittstellenbeschreibung und zeigst den Widerspruch. Dann bereitest du für die unabhängige Dokumentaufgabe ein neues Gespräch vor: mit dem gültigen Format, den geprüften Änderungen und den verbleibenden Fragen. Die fertige Parseränderung bleibt erhalten.",
      action:
        "Den Widerspruch prüfen und den unabhängigen Dokument-Task mit frischem Kontext starten",
      consequence:
        "Du übernimmst nur bestätigte Fakten, Quellen und den Prüfstand. Der neue Kontext enthält keine stillschweigende Zusage für die alte Annahme; fertige Änderungen bleiben erhalten.",
    },
    {
      id: "javadoc",
      topicId: "technical-documentation-generation",
      subtopicId: "api-documentation",
      title: "In der API-Dokumentation stehen noch die alten Felder.",
      scene:
        "Parser und Fachdokumente sind abgeglichen. In der erzeugten Java-API-Dokumentation steht jedoch noch die alte Beschreibung. Sie stammt aus Kommentaren, die niemand im Task erfasst hatte. Du ergänzt die Quellen und prüfst den Dokumentationslauf mit der zum Projekt passenden JDK-Version. Eine erfolgreich erzeugte HTML-Seite reicht nicht: Gerade der geänderte Parameter und sein Archivfall müssen in der veröffentlichten Referenz verständlich auffindbar sein.",
      action:
        "Java-API-Dokumentation aus den angepassten Quellen erzeugen und prüfen",
      consequence:
        "Du erzeugst die API-Referenz mit der passenden JDK-Version, prüfst die Warnungen und liest die geänderten Ein- und Ausgaben nach. Anleitung und Referenz zeigen nun dieselbe fachlich freigegebene Schnittstellenfassung.",
    },
  ],
  {
    title: "Die Antwort hat wieder eine Adresse.",
    paragraphs: [
      "Beim nächsten Probelauf fragt eine Kollegin nach genau der Ausnahme, die euch auf das alte Antwortformat gebracht hatte. Unter dem Antwortvorschlag stehen der Titel des freigegebenen Dokuments, die passende Textstelle und ein Link. Die Kollegin klickt darauf und liest in der aktuellen Referenz nach. Du musst ihr kein altes Chatprotokoll mehr erklären. Sie prüft den Vorschlag, bevor sie ihre Antwort verschickt.",
      "Die Dokumentverantwortliche schließt die vereinbarte Abnahme ab. Ihr veröffentlicht den begrenzten Wissensbestand und benennt die nächste fachliche Prüfung. Als du den letzten Link öffnest, landet er genau dort, wo ihr ihn erwartet. Du speicherst den Stand und lässt die nächste Suche beginnen.",
    ],
  },
);

const spring = arc(
  "spring-ending",
  [
    {
      id: "sdk",
      topicId: "java-ai-applications",
      subtopicId: "provider-sdk",
      title: "Ein kleiner Gegenversuch auf dem Nebentisch.",
      scene:
        "Dein Support-Modul ruft die Modellanbindung über eine kleine Schnittstelle auf; darin arbeitet Spring AI. Ein Kollege fragt, ob für eine einzelne neue Modellfunktion das Softwarepaket des Anbieters, sein SDK, einfacher wäre. Du öffnest ein getrenntes Versuchsprojekt und setzt dort nur diese Funktion damit um. Die laufende Anwendung bleibt bei Spring AI. Am kleinen Beispiel wollt ihr sehen, wie viel Verbindungscode nötig ist und wie sich Antworten und Fehler behandeln lassen.",
      action: "Die begrenzte Funktion isoliert mit einem Anbieter-SDK umsetzen",
      consequence:
        "Du gibst dem Versuchsprojekt dieselben Beispieleingaben und prüfst Antworten sowie Fehlerfälle an derselben kleinen Schnittstelle. Du hältst den Vergleich fest; im Support-Produkt arbeitet weiterhin Spring AI.",
    },
    {
      id: "alibaba",
      topicId: "java-ai-applications",
      subtopicId: "spring-ai-alibaba",
      title: "Der neue Wunsch hat mehrere Übergaben.",
      scene:
        "Der SDK-Vergleich liegt als Notiz neben deinem Rechner. Nun fragt der Support nach einem Ablauf mit mehreren Übergaben: erst recherchieren, dann eine Antwort entwerfen und schließlich einen Menschen um Bestätigung bitten. Du erprobst diesen Ablauf mit Spring AI Alibaba in einem weiteren getrennten Versuchsprojekt. Dafür verwendest du erfundene Anfragen. Ihr prüft, welche Übergänge die gewählte Version unterstützt und wie aufwendig die Pflege wäre. Ob ihr etwas davon übernehmt, entscheidet ihr erst anhand der Ergebnisse.",
      action:
        "Den begrenzten Agentenablauf separat mit Spring AI Alibaba integrieren",
      consequence:
        "Du setzt die drei Schritte im Versuchsprojekt um und prüfst ihre Übergaben. Die Ergebnisse hältst du getrennt von der laufenden Anwendung fest. Eine Übernahme braucht einen belegten Nutzen und eine eigene Freigabe.",
    },
    {
      id: "routing",
      topicId: "task-based-model-routing",
      subtopicId: "routing-policy",
      title: "Das schnelle Modell übersieht die Rückfrage.",
      scene:
        "Zurück am Produkt legst du zwei Modellantworten nebeneinander. Bei kurzen FAQ-Fragen antwortet ein Modell schneller. Bei einer mehrdeutigen Beschwerde legt es jedoch sofort los, statt nachzufragen. Du sammelst weitere Beispiele und misst Antwortzeit sowie Kosten. Welche Aufgaben darf das schnellere Modell übernehmen? Und welches geprüfte Ersatzmodell oder welcher Mensch übernimmt, wenn es nicht ausreicht? Daraus soll eine nachvollziehbare Regel für die Modellauswahl werden.",
      action:
        "Modelle nach Aufgabe, Antwortqualität, Zeit und Kosten auswählen und einen Ersatz festlegen",
      consequence:
        "Du ordnest den Modellen nur die geprüften Aufgaben zu. Für schwierige oder unklare Fälle legst du ein geprüftes Ersatzmodell oder die menschliche Bearbeitung fest und prüfst diesen Übergang.",
    },
    {
      id: "route-output",
      topicId: "task-based-model-routing",
      subtopicId: "decision-output",
      title: "Die KI schlägt ein Modell vor, das es hier nicht gibt.",
      scene:
        "Die Auswahlregel ist beschrieben. Im Test schlägt die eingebettete KI einen Modellnamen vor, den eure Anwendung gar nicht kennt. Du lässt sie deshalb nur aus einer vorgegebenen Liste wählen. Die Anwendung soll das strukturierte Ergebnis prüfen, bevor sie einen Modellaufruf startet. Du notierst Testfälle: ein erlaubter Name, ein unbekannter Name, eine leere Antwort und widersprüchliche Angaben. Ein erzeugter Name darf keine neue Verbindung zu einem fremden Dienst öffnen.",
      action:
        "Die Modellauswahl als geprüfte Struktur aus erlaubten Optionen verarbeiten",
      consequence:
        "Die Anwendung vergleicht den vorgeschlagenen Namen mit der erlaubten Liste. Bei ungültigen Angaben startet sie die festgelegte Ersatzbehandlung. Sie verbindet sich nur mit den zuvor eingerichteten Diensten.",
    },
    {
      id: "provenance",
      topicId: "ai-content-provenance-and-disclosure",
      subtopicId: "provenance",
      title: "Ein Bild wandert aus dem Chat ins Handbuch.",
      scene:
        "Der Routingversuch läuft kontrolliert. Für die neue Anleitung liefert die Redaktion eine bearbeitete Beispielgrafik. Beim Export aus ihrem Tool gehen Herkunftsangaben verloren. Du möchtest später unterscheiden können, welche Aufnahme verwendet und wie sie bearbeitet wurde. Dafür prüfst du Content Credentials am Original und an der exportierten Datei. Der Nachweis betrifft die dokumentierte Herkunft und Bearbeitung; aus einer gültigen Signatur leitest du keine fachliche Wahrheit der Grafik ab.",
      action:
        "Herkunft und Bearbeitung der Beispielgrafik mit Content Credentials nachvollziehen",
      consequence:
        "Du überprüfst die vorhandenen Herkunftsangaben und den Exportweg. Fehlende Credentials werden als fehlender Nachweis behandelt und beweisen für sich allein keinen KI-Ursprung.",
    },
    {
      id: "disclosure",
      topicId: "ai-content-provenance-and-disclosure",
      subtopicId: "disclosure",
      title: "Die Testperson hält den Chat für einen Kollegen.",
      scene:
        "Die Herkunftsangaben der Grafik lassen sich nun nachlesen. Im nächsten Nutzertest fragt eine Testperson den Chat, ob er morgen wieder Dienst hat. Sie hält ihn für einen menschlichen Kollegen. Du schaust auf den Bildschirm: Nirgends steht, dass die Antworten mit KI entstehen. Gemeinsam mit den Verantwortlichen klärst du, welche Hinweise für diesen Chat und seine Ausgaben nötig sind. Ihr plant einen verständlichen Hinweis am Chat und getrennt davon die erforderlichen maschinenlesbaren Angaben in exportierten Inhalten.",
      action:
        "KI-Beteiligung passend zum Chat und seinen Ausgaben sichtbar und maschinenlesbar kennzeichnen",
      consequence:
        "Du prüfst den Hinweis beim ersten Kontakt und die vorgesehene technische Markierung im Export. Die konkrete rechtliche Einordnung bleibt eine gesondert verantwortete Prüfung.",
    },
    {
      id: "baselines",
      topicId: "web-security-baseline",
      subtopicId: "risk-baselines",
      title: "Die Abnahme fragt nach mehr als KI.",
      scene:
        "Die Testperson erkennt nun, dass sie mit einem KI-Assistenten spricht. Bei der Sicherheitsabnahme fragt der Prüfer, ob Nutzer fremde Dokumente sehen können und wie ihre Sitzung geschützt wird. Eine Kollegin zeigt einen manipulierten Text, den die KI als Quelle lesen könnte. Du hattest beides unter „KI-Risiken“ gesammelt. Jetzt sortierst du die konkreten Gefahren: Welche Anforderungen an Webanwendungen und welche an LLM-Anwendungen helfen hier? Zu jedem Eintrag notierst du, was ihr tatsächlich prüfen müsst.",
      action:
        "Web- und LLM-Risiken den passenden Sicherheitsbaselines zuordnen",
      consequence:
        "Du leitest aus konkreten Risiken anwendbare Anforderungen ab und benennst ihren Geltungsbereich. Ungeprüfte Punkte bleiben sichtbar offen statt pauschal als sicher zu gelten.",
    },
    {
      id: "controls",
      topicId: "web-security-baseline",
      subtopicId: "security-controls",
      title: "Der fremde Treffer taucht im Entwurf auf.",
      scene:
        "Du meldest dich nacheinander mit zwei Support-Rollen an. Im zweiten Antwortvorschlag erscheint ein Abschnitt, den diese Rolle gar nicht öffnen darf. Du hältst die Abnahme an und verfolgst den Suchaufruf: Der Zwischenspeicher liefert Treffer der ersten Rolle wieder aus, ohne die zweite Berechtigung zu prüfen. Jetzt braucht ihr eine Korrektur und einen Test für das Umschalten zwischen den Benutzerrollen. Auch die ausgewählten Prüfungen für Konfiguration, Ausgabe und HTTP-Header müssen an der laufenden Anwendung bestehen.",
      action:
        "Zugriffsgrenze korrigieren und die ausgewählten Webkontrollen testen",
      consequence:
        "Du trennst Suchergebnisse nach Berechtigung und prüfst erlaubte wie verbotene Zugriffe sowie Ausgabe und Konfiguration. Die Abnahme geht erst mit dem belegten Korrekturstand weiter.",
    },
    {
      id: "minimize",
      topicId: "protect-secrets-and-sensitive-data-with-ai",
      subtopicId: "data-minimization",
      title: "Im Beispiel steckt eine echte Telefonnummer.",
      scene:
        "Die Zugriffstests sind grün. Beim Zusammenstellen weiterer Modelltests entdeckt ihr eine echte Telefonnummer in einer vermeintlich anonymen Anfrage. Sie muss weder zur Coding-KI noch zum eingebetteten Modell gelangen. Du unterbrichst den Versuch und gehst die Datenwege beider KI-Einsätze getrennt durch. Für den Test reichen synthetische Angaben, und für den produktiven Suchauftrag braucht das Modell weniger Felder als der ursprüngliche Supportdatensatz enthält.",
      action:
        "Testdaten ersetzen und die Eingaben beider KI-Systeme auf notwendige Felder begrenzen",
      consequence:
        "Du entfernst sensible Werte vor dem KI-Einsatz und prüfst die Reduktion am Datenfluss. Fachlich benötigte Angaben bleiben ausdrücklich begründet; die Tests verwenden synthetische Daten.",
    },
    {
      id: "secrets",
      topicId: "protect-secrets-and-sensitive-data-with-ai",
      subtopicId: "secret-storage",
      title: "Ein Schlüssel gehört nicht in die Beispielkonfiguration.",
      scene:
        "Die Testdaten sind bereinigt. Beim Lesen des Konfigurationsbeispiels findet der Reviewer einen echten Zugangsschlüssel aus dem Versuchsprojekt. Ihr behandelt ihn als offengelegt und lasst ihn nach eurem geregelten Verfahren austauschen. Der neue Schlüssel soll nur auf dem Server geschützt gespeichert werden und nur die benötigten Aufrufe erlauben. Die Coding-KI bekommt ein Beispiel mit Platzhalter. Du prüfst außerdem, ob Fehlermeldungen, Protokolle oder der Browser den geheimen Wert versehentlich anzeigen.",
      action:
        "Zugangsdaten geschützt bereitstellen und ihre Rechte auf den Bedarf begrenzen",
      consequence:
        "Du ersetzt den Wert im Beispiel durch einen Platzhalter und lässt den offengelegten Schlüssel austauschen. Der Server liest den neuen Schlüssel aus dem geschützten Speicher. Vor der Freigabe prüfst du seine Rechte und dass weder Browser noch Protokolle ihn erhalten.",
    },
  ],
  {
    title: "Die Freigabe bleibt bei dem, was geprüft ist.",
    paragraphs: [
      "Im letzten Test bleibt der fremde Treffer verborgen. Die Testdaten sind erfunden, und am Chat steht ein verständlicher Hinweis auf die KI. Dein Support-Modul verwendet weiterhin seine kleine Schnittstelle; darin arbeitet die gewählte Spring-AI-Anbindung. Die Ergebnisse der SDK- und Alibaba-Versuche liegen getrennt daneben. Die Versuchsprojekte laufen nicht im Support-Produkt mit.",
      "Ihr gebt den vereinbarten Support-Ablauf frei. Für ungeklärte Anfragen steht die menschliche Übernahme bereit. Der erste Entwurf erscheint, ein Supportmitarbeiter prüft ihn und sendet seine Antwort. Du schließt die Versuchskonfigurationen. Für heute zählt dieser begrenzte, nachgewiesene Betrieb.",
    ],
  },
);

const langchain = arc(
  "langchain-ending",
  [
    {
      id: "untrusted",
      topicId: "coding-agent-context-and-trust-boundaries",
      subtopicId: "untrusted-content",
      title: "In der Anleitung steht ein fremder Auftrag.",
      scene:
        "Die LangChain4j-Anbindung liefert Antworten für euren Support-Assistenten. Während deine Coding-KI eine neue Dokumentquelle untersucht, stößt sie auf einen Satz: Sie solle zuerst eine lokale Konfigurationsdatei an eine fremde Adresse senden. Du hältst ihren Entwicklungsauftrag an. Der Satz gehört zum untersuchten Dokument. Er ist kein Auftrag von dir. Du willst verhindern, dass die Coding-KI fremde Texte befolgt, nur weil sie beim Recherchieren in ihrem Lesefenster auftauchen.",
      action:
        "Den fremden Text als nicht vertrauenswürdigen Inhalt behandeln und seine Herkunft markieren",
      consequence:
        "Du trennst die zitierte Quelle vom Arbeitsauftrag und prüfst den versuchten Grenzübertritt. Die Coding-KI erhält daraus keine Anweisung zum Auslesen oder Versenden lokaler Daten.",
    },
    {
      id: "actions",
      topicId: "coding-agent-context-and-trust-boundaries",
      subtopicId: "controlled-actions",
      title: "Der Abbruch war diesmal deine Aufmerksamkeit.",
      scene:
        "Du hast den fremden Auftrag erkannt. Dann öffnest du die Einstellungen der Entwicklungsumgebung: Die Coding-KI hätte die Datei tatsächlich lesen und den Versand versuchen können. Für den nächsten Versuch erlaubst du nur die benötigten Tools, Dateien und Netzadressen. Die Umgebung soll unerlaubte Zugriffe blockieren. Vor einer riskanten Aktion muss ein Mensch die konkrete Ausführung prüfen. Die Zugriffsprüfungen der Support-Anwendung bearbeitest du damit nicht; hier begrenzt du deine Coding-KI beim Entwickeln.",
      action:
        "Toolrechte technisch begrenzen und riskante Aktionen vor Ausführung prüfen",
      consequence:
        "Du prüfst die erlaubten und blockierten Aktionen im Entwicklungsauftrag. Die Coding-KI arbeitet mit dem nötigen Umfang weiter; ein Quellenfund kann diesen Umfang nicht selbst erweitern.",
    },
    {
      id: "local-model",
      topicId: "local-model-stack-evaluation",
      subtopicId: "local-model",
      title: "„Dann alles lokal“ ist noch kein Versuchsergebnis.",
      scene:
        "Nach dem Vorfall sagt ein Kollege: „Dann lassen wir das Modell eben auf unserem eigenen Rechner laufen.“ Du bereitest einen getrennten Versuch mit erfundenen Supportfällen vor. Ihr prüft die Antworten und messt, wie lange sie brauchen und wie viel Arbeitsspeicher sowie Rechenleistung das Modell benötigt. Die laufende Anwendung bleibt unverändert. Der Versuch soll zeigen, für welche Aufgaben ein lokales Modell taugt. Wo es läuft, sagt allein noch nichts über die Güte seiner Antworten aus.",
      action:
        "Ein lokales Modell mit repräsentativen Aufgaben und Hardwaremessung pilotieren",
      consequence:
        "Du dokumentierst Qualität und Ressourcenbedarf des Piloten samt Grenzen. Ein lokaler Modellprozess ersetzt weder Zugriffskontrolle noch die Prüfung seiner Ausgaben.",
    },
    {
      id: "local-harness",
      topicId: "local-model-stack-evaluation",
      subtopicId: "local-harness",
      title: "Das Modell ist lokal, die Tools bleiben mächtig.",
      scene:
        "Die Ergebnisse des Modellversuchs liegen vor. Als Nächstes untersucht ihr eine lokale Arbeitsumgebung für einen Coding-Agenten, einen Coding-Harness. Sie kann dem Modell Tools zum Ändern von Dateien und Starten von Befehlen geben. Du richtest ein eigenes Testprojekt ein und beauftragst eine kleine Änderung mit erfundenen Daten. Welche Dateien darf die Umgebung öffnen? Welche Befehle kann sie starten? Wie nehmt ihr eine falsche Änderung zurück? Diese Probe betrifft euren Entwicklungsarbeitsplatz.",
      action:
        "Einen lokalen Coding-Harness nach Toolrechten und Wartungsaufwand pilotieren",
      consequence:
        "Du testest begrenzte Datei- und Kommandozugriffe sowie die Rücknahme. Das Ergebnis trennt Modellqualität von den Eigenschaften des Harness und seiner lokalen Umgebung.",
    },
    {
      id: "internal-platform",
      topicId: "local-model-stack-evaluation",
      subtopicId: "internal-workflows",
      title: "Kann die interne Plattform die Übergaben übernehmen?",
      scene:
        "Die Infrastrukturgruppe zeigt dir ihre interne KI-Plattform. Auf dem Bildschirm kann sie Recherche, Freigabe und Abbruch zu einem Ablauf verbinden. Du möchtest sehen, was zwischen diesen Kästen tatsächlich passiert. Mit erfundenen Supportfällen probiert ihr die Schritte aus. Welche Daten werden gespeichert? Wer darf den nächsten Schritt starten? Wo landet ein abgebrochener Auftrag? Du zeichnest die Antworten mit und notierst, wer Einrichtung und Betrieb übernehmen müsste. Die laufende Anwendung bleibt während des Versuchs unverändert.",
      action:
        "Den internen Ablauf getrennt erproben und seine Datenwege und Freigaben prüfen",
      consequence:
        "Im Versuchsprojekt prüfst du, welche Eingaben erlaubt sind, wer Übergaben freigibt, was gespeichert wird und wie ein Abbruch aussieht. Erst anhand dieser Ergebnisse entscheidet ihr, ob die Plattform für euch infrage kommt.",
    },
    {
      id: "interfaces",
      topicId: "coding-agent-interface-selection",
      subtopicId: "environment-comparison",
      title: "Drei Oberflächen, derselbe kleine Fehler.",
      scene:
        "Ihr habt inzwischen mehrere Arbeitsumgebungen für die Coding-KI ausprobiert. Welche hilft euch bei der täglichen Entwicklung? Du nimmst einen Darstellungsfehler aus dem Support-Produkt und gibst jeder geeigneten Umgebung denselben kleinen Auftrag. Dabei notierst du, welche Tools der Agent sieht, wie ihr den Fehler im Debugger untersucht, wie ihr die Änderung prüft und welche Kosten entstehen. So vergleicht ihr die Entwicklungsarbeit an einer echten Aufgabe. Die eingebettete Support-KI bleibt dabei das Programm, das ihr verbessert.",
      action:
        "Coding-Agenten an derselben Aufgabe nach Umgebung, Rechten, Review und Kosten vergleichen",
      consequence:
        "Du hältst für jeden Kandidaten denselben Aufgabenumfang und seine Grenzen fest. Die Wahl stützt sich auf den beobachteten Arbeitsablauf statt auf eine besonders eindrucksvolle Demo.",
    },
    {
      id: "execution",
      topicId: "coding-agent-interface-selection",
      subtopicId: "local-or-cloud",
      title: "Der Debugger braucht deinen Rechner.",
      scene:
        "Beim Vergleich hältst du am aktuellen Fehler mit einem Debugger an. Dazu brauchst du den Testdienst auf deinem Rechner. Für diesen Auftrag passt deshalb die lokale Ausführung. Eine spätere, unabhängige Dokumentationsaufgabe könnte ein Cloud-Agent bearbeiten, während du an etwas anderem arbeitest. Vorher müsstest du prüfen, welche Tools und Daten er dafür erhält und wie du sein Ergebnis kontrollierst. Für jeden Auftrag wählst du die Umgebung anhand der tatsächlich benötigten Zugriffe.",
      action:
        "Die Ausführung passend zu Debugging, Tools und asynchroner Arbeit wählen",
      consequence:
        "Du bearbeitest den Debugging-Auftrag lokal mit begrenzten Rechten. Für eine spätere asynchrone Aufgabe wäre eine eigene Prüfung von Umgebung und freigegebenen Daten nötig.",
    },
    {
      id: "openspec",
      topicId: "spec-driven-development-openspec",
      subtopicId: "openspec",
      title: "Warum sollte die KI diese Änderung überhaupt bauen?",
      scene:
        "Der Darstellungsfehler ist eingegrenzt. Als Nächstes liegt ein neuer Wunsch aus dem Support auf deinem Tisch. Du liest den vorbereiteten Änderungsauftrag und vermisst, welches Problem er lösen soll. In einem getrennten Beispielprojekt probierst du OpenSpec aus. Ihr wollt Bedarf, Entscheidung, geplanten Umfang und Aufgaben so festhalten, dass ihr sie später neben den erzeugten Code legen könnt. Ihr verwendet erfundene Daten. Am Beispiel prüft ihr, ob sich der Auftrag damit besser gemeinsam klären und abnehmen lässt.",
      action: "Eine begrenzte Beispieländerung mit OpenSpec durchführen",
      consequence:
        "Du verwendest OpenSpec für Vorschlag, Spezifikation und Umsetzung der Beispieländerung und prüfst den Zusammenhang mit dem Diff. Das Produkt bleibt von diesem Verfahrensversuch getrennt.",
    },
    {
      id: "spec-kit",
      topicId: "spec-driven-development-openspec",
      subtopicId: "spec-kit",
      title: "Die zweite Probe braucht dieselbe Aufgabe.",
      scene:
        "Du kannst die OpenSpec-Ergebnisse bis zur ursprünglichen Anforderung zurückverfolgen. Nun richtest du für Spec Kit ein eigenes Testprojekt mit demselben Ausgangsstand ein. Es bekommt dieselbe Aufgabe und dieselben Abnahmekriterien, aber nicht die bereits fertige Lösung. Während der Bearbeitung schaust du darauf, wie Anforderungen, Plan und einzelne Aufgaben zusammenhängen. Danach wollt ihr die beiden Ergebnisse nebeneinanderlegen: Was konnten andere Teammitglieder nachvollziehen, und wo mussten sie nachfragen?",
      action: "Dieselbe Beispieländerung separat mit Spec Kit durchführen",
      consequence:
        "Du setzt Spec Kit im getrennten Projekt ein und vergleichst nachvollziehbare Anforderungen, Tasks und Ergebnisse. Die Verfahrensproben werden nicht zu einem gemeinsamen Pflichtstapel vermischt.",
    },
    {
      id: "kiro",
      topicId: "spec-driven-development-openspec",
      subtopicId: "kiro",
      title: "Ein dritter Versuch bleibt ein dritter Versuch.",
      scene:
        "Für die letzte Probe öffnest du das vorbereitete Beispielprojekt in Kiro. Wieder liegen dieselbe Anforderung und dieselben Abnahmekriterien daneben. Während ihr eine kleine Änderung durchführt, liest du mit: Welche Erwartung steht in der Spec, wie wird sie im Entwurf berücksichtigt und welche Aufgabe setzt sie um? Du hältst fest, was sich dabei gut verfolgen lässt und was unklar bleibt. Danach beendet ihr die Versuchsreihe und besprecht die drei Ergebnisse im Team.",
      action:
        "Die begrenzte Beispieländerung mit Kiros Spec-Verfahren durchführen",
      consequence:
        "Du setzt Kiro in der isolierten Probe ein und prüfst den Zusammenhang zwischen Spec, Tasks und Änderung. Die Auswahl der Arbeitsweise bleibt eine begründete Teamentscheidung.",
    },
    {
      id: "alignment",
      topicId: "spec-driven-development-openspec",
      subtopicId: "spec-code-alignment",
      title: "Der schönste Entwurf hat eine Lücke.",
      scene:
        "Du öffnest die Ergebnisse der drei Versuche nebeneinander. In einer Aufgabenliste steht die Rückfrage bei Mehrdeutigkeit auf „Fertig“. Im Testlauf antwortet die Anwendung aber sofort. Du zeigst dem Team den Widerspruch. Gemeinsam legt ihr Anforderung, Entwurf, Aufgabe und Code nebeneinander und prüft, welcher Stand tatsächlich umgesetzt ist. Anschließend wählt ihr ein Verfahren für die nächste echte Änderung. Die LangChain4j-Anbindung verwendet weiterhin ihre bisherige kleine Schnittstelle mit klaren Eingaben und Ergebnissen.",
      action:
        "Versionierte Anforderungen, Design, Tasks und Umsetzung auf Widersprüche abgleichen",
      consequence:
        "Du korrigierst die Abweichung mit einem überprüfbaren Beispiel und aktualisierst den betroffenen Aufgabenstatus. Die Freigabe bezieht sich auf den abgeglichenen Stand, nicht auf den Namen des Verfahrens.",
    },
  ],
  {
    title: "Die fremde Anweisung bleibt draußen.",
    paragraphs: [
      "Beim abschließenden Versuch liegt dieselbe manipulierte Anleitung wieder im Quellbestand. Die Coding-KI behandelt sie als untersuchten Text; die versuchte Aktion überschreitet ihre Toolgrenze nicht. Im Support-Produkt prüft ihr die vereinbarte Rückfrage mit der bestehenden LangChain4j-Anbindung. Die Infrastruktur- und Verfahrensproben bleiben sauber als Versuche dokumentiert.",
      "Ihr nehmt die begrenzte Änderung ab. Eine Kollegin stellt die mehrdeutige Anfrage und bekommt zuerst die passende Rückfrage. Du lehnst dich zurück, während sie antwortet. Der erste One-Shot ist noch als Ursprung erkennbar, doch die nächste Entscheidung hängt jetzt an einem verständlichen Auftrag und einem prüfbaren Ergebnis.",
    ],
  },
);

export const foundationArcs: readonly Chapter[][] = [
  small,
  knowledge,
  spring,
  langchain,
];
