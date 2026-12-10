import type { Chapter } from "./contracts";

export type AdditionalBranch = {
  chapterId: string;
  topicId: string;
  subtopicId: string;
  action: string;
  consequence: string;
  ending: string;
};

// Neue Alternativen erhalten eigene Enden; bestehende Lesewege und IDs bleiben erhalten.
export function withContentUpdates(
  chapters: readonly Chapter[],
  branches: readonly AdditionalBranch[],
): readonly Chapter[] {
  return [
    ...chapters.map((chapter) => {
      const additions = branches.filter(
        (branch) => branch.chapterId === chapter.id,
      );
      if (!chapter.choices.length || chapter.continuation || !additions.length)
        return chapter;
      return {
        ...chapter,
        choices: [
          ...chapter.choices,
          ...additions.map((branch) => ({
            id: `${chapter.id}-${branch.subtopicId}-choose`,
            title: branch.action,
            consequence: branch.consequence,
            requirement: {
              topicId: branch.topicId,
              subtopicId: branch.subtopicId,
            },
            next: `${chapter.id}-${branch.subtopicId}-end`,
          })),
        ],
      };
    }),
    ...branches.map((branch) => ({
      id: `${branch.chapterId}-${branch.subtopicId}-end`,
      level: 3,
      title: branch.action,
      paragraphs: [branch.ending],
      choices: [],
    })),
  ];
}

