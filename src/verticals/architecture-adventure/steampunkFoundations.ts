import type { Chapter } from "./contracts";
import { chapterArc, goal } from "./chapterArc";

const gates = chapterArc(
  "steampunk-gates",
  [
    {
      title: "Der eiserne Mund des Hafens",
      text: "Am Fuß der Sturmflutschleuse schlug das Wasser gegen genietete Platten. Eine Kornbarke lag quer im Tor. Ada sprang auf den Steg, während Severin dir den Prüfzirkel nachreichte. Amandus las den Außenpegel, schnitt eine Steuerwalze und verlangte die Freigabe zum Schließen. Zwischen den Torflügeln antwortete das Horn des eingeschlossenen Schiffers.",
    },
    {
      title: "Ein Zahn bricht aus",
      text: "Du zogst die Freigabeklinke zurück. Zu spät: Der unbelastete Probelauf hatte den angerissenen Zahn der Anzeige übersprungen; unter Druck blieb der Zeiger auf „frei“ stehen. Ada stemmte eine eiserne Stange zwischen die Sperrklinken. „Das Tor ist besetzt, mein Herr. Ihr Automat liest eine andere Welt.“ Severin leuchtete auf das gebrochene Messing.",
    },
  ],
  [
    {
      id: "barge",
      events: [
        {
          title: "Drei Ellen bis zum Steven",
          text: "Der Schiffer zeigte auf die verbleibende Durchfahrt. Die Barke saß am Grund, doch mit dem nächsten Anstieg würde sie flottkommen. Amandus setzte bereits den Schreibstift an: Der hohe Außenpegel erfordere das Schließen. Du decktest sein Lesepult ab, ehe er aus dem einen richtigen Messwert einen falschen Befehl fertigen konnte.",
        },
        {
          title: "Adas Hände sind besetzt",
          text: "Ada hielt den Notriegel mit beiden Händen. Auf der Galerie warteten vier Wächter auf Weisung; keiner wusste, wer das freie Fahrwasser bestätigen sollte. Severin setzte die Lampe neben deinen Musterkasten. Ihr musstet entweder dem Automaten die fehlende Bedingung lehren oder zunächst die Menschen auf ihre Plätze bringen.",
        },
      ],
      title: "Worauf soll die Rettung zuerst stehen?",
      text: "Die gebrochene Anzeige blieb außer Eingriff. Du hattest die Wahl zwischen einem präzisen Arbeitsbrief für besetzte Tore und einer geordneten Wache, die Sicht, Freigabe und Nothalt auf bestimmte Schultern verteilte.",
      options: [
        {
          goal: goal("ears-requirements", "requirement-patterns"),
          action:
            "Die Bedingung für ein besetztes Tor im Arbeitsbrief festlegen",
          consequence:
            "Du stellst leere, besetzte und ungewisse Durchfahrten als Muster auf. Bei fehlender Bestätigung muss Amandus anhalten und nachfragen, auch wenn der Fluss schon über der Marke steht.",
          target: "soundings",
        },
        {
          goal: goal("human-ai-responsibility", "responsibilities"),
          action:
            "Sichtwache, Freigabe und Nothalt bestimmten Wächtern anvertrauen",
          consequence:
            "Ada erhält die Freigabe, der Schiffer meldet das Fahrwasser und du verantwortest Amandus' geprüfte Walze. Jeder Wächter erfährt, wem er einen zweifelhaften Befund übergibt.",
          target: "watch",
        },
      ],
    },
    {
      id: "soundings",
      events: [
        {
          title: "Das kleine Schiff bleibt heil",
          text: "Amandus ließ seine neue Walze am hölzernen Modell laufen. Bei hohem Wasser und besetzter Durchfahrt blieb der Hebel stehen. Dann nahm Ada dem Modell die Besetztmarke ab. Die Maschine öffnete ihr Rückfragefach. Zum ersten Male hielt sie auch einen unbekannten Zustand aus, ohne ihn in eine freie Passage umzudeuten.",
        },
        {
          title: "Die zweite Welle ist schneller",
          text: "Unter dem Steg zerbarst ein Fass. Der Schiffer rief, die Barke hebe sich. Ein Wächter wollte den gelungenen Modelllauf als ausreichende Freigabe nehmen. Du sahst dagegen das wirkliche Tor, die Handzeichen und den Kraftschluss noch ungeprüft vor dir. Ada bat um eine klare Grenze, bevor sie ihren Riegel löste.",
        },
      ],
      title: "Was fehlt vor dem ersten wirklichen Schließen?",
      text: "Der Arbeitsbrief beschrieb nun die richtigen Fälle. Noch war damit weder die ganze Rettung erprobt noch entschieden, welche Gewalt der Automat überhaupt erhalten sollte. Du nahmst das Freigabesiegel wieder an dich.",
      options: [
        {
          goal: goal(
            "project-documentation-and-checklists",
            "definition-of-done",
          ),
          action:
            "Mit Ada die erforderlichen Nachweise für die Freigabe bestimmen",
          consequence:
            "Ihr verlangt die richtige Anzeige, den erprobten Nothalt und einen beaufsichtigten Durchlauf an der freien Durchfahrt. Ein schöner Modelllauf allein erfüllt eure Abnahme nicht.",
          target: "acceptance",
        },
        {
          goal: goal("coding-harness-design", "harness-boundaries"),
          action: "Amandus' Befugnisse am wirklichen Tor scharf begrenzen",
          consequence:
            "Du legst fest, welche Meldungen das Räderhirn lesen darf und welche Hebel gesperrt bleiben. Seine Arbeitsbriefe und Musterkästen gelangen durch ein eigenes Lesefach zu ihm; die Freigabe bleibt bei Ada.",
          target: "enclosure",
        },
      ],
    },
    {
      id: "watch",
      events: [
        {
          title: "Vier Laternen antworten",
          text: "Die Wächter bezogen die Galerie. Eine weiße Laterne bezeichnete die Sichtmeldung, die rote Adas Halt. Amandus legte jedem Mann einen beschrifteten Streifen vor. Der Schiffer wusste nun, wessen Ruf den Weg freigab. Er warf das Tau ab und wartete mit der Hand am Horn auf den nächsten Wasserstoß.",
        },
        {
          title: "Ein Ruf wird zweimal gehört",
          text: "Im Donner der Welle rief die Sichtwache „frei“. Ein Echo kam vom Speicher zurück. Amandus zählte zwei Bestätigungen und begann einen neuen Arbeitsgang, obwohl der alte noch auf Adas Klinke wartete. Du hieltst sein Lesewerk fest. Die Zuständigkeiten waren verteilt; die Folge der Handlungen war es noch nicht.",
        },
      ],
      title: "Wie wird aus den Rufen ein geordneter Gang?",
      text: "Die Barke hob sich um eine Handbreit. Zwischen Sichtmeldung und Kraftschluss durfte weder ein Echo noch ein eiliger Wächter einen Schritt erfinden. Du wähltest den nächsten Auftrag für Amandus' Steuerwalze.",
      options: [
        {
          goal: goal("automation-value-and-gates", "controlled-workflow"),
          action:
            "Nur die wiederkehrenden Handgriffe zwischen festen Sperren übertragen",
          consequence:
            "Amandus übernimmt das Sammeln und Vorlegen der Meldungen. Bei Widerspruch endet seine Tätigkeit an einer Sperre; die Entscheidung über Schiff und Tor bleibt bei der Wache.",
          target: "routine",
        },
        {
          goal: goal("coding-harness-design", "explicit-transitions"),
          action:
            "Warten, geprüft, freigegeben und geschlossen getrennt ablaufen lassen",
          consequence:
            "Du zeichnest jeden zulässigen Übergang und dessen Bestätigung. Ein wiederholter Ruf schafft keinen neuen Auftrag; ein fehlender Übergang hält das Gestänge an.",
          target: "states",
        },
      ],
    },
    {
      id: "acceptance",
      events: [
        {
          title: "Der Riegel springt eine Kerbe weiter",
          text: "Ihr gingt die vereinbarten Nachweise durch. Die Anzeige stand richtig, doch beim Zug am Nothalt sprang der Riegel über eine abgenutzte Kerbe. Das Schließen hätte sich nur verzögert. Ada hielt den beschädigten Teil gegen die Lampe. Eure Liste hatte einen Fehler ans Licht gebracht, den kein Pegelstreifen verraten konnte.",
        },
        {
          title: "Severin reicht dir seinen Hammer",
          text: "Amandus bot an, die Kerbe in seiner nächsten Walze zu berücksichtigen. Severin schüttelte den Kopf. „Eine Bitte an das Räderhirn fängt keinen Riegel auf.“ Du ließest den Automaten einen neuen Anschlag fertigen und trenntest den Antrieb, bis entweder dessen feste Wirkung oder die gesamte vorgelegte Änderung geprüft war.",
        },
      ],
      title: "Welche entscheidende Probe verantwortest du?",
      text: "Die Barke schwamm endlich frei. Für das anschließende Schließen musstest du einen begrenzten Nachweis führen: die erzwungene Sperre auch bei falschem Befehl oder die ganze Änderung einschließlich Adas Handgriffen.",
      options: [
        {
          goal: goal(
            "standards-and-constraint-rationale",
            "enforced-constraints",
          ),
          action:
            "Den neuen Anschlag mit einem absichtlich falschen Schließbefehl prüfen",
          consequence:
            "Du gibst am abgekoppelten Werk einen verbotenen Befehl vor und entfernst versuchsweise die Sperre. Nur wenn die Gegenprobe den Unterschied zeigt, kommt der geprüfte Anschlag wieder ans Tor.",
          target: "iron-end",
        },
        {
          goal: goal(
            "review-and-accept-ai-generated-changes",
            "verified-acceptance",
          ),
          action:
            "Amandus' gesamte Änderung vor der Übernahme einzeln untersuchen",
          consequence:
            "Du vergleichst gefertigte Teile, Arbeitsbrief und frühere Proben, lässt die maßgeblichen Fälle erneut laufen und beobachtest Adas Bedienung. Erst der verstandene und geprüfte Stand erhält dein Siegel.",
          target: "seal-end",
        },
      ],
    },
    {
      id: "enclosure",
      events: [
        {
          title: "Das gesperrte Fach bleibt zu",
          text: "Amandus legte seinen Arbeitsbrief durch das schmale Lesefach. Der große Stellhebel blieb hinter Adas Schloss. Dann zogst du absichtlich einen Musterkasten ohne Freigabemarke hervor. Die Vorrichtung nahm ihn trotzdem an und legte den unzulässigen Entwurf neben die freigegebene Walze. Der Fehler saß vor dem Torantrieb.",
        },
        {
          title: "Eine saubere Walze ist noch kein guter Rat",
          text: "Du schiedst den fremden Musterkasten aus. Severin legte dir zwei Aufgaben hin: die Aufnahme ungeprüfter Arbeit zuverlässig zu sperren oder Amandus' wirkliche Antworten unter widersprüchlichen Pegeln zu beurteilen. Die starre Probeschablone konnte nur die Vorrichtung prüfen; sie konnte kein Urteil über den Rat des Automaten fällen.",
        },
      ],
      title: "Welche Lücke schließt du vor der Freigabe?",
      text: "Adas Schloss sicherte das wirkliche Tor. Innerhalb des Arbeitsgangs fehlten jedoch eine verlässliche Zurückweisung und ein eigener Maßstab für die selbst erdachten Antworten. Du wähltest den zuerst nötigen Nachweis.",
      options: [
        {
          goal: goal(
            "deterministic-agent-verification-gates",
            "blocking-gates",
          ),
          action:
            "Ungeprüfte Walzen an einer unabwendbaren Prüfsperre zurückhalten",
          consequence:
            "Jede Walze muss dieselben festen Proben bestehen. Du reichst absichtlich eine mangelhafte ein und prüfst, dass weder Eile noch ein Begleitschreiben die Sperre übergehen.",
          target: "barrier-end",
        },
        {
          goal: goal(
            "deterministic-agent-verification-gates",
            "eval-complement",
          ),
          action: "Neben den festen Proben Amandus' wirkliche Urteile bewerten",
          consequence:
            "Du verwendest widersprüchliche und unvollständige Pegelbriefe, prüfst Antworten und Rückfragen nach vorher bestimmten Maßstäben und hältst verbleibende Zweifel von den bestandenen Gestängeproben getrennt.",
          target: "judgment-end",
        },
      ],
    },
    {
      id: "routine",
      events: [
        {
          title: "Der dritte Streifen fehlt",
          text: "Amandus sammelte die Sichtmeldungen zuverlässig. Als eine neue Walze eingesetzt wurde, unterblieb jedoch die gewöhnliche Probe: Kein Wächter hatte den Wechsel bemerkt. Ada fing den Fehler am Freigabefach auf. Unter euch glitt die Kornbarke endlich aus dem Tor; das Hafenbecken lag leer und wartete auf das Schließen.",
        },
        {
          title: "Grün trotz fehlender Probe",
          text: "Über dem Lesepult brannte eine grüne Lampe. Sie bezeichnete nur, dass Dampf anlag; der jüngste Wächter hielt sie für die Prüfbestätigung. Du nahmst die Haube ab. Ein übergangener Anlass und eine missverständliche Anzeige hatten einander begünstigt. Vor der letzten Welle musste einer dieser Fehler gezielt weichen.",
        },
      ],
      title: "Was verhindert das nächste Übersehen?",
      text: "Die Rettungsfolge blieb klein und beaufsichtigt. Du konntest das Einsetzen einer Walze stets mit einer Probe verbinden oder die Zustände des Pults so unterscheidbar machen, dass kein Wächter Dampf mit Freigabe verwechselte.",
      options: [
        {
          goal: goal("deterministic-agent-verification-gates", "event-hooks"),
          action:
            "Beim Einsetzen jeder Walze die vorgeschriebene Probe auslösen",
          consequence:
            "Amandus versieht die Fassung mit einem festen Auslöser. Du prüfst, wann er anspricht und wie er Fehler meldet; die wirksame Sperre bleibt vom bloßen Auslösen der Probe getrennt.",
          target: "bell-end",
        },
        {
          goal: goal("ui-design-system-workflow", "component-states"),
          action:
            "Dampf, Prüfung, Zweifel und Freigabe am Pult deutlich scheiden",
          consequence:
            "Ada erprobt die beschrifteten Anzeigen bei ruhigem Gang, fehlendem Befund und Störung. Amandus verwendet dieselben Zeichen an jedem Fach; Farbe allein trägt die Meldung nicht.",
          target: "lamps-end",
        },
      ],
    },
    {
      id: "states",
      events: [
        {
          title: "Ein fremder Name im Lesewerk",
          text: "Der ausdrückliche Gang von Warten zu Freigabe hielt das Echo auf. Bei der letzten Probe zog Amandus jedoch den Meldestreifen eines anderen Hafenbeckens heran. Das richtige Schriftbild hatte ihn getäuscht. Ada sah die fremde Beckenmarke und brach ab, bevor daraus ein erlaubter Übergang werden konnte.",
        },
        {
          title: "Die Tafel trägt einen zweiten Hebel",
          text: "Auf dem Streifen stand außerdem eine Folge sonderbarer Steuerzeichen. Als der Schreiber sie auf die Meldetafel übertrug, zuckte deren Löschhebel. Du trenntest Schreibwerk und Stellwerk. Noch bevor die großen Torflügel bewegt wurden, verlangten Herkunft, Zugriffsgrenze und unschädliche Darstellung ihren eigenen Nachweis.",
        },
      ],
      title: "Welche Gefahr verfolgst du bis zu ihrer Grenze?",
      text: "Die Barke war draußen; Ada hielt das Tor. Für den eingeschränkten Betrieb wähltest du, ob zuerst die Gefahrenordnung, der tatsächliche Zugang zu Meldungen oder die bloße Wiedergabe fremder Schrift untersucht werden sollte.",
      options: [
        {
          goal: goal("web-security-baseline", "risk-baselines"),
          action:
            "Die beobachteten Gefahren zu bestimmten Schutzanforderungen ordnen",
          consequence:
            "Du benennst fremde Befehle, fremde Beckenmeldungen und täuschende Ausgaben getrennt. Für jede Gefahr hältst du Grenze und erforderliche Probe fest; ein allgemeines Gütesiegel ersetzt das nicht.",
          target: "risks-end",
        },
        {
          goal: goal("web-security-baseline", "security-controls"),
          action: "Den fremden Meldestreifen bereits vor dem Lesewerk abweisen",
          consequence:
            "Du prüfst erlaubte und verbotene Beckenmarken unmittelbar am Ausgabeverschluss des Archivs. Eine verborgene Taste am Lesepult wäre kein Schutz vor dem direkten Griff nach der fremden Meldung.",
          target: "lock-end",
        },
        {
          goal: goal("web-xss-and-safe-dom", "safe-output"),
          action:
            "Fremde Zeichen ausschließlich als Schrift auf der Tafel wiedergeben",
          consequence:
            "Amandus trennt den Schriftabdruck von den Befehlsnocken der Anzeige. Du legst die schädliche Zeichenfolge erneut ein und prüfst, dass sie lesbar erscheint, ohne einen Hebel zu bewegen.",
          target: "script-end",
        },
      ],
    },
  ],
  [
    {
      id: "iron-end",
      title: "Der Anschlag hält",
      paragraphs: [
        "Der absichtlich falsche Befehl brach sich am neuen Anschlag; ohne ihn hatte die Gegenprobe versagt. Du stelltest ihn wieder her. Ada schloss das freie Tor unter Aufsicht. Hinter dem Eisen blieb Grauhafens Kornkai trocken. Bei deiner Rückkehr in die Werkstatt legte Severin den alten gebrochenen Zahn neben den bestandenen Prüfstreifen: ein Maß für das, was deine Siegel nun wert waren.",
      ],
    },
    {
      id: "seal-end",
      title: "Das Siegel gehört dir",
      paragraphs: [
        "Du fandest in Amandus' Änderung eine zusätzliche Nocke für ein zweites Tor und ließest sie entfernen. Erst der begrenzte, verstandene Stand bestand eure ganze Abnahme. Die Barke entkam, Ada schloss die Sturmflutschleuse, und der Kornkai blieb geschützt. Zurück in der Werkstatt hingst du deinen Hut an den Nagel; den Freigabestempel legtest du vor dich, nicht in Amandus' Brustkasten.",
      ],
    },
    {
      id: "barrier-end",
      title: "Die mangelhafte Walze kommt nicht hindurch",
      paragraphs: [
        "Die absichtlich verstümmelte Walze blieb im Prüffach liegen, obwohl Amandus eine tadellos höfliche Freigabe dazu schrieb. Erst das bestandene Stück erreichte Ada. Sie ließ die Kornbarke passieren und schloss danach das Tor. Auf dem Heimweg zur Werkstatt trugst du das verworfene Stück selbst. Grauhafens Mehlvorrat lag hinter den trockenen Mauern; ein schmeichelnder Satz hatte keinen Kraftschluss erhalten.",
      ],
    },
    {
      id: "judgment-end",
      title: "Eine offene Frage rettet den Kai",
      paragraphs: [
        "Unter den wirklichen Antworten fandest du einen Rat, der den unbekannten Wind als günstigen Wind behandelte. Du beschränktest den Einsatz auf die belegten Fälle und ließest Ada den Rest übernehmen. Die Torfahrt gelang unter ihrer Aufsicht. In der Werkstatt trocknete dein Musterkasten neben dem Ofen. Der Kai blieb verschont, und in deinem Buch stand neben den bestandenen Proben auch der Fall, dem Amandus noch nicht gewachsen war.",
      ],
    },
    {
      id: "bell-end",
      title: "Beim Einsetzen läutet es",
      paragraphs: [
        "Beim letzten Walzenwechsel schlug die kleine Prüfglocke von selbst an. Du versuchtest auch den fehlerhaften Einsatz; die Meldung kam, und die Sperre ließ ihn nicht durch. Ada gab die geprüfte Fahrt frei und schloss hinter der Barke das Tor. Du kehrtest mit dem Klang der Glocke im Ohr zur Werkstatt zurück. Am Kornkai konnte die Nachtwache nun keinen unbemerkten Walzenwechsel mehr übernehmen.",
      ],
    },
    {
      id: "lamps-end",
      title: "Ada liest das Pult im Sturm",
      paragraphs: [
        "Im Sprühregen deckte Ada nacheinander jede Lampe ab und erkannte den Zustand noch an Beschriftung und Stellung. Beim fehlenden Sichtbefund blieb „Warten“ stehen. Erst danach führte sie die freie Torfahrt aus. In der Werkstatt reinigtest du den Schlamm von den Musterplättchen. Grauhafens Kornkai lag geschützt, und die nächste Wache brauchte keinen Dolmetscher für ein grünes Licht.",
      ],
    },
    {
      id: "risks-end",
      title: "Drei Gefahren, drei offene Zeilen",
      paragraphs: [
        "Deine Gefahrenordnung ließ keinen der fremden Streifen verschwinden. Bis die fehlenden Schutzproben erbracht waren, blieb Amandus vom fraglichen Lesewerk getrennt; Ada schloss das freie Tor von Hand. Der Kornkai blieb trocken. Du kehrtest in die Werkstatt zurück und legtest die drei bezeichneten Aufgaben auf Severins Pult. Die Stadt hatte eine sichere Nachtwache gewonnen, ohne einen ungeprüften Automaten zum Herrn des Hafens zu machen.",
      ],
    },
    {
      id: "lock-end",
      title: "Der Verschluss kennt das Becken",
      paragraphs: [
        "Der verbotene Streifen blieb bereits im Ausgabeschrank zurück; Adas eigene Meldung gelangte weiterhin zum Lesewerk. Du wiederholtest beide Fälle vor ihren Augen. Die freigegebene Torfahrt schützte den Kornkai vor der Abendflut. Bei deiner Rückkehr zur Werkstatt nahm Severin die fremde Beckenmarke entgegen. Ein richtiger Name hatte sich als unzureichender Schlüssel erwiesen.",
      ],
    },
    {
      id: "script-end",
      title: "Die Schrift bleibt Schrift",
      paragraphs: [
        "Die sonderbaren Zeichen standen vollständig auf der Tafel. Kein Löschhebel zuckte; du prüftest auch eine gewöhnliche Meldung. Das fremde Lesewerk blieb im Übrigen gesperrt, und Ada führte nur die beaufsichtigte Torfahrt aus. Du kehrtest mit dem unschädlichen Abdruck in die Werkstatt zurück. Am geschützten Kornkai las die Wache nun Meldungen, deren Buchstaben keine heimliche Hand mehr am Pult hatten.",
      ],
    },
  ],
);

