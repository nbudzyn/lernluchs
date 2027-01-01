# Story-Backlog

Geplante Stories in Umsetzungsreihenfolge. Für Refinement, Aktivierung und
Umsetzung gilt der [Story-Ablauf](../changes/README.md#eine-backlog-story-vollständig-umsetzen).

## Steuerdateien bottom-up in inhaltlich zusammengehörige lokale Skills aufteilen
Steuerdateien (...md) bottom-up in inhaltlich zusammengehörige
lokale Skills aufteilen

Am Ende möchte ich alle Inhalte, die auch für ein anderes Projekt relevant sein könnten als separaten Skill vorliegen haben.
- Skills nur lokal im Projekt, sodass Folge-Agenten Änderungen dort weiter pflegen können.
- Die Skills sollten möglichst unabhängig sein, sodass man eine "beliebige" Auswahl in ein anderes (neues oder bestehendes) Projekt übernehmen kann.
- Die Skills sollten möglichst weitergegeben werden können - auf einen anderen Rechner, an einen anderen Entwickler.
- Ein Skill soll alles enthalten, was er braucht (Sub-Dateien).
  - Brauchen zwei potenzielle Skills dieselben Dateien (z.B. Skripte o.Ä.), dann besser bei einem einzelnen Skill belassen und nicht trennen. - Oder die benötigten Dateien auftrennen.
- Skills sollen projektunabhängig verwendbar sein.
- Wenn möglich Skills so schneiden, dass einige von ihnen technologie-unabhängig sind (z.B. auch für eine Java-Server-Anwendung oder für eine Angular- oder C#-Client-Server-Anwendung geeignet sind).

Skills auf Englisch benennen und auf Deutsch schreiben (knappe Formulierungen, Stichpunkte statt Fließtext).
- Skills standardmäßig benennen (Kleinbuchstaben, Minuszeichen)
- Wenn ein Skill technologieabhängig ist, dann Technologie im Skill-Namen nennen.

Skills dürfen keine Referenzen zu Lernluchs enthalten - diese Informationen bleiben als projektspezifische Steuerdateien in Lernluchs.

Vorher mit dem Entwickler abstimmen: Wie viele Skills werden sich in etwa ergeben?

Die Ergebnis-Qualität in diesem Projekt (Lernluchs) darf NICHT LEIDEN (das hat Vorrang).

## Ein einzelnes Praxisziel aus den Themendetails per Klick und Projektauswahl einem bestehenden Projekt hinzufügen - als vorgesehen oder *vorgesehen und umgesetzt*

Ein einzelnes Praxisziel aus den Themendetails per Klick und Projektauswahl einem bestehenden Projekt hinzufügen - als vorgesehen oder *vorgesehen und umgesetzt*

Ein Praxisziel kann auf diesem Weg auch entfernt werden (oder nur als vorgesehen, aber nicht als umgesetzt markiert werden).

So platzsparsam wie möglich, z.B. über den Link "und drei weitere" oder einen ähnlichen Link, falls das Praxisziel noch nirgendwo zugeordnet ist.

GUI-Entwürfe von einem Subagenten
erstellen lassen und vor der jeweiligen Umsetzung zeigen. Bedienfolgen auch
explorativ im isolierten lokalen Playwright-Browser auf Konsistenz prüfen.

## Code-Review
Ich möchte Fehler finden, damit der im Browser laufende Code stabil ist, keine Daten verloren gehen und sich das Verhalten durch Professionalität, Verlässlichkeit und Stabilität auszeichnet.

Ich möchte, dass du im gesamten im Browser laufenden eigenen Code für jede Kontrollstruktur (if, while, ganze Methode...)
- eine Hypothese bildest, was die Kontrollstruktur erreichen möchte (Nachbedingungen)
- und prüfst, ob dieses erwartete Ziel erreicht wird.

Wo es eine Abweichung gibt, bewerte, ob es sich
- um einen Bug handelt
- oder eine "schlummernde Bombe"
- oder nur ein überraschendes Verhalten.

Berücksichtige bei der Durchsicht auch HTML (intendierte Struktur und Ansicht), CSS (intendierte Funktion) etc., aber keine Build-Skripte und keine Tests.

Ändere keinen Code, führe keine Tests o.Ä. aus.

Gib eine übersichtliche Liste aus, priorisiert nach Fehlergrad und Änderungsrisiko.
- Jeweils mit klarem Änderungsvorschlag, sodass ein Folge-Agent diese Änderungen umsetzen könnte.
- Themen, die gemeinsam geändert werden sollten gemeinsam aufführen.
- Themen sortiert nach Vertikalen - kein Thema mehr als 2 Vertikalen, ggf. Abhängigkeiten nennen.

## Formulierung in _einfacher Sprache_
Sämtliche Texte (Fragen, Überschriften, Themenbeschreibungen, Abenteuer...) können alternativ in leichter Sprache beschrieben werden.
- "Einfache Sprache" nachschlagen!
  - Gern den Leser duzen, praxisnah, wenige Substantivierungen, sondern kraftvolle, praktische Verben und Beispiele. Klar sagen, WER etwas macht (die KI? "Du"? Beide Möglichkeiten nennen?)
  - Kein Satz soll ein Ding oder Abstraktum als Subjekt haben ("die KI" gilt hier nicht als _Ding_, "du" ist auf jeden Fall erlaubt).
  - Die einfache Sprache richtet sich nicht an Kinder oder nur an dumme Leute - sondern durch bildhafte und kraftvolle Sprache sollen die Inhalte leichter verständlich sein und sofort im Gedächtnis bleiben.
  - Wenn sich ein abstrakter Begriff schwer "einfach" umbenennen lässt, dann gern die verschiedenen Fälle als Beispiele der Reihe nach nennen.

In den redaktionellen Vorgaben speichern, wie wir "leichte Sprache" verstehen (für spätere Inhaltsergänzungen / Änderungen).

Dazu gibt es eine neue "globale" Einstellung in einem neuen "Einstellungen"-Reiter.
- Neue Vertikale für Einstellungen (Tab vor Impressum und Hilfe)
- Nutzung der bestehenden professionellen Design-Sprache
- Später sollen die Einstellungen jeweils bei "ihrer" Vertikale gespeichert werden (z.B. Themen-Einstellungen bei Themen). In diesem konkreten Fall ist es eine "globale" Einstellung - globale Einstellungen in Vertikale Einstellungen speichern.
 
Die einfache-Sprache-Einstellung kann jederzeit geändert werden. Inhaltlich ändert sich überhaupt nichts.
- Ich erwarte, dass die Texte dadurch länger werden. Die Oberfläche muss in Leichte Sprache nicht mehr superschön aussehen, soll aber funktionieren.
- Podcasts und die Quellen bleiben so unverändert.
- Alles, was in einfacher Sprache gelernt ist, gilt auch generell als gelernt. Die Sprache ist nur eine Anzeige.

Ggf. in eine geringe Anzahl von Stories aufteilen, um der 2-Vertikalen-Grenze zu genügen.

Gib mir vorher 5 alternative Stilproben zur Auswahl.

## Kreativitätstechnik Bisoziation

Wie kann Lernluchs aus seinem wachsenden, redaktionell geprüften Themenbestand
immer wieder neue, persönlich relevante Lernerlebnisse ermöglichen? Gesucht
sind eigenständige Anwendungselemente, die Leselust, Lernerfolg oder Motivation
über Monate fördern und mit wenig zusätzlicher Pflege auskommen.

### Ideen entwickeln und aussortieren

- Zehn Bisoziationspartner aus unterschiedlichen Lebensbereichen wählen, zu
  denen Menschen freiwillig zurückkehren. Je Partner den konkreten Grund für
  die wiederholte Nutzung benennen und mindestens zwei Übertragungen auf
  Lernluchs entwerfen. Zuerst Lösungen ohne LLM suchen.
- Nur tragfähige Ideen vorstellen. Die zwanzig Entwürfe sind keine Quote für
  die Ergebnisliste. Auch einen Partner vollständig verwerfen, wenn seine
  Ideen die Kriterien verfehlen. Die wichtigsten Ausschlussgründe bündeln.
- Eigenständige Erlebnisse in der Größenordnung von Themenliste, Lerncheck
  oder Architektur-Abenteuer suchen. Neue Testformate, Fragetypen und bloße
  Varianten vorhandener Bedienelemente ausschließen.
- Für kurze Pausen am Smartphone im Hochformat entwerfen. Der Kernablauf
  muss ohne Tastatureingaben und ohne präzise Ziehbewegungen funktionieren.

### Jede Idee auf ihren Nutzen prüfen

1. **Wiederkehr** – Was tue ich beim ersten und beim zwanzigsten Besuch?
   Was ändert sich durch meinen Lernstand, meine Arbeitssituation oder
   neue Themen? Wie bleibt die Funktion bei unverändertem Bestand nützlich?
2. **Lernwert** – Was kann ich danach im Entwickleralltag besser? An einem
   konkreten Beispiel zeigen, woran sich der Nutzen erkennen ließe. Warum
   lohnt sich Lernluchs gegenüber dem direkten Lesen oder einem KI-Chat?
3. **Belastbarkeit** – Welche geprüften Inhalte tragen die Idee? Welcher
   Nutzen bleibt nach einem Modellwechsel? Vermutetes Modellverhalten und
   einzelne Aufnahmen erlauben keine allgemeinen Schlüsse. Reines Beobachten
   weniger LLM-Läufe reicht als Lernziel nicht aus.
4. **Aufwand** – Entwicklung, laufenden Betrieb und redaktionelle Pflege
   getrennt grob einschätzen und begründen. Was bringt ein weiteres Thema
   automatisch, was muss eigens erstellt werden? Ideen aussortieren, deren
   Nutzen nach wenigen Durchläufen erschöpft ist oder den Aufwand nicht trägt.

### Ergebnisse für die Auswahl

Zwei getrennte, jeweils priorisierte Listen mit durchgehend eindeutigen
Nummern vorlegen. Wiederholter Nutzen und konkreter Lernwert wiegen stärker
als Neuheit. Für jede Idee Partner, übertragenes Prinzip, mobilen Ablauf,
Antworten auf die vier Prüffragen und größte Unsicherheit knapp angeben.
Erwartete Wirkungen als Hypothesen kennzeichnen.

**A – Ohne LLM (bevorzugt).** Die Funktion trägt sich ohne generative
Sprachmodelle, auch bei der laufenden Inhaltspflege. Eine etwaige Nutzung
der vorhandenen lokalen semantischen Suche ausdrücklich nennen. Ist ein
externes LLM nur optional, die eigenständig lohnende Variante hier bewerten.

**B – Externes LLM erforderlich (Ausnahme).** Nur aufnehmen, wenn der
wiederkehrende Nutzen den Entwicklungsaufwand erst mit einem externen LLM
rechtfertigt. Erklären, wo es gebraucht wird (Inhaltserstellung, laufende
Pflege oder Nutzung), warum die Variante ohne LLM nicht trägt und welche
Kosten, Datenflüsse, Qualitätskontrollen und Modellabhängigkeiten entstehen.
Keine externen Dienste anbinden oder persönliche Daten übertragen. Diese
Liste darf leer bleiben.

Der Entwickler wählt anhand der Nummern aus. Nur ausgewählte Ideen als
prüfbare User Stories in Umsetzungsreihenfolge ins Backlog aufnehmen.
Die Funktionen selbst sind nicht Teil dieses Auftrags.

### GUI
Die GUI soll die professionelle Designsprache von Lernluchs konsequent fortführen. Besonderen Wert lege ich auf visuelle Konsistenz, klare Informationshierarchie, ausgewogene Proportionen, typografische Präzision, harmonisches Spacing und eine durchgängige Ikonografie. Die Oberfläche soll hochwertig, intuitiv bedienbar und platzsparend sein. Desktop- und Mobilansicht sollen wie aus einem Guss wirken.

Lass vor der Implementierung drei unabhängige Subagenten jeweils einen eigenständigen Designvorschlag als realistische High-Fidelity-Mockups (Fake-Screenshots) erstellen. Die Entwürfe sollen sich konzeptionell unterscheiden und jeweils nahtlos in die bestehende Anwendung einfügen.

Präsentiere die drei Varianten zum direkten Vergleich mit einer kurzen Bewertung und deiner Empfehlung.

Erst nach meiner ausdrücklichen Designfreigabe implementieren.

## Worktree-Guard portabel und manipulationsgeschützt installieren

Nach einmaliger Einrichtung sollen neue Sessions Stories ohne erneute Freigabe
starten können. Pro Benutzer die zulässigen Repositories lokal registrieren.
Installation, Laufzeiten und Projektpfade auf dem Zielrechner ermitteln.
Den geprüften Guard samt Hilfsdateien und Konfiguration außerhalb beschreibbarer
Worktrees schützen. Die lokale Codex-Regel auf den absoluten, geschützten
Startaufruf begrenzen und mit dem tatsächlichen Windows-Aufruf prüfen.

Schreibbesitz, Wiederaufnahme und Schutz des Entwickler-Checkouts erhalten.
Fremde Repositories, ausgetauschte Skripte, manipulierte Argumente, Suchpfade,
Umgebungsvariablen und ausführbare Git-Konfiguration als Angriffswege testen.
Zwei Benutzer mit unterschiedlichen Ablageorten und neue Sessions abdecken.

KI-Änderungen im Repository bleiben prüfbar. Erst nach ausdrücklicher Freigabe
der geprüften Version darf ein geschütztes Update-Werkzeug sie administrativ
installieren. Freigabe an SHA-256 des vollständigen Pakets binden, Austausch
nach der Prüfung erkennen und Rückkehr zur vorherigen Version ermöglichen.

## Automatische Diagnose nach fehlgeschlagenen CI-Läufen
Bei jedem fehlgeschlagenen CI-Lauf startet automatisch eine Diagnose und meldet dem Entwickler die betroffene Prüfung samt Befund.

## Podcast Lokale KI einbinden
Den fertigen Podcast für lokale KI als Sekundärquelle einbinden, falls noch nicht enthalten.:
https://notebooklm.link.google/MeSnZ81GDllW

Vielleicht alle Podcasts des Entwicklers durchgehen, an der passenden Stelle einbinden, sofern es um passende KI-Themen geht (herunterladen, Sichtbarkeit!). Nicht löschen!

## NotebookLM-Audios zuverlässig übernehmen und direkte Audiolinks ermitteln

Beim Abschluss der [Zusatzfolgen](../changes/implemented/0091-complete-extra-podcasts.md)
lieferte das Kopieren zweier unterschiedlicher Audiofreigaben nochmals denselben
Kurzlink. Erst der unangemeldete Titelvergleich erkannte die falsche Zuordnung;
„In neuem Tab öffnen“ lieferte die passende direkte Artefaktadresse. Die Ursache des
Zwischenablageverhaltens ist ungeklärt. Den vorhandenen Runner
`scripts/notebooklm-podcasts.mjs` für eine verlässliche Audioübernahme erweitern,
statt je Folge improvisierte Browserbefehle auszuführen.

**Umfang:** fertiges Studio-Audio eindeutig auswählen, direkt zugehörigen Audiolink
ermitteln, lokal herunterladen und nach dem [Podcast-Ablauf](../content/notebooklm-podcasts.md)
zusätzlich integrieren. Vorhandene Podcasts und persönliche lokale Zuordnungen erhalten.

Vorhandenen Runner anpassen. Grundlage: [Podcast-Ablauf](../content/notebooklm-podcasts.md), besonders „Bei geänderter Oberfläche“.

**Akzeptanz:**
- Zwei unterschiedliche Audios ergeben jeweils den passenden Audiolink, Titel und die tatsächliche Laufzeit; ein absichtlich vertauschter oder veralteter Link verhindert die Übernahme.
- Die Ermittlung benötigt keine globale Zwischenablage. Kurzlinks und direkte Links werden anhand des tatsächlichen Ziels bewertet, nicht anhand einer einzigen angenommenen URL-Form.
- Öffentlicher Zugriff wird ohne Anmeldung geprüft. Notebook-Link, Anmeldeseite und Audio eines anderen Themas gelten nicht als erfolgreicher Nachweis.
- Download ist vor der Integration geprüft.
- Fachlicher Mehrwert: eine weitere bisher nicht integrierte deutsche Primärquellen-Folge zu einem bestehenden Thema übernehmen. Falls dafür Erzeugung nötig ist, nur einen aktuell angebotenen kostenlosen Weg verwenden; vor Start lokalen und Studio-Bestand abgleichen. Bei laufender Erzeugung bestätigten Start und lokale Übergabe festhalten, anschließend auf Fortsetzungssignal warten. Fehlende kostenlose Wege privat nachweisen, kein Upgrade oder automatisches Warten.
- Gezielte RED-/GREEN-Tests für falsche Zuordnung und Wiederaufnahme sowie ein echter Übernahme-/Browsernachweis; private Produktionsdaten bleiben außerhalb von Git.

## SAST / Semgrep
Lernluchs hat bereits Linting, Typprüfung und Architekturtests. Was fehlt, ist eine gezielte statische Sicherheitsanalyse (SAST) für den eigenen TypeScript- und React-Code. Für die statische App würde ich mit Regeln für XSS, unsichere HTML-Ausgabe und ungeprüfte URLs anfangen. Semgrep kann dafür mit lokalen Regeln, deaktivierter Telemetrie und ohne Upload der Befunde laufen.

## Kann man Inhalte auch als pre-commiit Hook o.Ä. verlässlich algorithmisch prüfen? Und Mds auslichten
Kann man Inhalte auch als pre-commiit Hook o.Ä. verlässlich algorithmisch prüfen? Und Mds auslichten?

## Welches ist die code-mäßig größte Vertikale
Welches ist die code-mäßig größte Vertikale? Kann man den Code in zwei oder drei Vertikalen (deep modules) aufteilen, ohne dass die Wartbarkeit sinkt und der Code weniger intuitiv wird?

Ziel:
- Änderungen am Rest (nach der Ausgliederung) ist einfacher, schneller und risikoloser

## Öffentliche Grenze jeder Vertikalen nach Adressat gruppieren

Die `index.ts` von Filter und Themen ist nach Adressat gruppiert und kommentiert
(„für App“, „als Props-Wert für eine Vertikale“, „UI-freie Daten für Prüfungen“);
die übrigen Vertikalen listen ihre Exporte ohne diese Gliederung. Aus der Datei soll
auf den Blick hervorgehen, was App anlegen oder als Props-Wert reichen darf und was
privat ist.

- Betroffen: `project-planning`, `architecture-adventure`, `audio-player`, `help`,
  `imprint`, `learning-checks`, `learning-state` sowie jedes `data.ts`.
- Rein verschiebende Änderung ohne Verhaltensänderung; jede öffentliche Signatur
  bleibt unverändert.
- `createGoalSearch` in `topics` hat seit dem Umbau der Projekte-Auswahl keinen Nutzer
  mehr. Sein Entfernen ändert eine öffentliche Signatur und gehört deshalb nicht in
  diese Geschichte, sondern in eine eigene mit Begründung.
- Die Instanzregel in
  [Vertikalen und Grenzen](../architecture/verticals-and-boundaries.md#übergreifende-grenzen)
  ist die Maßgabe; fehlende Gruppenkommentare sind der Befund.

**Akzeptanz:**
- Jede `index.ts` ist nach Adressat gruppiert; ein Export ohne Adressat ist begründet oder entfällt.
- Pflichtsuite grün, keine Änderung an Verhalten, Signaturen oder Prüfaussagen.

## Inhalte des Architektur-Abenteuers in einen eigenen Ordner mit Einbahnrichtung auslagern

Die inhaltlichen Bausteine des Abenteuers liegen neben Studio und Navigation im
selben Ordner; die Lesbarkeit ist dadurch richtungslos. Auszulagern nach
`src/verticals/architecture-adventure/content/` mit einer klaren Lesbarkeitsrichtung:
Content liest nur `shared` und eigene Dateien, Studio und Navigation lesen Content —
nie umgekehrt. Braucht eine Content-Datei Vertragstypen des Studios, einen zusätzlichen
Ordner (etwa `content/contracts/`) unterhalb von Content anlegen statt die Richtung
aufzubrechen.

- Eigene Spec nötig: die Story berührt eine dritte Vertikale und braucht einen eigenen Commit.
- Die Digest-Wacht über veröffentlichten Bausteinrevisionen und Fassungen bleibt maßgeblich;
  Inhalte selbst dürfen sich nicht ändern.
- Abhängigkeitsrichtung dauerhaft prüfen: zusätzliche Regel in
  `dependency-cruiser.cjs` für `content` ohne Importe aus dem Rest der Vertikalen.

**Akzeptanz:**
- Kein Content-Modul importiert aus dem übergeordneten Ordner der Vertikalen; die Regel prüft das.
- Alle veröffentlichten Bausteinrevisionen und Fassungen bleiben bitgleich (Digest-Wacht grün).
- Studio und Navigation verhalten sich unverändert; Pflichtsuite grün.

## Technische Freigaben für Browsersteuerung gezielt vermeiden

Klären, wie wiederkehrende Rückfragen für Browserstart, Prozess-/Profilprüfung
und autorisierte NotebookLM-Bedienung vermieden werden können: anderes Vorgehen,
klarere Vorgaben, spezifische Ausnahme-Freigaben in der Codex-Konfiguration oder
eng begrenzte Helper-Tools prüfen. Einzelne PowerShell-/CLI-Aufrufe mussten jeweils
technisch freigegeben werden; ein bereits angemeldetes getrenntes Profil war vorhanden.
Pauschale Freigaben sind ausgeschlossen.

**Akzeptanz:**
- Ist-Aufrufweg und tatsächliche Freigabegrenze ermitteln; Konfigurationsmöglichkeiten anhand aktueller offizieller Dokumentation prüfen, keine unbekannten Optionen voraussetzen.
- Ein repräsentativer bereits fachlich autorisierter Ablauf funktioniert in zwei frischen Sessions ohne wiederholte technische Nachfrage für jeden einzelnen Steuerbefehl; verbleibende Rückfragen konkret begründen.
- Zugriff ist auf den zugeordneten Browserablauf und das bewusst gewählte Profil begrenzt. Ein belegtes/fremdes Profil oder ein nicht freigegebener Steuerbefehl wird verweigert oder bleibt rückfragepflichtig.
- Keine Übernahme von Zugangsdaten aus anderen Profilen. Erforderliche Anmeldung bleibt eine Nutzeraktion; vorhandene gültige Anmeldung darf weiterverwendet werden.
- Vorher-/Nachher-Vergleich der Rückfragen lokal nachweisen. Lokale Downloads und die Zuordnung paralleler Instanzen sind separate Stories, keine verdeckte Erweiterung dieser Freigabe.

## Node 24 für Entwicklung und CI vereinheitlichen

Node-24-Vereinheitlichung. Im Podcast-Ablauf genügte das Voranstellen des Node-
Verzeichnisses nicht für alle verschachtelten npm-Aufrufe: ein globaler Wrapper
konnte seine nebenliegende Node-Executable verwenden. Ein temporärer Delegator
stellte für die Pflichtsuite die prozessbezogene Auswahl sicher.

**Umfang:** vorhandene Node-24-Laufzeit gemäß [AGENTS.md](../../AGENTS.md) verlässlich
für Installation, Skripte, Kindprozesse, Tests und Builds verwenden. Tatsächliche
Engine-Anforderungen, Projektkonfiguration und CI vor Umsetzung prüfen; frühere
Versionsangaben sind kein aktueller Nachweis. Keine weitere lokale Node-Version
installieren, keine globalen Wrapper oder zentralen Node-Einstellungen ändern.

Keine zusätzlichen Freigabe-Rückfragen an den Benutzer für Standardprozesse (Tests...)!

**Akzeptanz:**
- Ein dokumentierter Projekteinstieg meldet die tatsächlich verwendete Node-24-Version; auch verschachtelte npm-Aufrufe und Test-Kindprozesse verwenden diese Laufzeit.
- Ein synthetischer konkurrierender globaler Wrapper führt nicht unbemerkt zur falschen Laufzeit; fehlende/ungeeignete Runtime wird vor Installation erkannt.
- `npm ci`, Audit und Pflichtsuite laufen mit der festgelegten vorhandenen Node-24-Laufzeit; keine darauf zurückzuführenden Engine-Warnungen. CI und Entwicklungsdokumentation passen zu den geprüften Anforderungen.
- Andere Projekte und die globale Node-Auswahl bleiben unverändert. Diese Story bleibt von Sicherheitspatches und der allgemeinen Freigabekonfiguration getrennt.

## Hot-Reload der Projektansicht ohne komplette Neuladung nutzen

Bei der manuellen Abnahme von
[Spec 0138](../changes/implemented/0138-projects-alignment-and-repository-link.md)
meldete die Entwicklungsvorschau bei jeder Änderung an
`src/verticals/project-planning/Projects.tsx`:
`[vite] (client) hmr invalidate … Could not Fast Refresh ("useProjects" export is incompatible)`.
Die Datei exportiert den Hook `useProjects`; die Ansicht `Projects` bleibt
Modul-privat. `vite.config.ts` verwendet `react()` mit Standardwerten, Fast Refresh
ist also eingeschaltet. Der Hinweis nennt den Hook-Export als Grund: React Fast
Refresh übernimmt ein Modul nicht, wenn eines seiner Exporte keine Komponente ist,
und die Seite lädt komplett neu. Bedienzustände wie ein geöffnetes Projekt mit
gesetzter Zielauswahl müssen dann im Browser jedes Mal neu aufgebaut werden.

**Umfang:** Ursache am tatsächlichen Startweg belegen und die engste Änderung wählen,
die das Modul Fast-Refresh-fähig macht — etwa Hook und Ansicht in zwei Dateien
derselben Vertikale trennen. Weitere Module ohne Komponente als Export gezielt
mit erfassen und ihr Verhalten in derselben Protokollprüfung messen, etwa
`src/verticals/filter/useGoalFilter.tsx`, `src/verticals/filter/FocusChoices.tsx`
und `src/verticals/audio-player/useAudioPlayer.tsx`. Umfang und Reihenfolge vor
Aktivierung abstimmen; die Grenze von zwei Vertikalen je Commit einhalten und vor
einer Erweiterung über Projekte hinaus den Entwickler fragen.

Fachliches Verhalten, Speicherung, Aussehen und Produktionsbuild bleiben unverändert.
Konfiguration des React-Plugins oder neue Abhängigkeiten nur nach belegter
Notwendigkeit und begründeter Freigabe in der Spec.

**Akzeptanz:**
- Nach einer ausschließlich die Ansicht betreffenden Änderung lädt die Entwicklungsvorschau nicht komplett neu, der Protokollhinweis bleibt aus und geöffnete Bedienzustände bleiben erhalten; an zwei getrennten Änderungen ist das Protokoll als Nachweis festgehalten.
- Eine Änderung am Hook darf weiterhin neu laden; dieses Verhalten ist als Grenze benannt und nicht als Fehler der Story dokumentiert.
- Verhaltenserhaltendes Refactoring: grüne Prüfungen vor und nach dem Umbau, keine neue Anforderung; die betroffene Vertikale prüft ihre Tests selbst, die Pflichtsuite bleibt grün.
- Architekturgrenzen bleiben unverändert verletztfrei, keine vertikalsübergreifenden Imports, keine Änderungen an App-Verträgen, Speichern oder Gestaltung.
- Die manuelle Abnahme erfolgt in der lokalen Entwicklungsvorschau; ein Produktionsverhalten wird nicht vermutet, sondern nur das beobachtete Protokoll ausgewertet.

## Parallele Codex-Instanzen ohne gemeinsame Browserbelegung arbeiten lassen

Eine parallele Instanz meldete einen belegten DevTools-Browser und wich auf den
In-App-Browser aus. Der direkt angebundene Browser der Podcast-Arbeit war zudem
nicht angemeldet, während ein getrenntes lokales NotebookLM-Profil verwendbar war.
Browseroberfläche, Profil, Besitzer und Lebenszyklus pro Auftrag eindeutig zuordnen.
Die separate Story zur Browserfreigabe behandelt Berechtigungen, nicht diese Belegung.

**Akzeptanz:**
- Zwei gleichzeitig arbeitende Instanzen können je einen unabhängigen Browserablauf ausführen, ohne fremde Tabs zu steuern oder Profile zu übernehmen.
- Ein belegtes Profil/eine belegte Oberfläche wird vor dem Start erkannt; kontrollierter Ausweichweg oder verständliche Übergabe statt wiederholter identischer Fehlversuche.
- Anmeldung bleibt im bewusst gewählten Profil; kein Kopieren von Authentifizierungsdaten und keine Übernahme eines gleichzeitig geöffneten Profils.
- Abschluss schließt nur eigene Hilfsbrowser beziehungsweise übergibt sie ausdrücklich; die zweite Instanz bleibt benutzbar. Desktop-, In-App- und CLI-Weg nur nach Prüfung tatsächlicher Fähigkeiten einsetzen.
- Ein paralleler positiver Ablauf und eine gezielt erzeugte Belegungssituation sind lokal nachgewiesen; keine privaten Browserzuordnungen in Git.

## Portpaare für parallele Worktrees vor App- und Teststart eindeutig prüfen

Ein vorgesehenes App-Portpaar war teilweise durch einen anderen Prozess belegt;
ein anderes explizites Paar funktionierte. Die bestehende Trennung aus
[Einrichtung und Ports](../quality/worktree-setup.md#parallele-app--und-teststarts)
als verlässlichen Startablauf nutzbar machen. Keine automatische beliebige Portsuche.

**Akzeptanz:**
- Vor Installation/Start sind zugeordneter Worktree, ausdrücklich gewählter App-/E2E-Port und Belegung kompakt sichtbar; ungültige oder gleiche Ports werden abgewiesen.
- Zwei Worktrees starten App und E2E mit verschiedenen expliziten Paaren; lokale Zustände und Artefakte bleiben getrennt.
- Ein absichtlich belegter Port führt vor dem eigentlichen Lauf zu einem klaren lokalen Hinweis; kein stiller Portwechsel, fremder Server-Übernahme oder Beenden fremder Prozesse.
- Nutzer kann ein anderes freies Paar ausdrücklich wählen und denselben Ablauf danach erfolgreich starten. Keine persönlichen Präferenzen zwischen Origins kopieren.
- Bestehende Portlogik zuerst wiederverwenden; neue Hilfen müssen ihren zusätzlichen Nutzen gegenüber `.env.local` und vorhandener Validierung nachweisen.

## Schema-, Quoting- und Skriptsyntaxfehler durch geprüfte Aufrufe vermeiden

Bei der Podcast-Arbeit verursachten falsche Toolargumente, ein falsch quotierter
Windows-Pfad, eine ungültige PowerShell-Pipeline und eine zusätzliche JavaScript-
Klammer vermeidbare Fehlversuche. Wiederkehrende Abläufe über geprüfte Helfer
oder strukturierte Toolargumente ausführen. Keine beliebige allgemeine Shell-
oder JavaScript-Ausführung als neue Freigabeoberfläche schaffen.

**Akzeptanz:**
- Repräsentative Fälle mit Leerzeichen, Umlauten, Anführungszeichen, Zeilenumbrüchen, Backticks und Dollarzeichen werden verlustfrei übertragen; keine unbeabsichtigte Shell-Auswertung.
- Syntax- und Argumentfehler werden vor Browsermutation oder externem Absenden erkannt. Eine absichtlich fehlerhafte Eingabe löst keinen Teilauftrag aus.
- Für dynamisch verfügbare Tools wird das aktuell angebotene Schema verwendet; veraltete oder erfundene Felder werden vor einem produktiven Aufruf abgewiesen.
- Mindestens ein wiederkehrender NotebookLM- oder Projektprüfablauf läuft aus einer frischen Session ohne neu geschriebenen Inline-Code. Vorhandene Helfer zuerst prüfen und gezielt erweitern.
- RED → GREEN für die tatsächlichen Fehlerklassen; öffentliche Tests verwenden synthetische Daten, private Befehlsprotokolle bleiben außerhalb von Git.

## Technische Freigaben für lokale Podcast-Downloads und Zuordnungen gezielt vermeiden

Klären, wie Rückfragen für Audiodownloads und lokale Status-/Zuordnungsdateien
außerhalb des Repositorys durch einen klar begrenzten Ablageweg, spezifische
Codex-Ausnahmen oder einen Helper vermieden werden können. Diese Dateien sollen
wegen der Datenschutzvorgaben gerade nicht in Git liegen. Grundlage:
[Podcast-Ablauf](../content/notebooklm-podcasts.md) und
[Produkt und Datenschutz](../governance/durable-rules.md#produkt-und-datenschutz).
Pauschale Schreibfreigaben sind ausgeschlossen.

**Akzeptanz:**
- Gewollte Zielverzeichnisse und zulässige Dateioperationen sind explizit bestimmt; ein weiterer Download samt Statusaktualisierung gelingt in zwei frischen Sessions ohne dieselbe technische Rückfrage.
- Ein Pfad außerhalb der erlaubten Ablage, Pfad-Traversal und unbeabsichtigtes Überschreiben einer anderen Datei werden verhindert oder benötigen weiterhin Freigabe.
- Downloadabschluss, Dateityp, Größe und Prüfsumme werden geprüft, bevor die lokale Zuordnung als erfolgreich gilt; Wiederaufnahme erhält vorhandene Downloads.
- Profile, private Zuordnungen, Kontingente und Fehlerprotokolle bleiben außerhalb von Git. Ein bereits vorhandenes Audio darf für den Nachweis verwendet werden; keine Doppelproduktion nötig.
- Tatsächlich unterstützte Konfigurations-/Helper-Variante sowie ihre verbleibenden Grenzen nachvollziehbar dokumentieren; vor-/nachher gemessene Rückfragen nur lokal speichern.

## Technische Freigaben für den lokalen Worktree-Schutzstatus gezielt vermeiden

Klären, wie der vorhandene `scripts/worktree-guard.ps1` seinen lokalen Schutzstatus
außerhalb von Git verwalten kann, ohne für jede zulässige Schutzoperation erneut
nachzufragen. Diese Freigabe ist vom Git-Metadatenzugriff getrennt. Begrenzter
Statuspfad, eindeutige Helper-Befehle, klarere Vorgaben und spezifische Codex-
Ausnahmen prüfen; keine pauschale Dateisystemfreigabe.

Vorher einmal mit dem Entwickler diskutieren, was der Worktree Guard leistet und wozu er nötig ist.

**Akzeptanz:**
- `review` und ein erlaubter Start-/Fortsetzungsablauf funktionieren in zwei frischen Sessions im vorgesehenen Arbeitskontext ohne wiederholte technische Nachfrage.
- Vorhandene Schutzfälle bleiben nachweislich wirksam: fremde/unterbrochene Sperre, falsche Sitzung oder falscher Turn, geänderter Übernahme-Fingerabdruck und beschädigter Status.
- Keine Altersheuristik, kein automatisches Umgehen einer laufenden Sitzung und keine Abschwächung von `review`/`recover`; Negativfälle mit isolierten Schutzdaten prüfen.
- Schreibrechte nur für erforderliche Statusoperationen und Ablage; keine fremden Sicherungen, Entwicklerdateien oder Git-Zustände verändern.
- [Worktree-Regeln](../quality/worktrees.md) bleiben maßgeblich. Unterstützte Konfiguration und verbleibende Rückfragen konkret belegen, private Schutzdaten nicht veröffentlichen.

## Technische Freigaben für Git-Metadaten im eigenen Worktree gezielt vermeiden

Klären, wie Rückfragen für `fetch` und Staging aus dem
eigenen Worktree vermieden werden können. Bei Git-Worktrees liegen benötigte
Metadaten außerhalb des freigegebenen Arbeitsordners. Anderes Vorgehen, konkrete
Codex-Konfiguration oder eng begrenzte Git-Helfer prüfen; keine pauschale Shell-,
Git- oder Dateisystemfreigabe. Maßgeblich: [Worktree-Ablauf](../quality/worktrees.md).

**Akzeptanz:**
- Tatsächliche Metadatenpfade und erforderliche Operationen ermitteln; Entwickler-Checkout und dessen lokale `main`-Referenz bleiben geschützt.
- Ein bereits fachlich autorisierter Fetch-/Staging-Ablauf im eigenen Worktree benötigt in zwei frischen Sessions keine wiederholte technische Freigabe für dieselben zulässigen Operationen.
- Gegenproben im isolierten Testrepository: falscher Worktree, fremde Änderungen und nicht beauftragter Push/Reset werden nicht durch die Ausnahme ermöglicht; kein Force-Push.
- Manuelle Abnahme und ausdrückliche Commit-/Push-Aufträge bleiben unabhängige fachliche Schranken. Technische Zulassung ist keine Veröffentlichungsfreigabe.
- Konkrete Reichweite und lokal gemessene Änderung der Rückfragen nachweisen; weitere Codex-Konfigurationsmöglichkeiten erst anhand aktueller offizieller Quellen bestätigen.

## Wesentliche Primärquellen trotz fehlgeschlagenem NotebookLM-Websiteimport übernehmen

Die ACP-v1-Übersicht ließ sich weder als normale Dokumentationsseite noch über
die Markdown-Alternative importieren. Die Originaldateien des offiziellen
ACP-GitHub-Repositorys waren importierbar; eine zusätzliche v2-Migrationsquelle
war für die fachliche Abgrenzung sinnvoll. Siehe
[Quellenauswahl in Spec 0091](../changes/implemented/0091-complete-extra-podcasts.md).

**Umfang:** einen kontrollierten Import-Fallback im vorhandenen Podcast-Ablauf
bereitstellen. [Quellenregeln](../content/source-selection.md) gelten; der Wechsel
der technischen Darstellung darf die fachliche Quelle nicht durch eine eigene
Zusammenfassung oder Sekundärquelle ersetzen.

**Akzeptanz:**
- Ein fehlgeschlagener Websiteimport führt zu genau einem gezielt geprüften alternativen Original, nicht zu wiederholtem identischem Import oder Produktion mit einer Quellenlücke.
- Herkunft, Originaladresse und fachliche Gleichwertigkeit sind nachvollziehbar.
- Fachlicher Mehrwert: bei einem weiteren bestehenden Thema eine zusätzliche Primärquellen-Folge mit nachgewiesen vollständiger Auswahl kostenlos beauftragen, sofern möglich.
  - Auswahl durch Subagent. Bestände vorher abgleichen, keine bereits gestartete Folge erneut absenden;
  - Bestätigten Start lokal nachweisen und danach ohne Warten übergeben.

## Technische Freigaben für notwendige Netzwerkzugriffe gezielt vermeiden

Klären, wie Rückfragen für erforderliche Modelldownloads und Registry-Abfragen wie
das Pflicht-Audit durch Vorbereitung, lokale Caches, klarere Vorgaben, spezifische
Codex-Ausnahmen oder begrenzte Helper reduziert werden können. Der App-Start
scheiterte zunächst am gesperrten Modelldownload und gelang mit technischer Freigabe.
Nicht sämtliche Netzwerkzugriffe pauschal erlauben.

**Akzeptanz:**
- Benötigte Ziele, Zwecke und Datenflüsse konkret inventarisieren; Download, Registry-Prüfung und Übertragung lokaler Daten voneinander unterscheiden.
- Ein kalter Asset-Start und ein erforderliches Audit gelingen in zwei frischen Sessions ohne wiederholte technische Nachfrage für dieselbe zuvor konkret zugelassene Operation; Cache-Nutzung spart erneute Downloads.
- Nicht zugelassene Ziele und Uploads lokaler Daten bleiben blockiert oder rückfragepflichtig. Integritäts-/Versionsprüfung der Artefakte bleibt erhalten.
- Keine Konten, kostenpflichtigen APIs oder Upgrades aktivieren; keine externe Auswertung persönlicher Zustände oder Fehlerprotokolle.
- Tatsächliche Möglichkeiten der Codex-Konfiguration anhand offizieller Quellen prüfen. Wenn eine Ausnahme nicht fein genug begrenzbar ist, einen engeren Ablauf erproben statt umfassender freizugeben; Vorher-/Nachher-Nachweis lokal halten.

## Chrome-Warnung zum Automatisierungsflag einordnen und Startweg bereinigen

Beim Browserstart erschien eine Warnung zu
`--disable-blink-features=AutomationControlled`. Ein dadurch verursachter
Funktionsfehler wurde nicht nachgewiesen. Herkunft und Zweck des Flags im
tatsächlich verwendeten Startweg prüfen; weder die Warnung ignorieren noch ihr
ohne Beleg die NotebookLM-Varianten zuschreiben.

**Akzeptanz:**
- Startkomponente und wirksame Argumente nachvollziehbar ermitteln; tatsächliche Wirkung/Unterstützung anhand aktueller offizieller Quellen prüfen und Unsicherheit benennen.
- Einen unterstützten, möglichst warnungsfreien Startweg mit den benötigten Browserfunktionen erproben; keine pauschale Entfernung von Schutzfunktionen oder beliebige neue Flags.
- Vergleich vor/nach der Änderung zeigt erfolgreichen NotebookLM-/App-Ablauf und unveränderte Isolation der Profile; ein sichtbares Warnungsbanner ist kein Nachweis einer erfolgreichen Reparatur.
- Falls das Flag vom verwendeten Werkzeug nicht unterstützt konfigurierbar ist, die Grenze und einen geprüften alternativen Weg dokumentieren. Kein stilles Ändern globaler Browser- oder Fremdtoolkonfiguration.

## Story-Auftrag und Übergabe für neue Sessions eindeutig machen

Die Kurzbezeichnung „Zusatzfolgen hinzufügen“ war gegenüber „beauftragen“ und
„fertige Folgen integrieren“ mehrdeutig. Der Auftrag wurde später ausdrücklich
erweitert; eine erledigte Integrations-Folgestory stand trotzdem noch im Backlog.
Einen knappen Ablauf schaffen, der Storyidentität, Umfang und erledigte Folgearbeit
für eine neue Session verständlich macht. Das übrige Backlog nicht nebenbei verfeinern.

**Akzeptanz:**
- Eine neue Session kann anhand der dauerhaften Unterlagen eindeutig feststellen, welche erste Story gemeint ist, welche Arbeit abgeschlossen ist und welche Restarbeit tatsächlich besteht.
- Repräsentative Fälle für Beauftragung, nur Download/Integration und ausdrückliche Umfangserweiterung liefern unterschiedliche klare Arbeitsaufträge; bei entscheidender Mehrdeutigkeit bleibt eine gezielte Rückfrage erlaubt.
- Eine abgeschlossene Folgestory wird bei erweiterter Umsetzung nachvollziehbar aus dem Backlog entfernt; offene Aufgaben werden nicht versehentlich gelöscht oder als erledigt markiert.
- Bestehende aktive Arbeit, Worktree-Zuordnung und Freigabeschranken bleiben erhalten. Keine neue Aktivierung oder Implementation allein aufgrund einer Namensähnlichkeit.
- Lösung mit einem unabhängigen Übergabe-/Dokumentencheck prüfen; keine privaten Chatprotokolle oder Sessiondaten in Git übernehmen.

## Prüfzeitpunkte für redaktionelle Abschlusskorrekturen und Vertikaländerungen klären

Die bisherige Backlog-Idee „Zunächst nur Tests der jeweiligen Vertikale laufen
lassen?“ hier mit konkretem Anlass fortführen: Eine späte reine Ankerkorrektur
erforderte nach den geltenden Regeln erneut die vollständige Pflichtsuite,
Modelltests und E2E. Frühe gezielte Prüfungen, redaktionelle Abnahme und gültige
Abschlussnachweise sinnvoll aufeinander abstimmen. Bestehende Vorgaben nicht
stillschweigend lockern.

**Akzeptanz:**
- Eine nachvollziehbare Prüfmatrix unterscheidet Dokumentation, reine Nachweis-/Archivänderung, Alltagsanker-/Suchtextänderung und Produktlogik; Abhängigkeiten und Gültigkeit früherer grüner Nachweise sind ausdrücklich berücksichtigt.
- An konkreten Beispielen zeigen, wann zunächst Vertikaltests genügen, wann Such-/Modellprüfungen betroffen sind und welche vollständigen Gates vor Commit erforderlich bleiben.
- Einen Ablauf für frühe redaktionelle Rückmeldung erproben, der vermeidbare Wiederholungen reduziert; eine späte Änderung darf dennoch keinen ungültigen Nachweis als aktuell erscheinen lassen.
- Unveränderte Prüfungen werden nicht ohne Grund wiederholt; relevante Änderungen, Fehler und unklarer Stand lösen die begründeten Prüfungen weiterhin aus.
- Erforderliche Regeländerungen zuerst mit dem Entwickler entscheiden und ausdrücklich dokumentieren. Keine Tests streichen, Sicherheitsgates umgehen oder manuelle Abnahme durch Automation ersetzen.

## Ausstehende NotebookLM-Podcasts aus den Primärquellen erzeugen
- Ausstehende NotebookLM-Podcasts aus den Primärquellen erzeugen

## End-to-End-Tests bleiben manchmal mit Time-out hängen
End-to-End-Tests bleiben manchmal mit Time-out hängen. Welche genau? Lässt sich das Problem lösen? Oder lassen sich die "stabilen"
End-to-End-Tests als eigener Run starten und die "instabilen" separat, so dass Laufzeit gespart wird, falls die instabilen hängenbleiben.

Die Zeit durch hängende oder doppelt ausgeführte End-to-End-Tests soll reduziert werden.
An den generellen Testregeln soll sich nichts ändern.
Es sollen möglichst wenige Freigaben vom Benutzer erforderlich sein (möglichst alles in Sandbox erlaubt).
Wenn sich eine andere (stabilere) Technologie anbietet, mit dem Entwickler diskutieren!

## Modellartefakte einmal herunterladen und über Worktrees hinweg lokal wiederverwenden

Die für die lokale KI-Suche benötigten Modell- und Tokenizer-Artefakte werden
rechnerweit für denselben Benutzer außerhalb von Git und der Worktrees gecacht,
beispielsweise unter `%LOCALAPPDATA%\Lernluchs\model-cache`. Neue Worktrees und
parallele Entwicklung verwenden vorhandene, geprüfte Artefakte wieder, statt sie
erneut herunterzuladen. Fehlen sie auf einem anderen Rechner oder nach einer
Modelländerung, lädt die Vorbereitung sie automatisch herunter.

- Identität durch die gepinnten SHA-256-Prüfsummen; vorhandene Dateien vor Nutzung
  prüfen. Versionen dürfen nebeneinander bestehen. Beschädigte oder unvollständige
  Dateien gelten nicht als Cachetreffer.
- Parallele Erststarts koordinieren denselben Download mit einer pro Artefakt
  wirksamen Sperre. Wartende Prozesse verwenden danach das geprüfte Ergebnis.
  Download in eine temporäre Datei, Prüfung und erst dann atomare Veröffentlichung;
  Abbruch und sichere Wiederaufnahme ohne beschädigten gemeinsamen Cache abdecken.
- Modell und Tokenizer aus dem Cache in den jeweiligen Worktree kopieren. Keine
  gemeinsam beschreibbaren Laufzeitdateien, Symlinks oder gekoppelten `node_modules`.
  ONNX-Runtime-Dateien stammen weiterhin aus der jeweiligen Installation.
- Den Suchindex pro Worktree aus dessen Inhalten und Implementierungsstand erzeugen;
  unterschiedliche Story-Stände dürfen ihre Indizes nicht gegenseitig überschreiben.
- Bestehende geeignete lokale Artefakte nach Prüfsummenprüfung zur Erstbefüllung
  nutzen können. Mit vollständigem Cache muss die Vorbereitung offline funktionieren.
- Wiederkehrende manuelle Freigaben vermeiden: im Einrichtungsablauf eine enge,
  dauerhafte Schreibberechtigung für den Cache und die nötigen Download-Berechtigungen
  vorsehen, einschließlich tatsächlich benötigter Weiterleitungsziele. Die wirksame
  Codex-/Windows-Sandbox-Konfiguration prüfen und dokumentieren. Keine globalen
  Vollzugriffe; `approval_policy = "never"` allein ermöglicht keinen blockierten
  Download. Extern erzwungene Einschränkungen verständlich melden.
- Keine persönlichen Lernstände, Suchtexte oder Fehlermeldungen im Cache oder in Git.
  Keine neue Abhängigkeit ohne begründete Freigabe.

Abnahme: erster Start mit leerem Cache lädt jedes Artefakt einmal; weiterer Worktree
und Offline-Start laden nichts nach. Zwei parallele Starts teilen den Download,
behalten getrennte Indizes und liefern gültige Dateien. Beschädigung und Abbruch
führen zu sicherer Wiederherstellung; neue Modellrevisionen verwenden die richtigen
Prüfsummen. Einrichtung auf einem frischen Rechner und anschließende Läufe ohne
wiederkehrende manuelle Freigaben nachweisen. RED → GREEN, genau ein fokussiertes
Subagentenreview und grüne Pflichtsuite.

## Spracheingabe für Codex probieren
Spracheingabe für Codex probieren
- Verlässlichkeit, Tokenverbrauch
- Separates Tool ("Whisper")?

## Prüfen, dass Hooks auch ohne Einträge im .codex-USER-Verzeichnis funktionieren
Prüfen, dass Hooks auch ohne Einträge im .codex-USER-Verzeichnis funktionieren

## Content Lists zu Beginn aller Guideline-Dateien?
List of Contents am Beginn aller Guideline-Dateien?
- Oder nur bei solchen, die (absehbar) eine bestimmte Größe überschreiten (werden)?
- Vorher abschätzen: Spart Tokens?
- NICHT beim Story-Backlog! (Soll leicht manuell pflegbar bleiben)

## Risiken bei Verwendung von nmp möglichst auf 0 reduzieren
Verwendung von nmp prüfen, ggf. regulieren
Welche Risiken bestehen? Wie können wir effizient arbeiten und trotzdem den Risiken begegnen?

## Redaktionelle Metadaten ausdünnen
Status in den redaktionellen Metadaten eines jeden Themas entfernen - auch aus der Anwendung insgesamt.
- Oder wird der Status aktuell fachlich verwendet?

"Wiedervorlage" intern erhalten - aber aus der Themen-Detailanzeige entfernen.

Anzeige von veröffentlicht und fachlich geprüft ändern: "September 2026".

Der Entwickler hat außerdem alle Podcast-Links am 11.10.2026 geprüft (manuell - NICHT erneut prüfen!) - setze das Prüfdatum (checkedAt) auf diesen Tag (wenn es nicht schon auf später steht).

## NF: Akteure klar benennen

Statt User oder Benutzer oder Nutzer wollen wir zukünftig differenzieren:

- Der Lernende: Der Nutzer der installierten Anwendung
- Der Entwickler: Der menschliche User, der die Entwicklung dieser Anwendung steuert
- Der Agent: Der KI-Agent, hier hier in der Regel Codex (oder Qwen), das große Teile der Entwicklung durchführt

Bezeichnungen überall IN DER DOKUMENTATION umbenennen. Auch ins glossar eintragen, auch mit englischen Übersetzungen.
- NICHT in der Oberfläche umbenennen!
- NICHTS in den bereits umgesetzten Stories umbenennen!

## OWASP Dependency Check einbinden

OWASP Dependency Check einbinden?
- Bringt uns das was? Oder haben wir schon etwas, das das Problem löst?

- Immer? Nach jeder Änderung von... was? Am Ende vor dem Commit? Vor jedem install...?

Keine Abhängigkeiten ins Netz hochladen!!

## Visuelle Gestaltung über Vertikalen vereinheitlichen
Nach visueller Bestandsaufnahme gemeinsame Farben, Schriftrollen,
Überschriften-Zeilenhöhen, Fokusmarkierungen und wiederkehrende Bedienelemente
vereinheitlichen. Aufgabenbezogene Layouts und Abstände bewusst erhalten.
Zentrale Gestaltungsvorgaben mit lokalen Komponentenstilen verwenden.
Mindestens Themen, Hilfe, Impressum und Lernchecks prüfen; Umfang vor Aktivierung
abstimmen und die Grenze von zwei Vertikalen je Commit einhalten.

## Teach Skill von Matt Pocock einbinden und nutzen
Teach Skill von Matt Pocock einbinden und nutzen

## Vor dem Refinement: Explore-Phase
Vor dem Refinement: Explore-Phase? (In separatem Agenten, um im Tokens zu sparen und Context Rot im Hauptagenten zu vermeiden?)
- Die Explore Phase soll liefern, wie es gerade ist. (Sofern überhaupt nötig.)
- Die Ermittlung von Vorschlägen und der Blick auf die Projektvorgaben liegt beim Hauptagenten.

Abwägung: Um wieviel erhöht sich der Gesamtaufwand?
- Wenn der Subagent alle Projektvorgaben erneut lesen muss - oder wenn der Hauptagent ohnehin alles lesen muss - dann wäre das eher eine Verschlechterung?

## Generell Subagenten für Kontextintensive Aufgaben einsetzen, wenn danach weitergearbeitet werden soll - oder für klar eingegrenzte Aufgaben, die Fokus brauchen
Generell Subagenten für Kontextintensive Aufgaben einsetzen, wenn danach weitergearbeitet werden soll - oder für klar eingegrenzte Aufgaben, die Fokus brauchen
- Zusätzlichen Context-Bedarf reduzieren.

## Regelmäßige Aktivitäten planen und zeitgesteuert auf Ausführung hinweisen

- Generell überlegen: Vielleicht eine Liste der regelmäßigen Aktivitäten machen, die einmal täglich geprüft und dann während der Entwicklung
  vorgeschlagen wird?
    - z.B.:
        - Links (Primärquellen und Sekundärquellen) auf Erreichbarkeit und Sicherheitsrisiken prüfen, ggf. ersetzen (Themen höchstens
          minimal anpassen; Fragen bleiben gleich)
        - Aktualisierung der Inhalte prüfen
        - Auf personenbezogene Daten prüfen und anbieten, sie zu entfernen oder zu anonymisieren

Vielleicht eine eigene Datei, die dann durchgegangen wird, wenn ein Kalenderdatum, DAS IN DER ZENTRALEN DOKU STEHT, erreicht oder
überschritten ist? (Dieses Kalenderdatum muss dann nach der Abarbeitung weitergesetzt werden.)

## NF: Regelmäßig nachfragen

Regelmäßig nachfragen:

- Können wir ein gecodetes kleines Tool gebrauchen, dass dir beim nächsten Mal bei Aufgabe X hilft?
- Würde uns ein eigener Skill helfen?
- Sollte man die Doku fürs nächste Mal anpassen, um Zeit / Tokens zu sparen?

## Nichtbestehen auf Wunsch lokal speichern

Hat der User einen Lerncheck zu Ende durchgeführt und NICHT bestanden, erhält er beim Verlassen der Übersicht eine Rückfrage: "Thema auf
nicht bestanden zurücksetzen?"

- (NUR) wenn der User das bestätigt, wird das Bestehen dieses Themas lokal wieder gelöscht. Alle anderen Elemente des Lernstands bleiben
  erhalten!

Der Browser-E2E-Test deckt Nichtbestehen mit und ohne Löschen des Lernstands UND DEN ERHALT ANDERER, BEREITS BESTANDENER THEMEN ab.

Außerdem werden alle Begriffe im Glossar mit genau einem englischen Begriff ergänzt (sofern noch nicht vorhanden). Betroffene englische
Bezeichner werden innerhalb der beiden Vertikalen vereinheitlicht, ohne Fachlogik zu ändern.

Vertikalen: Lernchecks, Lernstand

## Sicherstellen, dass Architektur oder Bibliotheken nicht unbemerkt geändert werden

Sicherstellen, dass Architektur oder Bibliotheken nicht unbemerkt geändert werden. Möglicherweise gewisse Architekturen, Bibliotheken oder
Toolaufrufe verbieten?

## Bereits gestellte Fragen je Thema lokal merken

Die App merkt sich auf dem Gerät je Thema, welche Fragen bereits gestellt wurden. Neue Durchläufe bevorzugen ausschließlich noch nicht
gestellte Fragen, bis der Pool des Themas ausgeschöpft ist. Danach beginnt ein neuer Zyklus. Innerhalb eines Durchlaufs erscheint keine
Frage doppelt.

Die spätere Änderungs-Spec legt fest, wann eine abgebrochene Frage als gestellt gilt, wie ein Rest von weniger als fünf Fragen mit dem
nächsten Zyklus verbunden wird und wie veraltete Fragen-IDs nach Änderungen an Themen oder Fragenpools behandelt werden. Ohne gespeicherten Stand bleibt der
Fragenablauf nutzbar. Browser-E2E-Tests prüfen mehrere Durchläufe, Ausschöpfung, Neustart und Abbruch.

Vertikalen: Themen, Lernchecks

Dokumentation nach Umsetzung: Lokale Fragehistorie und Zyklusregel knapp in Produktstand und Architektur ergänzen.

## Themen auf einer Landkarte erkunden

Alle Themen erscheinen als frei navigierbare grafische Landkarte mit fachlichen Querverbindungen. Lernende können jedes Thema
ohne Sperre auswählen. Die vorhandene zugängliche Themenliste bleibt als Fallback nutzbar, auch wenn die Grafik ausfällt. Die Landkarte liest
Themen und bestätigten Lernstand nur über kleine öffentliche Verträge und delegiert Änderungen an die zuständige Vertikale.
Browser-E2E-Tests prüfen Auswahl, Querverbindung und Listenfallback.

In dieser Story die Quellen der vorhandenen Themen zu `AGENTS.md`,
Research/Plan/Tasks und OpenSpec erneut fachlich prüfen und bei Bedarf aktualisiert.

Vertikalen: Themen, Landkarte

Dokumentation nach Umsetzung: Landkarte, Fallback und Vertikalgrenzen knapp in Produktstand und Architektur ergänzen.

## App installieren und Kernabläufe offline nutzen

Nach dem ersten erfolgreichen Laden ist die öffentliche GitHub-Pages-App installierbar und zeigt offline Landkarte, Liste, Themen,
Lernchecks und bereits bestätigten Fortschritt. Der versionierte Service-Worker-Cache hält App und Themen einschließlich Fragen je Build
zusammen; Updates mischen keine Build-Stände und überschreiben keinen lokalen Fortschritt. Der öffentliche Build enthält nur App und
Themen, keine persönlichen Daten oder extern nachgeladenen Laufzeitressourcen. Externe Quellen können offline als nicht verfügbar
erscheinen und öffnen sich nur nach bewusster Aktion. Browser- und PWA-Prüfungen decken Erstladen, Offline-Nutzung und kontrollierte Updates
ab. Die neuen PWA-/Offline-Gates werden nach grünem Nachweis in der Qualitätsstrategie dokumentiert.

Vertikale: PWA/Zuverlässigkeit

Dokumentation nach Umsetzung: Installation, Offline-Grenzen, Cache-Strategie und tatsächlich grüne Prüfungen knapp in Produktstand,
Architektur und Qualitätsstrategie ergänzen.

## Kernabläufe und Release auf Zielbrowsern abnehmen

Die vollständige Pflichtsuite ist grün: Lint, Typen, Inhalts- und Schema-Validierung, bekannte Schwachstellen und unzulässige Lizenzen, Produktionsbuild sowie PWA-/Offline-Prüfung. Insbesondere werden
Querverbindungen, Themen und Metadaten, Bestehen und Nichtbestehen mit anderem Fragensatz, bestätigter Fortschritt über Reload,
Offline-Nutzung geprüft. Der GitHub-Pages-Release durchläuft dieselben Pflichtprüfungen; ein fehlendes oder fehlschlagendes Gate verhindert die Veröffentlichung.
GitHub Dependency Review und Dependabot ergänzen die Abhängigkeitsprüfung; Updates werden getrennt getestet und bewusst freigegeben.

Installation und Kernabläufe werden zusätzlich auf Samsung Internet/Android, Chrome und Firefox unter Windows 11 sowie Safari auf einem
aktuellen iPhone geprüft. Browser, Version, Ablauf und Ergebnis werden in der Änderungs-Spec beziehungsweise dem Release-Nachweis
dokumentiert. Die bereits eingerichtete GitHub-Pages-Bereitstellung wird mit der installierbaren Version erneut geprüft. Nach grünem
Nachweis beschreibt die Qualitätsstrategie die tatsächlich eingerichteten Gates und Geräteprüfungen.

Dokumentation nach Umsetzung: Unterstützte Browser, nachgewiesene Abläufe und Release-Gates knapp in Produktstand und Qualitätsstrategie
ergänzen.

## Aktualisierte und ersetzte Themen nachvollziehen

Lernende erkennen bei einem geänderten oder ersetzten Thema das geänderte fachliche Prüfdatum.

Vertikale: Themen

## Persönliche Hinweise zu Themen festhalten

Lernende können zu einem Thema eine lokale Notiz oder einen Fehler- und Aktualitätshinweis festhalten und später wiederfinden. Hinweise
enthalten Themen-ID, Datum und kurze Begründung; sie bleiben ohne bewussten Export auf dem Gerät und gelangen nicht nach Git. Browser-Tests
prüfen Speichern, Wiederfinden und Trennung von den öffentlichen Themen.

Vertikalen: Themen, Lernstand

Dokumentation nach Umsetzung: Lokale Hinweise und ihren Datenfluss knapp in Produktstand, Architektur und redaktioneller Richtlinie
ergänzen.

## Lernziele aus dem eigenen Fortschritt setzen

Lernende können für ein Thema ein persönliches Ziel setzen, ändern und abschließen. Das Ziel zeigt den bestätigten Fortschritt, ohne ihn zu
ersetzen, und bleibt nach Reload erhalten. Browser-Tests prüfen diese Abläufe.

Vertikalen: Lernstand, Lernziele

Dokumentation nach Umsetzung: Lernziele und ihre Beziehung zum Fortschritt knapp in Produktstand und Architektur ergänzen.

## Termine für Lernziele planen

Lernende können einem Ziel einen lokalen Termin geben, ändern oder entfernen und fällige Ziele in der App erkennen. Termine werden nicht
öffentlich übertragen. Browser-Tests prüfen Fälligkeit und Änderungen.

Vertikale: Lernziele

Dokumentation nach Umsetzung: Terminverhalten knapp in Produktstand und Architektur ergänzen.

## Erinnerungen für fällige Lernziele einstellen

Lernende können für ein Ziel eine Erinnerung ein- und ausschalten. Fällige Erinnerungen erscheinen beim Öffnen der App, ohne Zeitdruck oder
Streaks. Browser-Tests prüfen Anzeige und Abschalten.

Vertikale: Lernziele

Dokumentation nach Umsetzung: Erinnerungsregeln knapp in Produktstand und Architektur ergänzen.

## Mutation Testing einführen?

Mutation Testing einführen?

## Benachrichtigungen für Erinnerungen erlauben

Lernende können Benachrichtigungen für bestehende Erinnerungen ausdrücklich aktivieren und wieder deaktivieren. Ohne Berechtigung bleiben
Erinnerungen in der App sichtbar. Die Änderungs-Spec klärt Browserunterstützung und den gewählten Mechanismus; Tests prüfen Zustimmung und
Fallback.

Vertikalen: Lernziele, PWA/Zuverlässigkeit

Dokumentation nach Umsetzung: Berechtigungen, unterstützte Browser und Fallback knapp in Produktstand, Architektur und Qualitätsstrategie
ergänzen.

## Persönliche Daten exportieren und wiederherstellen

Lernende können Fortschritt, Ziele und Hinweise bewusst als Datei exportieren und auf einem Gerät wieder importieren. Vor dem Import sehen
sie, welche Daten ersetzt oder zusammengeführt würden, und bestätigen die Aktion. Ungültige Dateien verändern keine vorhandenen Daten.
Browser-Tests prüfen Export, Vorschau, Import und Fehlerfall.

Vertikalen: Lernstand, PWA/Zuverlässigkeit

Dokumentation nach Umsetzung: Exportformat, Importregeln und Datenschutz knapp in Produktstand und Architektur ergänzen.

## Persönlichen Zustand ohne Login zwischen Geräten synchronisieren

Lernende können ihren bestätigten persönlichen Zustand bewusst zwischen Geräten abgleichen, ohne Login oder serverseitige
Benutzerverwaltung. Die Änderungs-Spec prüft vor der Implementierung eine sichere, praktikable Lösung und legt Zustimmung,
Konfliktbehandlung, Löschung und Ausfallverhalten fest. Die bestehende lokale Nutzung bleibt unabhängig von einer Verbindung möglich.
Browser-Tests prüfen Abgleich, Konflikt und Offline-Fallback.

Vertikalen: Lernstand, PWA/Zuverlässigkeit

Dokumentation nach Umsetzung: Tatsächlichen Datenfluss, Grenzen und Sicherheitsentscheidung knapp in Produktstand und Architektur ergänzen.

## Aus einem Lernpfad direkt in die nächste Lerneinheit starten

Lernende sehen bei einem gewählten Lernpfad den nächsten sinnvollen Einstieg
und können ihn öffnen, ohne die Themenfolge selbst rekonstruieren zu müssen.

**Randbedingungen.** Die Empfehlung nutzt die kuratierte Reihenfolge und den
Status „Gelernt“. Ein Thema kann übersprungen werden, und ein vollständig
gelernter Pfad bietet einen verständlichen Abschluss.

**Architektur.** Themen bestimmt die Empfehlung aus der Pfadfolge und
übergebenen Themen-IDs. Lernstand bleibt Eigentümer des gespeicherten Status.

## Neue und fachlich geänderte Themen als Kurzüberblick lesen

Lernende überblicken seit einem gewählten Zeitraum, was fachlich hinzugekommen
ist und welche Änderungen ihre Arbeit betreffen.

**Randbedingungen.** Baut auf [Aktualisierte und ersetzte Themen nachvollziehen](#aktualisierte-und-ersetzte-themen-nachvollziehen)
auf. Jede gezeigte Änderung hat eine kurze redaktionelle Einordnung und führt
zum Thema. Eine erneute Prüfung ohne fachliche Änderung löst keinen Eintrag aus.

**Architektur.** Themen leitet den Überblick aus öffentlichen
Änderungsinformationen ab. Die Auswahl des Zeitraums ist flüchtig.

## Für ein freies Zeitfenster eine passende Lerneinheit finden

Lernende wählen ein Zeitbudget und finden einen klar abgegrenzten Einstieg,
den sie lesen oder hören können, etwa fünf Minuten vor dem nächsten Termin.

**Randbedingungen.** Das Ergebnis nennt Dauer und Medium je Angebot und macht sichtbar, wenn
nichts in die gewählte Zeit passt.

**Architektur.** Themen kombiniert Dauer und Medium mit den bestehenden
Filtern. Das Zeitbudget bleibt flüchtig.

## Einen begonnenen Podcast an der letzten Stelle fortsetzen

Lernende hören eine unterbrochene Folge nach einem Reload oder späteren
App-Start an ihrer letzten Position weiter.

**Randbedingungen.** Gilt für mitgelieferte Folgen. Lernende starten die
Wiedergabe selbst und können jederzeit zum Anfang springen.

**Architektur.** Audioplayer besitzt die lokale Hörposition je stabiler
Folgenidentität. Eine neue Fassung darf keinen unpassenden alten Zeitwert
übernehmen. Die Quellenmarkierung bleibt eigenständig.

## Aus dem Podcast zum behandelten Abschnitt springen

Lernende springen zu einem fachlichen Kapitel einer mitgelieferten Folge und
können gezielt eine Erklärung anhören oder wiederholen.

**Randbedingungen.** Einstieg mit einer Folge, deren Redaktion die
Kapitelbezeichnungen und Zeitmarken am tatsächlich ausgelieferten Audio prüft.
Die Kapitel sind auch per Tastatur bedienbar.

**Architektur.** Themen besitzt die öffentlichen Kapitelangaben. Audioplayer
übernimmt die Wiedergabeposition über einen kleinen öffentlichen Vertrag.

## Leicht verwechselbare Methoden anhand einer Arbeitssituation unterscheiden

Lernende vergleichen ähnliche Methoden an einer Entscheidung aus ihrem Alltag
und erkennen, welche Vorgehensweise zu ihrem Problem passt.

**Randbedingungen.** Der erste Vergleich nennt Gemeinsamkeiten, entscheidende
Unterschiede und Grenzen und verweist auf die zugehörigen Themen und Belege.

**Architektur.** Themen pflegt den redaktionellen Vergleich über stabile
Themen-IDs und leitet die Auswahl aus den öffentlichen Inhalten ab.

## Vor einem anspruchsvollen Thema fehlende Grundlagen erkennen

Lernende sehen vor dem Einstieg, welches Vorwissen ihnen beim Verständnis hilft,
und gelangen mit einem Schritt zur passenden Grundlage.

**Randbedingungen.** Empfohlenes Vorwissen wird begründet und bleibt optional.
Beziehungen spiegeln fachliche Voraussetzungen wider, auch über Lernpfade hinweg.

**Architektur.** Themen besitzt und validiert die Referenzen. Ziele müssen
existieren, und die fachlichen Voraussetzungen dürfen keine Zyklen bilden.

## Eine gehörte Folge mit einem kurzen Lerncheck abschließen

Lernende öffnen nach dem Hören direkt den passenden Lerncheck und prüfen, ob sie
die im Podcast behandelten Konzepte verstanden haben.

**Randbedingungen.** Die Aktion erscheint nur für Folgen mit redaktionell
bestätigter Abdeckung durch einen vorhandenen Lerncheck. Lernende starten den
Check bewusst.

**Architektur.** Themen pflegt die öffentliche Zuordnung zur Themen-ID.
Verfügbarkeit und Bewertung verbleiben bei Lernchecks. App verbindet die Aktion
mit dem vorhandenen Einstieg.

## Einen kompakten Aktualitätsüberblick anhören

Lernende hören in einer kurzen Folge, welche fachlichen Änderungen seit der
letzten Ausgabe wichtig sind und bei welchen Themen sich Vertiefung lohnt.

**Randbedingungen.** Baut auf [Neue und fachlich geänderte Themen als Kurzüberblick lesen](#neue-und-fachlich-geänderte-themen-als-kurzüberblick-lesen)
auf. Die erste Ausgabe deckt einen angegebenen Zeitraum ab und verlinkt auf
nachlesbare Änderungen, Themen und Belege.

**Architektur.** Themen liefert Ausgabe und Zuordnungen als versionierte
öffentliche Inhalte. Audioplayer nutzt den vorhandenen Wiedergabevertrag.

## Mit einem kurzen Einstieg passende Lernpfade finden

Lernende wählen anhand ihrer aktuellen Aufgabe und ihres Vorwissens einen
passenden Lernpfad und erhalten einen nachvollziehbaren ersten Schritt.

**Randbedingungen.** Wenige freiwillige Auswahlen genügen, und die Empfehlung
nennt ihren Grund. Lernende können weiter frei in Themen und Pfaden navigieren.

**Architektur.** Themen besitzt die redaktionelle Zuordnung von Auswahl und
Pfad. Die Angaben sind flüchtig, und die Auswertung läuft lokal.

## Gelerntes nach einer Pause gezielt auffrischen

Lernende sehen nach längerer Pause eine kurze Auswahl bereits gelernter Themen
zur Wiederholung und können direkt einen Lerncheck öffnen.

**Randbedingungen.** Die Empfehlung erklärt ihr Auswahlkriterium. Bestehende
Einträge ohne Datum behalten „Gelernt“ und werden nicht als fällig dargestellt.

**Architektur.** Lernstand besitzt die lokalen Bestätigungszeitpunkte und
Wiederholungsregel. Themen erhält eine schmale Ergebnisliste für die Anzeige.
