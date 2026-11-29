# Story-Backlog

Dieses Backlog enthält nur geplante, noch nicht aktive Stories in vorgesehener Umsetzungsreihenfolge. Unmittelbar vor der Umsetzung erhält
jede Story eine eigene Änderungs-Spec unter
`docs/changes/active/`; danach wird sie aus dem Backlog entfernt. Die Spec dokumentiert RED → GREEN je Teil-Feature und ein Subagentenreview nach dem letzten GREEN der Story; reine Dokumentations-Stories sind vom Review ausgenommen.

Pro fachlichem Commit gelten höchstens zwei Vertikalen. Architekturausnahmen
brauchen eine eigene Spec mit Begründung und Architekturtests und heben diese Commitgrenze nicht auf. Zentrale
Dokumente werden erst mit der jeweiligen Umsetzung knapp um die dann geltenden Entscheidungen und nachgewiesenen Prüfungen ergänzt.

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
Die folgenden Stories zu Erzeugungsdialogen und Quellenimport bleiben getrennt.

**Akzeptanz:**
- Zwei unterschiedliche Audios ergeben jeweils den passenden Audiolink, Titel und die tatsächliche Laufzeit; ein absichtlich vertauschter oder veralteter Link verhindert die Übernahme.
- Die Ermittlung benötigt keine globale Zwischenablage. Kurzlinks und direkte Links werden anhand des tatsächlichen Ziels bewertet, nicht anhand einer einzigen angenommenen URL-Form.
- Öffentlicher Zugriff wird ohne Anmeldung geprüft. Notebook-Link, Anmeldeseite und Audio eines anderen Themas gelten nicht als erfolgreicher Nachweis.
- Wiederaufnahme desselben Auftrags erzeugt weder einen Doppelauftrag noch einen doppelten Quelleintrag; Download und Zuordnung sind vor der Integration geprüft.
- Fachlicher Mehrwert: eine weitere bisher nicht integrierte deutsche Primärquellen-Folge zu einem bestehenden Thema übernehmen. Falls dafür Erzeugung nötig ist, nur einen aktuell angebotenen kostenlosen Weg verwenden; vor Start lokalen und Studio-Bestand abgleichen. Bei laufender Erzeugung bestätigten Start und lokale Übergabe festhalten, anschließend auf Fortsetzungssignal warten. Fehlende kostenlose Wege privat nachweisen, kein Upgrade oder automatisches Warten.
- Gezielte RED-/GREEN-Tests für falsche Zuordnung und Wiederaufnahme sowie ein echter Übernahme-/Browsernachweis; private Produktionsdaten bleiben außerhalb von Git.

## NotebookLM-Beauftragung bei wechselnden Oberflächen zuverlässig abschließen

Im Ablauf zu [Spec 0091](../changes/implemented/0091-complete-extra-podcasts.md)
waren Quellenschaltflächen überlagert, Sprachauswahl und Erzeugungsschaltflächen
anders benannt und Freigabedialoge nach dem Speichern zunächst veraltet.
Wechselnde Oberflächen als erwartbaren Fall behandeln. Eine absichtliche
Variation zur Agentenabwehr ist lediglich eine unbestätigte Vermutung.

**Umfang:** vorhandenen Runner für den vertikalen Ablauf „geprüfte Quellen auswählen,
Deutsch/Format/Länge/Fokus einstellen, kostenlos absenden, Start bestätigen“ anpassen.
Grundlage: [Podcast-Ablauf](../content/notebooklm-podcasts.md), besonders „Bei geänderter Oberfläche“.

