# Story-Backlog

Dieses Backlog enthält nur geplante, noch nicht aktive Stories in vorgesehener Umsetzungsreihenfolge. Unmittelbar vor der Umsetzung erhält
jede Story eine eigene Änderungs-Spec unter
`docs/changes/active/`; danach wird sie aus dem Backlog entfernt. Die Spec dokumentiert RED → GREEN je Teil-Feature und ein Subagentenreview nach dem letzten GREEN der Story; reine Dokumentations-Stories sind vom Review ausgenommen.

Pro fachlichem Commit gelten höchstens zwei Vertikalen. Architekturausnahmen
brauchen eine eigene Spec mit Begründung und Architekturtests und heben diese Commitgrenze nicht auf. Zentrale
Dokumente werden erst mit der jeweiligen Umsetzung knapp um die dann geltenden Entscheidungen und nachgewiesenen Prüfungen ergänzt.

## Relevanz einer Technik durch ein Symbol darstellen

Vor jeder Primär- und Sekundärquelle erscheint in der späteren Umsetzung
ein Relevanzsymbol, gegebenenfalls hinter dem Mediensymbol. Es zeigt, wie die
beschriebene Technik, Technologie oder das Werkzeug aktuell für die
KI-unterstützte Java- oder Webentwicklung einzuordnen ist. Die Bewertung gilt
zentral pro Technik und Einsatzkontext für alle Lernenden. Quellen zur selben
Technik im selben Einsatzkontext zeigen das gleiche Symbol. Das Alter und der
Primär-/Sekundärstatus einer Quelle verändern die Anzeige nicht.

| Kategorie | Wann sie gilt | Symbolentwurf |
| --- | --- | --- |
| Grundlagenwissen | Die Methode bleibt über Werkzeuge und Modellgenerationen hinweg nützlich. | Offenes Buch |
| Bewährt | Mehrere unabhängige Praxiseinsätze belegen den Nutzen für die konkrete Aufgabe. „De-facto-Branchenstandard“ erfordert zusätzlich belegte breite Nutzung im betreffenden Ökosystem. | Schild mit Haken |
| Im Aufwind | Praxiseinsatz und Verbreitung nehmen erkennbar zu. Erste belastbare Belege zeigen Nutzen. | Steigender Trendpfeil mit Knick |
| Experimentell | Prototypen oder Pilotversuche zeigen Potenzial. Für den verlässlichen Alltagseinsatz fehlt noch Erfahrung. | Laborkolben |
| Verliert an Bedeutung | Eine Ablösung, Abkündigung oder anhaltend rückläufige Nutzung ist belegt. | Drei absteigende Balken auf einer Grundlinie |
| Noch offen | Die Belege fehlen, widersprechen sich oder betreffen eine andere Version oder Aufgabe. | Fragezeichen im Kreis |

### Bewertungsregel

1. Technik und Einsatzkontext benennen, einschließlich Aufgabe und
   relevanter Umgebung. Eine Version gesondert bewerten, wenn sich ihre
   Einsatzmöglichkeiten wesentlich unterscheiden.
2. Belege passend zur Aussage auswählen. Vergleichsversuche und unabhängige
   Praxisberichte stützen den Nutzen. Reale Integrationen und ihre Entwicklung
   stützen Verbreitung und Trend. Release Notes und Wartungszusagen stützen
   Reife und Support. Suchinteresse allein reicht für „Im Aufwind“ nicht aus.
   [Zehn Ermittlungswege nach Aussagekraft](ai-technology-relevance.md)
3. Redaktionell eine Kategorie auswählen und zentral mit Kurzbegründung,
   Belegen und Prüftag festhalten. Treffen mehrere Kategorien zu, entscheidet
   die für die Lernpriorisierung wichtigste Information. Eine Abkündigung kann
   beispielsweise trotz breiter Nutzung für „Verliert an Bedeutung“ sprechen.
   Bei deutlich widersprüchlichen Befunden den Entwickler informieren und
   „Noch offen“ wählen, solange der Widerspruch ungeklärt bleibt. Neue
   belastbare Befunde lösen eine erneute Prüfung aus.

### Anforderungen an die spätere Anzeige