export const supportContentUpdates: readonly AdditionalBranch[] = [
  {
    chapterId: "knowledge-ending-handover",
    topicId: "rag-pipelines",
    subtopicId: "document-preparation",
    action: "Die Dokumentabschnitte mit Fassung und Herkunft übergeben",
    consequence:
      "Du lässt Tabellen und Überschriften beim Import erhalten und prüfst an einem schwierigen PDF, ob die entscheidende Ausnahmeregel noch zum richtigen Abschnitt gehört.",
    ending:
      "Die nächste Supportanfrage nennt eine Nummer aus der Tabelle. Der Assistent findet den Abschnitt mit der geltenden Ausnahme und zeigt seine Herkunft. Du gibst den Import für diese Dokumentart frei; ein unleserlicher Scan bleibt zur manuellen Bearbeitung zurückgestellt.",
  },
  {
    chapterId: "knowledge-ending-useful-context",
    topicId: "rag-pipelines",
    subtopicId: "hybrid-retrieval",
    action:
      "Die Trefferauswahl an Nummern und frei formulierten Fragen vergleichen",
    consequence:
      "Du vergleichst Wortsuche, Vektorsuche und gemeinsame Treffer mit nachgelagerter Neubewertung an denselben Supportfragen.",
    ending:
      "Die Artikelnummer findet ihr über die Wortsuche, die umgangssprachliche Beschreibung über ähnliche Inhalte. Erst der Vergleich zeigt, welche Kandidaten wirklich helfen. Du behältst den gemessenen Suchweg; eine zusätzliche Neubewertung bleibt nur dort aktiv, wo sie den belegten Fehler behebt.",
  },
  {
    chapterId: "knowledge-ending-migration-plan",
    topicId: "rag-pipelines",
    subtopicId: "graph-retrieval",
    action: "Eine Frage über mehrere Dokumentbeziehungen zuerst klein erproben",
    consequence:
      "Du verknüpfst Produkt, Bauteil und Rückrufhinweis in einer begrenzten Probe und vergleichst das Ergebnis mit der bisherigen Abschnittssuche.",
    ending:
      "Die Probe verbindet einen Rückruf mit dem betroffenen Zubehör. Bei einfachen Fragen bringt der zusätzliche Graph dagegen keinen erkennbaren Vorteil. Du dokumentierst beide Ergebnisse und begrenzt den nächsten Auftrag auf die belegte Beziehungslücke.",
  },
  {
    chapterId: "spring-ending-sensitive-data",
    topicId: "rag-pipelines",
    subtopicId: "grounded-access",
    action:
      "Unberechtigte und veraltete Dokumenttreffer vor der Antwort ausschließen",
    consequence:
      "Du prüfst dieselbe Anfrage mit zwei Rollen und nach dem Widerruf einer Dokumentfassung. Die Antwort darf ausgeschlossene Abschnitte nicht verwenden.",
    ending:
      "Die interne Notiz verschwindet aus dem Kontext des externen Supportzugangs. Nach dem Widerruf der einzigen passenden Quelle bittet der Assistent um Klärung. Du zeigst den fehlenden Beleg offen, statt die frühere Auskunft aus dem Gedächtnis des Modells zu übernehmen.",
  },
  {
    chapterId: "langchain-ending-workflow-fit",
    topicId: "efficient-model-inference",
    subtopicId: "cache-strategy",
    action: "Die wiederholte lokale Anfrage mit und ohne Cache messen",
    consequence:
      "Du hältst Eingaben und Modell fest und vergleichst erste Ausgabe, weitere Antwortzeit und Speicherbelegung bei wiederkehrendem Promptanfang.",
    ending:
      "Der gemeinsame Anfang wird schneller verarbeitet, die neue Antwort braucht weiterhin ihre eigene Zeit. Du hältst beide Messwerte getrennt fest und begrenzt die Speicherreserve. Der lokale Versuch ist damit nachvollziehbar, ohne aus einem Cachetreffer eine allgemeine Beschleunigung abzuleiten.",
  },
  {
    chapterId: "spring-ending-routing",
    topicId: "efficient-model-inference",
    subtopicId: "quantization",
    action:
      "Die kleinere Zahlendarstellung gegen dieselben Supportfälle prüfen",
    consequence:
      "Du misst Speicher und Laufzeit und kontrollierst insbesondere die bisher schwierigen Fachfragen, bevor du die quantisierte Ausführung freigibst.",
    ending:
      "Die sparsamere Ausführung passt in den verfügbaren Speicher. Eine Grenzfrage beantwortet sie jedoch falsch. Du behältst den bisherigen freigegebenen Ablauf und dokumentierst, weshalb die kleinere Darstellung noch nicht für diesen Supportdienst geeignet ist.",
  },
  {
    chapterId: "langchain-ending-spec-method",
    topicId: "efficient-model-inference",
    subtopicId: "distillation",
    action:
      "Den Trainingsvorschlag mit einem vorhandenen kleinen Modell vergleichen",
    consequence:
      "Du klärst Aufgabe, erlaubte Beispieldaten und unabhängige Prüffälle, bevor ein Schülermodell aus den Antworten eines größeren Modells lernen soll.",
    ending:
      "Für die begrenzte Klassifikation reicht das bereits verfügbare kleine Modell. Ein eigenes Training hätte neue Datenpflege und Prüfungen benötigt. Du hältst diese Entscheidung im Plan fest; für die weiterhin schwierigen Fragen bleibt ein gesondert geprüfter Weg bestehen.",
  },
  {
    chapterId: "small-ending-matching",
    topicId: "test-strength-and-assertions",
    subtopicId: "properties",
    action:
      "Die Fachregel über erzeugte Eingaben statt nur ein Beispiel prüfen",
    consequence:
      "Du beschreibst eine unabhängig geklärte Eigenschaft der Zuordnung und lässt viele zulässige Eingaben einschließlich Grenzfällen erzeugen.",
    ending:
      "Ein verkleinertes Gegenbeispiel zeigt, dass eine leere Kennung zum falschen Kunden führt. Du hältst Eingabe und erwartetes Verhalten fest und korrigierst die Regel bei grünen Gegenprüfungen. Der Support erhält den Fehlerfall als nachvollziehbaren Nachweis.",
  },
  {
    chapterId: "small-ending-constraints",
    topicId: "test-strength-and-assertions",
    subtopicId: "assertions",
    action:
      "Voraussetzungen und erlaubte Rückgaben der Schnittstelle ausdrücklich prüfen",
    consequence:
      "Du hältst Vorbedingungen, erwartete Ergebnisse und erlaubte Nullwerte fest und wählst Prüfungen, die in der vorgesehenen Umgebung tatsächlich laufen.",
    ending:
      "Der neue Aufrufer kann eine fehlende Antwort von einer leeren Nachricht unterscheiden. Ein unzulässiger Eingang wird an der API-Grenze abgewiesen. Die dokumentierte Zusicherung und ihre Prüfung beziehen sich jetzt auf denselben fachlichen Fall.",
  },
  {
    chapterId: "v3-eval-release",
    topicId: "test-strength-and-assertions",
    subtopicId: "mutation",
    action:
      "Eine absichtlich veränderte Grenzbedingung durch die Tests erkennen lassen",
    consequence:
      "Du lässt die wichtige Regel gezielt verändern und untersuchst, weshalb ein falscher Vergleich bisher keinen roten Test erzeugt.",
    ending:
      "Der ergänzte Grenzfall erkennt den eingebauten Fehler. Einen weiteren Mutanten verwirfst du als gleichwertig, statt dafür eine bedeutungslose Prüfung zu schreiben. Der Freigabenachweis zeigt, welche fachliche Lücke tatsächlich geschlossen wurde.",
  },
];