**Akzeptanz:**
- Repräsentative Varianten für Benennung, verzögertes Laden und überlagerte Steuerelemente sind durch isolierte UI-Tests abgedeckt; die Auswahl erfolgt semantisch und anhand fachlicher Zustände.
- Gespeicherter Linkzugriff und deaktiviertes Kopieren werden nach abgeschlossener Speicherung erneut geprüft. Ein kurzzeitig angezeigter Standardwert zählt nicht als Erfolg.
- Exakte Quellenmenge, Deutsch, detaillierte Analyse und Standardlänge werden vor Absenden geprüft; eine fehlende wesentliche Quelle verhindert die Produktion.
- Sofortige und spätere kostenlose Erzeugung werden berücksichtigt. Ein unklarer Start wird überprüft und niemals automatisch erneut abgesendet; weder Upgrade noch Zahlung wird ausgelöst.
- Fachlicher Mehrwert: genau eine weitere noch nicht beauftragte Primärquellen-Folge zu einem bestehenden Thema kostenlos beauftragen, sofern möglich. Auswahl und Primärquellen zuvor prüfen, unmittelbaren Start lokal belegen und ohne Fertigstellungs-Polling beenden; fertige Folge erst auf Fortsetzungssignal übernehmen.
- Ein nachvollziehbarer Helferaufruf genügt für den freigegebenen Ablauf; keine neu zusammengestellten Einzelbefehle je Thema. Quellenimport-Fallback und Audioübernahme werden nur soweit nötig angebunden, nicht erneut als eigene Lösungen gebaut.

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
- Herkunft, Originaladresse und fachliche Gleichwertigkeit sind nachvollziehbar. Importierter Inhalt wird im Quellendokument geprüft; Titel, Checkbox, KI-Zusammenfassung und abgelaufener Ladetimer allein reichen nicht.
- Eine wesentliche fehlende Passage oder nicht belegbare Herkunft hält die Beauftragung an. Fehlerhafte Importzeilen werden nicht versehentlich als ausgewählte Quellen gezählt.
- Reproduktion mit einer nicht importierbaren Dokumentationsdarstellung und einer geeigneten offiziellen Originalfassung; außerdem Negativtest mit unvollständigem oder fremdem Ersatz.
- Fachlicher Mehrwert: bei einem weiteren bestehenden Thema eine zusätzliche Primärquellen-Folge mit nachgewiesen vollständiger Auswahl kostenlos beauftragen, sofern möglich. Bestände vorher abgleichen, keine bereits gestartete Folge erneut absenden; bestätigten Start lokal nachweisen und danach ohne Warten übergeben.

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

## Technische Freigaben für Git-Metadaten im eigenen Worktree gezielt vermeiden

Klären, wie Rückfragen für `fetch`, Staging und freigegebene Commits aus dem
eigenen Worktree vermieden werden können. Bei Git-Worktrees liegen benötigte
Metadaten außerhalb des freigegebenen Arbeitsordners. Anderes Vorgehen, konkrete
Codex-Konfiguration oder eng begrenzte Git-Helfer prüfen; keine pauschale Shell-,
Git- oder Dateisystemfreigabe. Maßgeblich: [Worktree-Ablauf](../quality/worktrees.md).

**Akzeptanz:**
- Tatsächliche Metadatenpfade und erforderliche Operationen ermitteln; Entwickler-Checkout und dessen lokale `main`-Referenz bleiben geschützt.
- Ein bereits fachlich autorisierter Fetch-/Staging-/Commit-Ablauf im eigenen Worktree benötigt in zwei frischen Sessions keine wiederholte technische Freigabe für dieselben zulässigen Operationen.
- Gegenproben im isolierten Testrepository: falscher Worktree, fremde Änderungen und nicht beauftragter Push/Reset werden nicht durch die Ausnahme ermöglicht; kein Force-Push.
- Manuelle Abnahme und ausdrückliche Commit-/Push-Aufträge bleiben unabhängige fachliche Schranken. Technische Zulassung ist keine Veröffentlichungsfreigabe.
- Konkrete Reichweite und lokal gemessene Änderung der Rückfragen nachweisen; weitere Codex-Konfigurationsmöglichkeiten erst anhand aktueller offizieller Quellen bestätigen.

## Technische Freigaben für den lokalen Worktree-Schutzstatus gezielt vermeiden