const pumpwork = chapterArc(
  "steampunk-pumpwork",
  [
    {
      title: "Unter dem stillen Schwungrad",
      text: "Im Pumpwerk stand das Schwungrad mitten im Hub. Von unten drang schwarzes Wasser gegen die Bohlen. Ada kniete am Hubzähler; Severin führte dich zwischen die heißen Lager. Amandus hatte eine Ersatzwalze gefertigt, aber der letzte Befehl war ohne Quittung geblieben. Sein Schreibstift verlangte einen zweiten Hub. Du zogst die Zuführung ab.",
    },
    {
      title: "Der Hub hat stattgefunden",
      text: "Ada fand die frische Wassermarke im Sammelbecken. Die Pumpe hatte gearbeitet; nur der Quittungsdraht war gerissen. Ein zweiter Befehl hätte denselben Arbeitsgang noch einmal ausgelöst. Severin hielt den blanken Draht hoch. „Sehen Sie erst nach, was geschehen ist.“ Unter der Stadt stieg das Wasser weiter, während ihr den bestätigten Hub kennzeichnetet.",
    },
  ],
  [
    {
      id: "silence",
      events: [
        {
          title: "Die Kerbe bleibt erhalten",
          text: "Du ließest Amandus den ausgeführten Hub und die fehlende Quittung getrennt aufzeichnen. Er schlug fünf weitere Versuche vor, dann zehn. Keiner würde den zerrissenen Draht heilen. Ada deckte das Antriebsfach zu. Im Schacht schwamm ein Holzschuh vorbei; ihr hattet Zeit für einen begrenzten Versuch, nicht für eine endlose Beschwörung.",
        },
        {
          title: "Ruß auf der falschen Walze",
          text: "Zwischen den Walzen fandest du einen Abdruck, der einen anderen Quittungsgang zeigte. Amandus hatte ihn aus einer früheren Probe übernommen. Ihr konntet zuerst die Zahl und Dauer seiner Wiederholungen bändigen oder den ursprünglichen Drahtbruch so nachstellen, dass dieser falsche Gang nicht wieder unbemerkt eingesetzt würde.",
        },
      ],
      title: "Womit gewinnst du einen verlässlichen neuen Versuch?",
      text: "Der bekannte Hub blieb gebucht; vor jeder Wiederholung war das Sammelbecken zu prüfen. Du entschiedest nun, ob der nächste Arbeitsbrief vor allem eine feste Endbedingung oder einen nachstellbaren Fehlerfall tragen sollte.",
      options: [
        {
          goal: goal("coding-harness-design", "bounded-loops"),
          action:
            "Versuchszahl, Frist und Übergabe nach ungewisser Wirkung begrenzen",
          consequence:
            "Nach einer unklaren Quittung hält Amandus an und verlangt eine Prüfung des wirklichen Hubes. Der Arbeitsbrief nennt die erlaubten Versuche und den Punkt, an dem Ada übernimmt.",
          target: "limited",
        },
        {
          goal: goal("bug-triage-and-pr-automation", "triage-and-regression"),
          action: "Den Drahtbruch mit einer ungewissen Quittung nachstellen",
          consequence:
            "Du trennst Ursache und Vermutung, hältst den kleinsten nachstellbaren Fall fest und verlangst eine Probe, die den unzulässigen zweiten Hub zunächst sichtbar macht.",
          target: "fracture",
        },
      ],
    },
    {
      id: "limited",
      events: [
        {
          title: "Amandus hält wirklich an",
          text: "Beim getrennten Probelauf blieb Amandus nach der ausbleibenden Quittung stehen. Er bewahrte die Kerbe für den begonnenen Hub und legte Ada den offenen Fall vor. Jetzt konnte eine andere Wache übernehmen. Doch der Nachtwächter fragte nach der Bedeutung der Kerbe; Amandus hatte ihm nur „Versuch beendet“ ausgedruckt.",
        },
        {
          title: "Ein älterer Regler liegt im Schrank",
          text: "Severin zog den Regler der Regenpumpe aus dem Ersatzteilschrank. Dessen Unterbrechungsgang war bereits erprobt. Du sahst zwei Wege: die Übergabe des ungeklärten Hubes so genau zu machen, dass die nächste Wache sicher fortsetzen konnte, oder den vorhandenen Regler auf seine tatsächliche Eignung für dieses Pumpwerk zu untersuchen.",
        },
      ],
      title: "Was trägt die Arbeit über die Unterbrechung?",
      text: "Die Grenze der Wiederholungen hielt. Der nächste Auftrag musste entweder den noch offenen Wissensstand weiterreichen oder bewährte Arbeit wiederverwenden, ohne deren fremde Voraussetzungen stillschweigend mitzuübernehmen.",
      options: [
        {
          goal: goal("agent-context-handoffs", "handoff"),
          action:
            "Bestätigten Hub, offene Quittung und nächste Prüfung zusammen übergeben",
          consequence:
            "Die neue Wache erhält Ziel, Belege und verbleibende Zweifel mit ihren Fundstellen. Ein abgebrochener Versuch erscheint weder als Erfolg noch als unerledigter Hub, den man blind wiederholt.",
          target: "relief",
        },
        {
          goal: goal("token-efficiency-tools", "code-reuse"),
          action:
            "Den erprobten Unterbrechungsgang des Regenreglers untersuchen",
          consequence:
            "Du lässt Amandus Anschlüsse und Annahmen des vorhandenen Stücks vergleichen. Nur der passende Teil wird übernommen; ein neuer Name allein macht daraus keine neue Erfindung.",
          target: "regulator",
        },
      ],
    },
    {
      id: "fracture",
      events: [
        {
          title: "Rot unter der Glashaube",
          text: "Die nachgestellte Unterbrechung zeigte den zweiten Hub als Fehler. Erst danach durfte Amandus seine Walze berichtigen. Mit dem abgezogenen Draht hielt das Werk nun an. Beim Wiedereinsetzen klemmte jedoch die Zustandsanzeige. Ada legte den fehlerhaften Abdruck neben die bestandene Probe; ihr hattet zwei verschiedene Aufgaben gefunden.",
        },
        {
          title: "Zwei freie Schraubstöcke",
          text: "Neben dem Werk standen zwei kleine Automatengehilfen. Amandus konnte ihnen getrennte Aufträge zuführen; beide griffen bisher nach derselben Zeichenplatte. Severin blieb vor dem zweiten Schraubstock stehen. „Zwei Hände sparen nur Zeit, wenn sie nicht dieselbe Schraube drehen.“ Zuerst brauchtest du getrennte Aufträge oder eine sauberere Teilung der Vorrichtung.",
        },
      ],
      title: "Wie schneidest du die zwei Aufgaben auseinander?",
      text: "Der Quittungsfehler hatte einen festen Prüffall erhalten. Für die stockende Anzeige und den Steuerungsgang gabst du nun entweder beschränkte Nebenaufträge aus oder ließest die vermischten Zuständigkeiten der bestehenden Teile entwirren.",
      options: [
        {
          goal: goal("parallel-agent-task-boundaries", "delegation-contract"),
          action:
            "Jedem Gehilfen Ziel, Gegenstand und Rückgabe seines Auftrags nennen",
          consequence:
            "Ein Gehilfe untersucht nur die Anzeige, der andere nur den Quittungsgang. Beide kennen ihre Grenze, die erforderlichen Belege und den Anlass, bei dem sie zu dir zurückkehren müssen.",
          target: "assistants",
        },
        {
          goal: goal(
            "domain-language-and-complexity",
            "simple-responsibilities",
          ),
          action:
            "Hubzählung, Quittung und Anzeige je einem passenden Werk zuordnen",
          consequence:
            "Amandus zeichnet nach deinem Auftrag die Verantwortung jedes Teils neu. Eine zweite, fast gleiche Hubzählung wird nicht in die Anzeige eingebaut; der vorhandene zuständige Zähler bleibt maßgeblich.",
          target: "movements",
        },
      ],
    },
    {
      id: "relief",
      events: [
        {
          title: "Die Nachtwache widerspricht",
          text: "Der Nachtwächter las eure Übergabe und zeigte auf einen zweiten Abdruck: Ein Gehilfe hatte denselben Quittungsgang inzwischen verändert. Beide glaubten, den Auftrag zu besitzen. Du zogst beide Walzen zurück. Unterdessen prüfte Ada das Sammelbecken und bestätigte erneut den einen ausgeführten Hub; nichts musste auf Verdacht wiederholt werden.",
        },
        {
          title: "Ein fremder Zahn im eigenen Muster",
          text: "Beim Vergleich lag neben deiner Berichtigung eine unbestellte Änderung des Überlaufmelders. Sie stammte aus dem anderen Auftrag. Der Nachtwächter wartete mit geöffnetem Wachbuch. Du konntest zuerst Besitz und Halt für beide Arbeiten klären oder nur die zusammengehörigen Teile deines geprüften Eingriffs zur Übernahme auswählen.",
        },
      ],
      title: "Wie wird die Übergabe wieder eindeutig?",
      text: "Die Belege zum Hub waren vollständig, aber zwei Bearbeiter und zwei Änderungsstücke liefen durcheinander. Für den letzten Versuch legtest du fest, welche dieser Grenzen zuerst wiederherzustellen war.",
      options: [
        {
          goal: goal("parallel-agent-task-boundaries", "ownership-and-stop"),
          action:
            "Den einen Besitzer je Werk und den verbindlichen Halt festlegen",
          consequence:
            "Der zweite Gehilfe stellt seine Arbeit an derselben Walze ein. Erst nach geprüfter Übergabe darf ein Nachfolger beginnen; ein ungeklärter Besitz führt zum Halt statt zu heimlicher Weiterarbeit.",
          target: "owner-end",
        },
        {
          goal: goal("focused-git-commits", "selective-staging"),
          action:
            "Nur die geprüfte Quittungsberichtigung zur Übernahme zusammenstellen",
          consequence:
            "Du vergleichst jedes Teilstück und schließt die fremde Überlaufänderung aus. Der Übernahmekasten enthält ausschließlich die zum Auftrag gehörige, gemeinsam geprüfte Berichtigung.",
          target: "selection-end",
        },
      ],
    },
    {
      id: "regulator",
      events: [
        {
          title: "Der alte Regler passt nur zur Hälfte",
          text: "Amandus übernahm den erprobten Unterbrechungsgang. Beim Vergleich entdecktest du eine zusätzliche Verbindung vom Lesewerk zum Hubzähler, die an der Regenpumpe erlaubt gewesen war. Hier hätte sie Adas bestätigte Zahl verändern können. Die Wiederverwendung sparte Arbeit, aber die fremde Grenze musste ausdrücklich weichen.",
        },
        {
          title: "Zwei Lieferungen liegen nebeneinander",
          text: "Amandus legte den getrennten Regler und eine neue Ziertafel in denselben Übernahmekasten. Die Tafel trug keinen Teil zur Unterbrechung bei. Severin hob sie heraus. Vor der entscheidenden Probe konntest du entweder die unerlaubte Verbindung durch eine wiederholbare Grenzprüfung fernhalten oder das kleinste zusammengehörige Änderungsstück abschließen.",
        },
      ],
      title: "Welcher Nachweis schützt die kleine Übernahme?",
      text: "Ada wartete am Hubzähler. Der passende Regler durfte in den Betrieb, sobald sein eigener Schutzgrund erfüllt war; die beiliegende Zierarbeit lieferte dafür keinen Beleg und erhielt keine stillschweigende Freigabe.",
      options: [
        {
          goal: goal("archunit-for-java-architecture", "architecture-tests"),
          action:
            "Die unerlaubte Verbindung zwischen Lese- und Zählwerk gezielt prüfen",
          consequence:
            "Du lässt die erlaubten Verbindungen als prüfbare Ordnung festhalten. Eine absichtlich eingelegte falsche Kupplung muss auffallen, auch wenn alle üblichen Pegelproben noch gelingen.",
          target: "boundary-end",
        },
        {
          goal: goal("focused-git-commits", "coherent-commit"),
          action:
            "Regler, zugehörige Proben und Begründung als eine Änderung abschließen",
          consequence:
            "Der kleine Übernahmesatz lässt sich zusammen prüfen und zurücknehmen. Die Ziertafel bleibt außerhalb; Titel und Begleitbrief beschreiben ausschließlich den Unterbrechungsgang.",
          target: "bundle-end",
        },
      ],
    },
    {
      id: "assistants",
      events: [
        {
          title: "Die Zeichenplatte ist zerkratzt",
          text: "Die Gehilfen kannten ihre Aufträge, hatten aber auf derselben Zeichenplatte gearbeitet. Der eine strich eine Linie fort, die der andere gerade als Messkante brauchte. Du hieltest beide an und sichertest ihre getrennten Entwürfe. Der Schaden bewies kein Versagen ihrer Aufgaben; ihr gemeinsamer Arbeitsplatz war ungeeignet.",
        },
        {
          title: "Severins Sanduhr läuft zweimal",
          text: "Nachdem die Blätter getrennt waren, schlug Amandus mehr Gehilfen vor. Severin stellte zwei gleiche Sanduhren auf. Ob zwei getrennte Arbeiten schneller und billiger fertig würden als eine geordnete Folge, war noch ungemessen. Die Pumpe ruhte; du brauchtest entweder wirklich getrennte Arbeitsflächen oder einen ehrlichen Vergleich des Aufwandes.",
        },
      ],
      title: "Wie prüfst du den Nutzen der zweiten Hand?",
      text: "Die Aufträge blieben unverändert und der wirkliche Hub bestätigt. Für den nächsten kleinen Versuch wähltest du eine Trennung der Arbeitsstände oder einen Vergleich, der außer Zeit auch Fehler und spätere Zusammenführung berücksichtigte.",
      options: [
        {
          goal: goal(
            "git-worktrees-for-isolated-changes",
            "isolated-checkouts",
          ),
          action:
            "Jedem Gehilfen eine eigene Zeichenplatte aus demselben geprüften Stand geben",
          consequence:
            "Ihre Platten, Walzen und Proben bleiben getrennt. Erst die geprüften Ergebnisse werden zusammengeführt; niemand radiert dafür am fremden Arbeitsstand.",
          target: "benches-end",
        },
        {
          goal: goal(
            "compare-parallel-and-serial-agent-work",
            "controlled-comparison",
          ),
          action: "Gleiche Aufträge nebeneinander und nacheinander messen",
          consequence:
            "Du vergleichst denselben Umfang samt Prüfung und Zusammenführung. Dauer, Ausschuss und Nacharbeit zählen mit; der Versuch liefert einen Befund für diese Arbeit, kein allgemeines Lob der Gehilfen.",
          target: "hourglass-end",
        },
      ],
    },
    {
      id: "movements",
      events: [
        {
          title: "Die Anzeige zählt nicht mehr selbst",
          text: "Die neue Zeichnung wies jeder Aufgabe ein eigenes Werk zu. Doch unter der Zeichenplatte fandest du eine feine Zusatzstange, die den Zähler vom Anzeigewerk aus verstellen konnte. Amandus hatte sie als bequeme Abkürzung gefertigt. Ada legte die Hand auf die bestätigte Eins. „Eine kleine Tür ist ebenfalls eine Tür.“",
        },
        {
          title: "Der Werkmeister kennt nur das fertige Bild",
          text: "Der Werkmeister wollte die ansehnliche Berichtigung sofort einsetzen. Er hatte weder die alte Probe noch die Zusatzstange gesehen. Du stelltest die Walze zurück ins Prüffach. Jetzt konntest du die innere Grenze gegen solche Abkürzungen schließen oder den Vorschlag mitsamt seinen Nachweisen in eine ausdrückliche Übernahme geben.",
        },
      ],
      title: "Wie schützt du die gefundene Zuständigkeit?",
      text: "Die Hubzählung sollte dem Zählwerk gehören. Vor der Inbetriebnahme brauchtest du entweder einen schmalen, durchgesetzten Zugang oder einen nachvollziehbaren Änderungsvorschlag, dessen Prüfung keine fertige Zeichnung ersetzen konnte.",
      options: [
        {
          goal: goal(
            "module-boundaries-and-public-interfaces",
            "encapsulation",
          ),
          action:
            "Das Zählwerk nur durch seinen bestimmten Anschluss erreichbar machen",
          consequence:
            "Amandus entfernt die verborgene Zusatzstange. Die Anzeige erhält nur den bestätigten Wert; sie kann weder dessen Entstehung auslesen noch ihn heimlich umstellen.",
          target: "coupling-end",
        },
        {
          goal: goal("bug-triage-and-pr-automation", "branch-review-pr"),
          action:
            "Die Berichtigung getrennt mit Fehlerbeleg und Prüfungen zur Übernahme vorlegen",
          consequence:
            "Der Werkmeister erhält den begrenzten Vorschlag samt rotem Ausgangsfall und bestandenen Proben. Die Übernahme bleibt eine ausdrückliche Entscheidung nach Durchsicht, kein selbsttätiger Schluss des Automaten.",
          target: "proposal-end",
        },
      ],
    },
  ],
  [
    {
      id: "owner-end",
      title: "Eine Hand am offenen Auftrag",
      paragraphs: [
        "Der zweite Gehilfe zog seinen unvollendeten Entwurf zurück. Der benannte Bearbeiter stellte die Quittung wieder her und bestand mit Ada die Unterbrechungsprobe. Erst nach Prüfung des Sammelbeckens begann ein neuer Hub. Als du zur Werkstatt zurückkehrtest, lief Wasser aus den Kellern der Gerbergasse zum Fluss. Severin nahm die Übergabe entgegen; der nächste Arbeitsgang hatte einen Besitzer und eine bekannte Grenze.",
      ],
    },
    {
      id: "selection-end",
      title: "Das fremde Stück bleibt auf der Bank",
      paragraphs: [
        "Du ließest die unbestellte Überlaufänderung auf der Bank und prüftest nur die zusammengehörige Quittungsberichtigung. Der unterbrochene Hub wurde erkannt, der nächste nach Adas Bestätigung ausgeführt. Zurück in der Werkstatt schlossest du den kleinen Übernahmekasten. Aus der Gerbergasse kam ein Bote mit trockenen Stiefeln: Die Kellerpumpe hatte wieder einen verlässlichen Gang.",
      ],
    },
    {
      id: "boundary-end",
      title: "Die falsche Kupplung fällt auf",
      paragraphs: [
        "Mit der unerlaubten Kupplung versagte eure Grenzprobe, ohne sie bestand sie. Du nahmst nur den getrennten Regler ab. Beim gerissenen Quittungsdraht blieb der bestätigte Hub erhalten; Ada konnte nach Sichtprüfung fortsetzen. Du kehrtest mit der ausgebauten Stange in die Werkstatt zurück. Unter der Gerbergasse sank das Wasser, und eine künftig bequeme Abkürzung würde nicht unbemerkt an Adas Zähler gelangen.",
      ],
    },
    {
      id: "bundle-end",
      title: "Ein kleiner Kasten fährt zurück",
      paragraphs: [
        "Regler, Unterbrechungsprobe und Begründung passten in denselben schmalen Kasten. Die Ziertafel blieb unangetastet. Ada prüfte den ausgeführten Hub, nahm die zusammengehörige Änderung ab und ließ die Pumpe weiterlaufen. Bei deiner Rückkehr zur Werkstatt konnte Severin den ganzen Eingriff aus einem einzigen Satz nachvollziehen. Die Gerbergasse blieb bewohnbar; für den Rückbau hätte niemand drei fremde Arbeiten entwirren müssen.",
      ],
    },
    {
      id: "benches-end",
      title: "Zwei Platten, ein geprüftes Werk",
      paragraphs: [
        "Die Gehilfen lieferten getrennte Platten. Du verglichst beide mit dem Ausgangsstand, führtest nur die geprüften Stücke zusammen und ließest Ada den Drahtbruch erneut versuchen. Kein zweiter Hub folgte ohne Sichtprüfung. Zurück in der Werkstatt stellte Amandus die Platten in zwei verschiedene Fächer. Die Gerbergasse wurde ausgepumpt, und keine gerettete Linie war auf Kosten eines fremden Entwurfs entstanden.",
      ],
    },
    {
      id: "hourglass-end",
      title: "Die langsamere Hand gewinnt",
      paragraphs: [
        "Nebeneinander sparten die Gehilfen einige Minuten und verloren sie bei der Zusammenführung doppelt. Du wähltest für diesen Eingriff die geordnete Folge. Ada bestand damit die Unterbrechungsprobe und gab nach Prüfung des Sammelbeckens den nächsten Hub frei. In der Werkstatt legtest du beide Sanduhren neben den Ausschuss. Die Gerbergasse blieb trocken; Grauhafen brauchte einen brauchbaren Befund, keine Armee glänzender Hände.",
      ],
    },
    {
      id: "coupling-end",
      title: "Die Eins gehört dem Zählwerk",
      paragraphs: [
        "Amandus konnte die bestätigte Eins nur noch am bestimmten Anschluss lesen. Der versuchte Zugriff aus dem Anzeigewerk wurde abgewiesen; der erlaubte Gang blieb erhalten. Ada prüfte das Sammelbecken und ließ die Pumpe fortsetzen. Du kehrtest mit dem versiegelten Anschlussplan zur Werkstatt zurück. Aus den Kellern der Gerbergasse strömte Wasser, während die Anzeige endlich nur anzeigte.",
      ],
    },
    {
      id: "proposal-end",
      title: "Der Werkmeister sieht die alte Wunde",
      paragraphs: [
        "Der Werkmeister las den Ausgangsfehler und verlangte die Unterbrechungsprobe vor seinen Augen. Danach genehmigte er nur die geprüfte Berichtigung. Ada bestätigte den wirklichen Hub, ehe ein neuer begann. Auf dem Rückweg zur Werkstatt hörtest du die Pumpenschläge durch das Pflaster. Die Gerbergasse wurde entlastet, und der angenommene Vorschlag trug außer seinem Glanz auch die Spur des Fehlers, den er geheilt hatte.",
      ],
    },
  ],
);