Die [abgenommenen Symbolentwürfe](assets/relevance-symbols.svg) liegen als
SVG-Vorlage mit Ansichten in 48 und 16 Pixeln vor. Die Anzeige wird in einer
separaten Sitzung umgesetzt.

Die Symbole verwenden eine einheitliche Strichstärke und unterscheiden sich
in ihrer Form auch bei kleiner Darstellung und ohne Farbe. Die Kategorie ist
als zugänglicher Text verfügbar, auch für Tastatur- und Touch-Nutzung.

Notiere an zentraler Stelle, dass alle Vertikalen deep modules sein sollen - passe ggf. dazu Code an oder lege wenige Stories dazu an.

## Lesezeit / Laufzeit / ...
Jede Quelle soll eine Zeit anzeigen - analog zu den Podcast-Laufzeiten.

Ziel ist, dass der Lernende bei jeder Quelle den zu erwartenden zeitlichen Aufwand einschätzen kann, um die Quelle zu verstehen.
Dann kann er gut wählen, womit er sich als nächtes beschäftigt.

Bei Texten eine realistische Lesezeit, die auch ein Verstehen miteinschließt.
- Rechne für englische Quellen einen realistischen Aufschlag für Nichtmuttersprachler ein.
- Zur Verständniszeit: Geh von einem Leser aus, der Senior Entwickler ist und die vorangegangenen Themen schon beherrscht.

Bei Medien die Laufzeit.

## Praxisziele
Bei jedem Thema soll es Praxisziele geben.
- Die Praxisziele werden in einem separaten Abschnitte unter den Quellen genannt, über den redaktionellen Metadaten.
- Praxisziele sind kurze Phrasen in der Art "AGENTS.md in einem Projekt verwendet", "Projektregeln gezielt aus AGENTS.md ausgelagert", "Datenstrukturen, Pseudocode und Gegenbeispiele skizziert" etc.
  - Text vielleicht ebenso in kursiv wie die Anker-Beschreibungen? 
- 1 bis 4 Praxisziele je Thema
  - Nicht künstlich erhöhen. Praxisziele nicht trennen, wenn man sie ohnehin gemeinsam erreichen würde.
  - Gibt es mehrere alternative Technologien oder Ansätze (die man nicht zugleich durchführen würde), sind auch mehr Praxisziele zugelassen, z.B. "Spec Kit im Projekt eingesetzt", "Kiro im Projekt eingesetzt" etc.
  - Effektiv soll das gesamte Kernkonzept nahtlos durch die Praxisziele abgedeckt sein. ("Anwendung in der Java- und Webentwicklung" braucht nicht abgedeckt zu sein.) 
  - Die Praxisziel-Beschreibung soll technologieneutral sein (außer das Ziel IST GERADE die Verwendung von Context7 o.Ä.).
  - Praxisziele sind keine BEISPIELE - sondern eher Teilthemen.
- Die Praxisziele lassen sich genauso manuell abkreuzen (und wieder "entkreuzen") wie die Quellen. Sie werden genauso gespeichert.
- Themenliste: Sobald mindestens eine Praxisziel angekreuzt (erreicht) ist, zeigt die Themenliste rechts vom Haken (vor dem Lerntest-Symbol) ein Symbol, das anzeigt, wie groß der Anteil der der erreichten Praxisiele ist (keine Zahlen, nur Symbol). Das Symbol zeigt z.B. dass man die Hälfte der Praxisziele erreicht hat. Ganz klar und befriedigend ist die Anzeige für vollständig erledigte Praxisziele.
  - Schlag dafür 3 GUI-Alternativen vor. Eine Kreis-Sektordarstellung und zwei weitere (Subagenten).
- Ergänze das Glossar

Mit den Praxiszielen kann der Lernende festhalten, welche Themen / Teilthemen er bereits in der Praxis (in eigenen PRogrammen / Projekten) verwendet hat - und welche eben noch nicht. Das erhöht die Verknüpfung mit eigenen Erfahrungen und bestenfalls den Lernerfolg.

WENN DIR ETWAS VERKNÜPFTES AUS EINFÄLLT (GAMIFICATION), DAS MAN HIER MIT ENTWICKELN KÖNNTE, MACH EINEN VORSCHLAG!