Klären, wie der vorhandene `scripts/worktree-guard.ps1` seinen lokalen Schutzstatus
außerhalb von Git verwalten kann, ohne für jede zulässige Schutzoperation erneut
nachzufragen. Diese Freigabe ist vom Git-Metadatenzugriff getrennt. Begrenzter
Statuspfad, eindeutige Helper-Befehle, klarere Vorgaben und spezifische Codex-
Ausnahmen prüfen; keine pauschale Dateisystemfreigabe.

**Akzeptanz:**
- `review` und ein erlaubter Start-/Fortsetzungsablauf funktionieren in zwei frischen Sessions im vorgesehenen Arbeitskontext ohne wiederholte technische Nachfrage.
- Vorhandene Schutzfälle bleiben nachweislich wirksam: fremde/unterbrochene Sperre, falsche Sitzung oder falscher Turn, geänderter Übernahme-Fingerabdruck und beschädigter Status.
- Keine Altersheuristik, kein automatisches Umgehen einer laufenden Sitzung und keine Abschwächung von `review`/`recover`; Negativfälle mit isolierten Schutzdaten prüfen.
- Schreibrechte nur für erforderliche Statusoperationen und Ablage; keine fremden Sicherungen, Entwicklerdateien oder Git-Zustände verändern.
- [Worktree-Regeln](../quality/worktrees.md) bleiben maßgeblich. Unterstützte Konfiguration und verbleibende Rückfragen konkret belegen, private Schutzdaten nicht veröffentlichen.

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

## Technische Freigaben für Projektprüfungen außerhalb der Sandbox gezielt vermeiden

Klären, wie die autorisierten Silent-Runner und erforderlichen Browser-/Modelltests
ohne wiederholte technische Rückfragen ausgeführt werden können: geeigneter
Ausführungskontext, spezifische Codex-Ausnahmen, klare Vorgaben oder ein begrenzter
Prüfhelfer. Die Pflichtsuite erforderte nach einem SWC-Cacheproblem einen Lauf
außerhalb der Sandbox. Die Ursachenbehebung des Caches ist eine eigene Story;
hier geht es um die verbleibende Freigabegrenze. Keine allgemeine Ausführungsfreigabe.

**Akzeptanz:**
- Erforderliche Rechte, Kindprozesse, Caches, Loopback-Ports und Dateiziele der konkreten Projektprüfungen ermitteln; aktuellen offiziellen Konfigurationsstand prüfen.
- Derselbe freigegebene Prüfaufruf läuft in zwei frischen Sessions ohne wiederholte technische Nachfrage; Node 24, Silent-Runner und native Exitcodes bleiben nachweislich erhalten.
- Änderungen am Prüfcode, beliebige zusätzliche Shellbefehle und Aufrufe außerhalb des erlaubten Projekts sind nicht automatisch durch die Ausnahme gedeckt; Negativfälle sicher prüfen.
- Keine Pflichtprüfung auslassen, Tests abschwächen oder Sicherheitsprüfungen deaktivieren, um Rückfragen loszuwerden.
- Öffentlich nur die fachlichen Prüfergebnisse dokumentieren; konkrete Berechtigungsdiagnosen und vorher/nachher gezählte Rückfragen bleiben lokal. Vorhandene CI-Gates werden nicht nebenbei verändert.

## Node 24 für Entwicklung und CI vereinheitlichen

Die vorhandene Planung zur Node-24-Vereinheitlichung hier priorisiert fortführen,
nicht parallel duplizieren. Im Podcast-Ablauf genügte das Voranstellen des Node-
Verzeichnisses nicht für alle verschachtelten npm-Aufrufe: ein globaler Wrapper
konnte seine nebenliegende Node-Executable verwenden. Ein temporärer Delegator
stellte für die Pflichtsuite die prozessbezogene Auswahl sicher.

**Umfang:** vorhandene Node-24-Laufzeit gemäß [AGENTS.md](../../AGENTS.md) verlässlich
für Installation, Skripte, Kindprozesse, Tests und Builds verwenden. Tatsächliche
Engine-Anforderungen, Projektkonfiguration und CI vor Umsetzung prüfen; frühere
Versionsangaben sind kein aktueller Nachweis. Keine weitere lokale Node-Version
installieren, keine globalen Wrapper oder zentralen Node-Einstellungen ändern.

