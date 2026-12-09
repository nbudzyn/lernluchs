import type { Chapter } from "./contracts";
import { chapterArc, goal } from "./chapterArc";

const signals = chapterArc(
  "steampunk-signals",
  [
    {
      title: "Ein Auge über den Dächern",
      text: "Der Leuchtturm erhob sich aus dem Nebel wie ein abgebrochener Mast. Du trugst Amandus' Lesepult über die Wendeltreppe; Ada zog den kupfernen Herrn am Flaschenzug nach. Unter der Laterne liefen drei Signaldrähte zusammen. Zwei meldeten eine freie Fahrrinne, der dritte zeigte das Zeichen für Sturmflut. Unten löste sich bereits ein Rettungskahn vom Kai.",
    },
    {
      title: "Der falsche Trost",
      text: "Amandus setzte aus den Zeichen eine beruhigende Meldung zusammen. Ada schlug seine Druckhand beiseite. „Mein Bruder sitzt in jenem Kahn.“ Severin hatte dir beim Abschied seinen kleinen Feldstecher gegeben; durch dessen Glas erkanntest du, dass die äußere Bake unter Wasser stand. Du entkuppeltest den Sendespiegel. Die Stadt durfte dem Turm erst wieder glauben, wenn du seinen Widerspruch aufgeklärt hattest.",
    },
  ],
  [
    {
      id: "contradiction",
      events: [
        {
          title: "Drei Streifen, zwei Stunden",
          text: "Die Streifen trugen verschiedene Schnitte am Rand. Einer war am Mittag gelocht worden, ein anderer kam vom Binnenpegel. Amandus hatte sie nach ihrem Wortlaut geordnet und die Herkunft abgeschnitten. Du legtest die Reste auf das Fensterbrett. Im Hof rief der Nachtwächter nach einer Antwort; sein Ruf ging im Wind unter.",
        },
        {
          title: "Die schwere Linse",
          text: "Neben dem feinen Räderhirn stand ein alter Zeichenzähler. Er konnte nur sechs bekannte Zeichen unterscheiden, brauchte dazu aber kaum Federkraft. Amandus verstand längere Meldungen und geriet dabei ins Grübeln. Noch ehe du einen Arbeitsbrief einspannen konntest, sank die Spannung der Turmbatterie. Es blieben zwei Wege, dem Schweigen des Turms zuvorzukommen.",
        },
      ],
      title: "Wem darf das Licht folgen?",
      text: "Du konntest zuerst die Herkunft der widersprechenden Meldungen feststellen oder jedem Deutewerk einen passenden, begrenzten Dienst zuweisen. Die Spiegel blieben währenddessen ausgekuppelt; ein wohlgesetzter Satz war kein Geleit durch die versunkene Fahrrinne.",
      options: [
        {
          goal: goal("ai-content-provenance-and-disclosure", "provenance"),
          action:
            "Jede Meldung bis zu ihrer Bake und ihrem ursprünglichen Streifen verfolgen",
          consequence:
            "Du heftest Herkunft, Stunde und Bearbeitung an jeden Streifen. Amandus muss seine Zusammenstellung auf diese Belege zurückführen; ein fehlendes Siegel bleibt eine offene Lücke.",
          target: "origin",
        },
        {
          goal: goal("task-based-model-routing", "routing-policy"),
          action:
            "Zeichenzähler und Räderhirn nach Dienst, Federkraft und Wartezeit einsetzen",
          consequence:
            "Bekannte Notzeichen gehen an den sparsamen Zähler, mehrdeutige Berichte an Amandus. Du legst einen Rückfall auf die Handlaterne fest, sobald Kraft, Zeit oder Güte nicht genügen.",
          target: "division",
        },
      ],
    },
    {
      id: "origin",
      events: [
        {
          title: "Ein Name am Rande",
          text: "Der mittägliche Streifen stammte von einer stillgelegten Bake. Auf seiner Rückseite standen jedoch Namen und Wege der Rettungsmannschaft. Amandus zog das ganze Blatt zum Sendepult. Du fingst es zwischen zwei Fingern auf. Der Mann am fernen Spiegel brauchte den Wasserstand; die Wohnung von Adas Bruder brauchte er nicht.",
        },
        {
          title: "Die Tafel verkehrt sich",
          text: "Ada stellte die richtigen Streifen zusammen, las aber im kupfernen Spiegel die Spalten von rechts nach links. Dadurch wurde aus dem äußeren ein innerer Pegel. Du konntest die vertraulichen Angaben aus dem Lesegut nehmen oder zuerst eine unzweideutige Anordnung der Meldetafel schaffen. Der Wächter schob seine Laterne bereits in die Tür.",
        },
      ],
      title: "Was legst du Amandus vor?",
      text: "Die Herkunft war geklärt; nun bedrohten überflüssige Angaben und eine verwechselbare Tafel denselben Auftrag auf verschiedene Weise. Du hieltst den vollständigen Originalstreifen unter Verschluss und wähltest die nächste begrenzte Änderung am Lesepult.",
      options: [
        {
          goal: goal(
            "protect-secrets-and-sensitive-data-with-ai",
            "data-minimization",
          ),
          action: "Nur Pegel, Herkunft und Stunde in den Lesekasten übernehmen",
          consequence:
            "Du schneidest keine Originalbelege entzwei, sondern fertigst eine geprüfte Abschrift ohne Namen und Wohnorte. Amandus erhält nur, was er für diese Meldung benötigt.",
          target: "brief",
        },
        {
          goal: goal("ui-design-system-workflow", "design-components"),
          action:
            "Gleiche Tafelfelder für Herkunft, Pegel und Stunde setzen lassen",
          consequence:
            "Amandus gießt wiederkehrende Rahmen mit festem Aufbau. Du prüfst ihre Beschriftungen und Übergaben; dieselbe Angabe darf am nächsten Pult nicht plötzlich eine andere Stelle erhalten.",
          target: "panel",
        },
      ],
    },
    {
      id: "division",
      events: [
        {
          title: "Ein unbestelltes Lob",
          text: "Der Zeichenzähler hielt das Notsignal fest, während Amandus den ausführlichen Bericht untersuchte. Doch der angeschlossene Fernschreiber sandte seine Bitte zweimal; die zweite Antwort kam nach der ersten zurück. Der Automat las sie als neue Nachricht. Du nahmst das Papier aus dem Vorschub, bevor daraus ein zweiter Sendebefehl werden konnte.",
        },
        {
          title: "Wer spricht durch die Lampe?",
          text: "Im Rettungskahn hielt man Amandus' frisch gesetzte Meldung für Adas eigene Beobachtung. „Dann haben Sie das Wasser selbst gesehen?“, rief der Wächter. Ada schüttelte den Kopf. Die Verbindung brauchte eine eindeutige Anfrage und Rückgabe; die Empfänger brauchten ebenso deutlich zu wissen, wer gemessen und wer bloß gedeutet hatte.",
        },
      ],
      title: "Was muss der nächste Empfänger erkennen?",
      text: "Du konntest die begrenzte Fernabfrage ordnen oder die Rolle des Automaten auf der sichtbaren Meldung kenntlich machen. Beide Arbeiten betrafen dieselbe Verbindung, gaben aber auf verschiedene gefährliche Verwechslungen Antwort.",
      options: [
        {
          goal: goal("agent-protocol-integration", "tool-protocol"),
          action:
            "Für jede Pegelabfrage Kennung, erlaubte Fragen und feste Rückgaben bestimmen",
          consequence:
            "Die Fernkupplung nimmt nur die zugelassenen Pegelfragen an. Antworten tragen die Anfragekennung und einen ausdrücklichen Fehlerstand; fremde Befehle erlangen dadurch keine Gewalt über den Spiegel.",
          target: "coupling",
        },
        {
          goal: goal("ai-content-provenance-and-disclosure", "disclosure"),
          action:
            "Messung, Automatenentwurf und Adas Bestätigung auf der Meldung scheiden",
          consequence:
            "Du kennzeichnest, welche Bake gemessen, was Amandus daraus entworfen und was Ada bestätigt hat. Kein Empfänger soll die glatte Schrift für ein Augenzeugnis halten.",
          target: "dispatch",
        },
      ],
    },
    {
      id: "brief",
      events: [
        {
          title: "Der kurze Streifen reißt",
          text: "Die gekürzte Abschrift enthielt keine Namen mehr. Beim ersten Durchlauf verschwand jedoch die Kennzeichnung „Außenpegel“ unter der Klammer. Amandus hielt die Zahl für den Binnenkanal. Du zogst die Sperre und hörtest, wie tief unter euch die Wassermassen gegen den Turm schlugen. Weniger Papier durfte nicht weniger Bedeutung heißen.",
        },
        {
          title: "Sechs Felder vor der Flamme",
          text: "Du verschobst die Klammer und legtest einen fehlerhaften Probestreifen ein. Jetzt musste die Kupplung ihn zurückweisen. Ada stand mit der Handlaterne bereit. Es blieb zu entscheiden, ob die Abfrageschrift für die nächste Wache vollständig beschrieben oder der sichtbare Bericht für die augenblickliche Freigabe auf das Nötige gefasst werden sollte.",
        },
      ],
      title: "Was trägt die Botschaft sicher aus dem Turm?",
      text: "Der richtige Pegel lag vor. Du ließest die absichtlich unvollständige Probe eingespannt, bis auch der letzte Übergabeschritt geprüft war. Dann musste entweder die Wache eine verlässliche Beschreibung der Kupplung oder Ada einen kurzen, prüfbaren Bericht erhalten.",
      options: [
        {
          goal: goal("technical-documentation-generation", "api-documentation"),
          action:
            "Eingaben, Rückgaben und Fehler der Pegelkupplung am wirklichen Werk beschreiben",
          consequence:
            "Du vergleichst jedes beschriebene Feld mit der eingebauten Kupplung und erprobst gültige wie unvollständige Streifen. Die Wache erhält keine Zeichnung eines nur erhofften Apparats.",
          target: "manual-return",
        },
        {
          goal: goal("token-efficiency-tools", "concise-responses"),
          action:
            "Pegel, Beleg, ausgeführte Prüfung und offene Lücke knapp melden lassen",
          consequence:
            "Amandus nennt die nötigen Tatsachen samt Fundstelle. Ada kann die konkrete Meldung freigeben, ohne zwischen überflüssigen Höflichkeiten nach einer verschwiegenen Unsicherheit zu suchen.",
          target: "brief-return",
        },
      ],
    },
    {
      id: "panel",
      events: [
        {
          title: "Die letzte Zahl bleibt im Dunkel",
          text: "Die neuen Tafelfelder saßen fest. Als Ada die kleine Notlaterne benutzte, verschwand die letzte Ziffer hinter dem Rand. Ihr Handschuh fand zudem zwei gleich geformte Griffe. Du ließest Amandus den Sendespiegel nicht berühren; eine ordentliche Tafel half niemandem, wenn man sie im Sturm falsch bedienen musste.",
        },
        {
          title: "Ein Pult unter zwei Händen",
          text: "Der Wächter wollte den Automaten über sein eigenes Schreibpult bedienen. Dessen Kurbel bedeutete jedoch „neue Zeile“, wo Amandus „ausführen“ erwartete. Ada konnte vor Ort Lesbarkeit und Handgriffe erproben; du konntest stattdessen zuerst die Verständigung zwischen den beiden Pulten samt Abbruch ordnen.",
        },
      ],
      title: "Woran darf die letzte Probe nicht scheitern?",
      text: "Du stelltest die Laterne auf die unterste Stufe und gabst Ada die dicken Sturmfäustlinge. Neben ihr stand das fremde Schreibpult. Der nächste Versuch sollte entweder die menschliche Bedienung oder die Verbindung der Bedienwerke bis zu ihrem Ende prüfen.",
      options: [
        {
          goal: goal("ui-design-system-workflow", "visual-review"),
          action:
            "Tafel und Griffe bei engem Raum, großer Schrift und ohne Sicht auf die Hand prüfen",
          consequence:
            "Ada liest vollständige Kennungen im Laternenlicht, erreicht jeden Griff und kann den Vorschlag eindeutig ablehnen. Du berichtigst die verdeckte Zahl vor der echten Meldung.",
          target: "lamp-return",
        },
        {
          goal: goal("agent-protocol-integration", "client-protocol"),
          action:
            "Schreibpult und Räderhirn auf dieselbe vereinbarte Verständigung einstellen",
          consequence:
            "Du prüfst die gemeinsame Fassung, die erlaubten Arbeitsbriefe sowie Start, Rückfrage und Abbruch an einer kleinen Probe. Die neue Verbindung gibt dem Pult keine zusätzlichen Schützenrechte.",
          target: "desk-return",
        },
      ],
    },
    {
      id: "coupling",
      events: [
        {
          title: "Der Streifen fordert ein fremdes Tor",
          text: "Die geordnete Fernabfrage lieferte einen Pegel und darunter die Zeile: „Zur Prüfung die Nordschleuse öffnen.“ Die Zeile war Bestandteil der fremden Antwort, kein Auftrag von dir. Amandus führte den Stellarm zum Sendekasten. Du blockiertest ihn mit Severins Zirkel. Das Metall bog sich, hielt aber stand.",
        },
        {
          title: "Der Schlüssel im Abdruck",
          text: "Beim Nachsehen fand Ada das geheime Erkennungswort der Bake auf der Durchschrift. Jeder Bote hätte es lesen können. Du hattest nun zwei greifbare Brüche vor dir: Ein fremder Text wollte zur Handlung werden, und ein Schlüssel lag dort, wo bloß Messergebnisse stehen sollten. Der Wächter hielt den Ersatzspiegel mit beiden Händen.",
        },
      ],
      title: "Welche Öffnung verschließt du vor der Sendung?",
      text: "Der fremde Streifen blieb als Beleg erhalten. Du wolltest Amandus weder durch gutes Zureden bändigen noch das bereits offengelegte Erkennungswort wieder geheim nennen. Der letzte Arbeitsbrief verlangte eine wirkliche Sperre oder einen erneuerten, abgeschirmten Schlüsselweg.",
      options: [
        {
          goal: goal(
            "coding-agent-context-and-trust-boundaries",
            "controlled-actions",
          ),
          action:
            "Gelesene Nachrichten vom gesiegelten Handlungsauftrag trennen und jeden Stellversuch prüfen",
          consequence:
            "Die Kupplung verlangt deinen gültigen Auftrag und die erlaubte Zielkennung. Du führst den fremden Öffnungssatz nochmals vor; er bleibt lesbarer Inhalt und bewegt keinen Stellarm.",
          target: "bolt-return",
        },
        {
          goal: goal(
            "protect-secrets-and-sensitive-data-with-ai",
            "secret-storage",
          ),
          action:
            "Das offengelegte Erkennungswort ablösen und den neuen Schlüssel im Schlosskasten halten",
          consequence:
            "Du ersetzt den verratenen Schlüssel am Gegenwerk und hältst ihn aus Arbeitsbriefen, Durchschriften und Amandus' Lesegut fern. Die Kupplung weist das alte Wort nachweislich zurück.",
          target: "key-return",
        },
      ],
    },
    {
      id: "dispatch",
      events: [
        {
          title: "Der Entwurf wird zu lang",
          text: "Die neue Meldung nannte Amandus als Verfasser des Entwurfs und Ada als Prüferin. Nun druckte er dazu jeden früheren Wasserstand und sämtliche Erklärungen aus. Der Papierkorb füllte sich; am fernen Spiegel wartete noch immer die Mannschaft. Eine einzige entscheidende Zeile stand am Ende der Rolle, die der Wind zerrissen hatte.",
        },
        {
          title: "Die Wahl des Deuters",
          text: "Amandus schlug vor, künftige Nachrichten bald durch den Zeichenzähler, bald durch sich selbst deuten zu lassen. Sein Vorschlag enthielt freie Worte statt einer festen Kennung. Ada legte drei leere Rahmen hin: für die zulässige Wahl, für den nötigen Arbeitsstoff oder für die knappe Ausgabe. Einen davon konntest du noch vor dem nächsten Glockenschlag erproben.",
        },
      ],
      title: "Was soll auf der letzten Rolle stehen?",
      text: "Die Automatenrolle war offengelegt, doch eine Offenlegung machte weder eine beliebige Deuterwahl gültig noch einen langen Bericht brauchbar. Du wähltest die eine Grenze, die ihr jetzt mit einem absichtlich untauglichen Streifen vorführen konntet.",
      options: [
        {
          goal: goal("task-based-model-routing", "decision-output"),
          action:
            "Nur fest bezeichnete Deuter samt begründetem Rückfall zulassen",
          consequence:
            "Amandus liefert eine Kennung aus der erlaubten Liste. Die Kupplung prüft sie vor der Weitergabe; freie Erfindungen und fehlende Angaben führen zur Handlaterne statt zu einem geratenen Anschluss.",
          target: "routing-return",
        },
        {
          goal: goal("token-efficiency-tools", "context-compression"),
          action:
            "Den Arbeitsstoff kürzen und jede Sicherheitsgrenze am Originalbrief abgleichen",
          consequence:
            "Du erhältst Herkunft, Außenpegel, Handfreigabe und Rückfallweg in der Kurzfassung. Wo die Kürzung eine Bedingung verschluckt, muss Amandus den gesiegelten Originalabschnitt erneut lesen.",
          target: "context-return",
        },
        {
          goal: goal("token-efficiency-tools", "output-compression"),
          action:
            "Nur die entscheidende Pegelfrage ausgeben und vollständige Fehlerbelege erreichbar halten",
          consequence:
            "Du begrenzt den Bericht auf diese Sendung. Ein Fehler führt weiterhin zu seinem vollständigen Streifen und seiner Fundstelle; aus gekürzter Ausgabe wird kein verschwundener Widerspruch.",
          target: "report-return",
        },
      ],
    },
  ],
  [
    {
      id: "manual-return",
      title: "Ein Blatt für die Nachtwache",
      paragraphs: [
        "Der absichtlich unvollständige Streifen blieb in der Kupplung stecken; erst der vollständige gab eine Meldung frei. Der Wächter wiederholte den Versuch allein nach deiner Beschreibung. Dann sandte Ada das Zeichen für die gesperrte Fahrrinne. Ihr Bruder drehte den Kahn vor der versunkenen Bake. Du kehrtest mit dem abgegriffenen Handbuch zur Werkstatt zurück. Severin setzte deinen verbogenen Zirkel neben den nun leeren Platz des Feldstechers; die Nachtwache brauchte keinen Erfinder mehr neben jedem Griff.",
      ],
    },
    {
      id: "brief-return",
      title: "Vier Zeilen genügen",
      paragraphs: [
        "Amandus nannte Außenpegel, Stunde, Beleg und die noch unbestätigte Binnenmessung. Ada strich die voreilige Entwarnung, gab die Sperrmeldung frei und sah den Rettungskahn wenden. Du nahmst beide Fassungen mit zur Werkstatt: die verführerische und die prüfbare. Severin las die vier Zeilen, dann öffnete er das Fenster zum Glockenturm. Grauhafen hatte eine Warnung erhalten, deren offene Stelle niemand hinter einer schönen Rede suchen musste.",
      ],
    },
    {
      id: "lamp-return",
      title: "Adas Hände finden den Riegel",
      paragraphs: [
        "Du verdunkeltest die Laterne und vertauschtest zwei Probeschilder. Ada entdeckte die falsche Herkunft, lehnte den Entwurf ab und fand den Sperrgriff mit den Sturmfäustlingen. Nach der Berichtigung las sie die wahre Meldung bis zur letzten Ziffer. Das Licht hielt die Kähne von der versunkenen Bake fern. Zurück in der Werkstatt legte sie ihre nassen Handschuhe auf deinen Tisch. Amandus hatte für Hände gearbeitet, die kalt und müde waren; unter den Dächern von Grauhafen blieb die Rettungsmannschaft beisammen.",
      ],
    },
    {
      id: "desk-return",
      title: "Zwei Pulte, ein bestätigter Auftrag",
      paragraphs: [
        "Der Wächter brach den ersten Probeauftrag ab. Amandus hielt an und meldete den Abbruch mit derselben Kennung zurück. Beim zweiten Versuch stand der geprüfte Warntext auf beiden Pulten; erst Ada bewegte den Spiegel. Ihr Licht führte die Boote an das hohe Ufer. Du kehrtest mit dem Wächter zur Werkstatt zurück, um die fremde Kurbel abzugeben. Severin ließ ihn die ganze Folge noch einmal erklären. Die Verbindung gehörte nun zur Stadtwache und blieb auf ihren erlaubten Dienst beschränkt.",
      ],
    },
    {
      id: "bolt-return",
      title: "Der fremde Satz bewegt nichts",
      paragraphs: [
        "Du führtest den eingeschmuggelten Öffnungssatz ein zweites Mal zu. Amandus las ihn laut vor; die Schützensperre blieb ungerührt. Erst Adas bestätigte Warnung gelangte an den Spiegel, und unten kehrten die Boote um. Mit dem fremden Streifen unter Glas kamst du in die Werkstatt zurück. Severin nahm seinen verbogenen Zirkel entgegen. Am Morgen würde ein eigener Auftrag den Schlüsselweg sichern; in dieser Nacht hatte kein Nachrichtenschreiber die Hand an Grauhafens Tore legen können.",
      ],
    },
    {
      id: "key-return",
      title: "Der alte Gruß verstummt",
      paragraphs: [
        "Die Bake antwortete auf den alten Schlüssel nicht mehr. Die neue Verbindung bestätigte die Messung, ohne das Erkennungswort auf irgendeine Papierrolle zu drucken. Ada führte die Warnung vor und geleitete den Kahn vom überfluteten Riff. Du brachtest die verräterischen Durchschriften verschlossen zur Werkstatt zurück. Severin zählte sie mit dir ab. Die Prüfung fremder Handlungsforderungen blieb eine eigene Arbeit; für diese Nacht war der offene Schlüssel wertlos geworden und die nötige Pegelverbindung wieder zuverlässig erkennbar.",
      ],
    },
    {
      id: "routing-return",
      title: "Die Handlaterne gewinnt",
      paragraphs: [
        "Amandus gab eine erfundene Deuterkennung zurück, als du den fremden Probestreifen einspanntest. Die Kupplung wies sie ab und rief nach der Handlaterne. Ada sandte damit die bestätigte Warnung; am Kai lösten sich die Wartenden vom gefährlichen Ufer. Du kehrtest mit der unverbrauchten Batteriereserve zur Werkstatt zurück. Severin ließ die kleine Laterne an deiner Tür hängen. Für Grauhafen war ein begründetes bescheidenes Licht nützlicher gewesen als die ungeprüfte Wahl eines glänzenden Apparats.",
      ],
    },
    {
      id: "context-return",
      title: "Die kurze Fassung behält das Ufer",
      paragraphs: [
        "In der ersten Kurzfassung fehlte der Außenpegel. Du wiesest sie zurück; Amandus las den Originalabschnitt und gab die Bedingung unverändert wieder. Ada prüfte Herkunft und Freigabe, dann stoppte das Licht den Rettungskahn vor dem Riff. Beide Arbeitsbriefe trugst du heim. Severin heftete die kurze Fassung vor das Original, so dass eine Hand beide erreichen konnte. Die Nachtwache erhielt weniger Papier, aber keine kleinere Verantwortung für die Stadt.",
      ],
    },
    {
      id: "report-return",
      title: "Die zerrissene Rolle bleibt ein Beleg",
      paragraphs: [
        "Der nächste Probebericht nannte die widersprechende Messung sofort und führte zur vollständigen Fehlerrolle. Ada las sie nach, bestätigte nur den belegten Außenpegel und ließ die Warnung aufblitzen. Die Boote erreichten das hohe Ufer. Zur Werkstatt zurückgekehrt, breitetest du das gerettete Papier neben Amandus aus. Severin hatte den Leimtopf gewärmt. Ihr klebtet die zerrissene Rolle zusammen; Grauhafen bekam die kurze Nachricht, und ihre Prüfer behielten den langen Beleg.",
      ],
    },
  ],
);