## Gamification Patterns auflisten, dann jeweils vorschläge für LL, dann Stories
20 Gängige Gamification Patterns auflisten priorisiert nach Häufigkeit der Verwendung und Erfolgsaussichten

Dann jeweils für jedes Pattern Vorschläge an den Entwikckler, wie es in Lernluchs integriert werden könnte

Nach Abstimmung mit dem Entwickler konkrete Stories anlegen, priorisiert nach Erfolgsaussichten für erhöhte Leselust und erhöhten Lernerfolg

## Kreativitätstechnik Bisoziation
Ziel: Neue Stories für (innovative) Funktionen für Lernluchs um die Leselust / den Lernerfolg / die Motivation zu steigern

Erster Schritt:
10 Bisoziationspartner finden (z.B. andere Anwendungstypen, andere Lernverfahren, andere Lerninstitutionen, andere Lebensbereiche)

Je Partner mindestens 2 innovative Funktionen finden (Fleißbienchen für mehr, wenn sie gut sind), um die Leselust / den Lernerfolg / die Motivation zu steigern.

Funktionen dem Entwickler vorstellen, priorisiert, nummeriert.

Entwickler wählt aus, neue User Stories.

## Link kann nicht geladen werden. Wurde die Datei gelöscht?
Link kann nicht geladen werden. Wurde die Datei gelöscht?
Wie stellt man aktuell lokale KI zur Verfügung? Inference Server, Vllm, Llamacpp, Audit trails,  Q3,  FTS5, BionicGPT, Everything-is-Context - https://notebook.google.com/notebook/ccc77b9c-48ac-4ee7-bb75-fe264f6228b7/artifact/4245dcff-163b-4952-8567-c07a1

## Automatische Diagonse nach fehlgeschlagenen CI-Läufen
Bei jedem fehlgeschlagenen CI-Lauf startet automatisch eine Diagnose und meldet dem Entwickler die betroffene Prüfung samt Befund.

## Podcast Lokale KI einbinden
Den fertigen Podcast für lokale KI als Sekundärquelle einbinden:
https://notebooklm.link.google/MeSnZ81GDllW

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

## Secret-Scan mit Gitleaks
Ein separater Secret-Scan mit Gitleaks, würde zusätzlich versehentlich eingecheckte Schlüssel oder Tokens finden.

## Kann man Inhalte auch als pre-commiit Hook o.Ä. verlässlich algorithmisch prüfen? Und Mds auslichten
Kann man Inhalte auch als pre-commiit Hook o.Ä. verlässlich algorithmisch prüfen? Und Mds auslichten?

## Welches ist die code-mäßig größte Vertikale
Welches ist die code-mäßig größte Vertikale? Kann man den Code in zwei oder drei Vertikalen (deep modules) aufteilen, ohne dass die Wartbarkeit sinkt und der Code weniger intuitiv wird?

Ziel:
- Änderungen am Rest (nach der Ausgliederung) ist einfacher, schneller und risikoloser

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

## Das Ergebnis eines Themas vor dem Einstieg erkennen

Lernende sehen beim Öffnen eines Themas, welche konkrete Entscheidung oder
Tätigkeit sie danach besser beherrschen, und wählen passend zu ihrer Arbeit.

**Randbedingungen.** Lernziel und Alltagsanker ergänzen sich. Das Lernziel
benennt das Ergebnis, der Alltagsanker die Ausgangssituation.

**Architektur.** Themen besitzt das öffentliche Lernziel und seine Anzeige.
Bestehende Themen bleiben auch ohne nachgepflegtes Lernziel lesbar.

## Bei einer konkreten Aufgabe gezielt zwischen Treffern wählen

Lernende grenzen eine ergebnislose oder zu breite Suche ein und finden einen
passenden Einstieg, etwa für die Abnahme einer KI-unterstützten Änderung.

**Randbedingungen.** Die Hilfe berücksichtigt aktive Filter und bietet bei
unabhängig geprüften Beispielsuchen nachvollziehbare nächste Schritte.