**Akzeptanz:**
- Ein dokumentierter Projekteinstieg meldet die tatsächlich verwendete Node-24-Version; auch verschachtelte npm-Aufrufe und Test-Kindprozesse verwenden diese Laufzeit.
- Ein synthetischer konkurrierender globaler Wrapper führt nicht unbemerkt zur falschen Laufzeit; fehlende/ungeeignete Runtime wird vor Installation erkannt.
- `npm ci`, Audit und Pflichtsuite laufen mit der festgelegten vorhandenen Node-24-Laufzeit; keine darauf zurückzuführenden Engine-Warnungen. CI und Entwicklungsdokumentation passen zu den geprüften Anforderungen.
- Andere Projekte und die globale Node-Auswahl bleiben unverändert. Diese Story bleibt von Sicherheitspatches und der allgemeinen Freigabekonfiguration getrennt.

## Nativen SWC-Cache im vorgesehenen Prüfkontext zuverlässig verwenden

Die Pflichtsuite konnte in der Sandbox native SWC-Bindings wegen der
Cache-Eigentümerprüfung nicht laden; mit der normalen Benutzeridentität lief sie
grün. Konkrete Identitäten, Pfade und Rohdiagnosen sind private lokale Daten.
Die Ursache reproduzierbar klären und den vorgesehenen Prüfkontext zuverlässig
einrichten, statt Prüfungen oder die Eigentümerkontrolle abzuschalten.

**Akzeptanz:**
- Ein kleiner isolierter Reproduktionsfall unterscheidet fehlende native Nutzlast, ungeeigneten Cache und unterschiedliche Ausführungsidentitäten.
- Kalter und warmer Start laden das benötigte native Binding im gewählten zulässigen Kontext reproduzierbar; betroffene Tooling-/Architekturtests sowie vollständige Pflichtsuite bestehen.
- Cache mit ungeeigneten Eigentümer-/Schreibrechten bleibt abgewiesen; kein globales Aufweiten von Verzeichnisrechten und keine Manipulation von Bibliotheks-Schutzprüfungen.
- Einrichtung ist worktree- und identitätsbewusst; keine Kopplung fremder `node_modules`. Falls sichere Sandbox-Nutzung technisch nicht unterstützt ist, den kleinsten notwendigen anderen Kontext belegen und an die separate Prüffreigabe-Story übergeben.
- Diagnose und Wiederaufnahme sind ohne komplette Neuinstallation nachvollziehbar; persönliche Cachepfade und Fehlerprotokolle bleiben lokal.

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

## Den sporadischen mobilen Quellen-E2E-Timeout ursächlich klären

Nach der letzten Ankerkorrektur bestanden 87 von 88 E2E-Tests; der bestehende
mobile Fall `e2e/verticals/topics/topic-sources.spec.ts` wartete beim ersten Thema
„Aufgaben mit Modell-Routing an passende Modelle verteilen“ bis zum 30-Sekunden-
Timeout auf dessen Schaltfläche. Die restlichen Fallfehler entstanden nach dem
Testabbruch. Ein vollständiger Lauf mit zwei Workern bestand anschließend alle
88 Tests. Damit ist weder Überlastung noch eine andere Ursache bewiesen.

