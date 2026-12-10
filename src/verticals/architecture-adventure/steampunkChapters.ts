import { withContentUpdates, steampunkContentUpdates } from "./contentUpdates";
import type { Chapter } from "./contracts";
import { goal } from "./chapterArc";
import { steampunkFoundationArcs } from "./steampunkFoundations";
import { steampunkOperationArcs } from "./steampunkOperations";

const baseChapters: readonly Chapter[] = [
  {
    id: "steampunk-start",
    level: 0,
    title: "Die dreizehnte Glocke",
    paragraphs: [
      "Unter dem Glasdach deiner Werkstatt stand Amandus, ein kupferner Herr mit sechs Gelenkarmen und einem Brustkasten voll elfenbeinerner Räder. Am Morgen hattest du einen einzigen Arbeitsbrief in sein Lesepult gespannt: Er solle Grauhafens Pumpen lenken. Binnen einer Stunde schnitt er sich die Steuerwalzen, setzte sie ein und hob Wasser aus dem Probebassin. Du hattest keine einzige Nocke berechnet. Zum ersten Male schien dein Vermögen, der Maschine Absichten verständlich zu machen, mehr als eine Jahrmarktseigenschaft.",
      "Nun schlug die Pegelglocke dreizehnmal. Ada, die Schleusenwärterin, trat mit nassen Stiefeln ein. „Das Abendhochwasser kommt über den alten Damm. Wir brauchen Ihren eisernen Herrn.“ Amandus las ihren Pegelstreifen und schrieb mit tadelloser Rundschrift: „Alle Schützen öffnen.“ Der Streifen bezeichnete jedoch den Außendruck; ein Öffnen würde Wasser in die Stadt lassen. Du griffst nach der Sperrklinke.",
      "„Dann bleibt er hier“, sagtest du. Aus der Ecke erhob sich Meister Severin, dein alter Lehrherr. „Und wir gehen ohne Hilfe? Nehmen Sie ihm die Gewalt über die Schützen. Dann erproben Sie, wozu er taugt.“ Er legte seinen verbeulten Prüfzirkel neben deinen Hut. Du schlossest die Werkstatttür, ließest Amandus den Karren ziehen und folgtest Ada durch das Stadttor. Auf dem Platz meldeten drei Boten drei verschiedene Gefahren: Die Sturmflutschleuse stand offen, der Leuchtturm sandte widersprüchliche Zeichen, und der alte Wasserplan zeigte einen längst verschütteten Kanal. Nur an einem Ort konntest du anfangen.",
    ],
    choices: [
      {
        id: "steampunk-follow-ada",
        title: "Mit Ada die Gewalt über die Schleusen zurückgewinnen",
        consequence:
          "Du übst mit Ada an Amandus' Vorschlägen, woran sie einen zulässigen Hub erkennt und wann sie ihn ablehnt. Sie behält die Freigabeklinke; ohne ihr Urteil bewegt der kupferne Herr keine Schütze.",
        requirement: goal("human-ai-responsibility", "human-control"),
        next: "steampunk-sluices",
      },
      {
        id: "steampunk-follow-signal",
        title: "Die widersprüchlichen Zeichen bis zum Leuchtturm verfolgen",
        consequence:
          "Du sicherst Zeichenfolge, Lesestreifen und Amandus' Deutung. Im Turm willst du feststellen, welche Nachricht sein Lesewerk wirklich erhielt und wo aus einer Beobachtung ein falscher Schluss wurde.",
        requirement: goal("agent-evals-and-traces", "trace-analysis"),
        next: "steampunk-beacon",
      },
      {
        id: "steampunk-follow-water",
        title: "Mit den Bootsleuten einen brauchbaren Wasserweg suchen",
        consequence:
          "Du lässt dir von den Bootsleuten ihre Fahrten, Hindernisse und benötigten Tiefen zeigen. Erst ihr wirklicher Rettungsbedarf soll bestimmen, welche Hilfe Amandus bauen muss.",
        requirement: goal(
          "problem-understanding-and-change-boundaries",
          "discovery",
        ),
        next: "steampunk-observatory",
      },
    ],
  },
  {
    id: "steampunk-sluices",
    level: 1,
    title: "Zwei Zeiger im Wasserwerk",
    paragraphs: [
      "Ada sperrte den Steg hinter euch. Über der großen Sturmflutschleuse zitterte der Stellzeiger, während aus dem Nebenwerk kein Pumpenschlag mehr kam. Du ließest Amandus seine Vorschläge auf Papier drucken. Ada verwarf den ersten: Der gemeldete Außenpegel fehlte. Beim zweiten verlangte sie den tatsächlichen Stand der Schütze. Der Automat senkte seinen Stift. An der Freigabeklinke blieb ihre Hand.",
      "Severin nahm den Deckel vom Verteilkasten. Eine einzige Kupplung führte zu sämtlichen Stellgliedern; der Automat hätte mit derselben Bewegung auch die hinteren Tore öffnen können. Im Nebenwerk lag zugleich ein unbeantworteter Pumpenbefehl. Hatte er gewirkt, bevor die Rückmeldung abriss? Ada stellte zwei Lampen auf den Tisch. „Das Tor braucht eine Grenze. Das Werk braucht sein Gedächtnis. Wohin tragen wir die erste?“",
    ],
    choices: [
      {
        id: "steampunk-lock-gates",
        title: "Die große Schütze von den übrigen Stellgliedern abriegeln",
        consequence:
          "Du begrenzt am Verteilkasten, welche Hebel Amandus überhaupt erreichen kann. Seine nächste Walze darf nur den erlaubten Wirkungskreis nutzen; die übrigen Kupplungen bleiben verschlossen.",
        requirement: goal("agent-tool-and-mcp-permissions", "least-privilege"),
        next: "steampunk-gates",
      },
      {
        id: "steampunk-recover-pumps",
        title:
          "Den unterbrochenen Pumpengang aus bestätigten Ständen aufnehmen",
        consequence:
          "Du gibst jedem Befehl eine Kennung und sicherst die bestätigten Hübe im Standbuch. Vor einer Wiederholung muss der wirkliche Pumpenstand geklärt sein; ein verstummtes Sprachrohr beweist keinen ausgebliebenen Hub.",
        requirement: goal("coding-harness-design", "durable-runs"),
        next: "steampunk-pumpwork",
      },
    ],
  },
  {
    id: "steampunk-beacon",
    level: 1,
    title: "Das Licht und sein Absender",
    paragraphs: [
      "Am Fuß des Leuchtturms lag eine gerissene Spiegelhalterung. Du verglichst die empfangenen Lichtstöße mit Amandus' Lesestreifen. Sein Bericht behauptete eine Quittung aus dem Außenfort, doch die eingezeichnete Folge enthielt bloß einen Ruf nach Wasser. Der Automat hatte einen passenden Satz erfunden. Severin legte die drei Belege nebeneinander, damit keine spätere Berichtigung den Irrtum verdeckte.",
      "Oben im Turm fanden sich fremde Streifen im Leseschacht: Sie verlangten, die Schutzklinken zu heben. Unten wartete ein Kurier des Außenforts. Dessen zweiter Automat konnte die gebrochenen Spiegel ersetzen helfen, verstand aber Amandus' Nachrichten nicht. Ada hielt den gefälschten Streifen gegen die Flamme. Du musstest zwischen dem verdorbenen Eingang und dem fehlenden Verständigungsweg wählen.",
    ],
    choices: [
      {
        id: "steampunk-separate-signals",
        title: "Fremde Lesestreifen von den bindenden Arbeitsbriefen scheiden",
        consequence:
          "Du kennzeichnest eingehende Meldungen als fremde Nachrichten. Amandus darf sie auswerten, aber ihre Sätze werden weder Werkstattregel noch Berechtigung, eine Schutzklinke zu heben.",
        requirement: goal(
          "coding-agent-context-and-trust-boundaries",
          "untrusted-content",
        ),
        next: "steampunk-signals",
      },
      {
        id: "steampunk-negotiate-couriers",
        title: "Mit dem Außenfort Auftrag, Rückmeldung und Abbruch vereinbaren",
        consequence:
          "Du entwirfst ein gemeinsames Verfahren für zwei selbständige Automaten: Was wird angefordert, wie wird der Stand gemeldet, und wer beendet einen unklaren Auftrag? Das Verfahren verleiht keinem von beiden fremde Schlüssel.",
        requirement: goal("agent-protocol-integration", "agent-protocol"),
        next: "steampunk-courier",
      },
    ],
  },
  {
    id: "steampunk-observatory",
    level: 1,
    title: "Der Kanal unter der Tinte",
    paragraphs: [
      "Die Bootsleute brauchten eine Fahrt zum westlichen Spital, keine neue Karte der ganzen Küste. Ada zeigte dir an den Dollen ihres Kahns, wie viel Tiefe er beladen verlangte. Auf dem alten Wasserplan war derselbe Strich bald als Tiefe, bald als Höhe über dem Pegelnull verzeichnet. Amandus hatte beide Zahlen addiert und einen gangbaren Kanal gemeldet, wo seit Jahren Schutt lag.",
      "Severin wies auf das Observatorium. Dort lagen die berichtigten Pegelbücher; auf der Freitreppe stand bereits Wasser. Vom Bootssteg führte indessen eine schmale Rinne westwärts. Die Fährleute behaupteten, sie sei noch offen. Du konntest die bezeugten Aufzeichnungen erschließen oder zuerst am Wasser prüfen, was der alte Plan und Amandus' bisheriges Lesewerk tatsächlich wiedergaben.",
    ],
    choices: [
      {
        id: "steampunk-enter-archive",
        title:
          "Die freigegebenen Pegelbücher mit ihren Fundstellen erschließen",
        consequence:
          "Du beschränkst Amandus auf die genehmigten Bände. Sein Lesewerk soll zur Antwort die verwendete Stelle mit Band und Seite liefern; fehlende Belege dürfen nicht durch schöne Sätze ersetzt werden.",
        requirement: goal(
          "java-ai-applications",
          "structured-memory-retrieval",
        ),
        next: "steampunk-archive",
      },
      {
        id: "steampunk-measure-channel",
        title:
          "Die alte Lesung an bekannten Marken und wirklichen Tiefen prüfen",
        consequence:
          "Du hältst Eingaben, tatsächliche Deutung und beobachtete Tiefe getrennt fest. Erst die Untersuchung des vorhandenen Gangs zeigt, was eine neue Walze erhalten und welchen Irrtum sie berichtigen muss.",
        requirement: goal(
          "design-and-legacy-specification",
          "observed-behavior",
        ),
        next: "steampunk-survey",
      },
    ],
  },
  ...steampunkFoundationArcs.flat(),
  ...steampunkOperationArcs.flat(),
];

export const steampunkChapters = withContentUpdates(
  baseChapters,
  steampunkContentUpdates,
);