export const warehouseContentUpdates: readonly AdditionalBranch[] = [
  {
    chapterId: "warehouse-records-handover",
    topicId: "rag-pipelines",
    subtopicId: "document-preparation",
    action:
      "Die Ausnahme aus dem Lieferschein mit ihrer Tabellenzeile erhalten",
    consequence:
      "Du prüfst den Dokumentimport an Cems schwierigem Lieferschein und gibst jedem Abschnitt Herkunft, Seite und Fassung mit.",
    ending:
      "Die elf gezählten Kartons bleiben elf. Der Assistent findet jetzt zusätzlich den Hinweis auf die ausstehende Teillieferung in der richtigen Tabellenzeile. Cem kann die Quelle öffnen; eine beschädigte Seite wird als offene Lücke behandelt.",
  },
  {
    chapterId: "warehouse-records-context",
    topicId: "rag-pipelines",
    subtopicId: "hybrid-retrieval",
    action: "Artikelnummer und umgangssprachliche Suchfrage gemeinsam erproben",
    consequence:
      "Du vergleichst genaue Worttreffer, ähnliche Inhalte und die nachträgliche Neubewertung derselben Kandidaten mit Cems tatsächlichen Fragen.",
    ending:
      "Die Nummer führt zum richtigen Artikel, die Beschreibung zum passenden Hinweis auf beschädigte Verpackungen. Ihr prüft beide Trefferarten getrennt. Mira übernimmt den belegten Suchweg; die schnell klingende Antwort allein entscheidet nicht über seine Güte.",
  },
  {
    chapterId: "warehouse-records-plan",
    topicId: "rag-pipelines",
    subtopicId: "graph-retrieval",
    action:
      "Die Beziehung zwischen Charge, Lieferant und Rückruf klein nachweisen",
    consequence:
      "Du lässt diese drei Angaben in einer begrenzten Probe verknüpfen und vergleichst, ob die gewöhnliche Dokumentsuche die Frage bereits ausreichend beantwortet.",
    ending:
      "Der Rückruf betrifft eine Charge, nicht alle Kartons des Lieferanten. Die Beziehungsprobe macht diese Grenze sichtbar. Du hältst den Nutzen und den Pflegeaufwand fest; andere Nachschlagefragen bleiben bei der einfacheren Suche.",
  },
  {
    chapterId: "warehouse-integration-data",
    topicId: "rag-pipelines",
    subtopicId: "grounded-access",
    action:
      "Die zurückgezogene Anweisung aus jedem berechtigten Suchweg entfernen",
    consequence:
      "Du prüfst Aktualisierung, Löschung und Rollenfilter vor der Modellanfrage. Ein alter Indexeintrag darf keine neue Packanweisung bestimmen.",
    ending:
      "Cem findet die ersetzte Verpackungsregel nicht mehr als gültigen Beleg. Für die noch ungeklärte Sonderware bittet die Anzeige um Rückfrage bei Mira. Der Assistent hat keine Freigabe aus einem veralteten Dokument erfunden.",
  },
  {
    chapterId: "warehouse-planning-workflow",
    topicId: "efficient-model-inference",
    subtopicId: "cache-strategy",
    action: "Die wiederholte lokale Erklärung auf Zeit und Speicher prüfen",
    consequence:
      "Du misst denselben Ablauf mit gemeinsamen Anfangsangaben und getrennten Bestandsdaten. Die Messergebnisse unterscheiden Eingabeverarbeitung und neue Ausgabe.",
    ending:
      "Der gemeinsame Anfang spart Bearbeitungszeit, die aktuelle Mengenabweichung muss weiterhin neu geprüft werden. Du zeigst Mira Speicherbedarf und Antwortzeit. Ein Cache ersetzt weder den aktuellen Bestand noch Cems Zählung.",
  },
  {
    chapterId: "warehouse-integration-routing",
    topicId: "efficient-model-inference",
    subtopicId: "quantization",
    action:
      "Die speichersparende Ausführung an denselben Lagerfällen vergleichen",
    consequence:
      "Du prüfst neben Speicher und Laufzeit auch seltene Mengengrenzen. Eine schnellere Antwort rechtfertigt keine falsche Buchungserklärung.",
    ending:
      "Die kleinere Darstellung spart Speicher, übersieht aber einen Sonderfall mit einer Teilmenge. Du stellst den Versuch zurück. Mira bekommt die gemessene Einschränkung und nutzt für die heutige Abholung den bereits geprüften Ablauf.",
  },
  {
    chapterId: "warehouse-planning-spec",
    topicId: "efficient-model-inference",
    subtopicId: "distillation",
    action:
      "Vor einem eigenen Training ein vorhandenes kleines Modell vergleichen",
    consequence:
      "Du klärst die begrenzte Klassifikation der Lagerhinweise, erlaubte Trainingsbeispiele und zurückgehaltene Prüffälle, bevor ein Schülermodell entstehen soll.",
    ending:
      "Die wenigen festen Hinweistypen erkennt das vorhandene kleine Modell ausreichend zuverlässig. Ein eigener Trainingslauf wäre zusätzlicher Aufwand ohne belegten Nutzen. Cem erhält weiterhin eine sichtbare Rückfrage, wenn die Zuordnung unsicher bleibt.",
  },
  {
    chapterId: "warehouse-count-explanation",
    topicId: "test-strength-and-assertions",
    subtopicId: "properties",
    action: "Erzeugte Buchungsfolgen gegen die geklärte Bestandsregel prüfen",
    consequence:
      "Du beschreibst, wie erlaubte Eingänge und Entnahmen den Bestand verändern müssen, und lässt unterschiedliche Mengenfolgen erzeugen.",
    ending:
      "Eine kurze Folge aus Eingang, Entnahme und Storno zeigt den Fehler. Du kannst sie mit denselben Daten wiederholen und die Regel korrigieren. Cem zählt die Palette weiterhin selbst; der Test prüft die Softwarebuchung und erfindet keine Ware.",
  },
  {
    chapterId: "warehouse-count-rules",
    topicId: "test-strength-and-assertions",
    subtopicId: "assertions",
    action:
      "Erlaubte Mengen und fehlende Angaben an der Schnittstelle ausdrücklich absichern",
    consequence:
      "Du formulierst Voraussetzungen, Ergebnisse und erlaubte Nullwerte. Nicht vertrauenswürdige Eingaben werden im laufenden Dienst geprüft.",
    ending:
      "Eine negative Entnahmemenge wird abgewiesen. Eine fehlende Lieferangabe erscheint als ungeklärter Fall und wird nicht zu null gezählten Kartons umgedeutet. Mira erkennt dieselbe Regel in der Anzeige und im Prüfnachweis.",
  },
  {
    chapterId: "warehouse-scanner-release",
    topicId: "test-strength-and-assertions",
    subtopicId: "mutation",
    action: "Die absichtlich verschobene Mengengrenze durch Tests aufdecken",
    consequence:
      "Du lässt den Vergleich in der wichtigen Regel verändern und prüfst, ob der Unterschied bei exakt leerem Bestand erkannt wird.",
    ending:
      "Der neue Grenzfall entdeckt die falsche Freigabe. Einen gleichwertigen Mutanten hältst du getrennt von echten Testlücken fest. Die vorbereitete Fassung hat einen nachvollziehbaren Nachweis; die Freigabe für den Lagerbetrieb bleibt Miras Entscheidung.",
  },
];