**Architektur.** Themen leitet die Hinweise aus lokalem Filterzustand ab.
Suchtexte bleiben flüchtig, und das Modell liefert weiterhin Themenfilter.

## Lese- und Hörzeit vor der Auswahl abschätzen

Lernende sehen getrennte Zeitangaben für den Einstiegstext und mitgelieferte
Podcasts und wählen etwas, das in ihre Pause oder Fahrt passt.

**Randbedingungen.** Lesezeiten sind als Schätzungen erkennbar. Hörzeiten
beziehen sich auf die konkrete Folge. Fehlende Angaben bleiben erkennbar.

**Architektur.** Themen besitzt die Anzeige. Audiodauern werden mit den
öffentlichen Inhalten bereitgestellt, ohne Dateien beim Listenaufbau abzurufen.

## Aus einem Lernpfad direkt in die nächste Lerneinheit starten

Lernende sehen bei einem gewählten Lernpfad den nächsten sinnvollen Einstieg
und können ihn öffnen, ohne die Themenfolge selbst rekonstruieren zu müssen.

**Randbedingungen.** Die Empfehlung nutzt die kuratierte Reihenfolge und den
Status „Gelernt“. Ein Thema kann übersprungen werden, und ein vollständig
gelernter Pfad bietet einen verständlichen Abschluss.

**Architektur.** Themen bestimmt die Empfehlung aus der Pfadfolge und
übergebenen Themen-IDs. Lernstand bleibt Eigentümer des gespeicherten Status.

## Bei einer Lerncheck-Erklärung direkt zum passenden Beleg springen

Lernende gelangen von einer Erklärung möglichst direkt zur belegenden Passage
und können nachvollziehen, weshalb eine Antwort zutrifft oder fehlgeht.

**Randbedingungen.** Redaktionell geprüfte Abschnitte oder Audiozeitpunkte
werden angezeigt, wenn sie stabil referenzierbar sind. Andernfalls bleibt die
Quellenseite mit einem verständlichen Fundstellenhinweis erreichbar.

**Architektur.** Lernchecks besitzt die Fundstellen der Erklärungen und
verwendet den bestehenden Vertrag für Themenquellen.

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