const archive = chapterArc(
  "steampunk-archive",
  [
    {
      title: "Wasser unter den Sternkarten",
      text: "Das Observatorium lag auf einem gemauerten Pfeiler. Wasser drang durch den unteren Umgang, und die Sternkarten hingen wie Segel im feuchten Wind. Ada führte dich zur Pegelkammer. Severin hielt die Tür, während Amandus einen Stapel geretteter Bände trug. Aus ihnen sollte er die Ankunft der Abendflut bestimmen; ohne Herkunftsmarken hätte sein schönster Fahrtenplan keinen Wert.",
    },
    {
      title: "Die zweite Null",
      text: "Amandus legte eine glatte Berechnung vor. Ada schlug den Band auf, aus dem er geschöpft hatte: Die alte Null lag eine Elle unter der neuen. Auf der Galerie knackte ein Balken. Die falsche Zeit hätte den südlichen Damm unbesetzt gelassen. Du zogst das Blatt zurück; zwischen nassem Papier und steigender Flut musstest du den Ursprung des Irrtums finden.",
    },
  ],
  [
    {
      id: "datum",
      events: [
        {
          title: "Die Tinte verläuft",
          text: "Auf dem Titelblatt fehlte die Jahreszahl. Ein späterer Eintrag nannte den Bau der neuen Pegeltreppe, doch seine Beziehung zur Berechnung war unklar. Amandus schlug vor, die fehlende Zahl zu ergänzen. Du schlossest sein Schreibfach. „Sie werden sie suchen, guter Freund.“ Ada zog den Band aus einer Lache und presste Löschpapier zwischen die Seiten.",
        },
        {
          title: "Zwei Treppen auf derselben Zeichnung",
          text: "Hinter dem Lesepult hing der Plan des alten Messwerks. Beide Pegeltreppen waren darauf eingezeichnet, aber nur eine mit dem Rechenwerk verbunden. Du konntest die Jahreszahlen und Originalbefunde erforschen oder zuerst zeichnen, wie Messstelle, Umrechnung und Flutzeit überhaupt zusammenhingen. Ein erratener Mittelwert hätte weder das Buch noch den Damm gerettet.",
        },
      ],
      title: "Wo suchst du den festen Grund?",
      text: "Die falsche Flutzeit war zurückgezogen. Vor dem nächsten Arbeitsbrief fehlten entweder belegte Tatsachen oder ein verständlicher Entwurf ihres Weges durch das alte Messwerk. Amandus durfte keine dieser Lücken mit guter Handschrift füllen.",
      options: [
        {
          goal: goal("research-plan-tasks", "research"),
          action:
            "Nullpunkt und Geltung an den ursprünglichen Messbüchern erforschen",
          consequence:
            "Du suchst datierte Befunde und trennst bestätigte Angaben von Vermutungen. Ein unleserlicher Rand bleibt eine offene Frage, bis ein weiterer Beleg ihn klärt.",
          target: "books",
        },
        {
          goal: goal("design-and-legacy-specification", "design-sketch"),
          action: "Den Weg von beiden Messstellen bis zur Flutzeit aufzeichnen",
          consequence:
            "Du zeichnest Quellen, Umrechnung und Ausgabe mit ihren Grenzen. Ada spielt den alten und den neuen Nullpunkt durch; unbekannte Verbindungen werden als solche kenntlich.",
          target: "map",
        },
      ],
    },
    {
      id: "books",
      events: [
        {
          title: "Das datierte Blatt liegt oben",
          text: "In einem höher gelegenen Schrank fand Ada das versiegelte Blatt zur neuen Pegeltreppe. Es bestätigte die veränderte Null. Der zugehörige Band stand jedoch im alten Register unter einem anderen Namen. Amandus fand ihn nur, weil du ihm die richtige Seite vorlegtest; die nächste Wache würde wieder vor demselben verschlossenen Weg stehen.",
        },
        {
          title: "„Höhe“ hat zwei Bedeutungen",
          text: "Auf dem Pegelblatt bezeichnete „Höhe“ den Abstand über der neuen Null. Im Fahrtenbuch meinte derselbe Ausdruck die Tiefe unter der alten Brüstung. Amandus setzte beide Zahlen nebeneinander. Du konntest zuerst einen auffindbaren Weg durch die geretteten Schriften schaffen oder die zwei Bedeutungen so scheiden, dass kein neuer Auftrag sie vertauschte.",
        },
      ],
      title: "Welcher Irrtum soll nicht wiederkehren?",
      text: "Der ursprüngliche Befund war gesichert. Noch half er dem Automaten nur unter deiner unmittelbaren Hand. Für die kommende Wache wähltest du einen verlässlichen Einstieg in die Schriften oder gemeinsame Namen für die verschiedenen Messgrößen.",
      options: [
        {
          goal: goal(
            "project-documentation-and-checklists",
            "linked-knowledge",
          ),
          action:
            "Messanleitung, Zahlenverzeichnis und Erklärung von einem Einstieg erschließen",
          consequence:
            "Du ordnest die Schriften nach ihrem Zweck und versiehst den Einstieg mit genauen Band- und Seitenverweisen. Die Wache findet ihre Handgriffe, Amandus die zugehörigen Zahlen und deren Erklärung.",
          target: "shelves",
        },
        {
          goal: goal("domain-language-and-complexity", "domain-language"),
          action:
            "Pegelstand und Abstand zur Brüstung mit eigenen Namen versehen",
          consequence:
            "Ada prüft die Bezeichnungen an beiden Messstellen. Dieselben Wörter stehen danach in Arbeitsbrief, Zahlenverzeichnis und Gegenprobe; die unterschiedlichen Größen werden nicht länger durch denselben Namen verdeckt.",
          target: "terms",
        },
      ],
    },
    {
      id: "map",
      events: [
        {
          title: "Ein Strich endet in der Wand",
          text: "Eure Zeichnung zeigte die zwei Messstellen und das Rechenwerk. Eine Leitung verschwand jedoch hinter dem Schrank und erschien am falschen Stockwerk wieder. Im alten Bauverzeichnis war sie verzeichnet, im jüngeren Nachtrag fehlte sie. Severin klopfte an den Putz. Der verständliche Entwurf hatte eine wirkliche Lücke sichtbar gemacht.",
        },
        {
          title: "Die Ordnung stammt aus einem trockenen Jahr",
          text: "Ada fand eine Vorschrift zum Umbau. Ob sie auch für den späteren Anbau galt, war aus dem Titel nicht zu erkennen. Du konntest mit dem Verbindungsriss die betroffenen Werke eingrenzen oder Herkunft und Geltung der Vorschrift untersuchen. Beides betraf denselben Irrtum, aber nicht dieselbe offene Frage.",
        },
      ],
      title: "Welche Spur verfolgst du weiter?",
      text: "Der Weg zum südlichen Damm durfte erst aus einem geklärten Messwerk berechnet werden. Du wähltest zwischen dem Verfolgen tatsächlicher Verbindungen und dem Prüfen einer behaupteten Vorschrift, deren Reichweite bislang niemand belegt hatte.",
      options: [
        {
          goal: goal("codegraphs-for-large-repos", "codegraph"),
          action: "Die verbundenen Werke im Verbindungsriss eingrenzen",
          consequence:
            "Du verfolgst Zugänge, abhängige Werke und mögliche Wirkungen der Änderung. Der Riss nennt dir Stellen zum Nachsehen; seine Linien allein beweisen nicht, was hinter dem Putz wirklich geschieht.",
          target: "paths",
        },
        {
          goal: goal("standards-and-constraint-rationale", "applicable-rules"),
          action: "Herkunft, Zweck und Geltung der Umbauvorschrift belegen",
          consequence:
            "Du prüfst Erlass und Nachträge. Eine Pflicht wird nur für die belegten Teile übernommen; Zweck, Geltungsbereich und noch ungeklärte Ausnahme stehen neben ihrem Wortlaut.",
          target: "ordinance",
        },
      ],
    },
    {
      id: "shelves",
      events: [
        {
          title: "Der Eingang schwimmt davon",
          text: "Die Wache fand die Messanleitung über euren neuen Einstieg. Dann löste sich eine Kiste vom Boden und riss das lose Verzeichnis mit. Ihr bargt die Blätter, doch Herkunft und Zugehörigkeit zweier Abschriften waren getrennt. Amandus legte sie in dieselbe Mappe. Ada hielt die Hand dazwischen, ehe der alte Nullpunkt wieder zur Gegenwart wurde.",
        },
        {
          title: "Eine Änderung wird größer als der Fluss",
          text: "Amandus wollte sämtliche Register neu anlegen. Du blicktest durch das Fenster zum bedrohten Damm und beschränktest den Auftrag auf die beiden Pegelblätter. Entweder mussten Text, Herkunft und Fassung beim Transport verbunden bleiben, oder die kleine Registeränderung brauchte einen überprüfbaren Weg vom Bedarf bis zum fertigen Stück.",
        },
      ],
      title: "Was hält die gerettete Schrift zusammen?",
      text: "Das nasse Verzeichnis war wieder lesbar. Für den letzten Versuch wähltest du eine geordnete, mitreisende Wissensmappe oder ein Verfahren, das die begrenzte Registeränderung samt Grenzfällen bis zur Prüfung führte.",
      options: [
        {
          goal: goal("open-knowledge-format", "knowledge-bundle"),
          action:
            "Texte, Herkunft und Fassung in einer beschrifteten Wissensmappe verbinden",
          consequence:
            "Du gibst jedem Blatt seine Kennung, Fundstelle und gültige Fassung mit. Nach dem Umsetzen verfolgst du den Zahlenfund bis zum Original zurück; bloßes Zusammenbinden genügt nicht.",
          target: "folio-end",
        },
        {
          goal: goal("spec-driven-development-openspec", "openspec"),
          action:
            "Die kleine Registeränderung durch Änderungsbrief, Aufgaben und Abnahme führen",
          consequence:
            "Du erprobst ein festes Verfahren am vertauschten Nullpunkt: beschriebene Änderung, begrenzte Aufgaben und geprüfter Abschluss bleiben verbunden. Der übrige Archivumbau erhält dadurch keinen Auftrag.",
          target: "change-end",
        },
      ],
    },
    {
      id: "terms",
      events: [
        {
          title: "Der alte Ausdruck kehrt zurück",
          text: "Ada konnte die neuen Namen an beiden Messstellen eindeutig anwenden. Amandus verwendete dennoch wieder „Höhe“ aus dem ältesten Gesprächsband. Du schlugst dessen Lesefach zu. Die richtige Benennung auf einem Blatt half wenig, solange entscheidende Belege fehlten oder längst verworfene Regeln ungerufen mitlasen.",
        },
        {
          title: "Das ganze Archiv ist zu schwer",
          text: "Ein Gehilfe türmte weitere Bände auf Amandus' Karren. Der rechte Vorderreifen sank durch eine morsche Bohle. Ihr rettetet die Bücher auf den trockenen Absatz. Für die nächste Rechnung konntest du wenige maßgebliche Stellen auswählen oder den kurzen Werkstatteinstieg mit genauen Leseanlässen für die längeren Regeln ausstatten.",
        },
      ],
      title: "Was darf zum nächsten Auftrag mitreisen?",
      text: "Die verschiedenen Größen hatten ihre Namen erhalten. Nun bestimmte die Auswahl der Schriften, ob Amandus diese Klärung auch tatsächlich verwendete. Unbekannte oder veraltete Stellen sollten erreichbar bleiben, aber nicht jeden Arbeitsbrief belasten.",
      options: [
        {
          goal: goal("context-selection-and-reset", "focused-context"),
          action:
            "Messdefinition, ursprünglichen Irrtum und Gegenprobe gezielt vorlegen",
          consequence:
            "Du wählst die entscheidenden Ausschnitte mit ihren Fundstellen. Amandus kann die Originale bei Bedarf anfordern; der schwere Rest des Archivs bleibt auf dem trockenen Absatz.",
          target: "extracts-end",
        },
        {
          goal: goal("agents-md", "linked-rules"),
          action:
            "Den kurzen Arbeitsanfang mit gezielten Verweisen auf Sonderregeln versehen",
          consequence:
            "Der Einstieg sagt, wann Messdefinition, alte Umrechnung oder Archivordnung zu lesen sind. Lange Regeln bleiben an ihrem eigenen Ort und erreichen Amandus beim passenden Anlass.",
          target: "index-end",
        },
      ],
    },
    {
      id: "paths",
      events: [
        {
          title: "Der Riss irrt am Treppenabsatz",
          text: "Der Verbindungsriss führte dich zu einem stillgelegten Zugdraht. Ada hob eine Diele und fand die spätere Umleitung. Der Riss hatte den Suchraum verkleinert, aber den Umbau nicht gekannt. Amandus zitierte noch seine erste Linienfolge, als wäre die gerade freigelegte Leitung nur eine störende Ausnahme.",
        },
        {
          title: "Ein Irrtum trägt das nächste Blatt",
          text: "Du legtest Bauverzeichnis, freigelegten Draht und ursprüngliche Zeichnung nebeneinander. Der Befund war klarer geworden; der alte Gesprächsband trug die falsche Verbindung jedoch weiter. Für die entscheidende Rechnung konntest du verschiedene Zugänge gemeinsam prüfen oder nach geklärter Übergabe mit einem frischen Arbeitsbrief beginnen.",
        },
      ],
      title: "Wie entkommst du der falschen Linie?",
      text: "Die Umleitung war sichtbar und der südliche Damm wartete auf die richtige Zeit. Dein nächster Auftrag musste den gefundenen Befund sichern, ohne aus einer Übersicht oder aus Amandus' Beharrlichkeit einen Beweis zu machen.",
      options: [
        {
          goal: goal("codegraphs-for-large-repos", "complementary-access"),
          action:
            "Verbindungsriss, Wortsuche und unmittelbare Prüfung zusammenführen",
          consequence:
            "Du suchst nach der Umbaukennzeichnung im Verzeichnis, liest die zugehörige Stelle und prüfst die freigelegte Leitung. Jeder Zugang beantwortet seine eigene Frage; erst ihre Belege tragen die Änderung.",
          target: "three-ways-end",
        },
        {
          goal: goal("context-selection-and-reset", "context-reset"),
          action:
            "Den Widerspruch klären und mit gesicherter Übergabe neu beginnen",
          consequence:
            "Du beendest den belasteten Gesprächsgang. Der neue Arbeitsbrief nennt Ziel, bestätigte Umleitung und ursprünglichen Fehler; die verworfene Verbindung wird ausdrücklich ausgeschlossen.",
          target: "new-letter-end",
        },
      ],
    },
    {
      id: "ordinance",
      events: [
        {
          title: "Der Nachtrag ist unterzeichnet",
          text: "Im versiegelten Nachtrag fandest du die Geltung für den Anbau und den Grund der neuen Null. Amandus erhielt eine beglaubigte Abschrift. Bei der ersten Berichtigung begann er jedoch im Kasten des alten Messwerks zu arbeiten. Ada stoppte ihn. Er kannte die Vorschrift, aber weder den richtigen Arbeitsort noch den Anfang des Auftrags.",
        },
        {
          title: "Drei Blätter sagen Verschiedenes",
          text: "Auf der Aufgabenliste stand noch die alte Null; die beglaubigte Vorschrift verlangte die neue. Daneben lag ein ungeordneter Haufen weiterer Umbauwünsche. Du wiesest ihn zurück. Vor dem letzten Versuch fehlten ein kurzer Arbeitsanfang, die Übereinstimmung der vorhandenen Stücke oder ein ausführbarer Plan für die bereits geklärte kleine Änderung.",
        },
      ],
      title: "Wie wird aus der geltenden Regel richtige Arbeit?",
      text: "Die Herkunft der Vorschrift war belegt. Amandus sollte nun genau diesen Umbau ausführen, weder am falschen Werk noch nach einem widersprüchlichen Aufgabenblatt. Du wähltest die zuerst nötige Ordnung für seinen gesiegelten Auftrag.",
      options: [
        {
          goal: goal("agents-md", "project-instructions"),
          action:
            "Arbeitsort, Prüfhandlungen und Schriften in einem kurzen Einstieg nennen",
          consequence:
            "Amandus beginnt die kleine Änderung anhand dieses Einstiegs. Du prüfst, ob er das richtige Werk, die geltenden Befehle und die benötigten Belege ohne erratene Schritte findet.",
          target: "instructions-end",
        },
        {
          goal: goal("spec-driven-development-openspec", "spec-code-alignment"),
          action:
            "Vorschrift, Aufgabenblatt und gefertigte Walze am Nullpunkt vergleichen",
          consequence:
            "Du verfolgst denselben Grenzfall durch alle drei Stücke, klärst den Widerspruch und prüfst die tatsächliche Wirkung. Ein bereinigtes Aufgabenblatt allein gilt nicht als berichtigte Walze.",
          target: "alignment-end",
        },
        {
          goal: goal("research-plan-tasks", "plan-and-tasks"),
          action:
            "Den belegten Umbau in kleine Aufgaben mit eigenen Nachweisen zerlegen",
          consequence:
            "Messstelle, Umrechnung und Zeitangabe erhalten eine prüfbare Reihenfolge. Jede Aufgabe endet an einem sichtbaren Ergebnis; ungeklärte Wünsche aus dem Haufen bleiben außerhalb.",
          target: "tasks-end",
        },
      ],
    },
  ],
  [
    {
      id: "folio-end",
      title: "Die Fundstelle reist mit",
      paragraphs: [
        "Nach dem Umsetzen der Wissensmappe fand Ada die neue Null bis zum versiegelten Original zurück. Amandus berechnete aus genau dieser Fassung die Ankunft der Flut; du prüftest den alten Nullpunkt als Gegenfall. Die Dammwache kam rechtzeitig. In der Werkstatt legtest du die trocknende Mappe auf Severins Tisch. Aus geretteten Seiten war Wissen geworden, das unterwegs seine Herkunft nicht mehr verlor.",
      ],
    },
    {
      id: "change-end",
      title: "Zwei Pegelblätter reichen",
      paragraphs: [
        "Die kleine Registeränderung durchlief euren Änderungsbrief und die dazugehörigen Aufgaben. Die Probe mit beiden Nullpunkten bestand; erst danach nahm Ada die neue Zeitangabe an. Die Dammwache erreichte ihre Stellung vor der Flut. Zurück in der Werkstatt schlossest du die erledigte Mappe. Der große Archivumbau wartete weiterhin auf einen eigenen Auftrag, doch Grauhafen hatte die beiden heute notwendigen Blätter wieder.",
      ],
    },
    {
      id: "extracts-end",
      title: "Drei Stellen auf dem Lesepult",
      paragraphs: [
        "Mit Definition, Fehler und Gegenprobe auf seinem Pult gab Amandus beide Messgrößen richtig wieder. Du verglichst die Flutzeit mit Adas Beobachtung; die Warnung erreichte den südlichen Damm vor dem Wasser. In der Werkstatt ludest du nur drei trocknende Auszüge ab. Die übrigen Bände lagen sicher im Observatorium. Ihr hattet die nötige Wahrheit gefunden, ohne ein ganzes Archiv auf morschen Bohlen mitzuschleppen.",
      ],
    },
    {
      id: "index-end",
      title: "Die richtige Seite öffnet sich",
      paragraphs: [
        "Beim Auftrag zur Umrechnung zog Amandus nun die benannte Sonderregel heran. Bei einem bloßen Abschreiben blieb sie geschlossen. Ada prüfte beide Fälle, ehe sie die Flutzeit zur Dammwache sandte. Du kehrtest mit dem kurzen Einstieg zur Werkstatt zurück. Severin fand den langen Nachtrag über einen einzigen Verweis; draußen waren die Sandsäcke vor dem ersten Überschlag gesetzt.",
      ],
    },
    {
      id: "three-ways-end",
      title: "Hinter dem Putz liegt der Beweis",
      paragraphs: [
        "Der Riss führte zum Abschnitt, die Wortsuche zum Nachtrag und Adas freigelegte Leitung zur wirklichen Verbindung. Erst zusammen trugen sie die Berichtigung. Du prüftest die daraus gefertigte Walze an beiden Nullpunkten und sandtest die richtige Warnzeit. In der Werkstatt legtest du den verbesserten Riss neben den Fundbericht. Der südliche Damm hielt; keine schöne Linie hatte den Blick auf das wirkliche Werk ersetzt.",
      ],
    },
    {
      id: "new-letter-end",
      title: "Ein frischer Brief ohne die alte Linie",
      paragraphs: [
        "Amandus begann neu mit der bestätigten Umleitung und dem ausdrücklich verworfenen Altweg. Er fertigte eine Walze, deren Gegenprobe den früheren Irrtum zurückwies. Ada sandte die Flutwarnung an den südlichen Damm. Bei deiner Rückkehr zur Werkstatt blieb der alte Gesprächsband verschnürt. Die Wache hatte rechtzeitig begonnen, und ein beendeter Irrtum musste nicht länger jedes neue Blatt tragen.",
      ],
    },
    {
      id: "instructions-end",
      title: "Der Anfang führt ans richtige Werk",
      paragraphs: [
        "Amandus fand mit dem kurzen Einstieg das richtige Messwerk und führte die genannten Proben aus. Du prüftest seinen Weg sowie die neue und alte Null; Ada übernahm erst danach die Flutzeit. Zurück in der Werkstatt hingst du den Einstieg an das Lesepult. Ein Bote meldete die besetzte Dammkrone. Die gründlich belegte Vorschrift hatte endlich einen brauchbaren Anfang für die Arbeit gefunden.",
      ],
    },
    {
      id: "alignment-end",
      title: "Die drei Blätter stimmen überein",
      paragraphs: [
        "Der Vergleich entlarvte eine alte Nocke in Amandus' Walze. Du ließest ihn sie berichtigen und prüftest die Wirkung, ehe Ada den Warnstreifen übernahm. Vorschrift, Aufgaben und Werk verwendeten nun denselben Nullpunkt. In der Werkstatt legtest du die drei geprüften Stücke vor Severin. Am südlichen Damm stand die Wache bereits im Wind; aus übereinstimmenden Worten war eine rechtzeitige Warnung geworden.",
      ],
    },
    {
      id: "tasks-end",
      title: "Eine Aufgabe endet vor der nächsten",
      paragraphs: [
        "Zuerst wurde die Messstelle geprüft, dann die Umrechnung, zuletzt die Warnzeit. Ein falscher Nullpunkt hielt Amandus am jeweiligen Schritt auf. Ada nahm den vollständig geprüften Streifen an und ließ die Dammwache rufen. Bei deiner Rückkehr zur Werkstatt lagen drei erledigte Aufgaben vor dir. Grauhafen gewann rechtzeitig besetzte Sandsacklinien, während die fremden Umbauwünsche im ungeöffneten Bündel blieben.",
      ],
    },
  ],
);

export const steampunkFoundationArcs: readonly Chapter[][] = [
  gates,
  pumpwork,
  archive,
];