**Akzeptanz:**
- Zuerst vorhandene lokale Artefakte und den Testaufbau prüfen; fehlende Belege als solche benennen. Instrumentierung erfasst bei Wiederholung Seitenzustand, Navigation und relevante Auslastung ausreichend zur Unterscheidung möglicher Ursachen.
- Standardparallelität und zwei Worker unter vergleichbaren Bedingungen gezielt vergleichen; Dauer und Streuung lokal erfassen, keine unbeschränkten Wiederholungen.
- Eine begründete Korrektur oder Ausführungsentscheidung mit mehreren erfolgreichen unabhängigen Durchläufen des betroffenen Falls und anschließend grüner Pflichtsuite nachweisen.
- Kein pauschales Erhöhen des Timeouts, Ausblenden des Falls oder grünes Melden aufgrund einzelner Erfolgszeilen. Echte Fehler bleiben trotz Retry sichtbar.
- Den [Silent-Runner und Diagnoseablauf](../quality/verification-strategy.md#lange-browserläufe-diagnostizieren) erhalten; Rohdiagnosen außerhalb von Git.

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
- Die KI: Das LLM, hier in der Regel Codex, die große Teile der Entwicklung durchführt

Bezeichnungen überall IN DER DOKUMENTATION umbenennen. Auch ins glossar eintragen, auch mit englischen Übersetzungen.
- NICHT in der Oberfläche umbenennen!
- NICHTS in den bereits umgesetzten Stories umbenennen!

## OWASP Dependency Check einbinden

OWASP Dependency Check einbinden?
- Bringt uns das was? Oder haben wir schon etwas, das das Problem löst?

- Immer? Nach jeder Änderung von... was? Am Ende vor dem Commit? Vor jedem install...?

## Prozess schärfen, ggf. vereinfachen
Prozess schärfen, ggf. vereinfachen
- Entwickeln immer in dem Workspace, der für die Session gewählt wurde?
- Vorher immer den aktuellen Stand holen?
- Immer in einem separaten Branch entwickeln?
- Nach dem manuellen Test (also am Ende) den Branch auf origin/main rebasen / mergen?
- Am Ende automatisch nach origin/main pushen?
  - Noch einmal Tests laufen lassen, falls rebaset oder speziell gemergt wurde?
  - Sicherstellen, dass auch bei mehreren parellel laufenden Sessions der Push nichts überschreibt?
- Workspace des Entwicklers immer unangetastet lassen?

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
        - Auf Secrets prüfen (z.B. mit TruffleHog?!)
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

## Initial in einem Projekt angewendet / umfassend in einem Projekt umgesetzt

Zusätzlich zu "nicht gelernt" / "gelernt" gibt es einen weiteren Status je Thema: Die Praxiserfahrung (--> Glossar!).

Praxiserfahrung wird manuell angegeben - dazu gibt es in der Themenliste (--> Glossar!) ein weiteres Icon rechts neben dem Testfragen-Icon,
das eine kleine Ansicht öffnet.

- Die neue Ansicht ist gestaltet wie die Testfragen-Ansicht (Lernchecks)
- Der Benutzer wählt dort manuell zwischen:
    - Nicht angewendet
    - Initial in einem Projekt angewendet
    - Umfassend in einem Projekt umgesetzt
    - In Leib und Blut übergegangen (bitte weniger emphatisch formuliert)
- Es muss 1 Auswahl getroffen werden, die Auswahl wird sofort gespeichert
- Alternativ kann der User auch abbrechen, denn bleibt die bisherige Auswahl erhalten.

Implizit gilt für alle (alten und neuen) Themen: "Nicht angewendet"

Die Praxiserfahrung wird (analog zum grünen Haken für "gelern") in der Themenliste durch ein Symbol angezeigt.

- Nicht angewendet: Kein Symbol
- Initial in einem Projekt angewendet: Symbol soundso
- Umfassend in einem Projekt umgesetzt: Symbol soundso
- In Leib und Blut übergegangen: Symbol soundso
- Falls nötig werden Symbole nach den Projektregeln als Grafiken erzeugt (oder textuelle Zeichen in einer Farbe)

## Nichtbestehen auf Wunsch lokal speichern

Hat der User einen Lerncheck zu Ende durchgeführunt und NICHT bestanden, erhält er beim Verlassen der Übersicht eine Rückfrage: "Thema auf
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

Die sechs Grundlagenthemen erscheinen als frei navigierbare grafische Landkarte mit fachlichen Querverbindungen. Lernende können jedes Thema
ohne Sperre auswählen. Die vorhandene zugängliche Liste bleibt als Fallback nutzbar, auch wenn die Grafik ausfällt. Die Landkarte liest
Themen und bestätigten Lernstand nur über kleine öffentliche Verträge und delegiert Änderungen an die zuständige Vertikale.
Browser-E2E-Tests prüfen Auswahl, Querverbindung und Listenfallback.

Falls wir inzwischen den 01.12.2026 oder später haben, werden in dieser Story die Quellen der vorhandenen Themen zu `AGENTS.md`,
Research/Plan/Tasks und OpenSpec erneut fachlich geprüft und bei Bedarf aktualisiert. - Falls Datum noch nicht erreicht, dann diesen Auftrag
in die nächste Story verschieben.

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

Lernende erkennen bei einem geänderten oder ersetzten Thema das geänderte fachliche Prüfdatum und gegebenenfalls einen Nachfolger. Ein archiviertes
Thema bleibt lesbar, damit frühere Lernschritte nachvollziehbar sind. Redaktionell werden fachliche Prüfung und bloße Textänderung getrennt
erfasst. Tests prüfen Archivierung und Nachfolgerhinweis.

Vertikale: Themen

Dokumentation nach Umsetzung: Archivierungs- und Nachfolgerregeln knapp in Produktstand und redaktioneller Richtlinie ergänzen.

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

## Inhaltsversionen von Themen und gelerntem Stand berücksichtigen

Erst mit dieser Story erhalten Themen fachliche Inhaltsversionen. Jede Änderung an einem Thema erzeugt eine neue Inhaltsversion. Zusätzliche
Fragen dürfen jederzeit zu einer bestehenden Inhaltsversion hinzukommen, ohne deren Nummer zu ändern. Quellen und Fragen sind jeweils einer
konkreten Inhaltsversion zugeordnet.

Wird ein Thema beantwortet, wird die zugehörige Inhaltsversion beim Speichern des Lernstands mitgeführt. Die Anzeige unterscheidet, ob ein
Thema in der aktuellen Inhaltsversion oder nur in einer älteren gelernt wurde. Ein späterer Versionswechsel löscht den bisherigen Lernstand
nicht. **Offene Frage für die spätere Spec:** Wird die Version schon nach jeder Antwort oder erst nach bewusster Bestätigung dauerhaft
gespeichert? Die Änderungs-Spec legt außerdem die genaue Versions- und Migrationsregel fest, auch für Lernstand ohne bisherige
Inhaltsversion und für reine Quellenänderungen. Browser-Tests prüfen Lernen, Versionswechsel, ältere Lernstände und zusätzliche Fragen ohne
Versionswechsel.

Bis zur Umsetzung dieser Story gibt es keine fachlichen Inhaltsversionen. Eine technische App- oder Buildnummer der Themen ist davon getrennt.
Die betroffenen Vertikalen Themen, Lernchecks und Lernstand werden für die Umsetzung in Schritte mit höchstens zwei Vertikalen pro
fachlichem Commit geschnitten.

Dokumentation nach Umsetzung: Versionsregeln und Bezug von Fragen, Quellen und Lernstand knapp in Produktstand, Architektur und
redaktioneller Richtlinie ergänzen.

## Persönlichen Zustand ohne Login zwischen Geräten synchronisieren

Lernende können ihren bestätigten persönlichen Zustand bewusst zwischen Geräten abgleichen, ohne Login oder serverseitige
Benutzerverwaltung. Die Änderungs-Spec prüft vor der Implementierung eine sichere, praktikable Lösung und legt Zustimmung,
Konfliktbehandlung, Löschung und Ausfallverhalten fest. Die bestehende lokale Nutzung bleibt unabhängig von einer Verbindung möglich.
Browser-Tests prüfen Abgleich, Konflikt und Offline-Fallback.

Vertikalen: Lernstand, PWA/Zuverlässigkeit

Dokumentation nach Umsetzung: Tatsächlichen Datenfluss, Grenzen und Sicherheitsentscheidung knapp in Produktstand und Architektur ergänzen.