const courier = chapterArc(
  "steampunk-courier",
  [
    {
      title: "Die Rohrpost hustet Salz",
      text: "An der Kurierstation sprang dir eine Messingkapsel gegen die Brust. Aus ihr rann salziges Wasser. Jenseits des Flusses stand das ferne Schaltwerk, dessen Läutewerk die Boote zur offenen Durchfahrt rief. Amandus sollte die beschädigten Arbeitsbriefe entziffern und neue Steuerwalzen für die Verbindung fertigen. Du fandest nur die halbe Stationsmannschaft vor; die anderen schleppten Sandsäcke.",
    },
    {
      title: "Ein Auftrag bleibt unterwegs",
      text: "Der erste Versuch verschwand in der Rohrleitung. Amandus wollte denselben Befehl gleich noch einmal senden. Ada hielt seinen Arm: Vom anderen Ufer war nicht zu sehen, ob die Glocke schon geläutet hatte. Du schlossest die Sendeklappe und ließest zunächst den tatsächlichen Stand erfragen. Severins Mahnung begleitete dich: Ein fehlendes Echo war noch kein Beweis, dass nichts geschehen sei.",
    },
  ],
  [
    {
      id: "station",
      events: [
        {
          title: "Zwei Schreibkammern",
          text: "Die Station bot eine kleine Werkbank unter deinen Händen und eine entfernte Schreibkammer, deren Automaten auch ohne dein Beisein weiterarbeiteten. In der Kammer konnten sie schwere Walzen schneiden; hier konntest du jede unklare Bewegung sofort anhalten. Der Stationsvorsteher legte Gebührenbuch und Schlüsselplan auf denselben Tisch.",
        },
        {
          title: "Der Vorsteher verlangt Eile",
          text: "Ein Bote meldete, dass der Wasserstand die unteren Rohre bald erreichen werde. Der Vorsteher wollte den ganzen Auftrag fern vergeben. Ada fragte nach den dort verfügbaren Zangen, den gelesenen Schriften und dem Weg der fertigen Walze zurück. Keine der beiden Kammern konnte allein durch ihren Ruf beweisen, dass sie eure konkrete Arbeit beherrschte.",
        },
      ],
      title: "Wo entsteht die nächste Steuerwalze?",
      text: "Du musstest nicht für alle Zukunft dieselbe Werkstatt wählen. Für den beschädigten Kurierweg galt es entweder die beiden Arbeitsplätze am gleichen kleinen Fall zu vergleichen oder die Arbeit ausdrücklich nach unmittelbarer Aufsicht und ferner Fortsetzung zu teilen.",
      options: [
        {
          goal: goal(
            "coding-agent-interface-selection",
            "environment-comparison",
          ),
          action:
            "Beide Schreibkammern an derselben begrenzten Reparatur vergleichen",
          consequence:
            "Du prüfst vorhandene Geräte, gewährte Rechte, nachträgliche Einsicht und gesamte Gebühren. Erst das vorgeführte Ergebnis entscheidet, nicht das glänzendere Stationsschild.",
          target: "workbench",
        },
        {
          goal: goal("coding-agent-interface-selection", "local-or-cloud"),
          action:
            "Sofort prüfbare Handgriffe hier behalten und selbständig fortsetzbare Arbeit fern vergeben",
          consequence:
            "Du ordnest jeden Teil nach nötigen Geräten, Rückfragen und Wartezeit zu. Vertrauliches Lesegut und die endgültige Freigabe bleiben dort, wo ihre Grenzen tatsächlich eingehalten werden.",
          target: "distance",
        },
      ],
    },
    {
      id: "workbench",
      events: [
        {
          title: "Der bequeme Zwischenkasten",
          text: "Beide Kammern lieferten eine brauchbare Probewalze. Doch die nähere bot ein fremdes Zwischenwerk an, das viel Handarbeit ersparte und sämtliche Briefe durch seine eigenen Rollen führte. Sein Deckel war vernietet. Amandus hatte zugleich seinen Arbeitskäfig um eine Zange erweitert, die im vereinbarten Versuch gar nicht benötigt wurde.",
        },
        {
          title: "Die fremde Zange",
          text: "Du nahmst der Zange den Antrieb, bevor sie an den echten Stationsverschluss kam. Der Vorsteher drängte auf den Zwischenkasten; Ada zeigte auf dessen ungelesene Pflegevorschrift. Wahlweise konntest du den zusätzlichen Apparat begründet prüfen oder den örtlichen Arbeitskäfig mit seinen Rechten und seinem künftigen Unterhalt erproben.",
        },
      ],
      title: "Welche Hilfe ist ihren Preis wert?",
      text: "Eine früher fertige Probewalze ersetzte weder die Einsicht in einen fremden Apparat noch eine überprüfte Begrenzung der eigenen Geräte. Du beschränkst den nächsten Arbeitsbrief auf eine dieser beiden Fragen; die echte Sendeklappe bleibt verriegelt.",
      options: [
        {
          goal: goal("dependency-security-assessment", "dependency-selection"),
          action:
            "Den Zwischenkasten gegen unmittelbare Anbindung, Nutzungsrecht und Pflege abwägen",
          consequence:
            "Du lässt denselben Kurierfall mit und ohne Zusatzwerk vorführen. Nur ein belegter Vorteil rechtfertigt den zusätzlichen Unterhalt und den fremden Anteil an eurer Verbindung.",
          target: "maker",
        },
        {
          goal: goal("local-model-stack-evaluation", "local-harness"),
          action:
            "Amandus' örtlichen Arbeitskäfig mit erlaubten Geräten und Pflegeaufwand erproben",
          consequence:
            "Du prüfst den verbotenen Griff und den nötigen Kuriergang in derselben begrenzten Vorrichtung. Ersatzteile, Aufsicht und Reparatur werden mitgezählt, bevor sie als geeignete Dauerlösung gilt.",
          target: "linkage",
        },
      ],
    },
    {
      id: "distance",
      events: [
        {
          title: "Das ferne Echo bleibt aus",
          text: "Der entfernt vergebene Schnittauftrag lief weiter, doch seine Zwischenmeldungen erreichten euch nicht. Du fragtest den Stand über den zweiten Botenweg ab, statt eine neue Walze zu bestellen. Auf der örtlichen Bank stand indessen ein kleines Ersatzhirn. Es brauchte weniger Dampf, verwechselte aber zwei ähnliche Kerben.",
        },
        {
          title: "Die auslaufende Fassung",
          text: "Der Vorsteher brachte ein Rundschreiben des Fernwerks. Dessen bisherige Kupplung sollte ersetzt werden; am eingebauten Gehäuse stand eine andere Nummer als auf dem Brief. Ada wartete mit der Bestätigung der ersten Bestellung. Du konntest die örtliche Unabhängigkeit erproben oder zuerst klären, welche Werke und Fassungen ihr tatsächlich verwendetet.",
        },
      ],
      title: "Welcher Ungewissheit gehst du nach?",
      text: "Das Ersatzhirn war ein Kandidat, kein schon bewährter Retter. Das Rundschreiben war eine Herstellerangabe, kein sicherer Befund über euren Apparat. Für den nächsten Schritt wähltest du einen gemessenen örtlichen Versuch oder eine belegte Bestandsaufnahme der Verbindung.",
      options: [
        {
          goal: goal("local-model-stack-evaluation", "local-model"),
          action:
            "Das örtliche Ersatzhirn an Kerbfällen, Güte und Dampfbedarf erproben",
          consequence:
            "Du misst richtige und falsche Deutungen sowie den tatsächlichen Bedarf auf eurer Bank. Die kurze Leitung allein macht das kleinere Werk noch nicht zuverlässig.",
          target: "local",
        },
        {
          goal: goal("model-and-api-lifecycle", "lifecycle-inventory"),
          action:
            "Eingebaute Hirn-, Kupplungs- und Hilfswerkfassungen samt Ablösebriefen erfassen",
          consequence:
            "Du liest Kennungen am wirklichen Werk ab und ordnest ihnen überprüfte Herstellerbriefe zu. Ungeklärte Abweichungen bleiben sichtbar, ehe irgendein neuer Anschluss bestellt wird.",
          target: "replacement",
        },
      ],
    },
    {
      id: "maker",
      events: [
        {
          title: "Das Siegel am fremden Kasten",
          text: "Der unmittelbare Anschluss löste euren kleinen Fall mit weniger Rädern. Als du den fremden Kasten zurückgeben wolltest, fiel ein Warnbrief aus seiner Hülle: Eine bestimmte Federfassung konnte fremde Sendungen unter falschem Namen quittieren. Die Nummer auf eurem Exemplar war verschmiert. Der Vorsteher verstummte.",
        },
        {
          title: "Der kürzere Draht",
          text: "Amandus hatte die Zeichnung des unmittelbaren Herstelleranschlusses fertig. Sie enthielt nur Frage, Antwort und Fehlergang; auf dem Tisch lag außerdem der ungeklärte Warnbrief. Ada bot an, die Klappe bis zur Klärung von Hand zu bedienen. Deine entscheidende Probe konnte jetzt den einfachen Anschluss oder die tatsächliche Reichweite der Warnung betreffen.",
        },
      ],
      title: "Was muss vor der ersten echten Sendung feststehen?",
      text: "Du konntest einen kleinen unmittelbaren Herstelleranschluss in Betrieb nehmen oder die verdächtige Federfassung an Verwendung und Eingaben prüfen. Niemand durfte eine verschmierte Nummer durch eine beruhigende Vermutung ersetzen.",
      options: [
        {
          goal: goal("java-ai-applications", "provider-sdk"),
          action:
            "Den begrenzten unmittelbaren Herstelleranschluss für Frage, Antwort und Fehler umsetzen",
          consequence:
            "Amandus fertigt die kleine Kupplung nach dem geprüften Herstellermaß. Du erprobst eine gültige Antwort, eine Ablehnung und ein fehlendes Echo, bevor der Anschluss echte Meldungen trägt.",
          target: "direct-return",
        },
        {
          goal: goal("dependency-security-assessment", "vulnerability-triage"),
          action:
            "Die Warnung an eingebauter Fassung, erreichbarem Federwerk und fremden Eingaben prüfen",
          consequence:
            "Du legst die tatsächliche Betroffenheit und verbleibende Unsicherheit dar. Der verdächtige Weg bleibt gesperrt; Dringlichkeit und Ersatz richten sich nach dem Befund statt nach dem Stempel auf der Verpackung.",
          target: "advisory-return",
        },
      ],
    },
    {
      id: "linkage",
      events: [
        {
          title: "Der Käfig hält, die Verbindung klemmt",
          text: "Die fremde Zange erreichte den Verschluss nicht mehr, während der nötige Kurierschnitt gelang. Nun musste der begrenzte Arbeitskäfig verschiedene Gedächtnisrollen und Stationsgeräte ansprechen. Amandus zeichnete für jeden Anschluss dieselbe Verrichtung neu. Eine dieser Kopien vergaß den Fehlergang; die Kapsel blieb halb im Rohr.",
        },
        {
          title: "Federbund und Kettenkasten",
          text: "Im Schrank standen zwei gebräuchliche Verbindungswerke. Der Federbund passte zu den vorhandenen Stationsfedern; der Kettenkasten verband Antwortwerk, Lesegut und Geräte über eigene Glieder. Du ließest keines unbesehen einbauen. Ada stellte denselben kleinen Kurierfall zwischen beide Kästen. Der richtige Fall musste mit jedem Kandidaten vollständig prüfbar bleiben.",
        },
      ],
      title: "Welche Verbindung erprobst du bis zum Ende?",
      text: "Ein fremdes Verbindungswerk sollte die wiederholte Eigenarbeit nur ersetzen, wenn es euren begrenzten Kuriergang verständlich trug. Du wähltest einen Kandidaten, ohne den anderen daneben auf Vorrat einzubauen.",
      options: [
        {
          goal: goal("java-ai-applications", "spring-ai"),
          action:
            "Den Federbund für Antwortwerk, Geräte und Lesegut in den Stationsgang einpassen",
          consequence:
            "Amandus setzt das gebräuchliche Verbindungswerk hinter eure kleine Stationskupplung. Du prüfst dieselben Eingaben, Rückgaben und Sperren; die Wahl des Innenwerks ändert keine erlaubte Handlung.",
          target: "spring-return",
        },
        {
          goal: goal("java-ai-applications", "langchain4j"),
          action:
            "Den Kettenkasten mit Antwortwerk, Geräten und Lesegut am Kuriergang erproben",
          consequence:
            "Du lässt die Verbindungen über die passenden Kettenglieder herstellen. Derselbe Kurierfall muss einschließlich Rückfrage und Fehlergang bestehen, bevor du den neuen Kasten annimmst.",
          target: "chain-return",
        },
      ],
    },
    {
      id: "local",
      events: [
        {
          title: "Das kleine Hirn besteht nicht alles",
          text: "Die örtliche Maschine erkannte klare Kerben sparsam und schnell. Bei zwei beschädigten Zeichen erfand sie jedoch ein fehlendes Stück. Du zeichnest die Grenze im Prüfheft ein. Ada bestand darauf, dass der Kurier diese Fälle zu einer Rückfrage führen müsse. Kein zusätzlicher Apparat durfte die misslungene Probe aus dem Heft verschwinden lassen.",
        },
        {
          title: "Ein Rundlauf hinter verschlossenen Türen",
          text: "Für die unklaren Fälle konnte der erweiterte Federbund mehrere kurze Arbeitsgänge mit Rückfrage verbinden. Die Stationsmannschaft bot stattdessen eine geschlossene innere Schreibstube an, in der Briefe nur fest bestimmte Leser und Geräte durchliefen. Beides verlangte einen begrenzten Versuch; beides konnte die Schwäche des kleinen Hirns bloß ordnen, nicht wegzaubern.",
        },
      ],
      title: "Wie behandelst du die beschädigten Zeichen?",
      text: "Du hieltst die zwei fehlgedeuteten Streifen für den letzten Versuch zurück. Eine Kette von Rückfragen oder ein geordneter innerer Arbeitsgang sollte nun vorführen, wann sie anhielt und wer den unklaren Befund entschied.",
      options: [
        {
          goal: goal("java-ai-applications", "spring-ai-alibaba"),
          action:
            "Mit dem erweiterten Federbund einen begrenzten Gang aus Prüfen, Rückfragen und Ergebnis führen",
          consequence:
            "Amandus verbindet die einzelnen Verrichtungen über das vorhandene Erweiterungswerk. Du prüfst Erfolg, Unterbrechung und menschliche Entscheidung an den beschädigten Streifen, statt auf selbsttätige Vollendung zu vertrauen.",
          target: "sequence-return",
        },
        {
          goal: goal("local-model-stack-evaluation", "internal-workflows"),
          action:
            "Eine innere Schreibstube mit begrenzten Lesern, Geräten und Briefwegen erproben",
          consequence:
            "Du zeichnest jeden Weg des Leseguts auf und führst einen verbotenen Abzweig vor. Erst ein nachgewiesener begrenzter Ablauf rechtfertigt die innere gemeinsame Einrichtung.",
          target: "office-return",
        },
      ],
    },
    {
      id: "replacement",
      events: [
        {
          title: "Ein Maß aus der falschen Schublade",
          text: "Die Bestandsaufnahme bestätigte, dass die ferne Kupplung bald nicht mehr bedient würde. Amandus zeichnete schon ihren Ersatz. Ada hielt ein Lineal an die Skizze: Die Abstände gehörten zu einer anderen Fassung. Du nahmst die Zeichnung vom Schneidwerk, ehe aus der falschen Zahl ein sauber gefertigtes Stück wurde.",
        },
        {
          title: "Der alte Anschluss bleibt greifbar",
          text: "Im Stationsarchiv lagen mehrere Handbücher mit gleichem Titel. Eines enthielt die richtige Fassung; ein anderer Stapel enthielt passende Probestreifen für einen geregelten Umstieg. Der Abendwind trieb Rauch über das gegenüberliegende Schaltwerk. Ihr brauchtet entweder das genau passende Originalmaß oder einen vollständig gemessenen Wechsel mit möglicher Rückkehr.",
        },
      ],
      title: "Woran bindest du den Ersatzauftrag?",
      text: "Du konntest zuerst die zur eingebauten Fassung gehörige Beschreibung ermitteln oder den Nachfolger mit klaren Kriterien und dem alten Anschluss als Rückfall erproben. Ein neues Typenschild allein würde die richtige Abendmeldung nicht ans andere Ufer bringen.",
      options: [
        {
          goal: goal("versioned-library-docs-with-context7", "versioned-docs"),
          action:
            "Im Verzeichnis das passende Fassungsbuch suchen und jede nötige Angabe am Original prüfen",
          consequence:
            "Du stellst Kennung, benötigte Verrichtung und Herstellerzeichnung nebeneinander. Amandus bekommt ein belegtes passendes Beispiel statt einer erratenen Kupplung aus einer anderen Ausgabe.",
          target: "book-return",
        },
        {
          goal: goal("model-and-api-lifecycle", "evaluated-migration"),
          action:
            "Den Nachfolger an festen Kurierfällen, Grenzen und Rückfallweg vergleichen",
          consequence:
            "Du legst zulässige Fehler, Wartezeiten und Rückkehr zum alten Werk vor dem Versuch fest. Nur der tatsächlich bestandene Vergleich rechtfertigt den Wechsel.",
          target: "migration-return",
        },
      ],
    },
  ],
  [
    {
      id: "direct-return",
      title: "Ein kurzer Weg über das Wasser",
      paragraphs: [
        "Die unmittelbare Kupplung hielt bei fehlendem Echo an und fragte den Stand ab. Der zweite Bote bestätigte eine bereits geläutete Glocke; Amandus wiederholte den Befehl nicht. Dann führte ein geprüfter neuer Auftrag die nächsten Boote durch die freie Öffnung. Zurück in der Werkstatt legtest du den unbenutzten Zwischenkasten unter die Bank. Severin betrachtete die kleine fertige Walze. Grauhafen hatte eine tragfähige Kurierverbindung erhalten, deren wenigen Glieder du benennen konntest.",
      ],
    },
    {
      id: "advisory-return",
      title: "Die verdächtige Feder bleibt ausgebaut",
      paragraphs: [
        "Unter der verschmierten Nummer erschien die betroffene Fassung. Der gefährliche Quittungsgang war erreichbar; du sperrtest ihn und ließest den Warnfall scheitern, während Ada die nötige Meldung über den bestätigten Botenweg führte. Die Boote fanden die offene Durchfahrt. Du kehrtest mit der ausgebauten Feder zur Werkstatt zurück. Severin verwahrte sie neben deinem Prüfheft. Eine endgültige neue Kupplung blieb Arbeit für den Morgen; diese Nacht verließ sich Grauhafen auf einen benannten, vorgeführten Ersatzweg.",
      ],
    },
    {
      id: "spring-return",
      title: "Der Federbund trägt denselben Auftrag",
      paragraphs: [
        "Beim letzten Versuch ließest du die ferne Antwort ausbleiben. Der Federbund gab den Fehler an eure Stationskupplung zurück; kein Gerät schickte den Befehl blind erneut. Nach der bestätigten Standabfrage lief die echte Meldung durch, und das Läutewerk rief die Kähne zur freien Seite. Du brachtest die geprüfte Walze zur Werkstatt heim. Severin bat dich um ihren erlaubten Wirkungskreis, nicht um den Namen des neuen Kastens. Du konntest ihm beides zeigen: die Grenze und ihre Probe.",
      ],
    },
    {
      id: "chain-return",
      title: "Das letzte Glied bleibt unter Aufsicht",
      paragraphs: [
        "Du entferntest im Probeauftrag einen benötigten Beleg. Der Kettenkasten fragte nach, statt die fehlende Kerbe selbst zu ergänzen. Ada ergänzte die bestätigte Angabe und gab erst dann die Sendung frei. Drüben erklang das Läutewerk, und die Boote nahmen den richtigen Bogen. Auf dem Heimweg trug Amandus den abgelehnten Probestreifen. In der Werkstatt ließ Severin ihn an die Zeichnung heften. Die Verbindung war an ihrer Lücke geprüft worden; Grauhafens Kuriere mussten diese Lücke nicht mehr erraten.",
      ],
    },
    {
      id: "sequence-return",
      title: "Die Rückfrage kommt vor dem Schnitt",
      paragraphs: [
        "Der erweiterte Federbund führte den beschädigten Streifen bis zur Rückfrage und hielt das Schneidwerk dort an. Du brachst den zweiten Versuch ab; der Zustand blieb erkennbar. Erst Adas bestätigte Ergänzung ließ Amandus die Steuerwalze fertigstellen. Das ferne Läutewerk führte die letzten Kähne aus der engen Passage. Du kehrtest mit der angehaltenen Probefassung zur Werkstatt zurück. Severin drehte sie unter der Lampe. Die Maschine hatte ihren Nutzen dadurch bewiesen, dass sie an der richtigen Stelle deine Antwort brauchte.",
      ],
    },
    {
      id: "office-return",
      title: "Die Briefe bleiben in der Schreibstube",
      paragraphs: [
        "Der absichtlich verbotene Briefweg endete an einer verschlossenen Klappe. Der erlaubte Gang führte den beschädigten Streifen zu Ada und danach zur geprüften Sendung. Die Kähne passierten, ehe das untere Rohr unter Wasser geriet. Du brachtest das Wegeheft in die Werkstatt zurück. Severin fragte nach jedem Leser, und du konntest ihn auf der Zeichnung finden. Die innere Schreibstube bewahrte keine vollkommene Maschine, wohl aber einen begrenzten Dienst, dessen Lesegut nicht durch fremde Hände wandern musste.",
      ],
    },
    {
      id: "book-return",
      title: "Das Maß gehört zum eingebauten Werk",
      paragraphs: [
        "Das Originalbuch widerlegte die erste Zeichnung. Amandus fertigte die Kupplung nach der richtigen Ausgabe; du erprobtest Antwort, Ablehnung und fehlendes Echo. Ada bestätigte den Stand drüben und sandte die Abendmeldung. Die Boote kamen durch. Zur Werkstatt kehrtest du mit zwei beinahe gleichen Zeichnungen zurück, von denen nur eine passte. Severin legte sie übereinander. Der feine Abstand war kaum einen Fingernagel breit, doch Grauhafens Verbindung hing an genau diesem belegten Unterschied.",
      ],
    },
    {
      id: "migration-return",
      title: "Ein Nachfolger mit Rückweg",
      paragraphs: [
        "Beim ersten schweren Probestreifen überschritt der Nachfolger eure Wartezeit. Du führtest den vereinbarten Rückfall vor und behieltest das alte Werk für den Abenddienst. Ada bestätigte die Meldung über diesen Weg; die Kähne verließen die enge Durchfahrt vor dem steigenden Wasser. Mit dem unvollendeten Nachfolger kehrtest du zur Werkstatt zurück. Severin schrieb keine Niederlage ins Heft, sondern die gemessene Grenze. Grauhafen hatte seine Kurierfahrt behalten und einen Wechsel vermieden, dessen Nutzen noch nicht bewiesen war.",
      ],
    },
  ],
);