export const steampunkContentUpdates: readonly AdditionalBranch[] = [
  {
    chapterId: "steampunk-archive-shelves",
    topicId: "rag-pipelines",
    subtopicId: "document-preparation",
    action: "Herkunft und Zeile jeder geretteten Abschrift beisammenhalten",
    consequence:
      "Du heftest die Tabellenköpfe an ihre Zahlen und vermerkst Blatt, Fassung und Fundort. Eine abgerissene Einschränkung bleibt sichtbar unvollständig.",
    ending:
      "Amandus las die Pegelreihe nicht länger ohne ihre Stunden. Ada fand das Originalblatt wieder und bestätigte die entscheidende Marke. Die gerettete Abschrift half der Stadt, weil du ihren Zusammenhang bewahrt hattest; ein fehlendes Stück war nicht durch einen wohlklingenden Satz ersetzt worden.",
  },
  {
    chapterId: "steampunk-archive-terms",
    topicId: "rag-pipelines",
    subtopicId: "hybrid-retrieval",
    action: "Schlagwort und gemeinten Zusammenhang getrennt suchen lassen",
    consequence:
      "Du legst Amandus dieselbe Frage einmal mit der alten Bauwerksnummer und einmal in Adas Worten vor. Danach vergleichst du die vorgelegten Blätter.",
    ending:
      "Die Nummer führte zum Bauplan, Adas Beschreibung zum Bericht über die versunkene Treppe. Du prüftest beide Fundstellen, bevor Amandus sie ordnete. Seine schönste Zusammenfassung blieb ohne Gewicht, sobald sie auf das falsche Uferblatt zeigte.",
  },
  {
    chapterId: "steampunk-archive-paths",
    topicId: "rag-pipelines",
    subtopicId: "graph-retrieval",
    action:
      "Die Verbindung zwischen Wehr, Kanal und Hospital an Belegen nachziehen",
    consequence:
      "Du lässt die drei Orte mit ihren belegten Beziehungen ordnen und prüfst, ob die einfache Suche dieselbe Frage schon beantwortet.",
    ending:
      "Ein alter Seitenkanal verband das Hospital mit dem gefährdeten Wehr. Die Verknüpfung half bei dieser Frage; für eine einzelne Pegelzahl brauchte Ada sie nicht. Du behieltst die belegten Linien und strichst die schön gezeichneten Vermutungen vom Plan.",
  },
  {
    chapterId: "steampunk-signals-coupling",
    topicId: "rag-pipelines",
    subtopicId: "grounded-access",
    action: "Verbotene und zurückgezogene Blätter vor der Deutung ausschließen",
    consequence:
      "Du prüfst, welche Schrift Amandus für diese Meldung lesen darf. Die versiegelte Namensliste und eine widerrufene Pegelregel bleiben außerhalb seines Lesegangs.",
    ending:
      "Die Meldung enthielt den bestätigten Pegel und keine Namen der Geretteten. Für eine ungeklärte Bake ließ Amandus die Zeile offen. Ada gab die Handlaterne weiter; das Schweigen an dieser Stelle war verlässlicher als eine Antwort aus einer ungültigen Schrift.",
  },
  {
    chapterId: "steampunk-courier-local",
    topicId: "efficient-model-inference",
    subtopicId: "cache-strategy",
    action:
      "Den gemeinsamen Anfang wiederverwenden und den neuen Teil frisch prüfen",
    consequence:
      "Du misst Federkraft und Wartezeit bei derselben bekannten Einleitung. Die aktuelle Botschaft darf der Automat trotzdem nicht mit der vorherigen verwechseln.",
    ending:
      "Der vertraute Anfang belastete das Räderhirn weniger. Für den veränderten Wasserstand musste Amandus weiterhin neue Arbeit leisten. Du hieltest beide Zeiten auseinander und gabst Ada die frische Meldung; die alte hatte ihren eigenen Abend überlebt, nicht den nächsten ersetzt.",
  },
  {
    chapterId: "steampunk-signals-dispatch",
    topicId: "efficient-model-inference",
    subtopicId: "quantization",
    action: "Die gröbere Darstellung mit denselben schwierigen Zeichen prüfen",
    consequence:
      "Du lässt die sparsamere Walze nicht allein nach Federverbrauch beurteilen. Gerade die knapp verschiedenen Notzeichen müssen weiterhin auseinandergehalten werden.",
    ending:
      "Die gröbere Walze brauchte weniger Kraft und verwechselte zwei gefährlich ähnliche Zeichen. Du bautest sie für diesen Dienst nicht ein. Ada erhielt die geprüfte Meldung von der alten Walze; der gemessene Spareffekt war kein Grund, den Unterschied zu verschweigen.",
  },
  {
    chapterId: "steampunk-courier-replacement",
    topicId: "efficient-model-inference",
    subtopicId: "distillation",
    action:
      "Den einfachen vorhandenen Zähler vor einem neuen Schülerwerk erproben",
    consequence:
      "Du klärst die wenigen nötigen Zeichen und hältst eigene unbekannte Proben zurück. Ein kleineres Werk soll nicht nur Amandus' bekannte Antworten nachahmen.",
    ending:
      "Der vorhandene Zeichenzähler bewältigte den begrenzten Dienst. Ein neues Schülerwerk hätte weitere Beispiele und unabhängige Proben verlangt. Du legtest den größeren Entwurf beiseite und behieltest Amandus dort, wo die Botschaften tatsächlich seine größere Ausdruckskraft brauchten.",
  },
  {
    chapterId: "steampunk-gates-acceptance",
    topicId: "test-strength-and-assertions",
    subtopicId: "properties",
    action: "Die geklärte Regel mit vielen zulässigen Pegelfolgen erproben",
    consequence:
      "Du lässt unterschiedliche Folgen vorlegen und suchst ein kleines wiederholbares Beispiel, das der vereinbarten Regel widerspricht.",
    ending:
      "Drei aufeinanderfolgende Marken genügten, um den Fehler zu zeigen. Severin konnte dieselbe Probe wiederholen und die Berichtigung prüfen. Die übrigen Versuche blieben im Heft; die Stadt verdankte die gefundene Grenze einer klaren Regel und einem verständlichen Gegenbeispiel.",
  },
  {
    chapterId: "steampunk-gates-states",
    topicId: "test-strength-and-assertions",
    subtopicId: "assertions",
    action:
      "Voraussetzung und versprochenes Ergebnis der Übergabe ausdrücklich prüfen",
    consequence:
      "Du hältst fest, wann ein Pegel gelten darf, was nach seiner Übernahme erscheinen muss und wie eine fehlende Messung kenntlich bleibt.",
    ending:
      "Eine fehlende Messung wurde nicht mehr als niedriger Pegel ausgegeben. Ada sah die Lücke und sandte einen Beobachter zur Bake. Amandus hielt die zugesicherte Anzeige ein; über den wirklichen Wasserstand entschied weiterhin die bestätigte Beobachtung.",
  },
  {
    chapterId: "steampunk-pumpwork-regulator",
    topicId: "test-strength-and-assertions",
    subtopicId: "mutation",
    action:
      "Eine absichtlich versetzte Grenze an den vorhandenen Proben erkennen",
    consequence:
      "Du verschiebst die kritische Marke um einen Strich und prüfst, ob die bisherige Probe den gefährlichen Unterschied überhaupt bemerkt.",
    ending:
      "Die alte Probe ließ die falsche Grenze passieren. Du ergänztest den genauen Grenzstand und prüftest danach auch die richtige Walze. Der zusätzliche Versuch schützte eine wirkliche Entscheidung; eine belanglose Abweichung im Schmuckrand verlangte dagegen keine neue Sicherheitsprobe.",
  },
];