**Randbedingungen.** Baut auf [Lese- und Hörzeit vor der Auswahl abschätzen](#lese--und-hörzeit-vor-der-auswahl-abschätzen)
auf. Das Ergebnis nennt Dauer und Medium je Angebot und macht sichtbar, wenn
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

## Die Kernaussage einer Folge im Transkript nachschlagen

Lernende finden Fachbegriffe, Codebezeichner und Kernaussagen einer Folge als
lesbaren Text und können sich beim Hören abschnittsweise orientieren.

**Randbedingungen.** Einstieg mit einer redaktionell geprüften Abschrift zu
einer ausgelieferten Folge. Fachbegriffe und Referenzen sind am Audio geprüft.

**Architektur.** Themen liefert das Transkript als statischen Inhalt zur
passenden Audiofassung aus. Die Anzeige setzt keinen Player voraus.

## Den nächsten Praxisschritt nach einem Thema ausprobieren

Lernende wenden eine Methode an einem überschaubaren Beispiel an, etwa indem
sie für eine KI-unterstützte Änderung überprüfbare Abnahmekriterien formulieren.

**Randbedingungen.** Eine erste Aufgabe enthält Ausgangssituation, erwartetes
Ergebnis und Kriterien zur eigenen Prüfung. Sie funktioniert mit einem
bereitgestellten Beispiel ohne Zugang zu einem KI-Dienst.

**Architektur.** Themen besitzt die öffentliche Aufgabe. Arbeitsergebnisse
verbleiben bei den Lernenden. Der Status „Gelernt“ bleibt an den Lerncheck gebunden.

## Eine Entscheidung mit einem ausgearbeiteten Beispiel vergleichen

Lernende vergleichen nach einer eigenen Entscheidung zwei plausible
Lösungswege und erkennen, wann welcher Weg im Projekt passt.

**Randbedingungen.** Baut auf [Den nächsten Praxisschritt nach einem Thema ausprobieren](#den-nächsten-praxisschritt-nach-einem-thema-ausprobieren)
auf. Die Beispiele erläutern Voraussetzungen und Folgen am selben Fall.
Lernende können den Vergleich selbst aufdecken.

**Architektur.** Themen besitzt Beispiele und Kriterien. Die Ansicht braucht
weder Eingabespeicherung noch KI-Bewertung.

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

## Eine Methode zum Einsatz im eigenen Projekt mitnehmen

Lernende kopieren eine kurze, quellengebundene Checkliste zu einer Methode und
können sie beim nächsten Review oder bei einer Planung direkt verwenden.

**Randbedingungen.** Die erste Checkliste benennt konkrete Prüfschritte,
Geltungsbereich und Fundstelle. Kopieren ist eine bewusste Aktion.

**Architektur.** Themen besitzt die Checkliste und ihre Quellenbezüge. Die
App speichert keine Kopie des Zwischenablageinhalts.

## Einen fälligen Technikstand vor der Anwendung einordnen

Lernende erkennen bei einer zeitabhängigen Empfehlung, worauf sich die
fachliche Prüfung bezog und wo sie eine neuere Aussage selbst überprüfen können.

**Randbedingungen.** Redaktionell eingeordnete Versions- oder Geltungsbereiche
und Primärquellen sind bei den betroffenen Aussagen sichtbar. Eine fällige
Prüfung wird als solche gekennzeichnet.

**Architektur.** Themen besitzt Prüfdatum und Geltungsbereich in strukturierten
öffentlichen Metadaten. Die App fragt externe Quellen beim Anzeigen nicht ab.

## Nach einem Lerncheck gezielt die eigene Verständnislücke schließen

Lernende öffnen nach einer falschen Antwort gezielt den passenden
Themenabschnitt und können ihr Verständnis im nächsten Durchlauf prüfen.

**Randbedingungen.** Der Hinweis ergibt sich aus den konkreten Antworten des
abgeschlossenen Durchlaufs und führt zu einem redaktionell geprüften Abschnitt.

**Architektur.** Lernchecks leitet den Hinweis aus dem flüchtigen Ergebnis ab.
Themen besitzt die Einstiegspunkte. App verbindet beide über stabile Referenzen.

## Ein hilfreiches Thema für den nächsten Arbeitstag vormerken

Lernende merken ein Thema direkt beim Lesen vor und finden es später in einer
lokalen Merkliste wieder, etwa zur Vorbereitung auf ein Review.

**Randbedingungen.** Themen lassen sich hinzufügen und entfernen. Die Liste
bleibt nach einem Reload erhalten und funktioniert für jeden Lernstand.

**Architektur.** Lernstand besitzt die lokale Merkliste nach Themen-ID. Themen
stellt die Aktionen und die Anzeige über Props bereit.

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

## Mitgelieferte Folgen bewusst für unterwegs bereithalten

Lernende wählen Folgen für eine Fahrt aus und sehen vorab, welche bereits
vollständig heruntergeladen und ohne Verbindung abspielbar sind.

**Randbedingungen.** Baut auf [App installieren und Kernabläufe offline nutzen](#app-installieren-und-kernabläufe-offline-nutzen)
auf. Auswahl, Speicherbedarf, Abbruch, erneuter Versuch und Entfernen sind
sichtbar. Nur vollständig verfügbare Dateien werden als offline abspielbar angezeigt.

**Architektur.** Die Offline-Funktion verwaltet den versionierten Mediencache.
Audioplayer spielt die bereitgestellte Fassung über seinen öffentlichen Vertrag.

## Einen vollständigen Entwicklungsfall als Lernprojekt durchspielen

Lernende führen an einem Beispiel eine KI-unterstützte Änderung vom Auftrag bis
zur Abnahme durch und verbinden die Methoden aus den einzelnen Themen.

**Randbedingungen.** Der erste Fall enthält Ausgangslage, Arbeitsmaterial,
Zwischenentscheidungen und prüfbare Abnahmekriterien. Er ist mit
bereitgestellten KI-Beispielausgaben ohne externes Konto durchführbar.

**Architektur.** Themen besitzt den statischen Fall und stabile
Themenreferenzen. Die Arbeit am Fall bleibt bei den Lernenden.