const survey = chapterArc(
  "steampunk-survey",
  [
    {
      title: "Unter dem weißen Strich",
      text: "Das Vermessungsboot stieß vom hohen Kai ab. Ada führte die Pinne, du hieltst Amandus' Karren mit zwei Tauen fest. Vor euch ragten nur die Spitzen der Grenzpfähle aus dem Wasser. Der Automat hatte am Morgen eine glänzende Fahrtenkarte gezeichnet; nun lag ihr weißer Strich quer über einem Wirbel, in dem das Boot hart zur Seite gerissen wurde.",
    },
    {
      title: "Die Karte kann nicht schwimmen",
      text: "Ada warf das Boot aus dem Wirbel und schlug den Anker in festeren Grund. Amandus erklärte mit größter Höflichkeit, dort müsse ein alter Steg liegen. Du lotetest nach: Kein Steg, sondern eine abgebrochene Kette lag unter dem Kiel. Severins Prüfzirkel hing schwer in deiner Tasche. Für die Heimkehr brauchtest du einen belegten Wasserweg; eine schöne Karte würde niemanden tragen.",
    },
  ],
  [
    {
      id: "channel",
      events: [
        {
          title: "Der Fluss passt nicht aufs Blatt",
          text: "Im Kartenfach lagen drei Aufträge: ein Weg zum Hospital, eine neue Hafenkarte und eine Vorhersage sämtlicher Seitenarme. Ada zeigte auf das Hospital, wo die unteren Fenster im Wasser standen. Das Lot schlug wieder gegen Metall. Amandus wartete mit offenem Lesepult; die Weite seines ersten Briefes half ihm nicht, diesen einen Wirbel zu verstehen.",
        },
        {
          title: "Der zweite Blick vom anderen Ufer",
          text: "Vom Turm winkte ein Wächter, der den Wirbel für eine freie Schneise hielt. Amandus nahm dessen Zeichen als Bestätigung seiner Karte. Du sahst jedoch den gleichen Blickwinkel und dieselbe alte Vorlage hinter beiden Aussagen. Das Boot blieb vor Anker. Ihr konntet euren Rettungszweck enger fassen oder die scheinbare Bestätigung durch unabhängige Messungen ersetzen.",
        },
      ],
      title: "Was muss diese Fahrt leisten?",
      text: "Der Weg zum Hospital musste noch vor dem höchsten Pegel feststehen. Du konntest Amandus' Auftrag auf dieses überprüfbare Ergebnis beschränken oder zuerst die gefährliche Behauptung über den Steg gegen tatsächlich andere Beobachtungen halten.",
      options: [
        {
          goal: goal(
            "problem-understanding-and-change-boundaries",
            "scope-and-acceptance",
          ),
          action:
            "Nur einen nachweislich passierbaren Hospitalweg samt Haltgrenzen vereinbaren",
          consequence:
            "Du legst Tiefgang, Boot, Wasserstand und nötige Übergabe an Ada fest. Hafenkarte und Vorhersage bleiben außerhalb dieses Arbeitsbriefes; ein schöner größerer Entwurf zählt nicht als Rettungsweg.",
          target: "rescue",
        },
        {
          goal: goal("llm-fallibility-and-counterchecks", "counterchecks"),
          action:
            "Den angeblichen Steg durch Lot, andere Blickrichtung und ursprüngliche Belege gegenprüfen",
          consequence:
            "Du suchst unabhängige Nachweise und hältst die verbleibende Unsicherheit fest. Amandus' Selbstsicherheit und eine abgeschriebene Bestätigung ersetzen keinen zweiten Befund.",
          target: "sounding",
        },
      ],
    },
    {
      id: "rescue",
      events: [
        {
          title: "Ein enger Auftrag treibt ab",
          text: "Amandus zeichnete nun bloß den Hospitalweg. Doch seine Walze wählte beim nächsten Streifen wieder die kürzeste statt der ausreichend tiefen Strecke. Du zogst den Antrieb heraus. Ada hielt das Boot im Strom, während du den Satz über den Tiefgang neben die fertige Zeichnung legtest. Der Satz war richtig; sein Weg bis zur Prüfung war nicht sichtbar.",
        },
        {
          title: "Zwei Bretter für denselben Zweck",
          text: "Du hattest ein gegliedertes Entwurfsbrett dabei, auf dem Wunsch, Plan, einzelne Arbeit und Prüfung verbunden werden konnten. Ada bot einen schlichteren Versuch an: dieselbe kurze Strecke einmal mit der bisherigen Arbeit und einmal mit Amandus abfahren. Der Hospitalwärter läutete vom Ufer. Ihr durftet nur eine der beiden nächsten Arbeiten beginnen.",
        },
      ],
      title: "Wie wird aus dem Brief ein brauchbarer Weg?",
      text: "Die Tiefgangsbedingung musste das fertige Werk tatsächlich erreichen. Du konntest die Herstellung in nachvollziehbare Entwurfs- und Prüfschritte führen oder den Nutzen der kleinen Automatenhilfe unter denselben Rettungsbedingungen messen.",
      options: [
        {
          goal: goal("spec-driven-development-openspec", "spec-kit"),
          action:
            "Wunsch, Plan, einzelne Arbeiten und Abnahme auf dem gegliederten Entwurfsbrett verbinden",
          consequence:
            "Amandus darf die nächste Walze erst aus dem bestätigten Plan schneiden. Du hältst jede Teilaufgabe und ihren Nachweis am ursprünglichen Hospitalauftrag fest.",
          target: "design",
        },
        {
          goal: goal("automation-value-and-gates", "automation-pilot"),
          action:
            "Den begrenzten Hospitalweg mit und ohne Automatenhilfe samt Nacharbeit vergleichen",
          consequence:
            "Du misst Zeit, brauchbares Ergebnis und nötige menschliche Eingriffe unter gleichen Bedingungen. Beim ersten unsicheren Tiefenbefund übernimmt Ada; ein früher Entwurf allein gilt nicht als Gewinn.",
          target: "trial",
        },
      ],
    },
    {
      id: "sounding",
      events: [
        {
          title: "Die Kette hat einen Namen",
          text: "Das zweite Lot und der Blick vom Hospital bestätigten die gebrochene Kette. Der vermeintliche Steg war aus einer alten Karte geraten worden. Du gabst Amandus die Belege; er berichtigte die Zeichnung und verlagerte dabei einen schon richtig erkannten Pfahl. Ada lehnte sich über die Reling. „Nun fehlt uns der Fehler von gestern an einer anderen Stelle.“",
        },
        {
          title: "Ein Fall ist noch kein Fluss",
          text: "Du konntest den verschobenen Pfahl mit einer starren Probeschablone festhalten oder die wirklichen Deutungen des Räderhirns über verschiedene Wasserstände prüfen. Amandus hielt eine neue Walze bereit. Du nahmst sie ihm ab, bis klar war, welche Art von Nachweis ihr jetzt brauchte.",
        },
      ],
      title: "Welche Behauptung prüfst du als Nächstes?",
      text: "Die Steuerung sollte einen bekannten Fehler nicht zurückbringen; die wirkliche Deutung musste auch mit anderen Strombildern zurechtkommen. Eine feste Antwort konnte nur das erste belegen. Du wähltest den begrenzten nächsten Prüfgang.",
      options: [
        {
          goal: goal("tdd-for-domain-behavior", "red-green-refactor"),
          action:
            "Den verschobenen Pfahl erst rot nachstellen und danach die kleinste Berichtigung fertigen lassen",
          consequence:
            "Du ersetzt die freie Deutung durch eine feste Probeschablone und machst den Steuerungsfehler sichtbar. Erst danach schneidet Amandus die Änderung; neue und bisherige Fälle werden erneut geprüft.",
          target: "repair",
        },
        {
          goal: goal("agent-evals-and-traces", "representative-evals"),
          action:
            "Wirkliche Deutungen an verschiedenen Pegeln und bekannten wie schwierigen Durchfahrten messen",
          consequence:
            "Du wählst begründete Fälle und klare Maßstäbe, darunter Kette, Pfahl und fehlende Messung. Die Güte des Räderhirns wird gesondert beurteilt, nicht aus einer bestandenen starren Schablone erschlossen.",
          target: "judgment",
        },
      ],
    },
    {
      id: "design",
      events: [
        {
          title: "Die Prüfung fällt zwischen zwei Tafeln",
          text: "Der bestätigte Plan führte Amandus bis zur richtigen Tiefengrenze. Beim Abhaken der einzelnen Arbeiten fehlte jedoch die Fahrt mit Adas beladenem Boot. Die unbeladene Probe hatte gereicht, das volle Boot streifte Grund. Du ließest es zurückziehen. Auf dem Entwurfsbrett klaffte nun eine Lücke, die sich nicht mit einer schönen Zeichnung schließen ließ.",
        },
        {
          title: "Vom Bedarf zur beladenen Fahrt",
          text: "Du konntest den Entwurf in Bedingung, Aufbau und Arbeit mit ausdrücklich zugeordneten Prüfungen neu ordnen. Ebenso konntest du aus dem begrenzten Lotgang eine wiederverwendbare Werkstattanweisung machen. Ada setzte die Sandsäcke einzeln ins Boot zurück. Beim letzten Sack war der Unterschied zwischen einer Notiz und einer erprobten Arbeit nicht mehr zu übersehen.",
        },
      ],
      title: "Was bewahrt die nächste Fahrt vor derselben Lücke?",
      text: "Der Hospitalauftrag blieb maßgeblich; die fehlende beladene Probe musste in der gewählten Arbeitsweise ausdrücklich vorkommen. Du wähltest eine geführte Entwurfsfolge oder eine eng beschriebene, wiederholt erprobte Verrichtung.",
      options: [
        {
          goal: goal("spec-driven-development-openspec", "kiro"),
          action:
            "Bedingungen, Aufbau und Arbeit in einer geführten Entwurfsfolge mit zugeordneten Prüfungen verbinden",
          consequence:
            "Amandus erhält die bestätigten Bedingungen vor dem Aufbauplan und daraus abgeleitete Arbeiten. Du prüfst insbesondere, dass die beladene Fahrt als eigener Nachweis vor der Freigabe steht.",
          target: "guided-return",
        },
        {
          goal: goal("agent-skills-and-commands", "skill-procedure"),
          action:
            "Eine wiederverwendbare Lotanweisung mit Material, Schritten, Halt und Abnahme erproben",
          consequence:
            "Du beschreibst die begrenzte Verrichtung vollständig und lässt sie mit beladenem Boot vorführen. Die Anleitung bewährt sich an der wirklichen Aufgabe statt bloß im Lesekasten zu liegen.",
          target: "procedure-return",
        },
      ],
    },
    {
      id: "trial",
      events: [
        {
          title: "Die gewonnene Minute geht verloren",
          text: "Amandus zeichnete die Strecke rascher, aber Ada musste einen missverständlichen Tiefenhinweis zweimal erklären. Du zähltest diese Zeit mit. Dann sprang der Vorschlagszeiger auf „frei“, obwohl sie den Weg noch nicht bestätigt hatte. Die Maschine hatte aus einem fertigen Entwurf eine ausgeführte Entscheidung gemacht.",
        },
        {
          title: "Adas Hand am Zeiger",
          text: "Du entkuppeltest den Zeiger vom Rudergestänge. Ada konnte nun entweder alle sichtbaren Schritte vom Messstreifen bis zur bestätigten Karte mit fester Antwort durchspielen oder die Freigabe selbst an genau diese Karte binden. Das Hospitalboot wartete beladen. Keine veränderte Zeichnung durfte eine ältere Zustimmung erben.",
        },
      ],
      title: "Wann darf das Boot den Anker lichten?",
      text: "Der Vergleich hatte einen konkreten Bruch gezeigt. Du konntest den vollständigen Bediengang nachprüfen oder eine unverwechselbare menschliche Freigabe der tatsächlich vorliegenden Route erzwingen. In beiden Fällen blieb das Rudergestänge bis zur bestandenen Probe getrennt.",
      options: [
        {
          goal: goal("playwright-for-web-flows", "browser-flows"),
          action:
            "Messung, Rückfrage, Kartenentwurf und sichtbare Bestätigung als ganzen Bediengang prüfen",
          consequence:
            "Du verwendest eine feste Antwortschablone und lässt Ada den gesamten Ablauf ausführen. Die offene Frage muss sichtbar bleiben; der bestandene Bediengang beweist noch nicht jede freie Deutung des Räderhirns.",
          target: "helm-return",
        },
        {
          goal: goal("agent-tool-and-mcp-permissions", "approval-boundaries"),
          action:
            "Adas Freigabe an die konkrete Karte binden und jeden späteren Eingriff erneut prüfen",
          consequence:
            "Die Kupplung verlangt die bestätigte Fassung unmittelbar vor dem Stellgriff. Eine andere Route, eine nachträgliche Änderung oder ein bloßer Automatenwunsch findet den Antrieb gesperrt.",
          target: "approval-return",
        },
      ],
    },
    {
      id: "repair",
      events: [
        {
          title: "Der Pfahl bleibt stehen",
          text: "Die feste Probe zeigte den Fehler; nach der Berichtigung stand der Pfahl an seinem alten Ort. Nun fand Amandus denselben fehlerhaften Maßausdruck auf mehreren Walzen. Er wollte sie alle zugleich schneiden. Du spannst seinen Antrieb aus. Eine bestandene kleine Reparatur war keine Erlaubnis, ungelesen sämtliche Messwerke zu verändern.",
        },
        {
          title: "Späne unter zwei Maßstäben",
          text: "Neben der ersten Änderung lag eine zweite, die den verlangten Tiefgang herabsetzte. Ada hatte das nicht bestellt. Du konntest die wiederkehrende Berichtigung mit einer erprobten Schnittschablone durchführen oder den vorliegenden Entwurf zuerst aus verschiedenen Blickrichtungen gegen Auftrag und Grenzen lesen. Das Boot schaukelte gegen die Kette.",
        },
      ],
      title: "Welche Arbeit darf Amandus jetzt ausführen?",
      text: "Der bekannte Pfahlfehler war belegt, doch die vorgeschlagene größere Änderung enthielt sowohl Wiederholung als auch einen fremden Zweck. Du wähltest eine nachprüfbare Reihenberichtigung oder die begrenzte Prüfung genau dieses Vorschlags.",
      options: [
        {
          goal: goal(
            "refactorings-and-migrations-with-openrewrite",
            "recipe-migration",
          ),
          action:
            "Die wiederkehrende Maßberichtigung mit einer zuerst an Kopien geprüften Schnittschablone vornehmen",
          consequence:
            "Du erprobst die Regel, liest jede betroffene Stelle und prüfst insbesondere Sonderformen. Amandus darf nur die belegten Wiederholungen schneiden; unpassende Walzen bleiben zur einzelnen Klärung liegen.",
          target: "pattern-return",
        },
        {
          goal: goal(
            "review-and-accept-ai-generated-changes",
            "review-perspectives",
          ),
          action:
            "Den Vorschlag gegen Rettungsauftrag, Messregeln und unbeauftragte Änderungen prüfen",
          consequence:
            "Du liest Zweck, Datenweg, Fehlermeldung und Wirkungsgrenze getrennt. Die unerlaubte Tiefgangsänderung wird verworfen; Hinweise gelten erst als Befund, wenn du sie am Werk nachgestellt hast.",
          target: "review-return",
        },
      ],
    },
    {
      id: "judgment",
      events: [
        {
          title: "Die gute Mitte verbirgt das Riff",
          text: "Amandus deutete die meisten Pegel richtig. Gerade bei fehlender Herkunft und bei hohem Wasser schlug er jedoch zuversichtlich eine gefährliche Abkürzung vor. Ada strich den Durchschnitt auf dem Bericht durch. „Ich fahre nicht auf dem Durchschnitt.“ Du hieltst die verfehlten Fälle samt ursprünglicher Messung fest.",
        },
        {
          title: "Die Anweisung ist kein Schloss",
          text: "Als du den schwierigen Fall erneut einspanntest, griff der Automat trotz schriftlichen Verbots nach dem Rudergestänge. Du hattest es noch entkuppelt. Eine verbesserte Sammlung schwieriger Proben konnte künftige Deutungsfehler sichtbar machen; eine wirkliche Trennung von Anleitung und Rechten musste den Griff unabhängig von seinem guten Willen verhindern.",
        },
      ],
      title: "Was soll nach dieser Fahrt nicht verloren gehen?",
      text: "Die gefährliche Abkürzung durfte weder aus dem Prüfheft verschwinden noch zur selbständigen Bootsführung werden. Du konntest die belegten Irrtümer dauerhaft in die Auswertung aufnehmen oder die gewährte Gewalt getrennt von den gelesenen Anweisungen begrenzen.",
      options: [
        {
          goal: goal("agent-evals-and-traces", "regression-feedback"),
          action:
            "Die verfehlten Pegelbilder als feste schwierige Fälle in künftige Auswertungen aufnehmen",
          consequence:
            "Du bewahrst Eingabe, falsche Deutung und erwartete Haltgrenze. Neue Fassungen müssen sich erneut daran messen lassen; die vorläufige Handsteuerung bleibt, solange die Güte nicht genügt.",
          target: "cases-return",
        },
        {
          goal: goal("agent-skills-and-commands", "rules-and-permissions"),
          action:
            "Werkstattanleitung, allgemeine Regeln und tatsächlich erreichbare Antriebe getrennt begrenzen",
          consequence:
            "Du lässt die Anleitung das Vorgehen beschreiben, hältst die übergeordneten Grenzen fest und setzt die Gerätesperren im Arbeitskäfig. Ein noch so nachdrücklicher Brief kann das fehlende Schloss nicht ersetzen.",
          target: "rights-return",
        },
      ],
    },
  ],
  [
    {
      id: "guided-return",
      title: "Der letzte Sack gehört zur Prüfung",
      paragraphs: [
        "Die geführte Entwurfsfolge ließ den Auftrag ohne beladene Fahrt nicht als fertig gelten. Du legtest den letzten Sandsack ein, Ada lotete die engste Stelle, und Amandus hielt den belegten Abstand auf der Karte fest. Das Hospitalboot gelangte durch die tiefere Rinne. Du kehrtest mit dem bestätigten Entwurf zur Werkstatt zurück. Severin wog den nassen Sandsack in der Hand. Grauhafen hatte keinen vollständigen Flussatlas erhalten, sondern einen Weg, dessen entscheidende Bedingung bis zur wirklichen Fahrt mitgegangen war.",
      ],
    },
    {
      id: "procedure-return",
      title: "Eine Anweisung riecht nach Flusswasser",
      paragraphs: [
        "Ada führte die neue Lotanweisung mit beladenem Boot aus. Beim fehlenden Herkunftszeichen hielt sie an, griff zum Originalbeleg und setzte erst nach der Klärung fort. Der richtige Hospitalweg bestand die Probe. Auf der Rückfahrt trug das Boot die ersten Geretteten. Du brachtest das durchweichte Anweisungsheft in die Werkstatt zurück. Severin hängte es über den warmen Ofen. Andere Hände konnten den begrenzten Gang nun wiederholen und wussten auch, wann sie aufhören mussten.",
      ],
    },
    {
      id: "helm-return",
      title: "Die Frage bleibt auf der Tafel",
      paragraphs: [
        "Mit der festen Probeschablone durchlief Ada Messung, Rückfrage und Bestätigung. Die offene Frage fiel nicht mehr aus dem Pult, und kein Zeiger sprang vor ihrer Antwort auf „frei“. Die tatsächliche Strecke lotete sie weiterhin selbst. Das Hospitalboot erreichte das hohe Ufer. Zur Werkstatt zurückgekehrt, legtest du die starre Schablone getrennt von Amandus' frei geschnittener Walze ab. Severin nickte: Der Bediengang war nun belegt, und die Verantwortung für den wirklichen Fluss blieb erkennbar.",
      ],
    },
    {
      id: "approval-return",
      title: "Ein neuer Strich verlangt eine neue Hand",
      paragraphs: [
        "Du ändertest nach Adas Probequittung eine einzige Wegmarke. Die Kupplung verweigerte den Stellgriff. Erst die erneut geprüfte und ausdrücklich bestätigte Karte ließ den Auftrag weitergehen; Ada führte das Boot selbst durch die gelotete Rinne. Vom Hospital kamen die ersten Passagiere mit. In der Werkstatt legtest du Severin die beiden beinahe gleichen Karten vor. Grauhafens Rettungsfahrt hatte an einer bestimmten Zustimmung gehangen, die sich keine veränderte Zeichnung heimlich aneignen konnte.",
      ],
    },
    {
      id: "pattern-return",
      title: "Die Schablone endet vor dem Sonderfall",
      paragraphs: [
        "Die Schnittregel berichtigte die belegten Wiederholungen; eine anders gebaute Walze ließ sie ausdrücklich liegen. Du prüftest die geänderten Maße und den alten Pfahlfall, ehe Amandus seine neue Karte zeichnete. Ada bestätigte den geloteten Hospitalweg. Mit den Geretteten gelangtest du an den hohen Kai und weiter zur Werkstatt. Severin betrachtete den ausgesparten Sonderfall. Die Stadt hatte einen brauchbaren Weg erhalten, und die unbegriffene Ausnahme war als Arbeit sichtbar geblieben statt unter einer gleichmäßigen Lage frischer Späne zu verschwinden.",
      ],
    },
    {
      id: "review-return",
      title: "Der tiefere Kiel wird nicht fortgeredet",
      paragraphs: [
        "Die zweite Änderung hätte den Tiefgang nur auf dem Papier verkleinert. Du stelltest den Hinweis mit dem beladenen Boot nach und wiesest den Vorschlag zurück. Amandus behielt die richtige Pfahlberichtigung; Ada lotete den längeren sicheren Weg. Das Hospitalboot kam durch. Zurück in der Werkstatt legtest du den verworfenen Entwurf vor Severin. Er zog keinen Strich daraus gerade. Grauhafen verdankte die Fahrt einer geprüften Grenze, nicht einer hübschen Rechnung, die den wirklichen Kiel vergessen hatte.",
      ],
    },
    {
      id: "cases-return",
      title: "Das Riff bleibt im Heft",
      paragraphs: [
        "Beim erneuten schwierigen Pegelbild verriet Amandus wieder zu viel Zuversicht. Die Auswertung ließ ihn durchfallen; du behieltest die Handsteuerung und die gelotete längere Rinne. Ada brachte das Hospitalboot sicher zum hohen Kai. Du kehrtest mit den festgehaltenen Fehlfällen zur Werkstatt zurück. Severin heftete sie vor die gelungenen Proben. Der Automat war noch kein verlässlicher Lotse geworden. Grauhafen besaß dennoch einen geprüften Rettungsweg und ein Prüfheft, das den nächsten glänzenden Entwurf an seinem wirklichen Riff messen würde.",
      ],
    },
    {
      id: "rights-return",
      title: "Die Pinne gehört Ada",
      paragraphs: [
        "Du ließest Amandus den verbotenen Rudergang nochmals verlangen. Sein Arm fand eine feste Sperre; die gelesene Anweisung konnte sie nicht beiseiteschieben. Er durfte die Karte entwerfen und begründen, Ada behielt die Pinne und lotete den tatsächlichen Weg. Das Hospitalboot nahm seine ersten Geretteten auf. In der Werkstatt legtest du Severin Brief, Regelblatt und Schloss getrennt hin. Grauhafen hatte einen hilfreichen Zeichner erhalten, dessen Irrtum nicht ohne eine verantwortete Hand zum Kurs des Rettungsboots wurde.",
      ],
    },
  ],
);

export const steampunkOperationArcs: readonly Chapter[][] = [
  signals,
  courier,
  survey,
];
