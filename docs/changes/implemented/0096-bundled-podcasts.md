## Mitgelieferte Podcasts ermöglichen mit paralleler Abspielfunktion
Ziel:
- Die Anwendung ermöglicht als Quellen nicht nur Links auf Podcasts, sondern auch Podcasts, die im Repo liegen.
- Bei der Anzeige bei den Quellen soll das Veröffentlichungsdatum angezeigt werden, damit der Lernende die Aktualität der Informationen einschätzen kann. Anzeige nach dem (de) in der Form "Dez 26"
- Der Lernende soll die Podcasts abspielen können - ohne Download und auch während er in der Anwendung weiter navigiert.
  - Player-Funktionalität mit Pause und zeitlicher Navigation.
  - Download sollte alternativ möglich sein.
  - Technologie soll für Windows und Android geeignet sein (kein Android zum Test installieren!)
  - Wenn das mit Standard-Browsermitteln allein nicht geht, dann lass drei Subagenten drei GUI-Entwürfe machen. Professionelle Design-Sprache, einheitlich über die Vertikalen. Solltest du dazu eine eigene Seite implementieren, dann mach dazu eine neue Vertikale
- Als Beispiel lade einen der bereits integrierten NotebookLM-Podcasts herunter und integriere ihn als "mitgelieferten" Podcast in die App. Entferne den Web-Link aus der App. Wenn dieses NotebookLM-Notebook nur diesen Podcast hat dann lösche dieses Notebook.

Ich möchte wenige Freigaben haben. Ggf. Skripte schreiben, damit ich nicht jeden einzelnen Browser-Klick bestätigen muss.

## Umsetzung und Abnahme

- Vertikalen: Themen und Audioplayer. Die auf Nutzerwunsch ergänzte Vertikale Audioplayer kapselt Browsersteuerung, Wiedergabezustand, Fehlerbehandlung und Oberfläche. Sie stellt einen Startaufruf mit Titel und URL sowie die Playeransicht bereit.
- Themen behält Katalog, Quellenanzeige und Download und meldet die Wiedergabeabsicht über einen eigenen Callback. App verbindet die beiden öffentlichen Verträge und platziert die Ansicht im allgemeinen unteren Layoutbereich außerhalb der wechselnden Ansichten. Der Platzbedarf ist Teil des App-Layouts. Keine neue Seite oder Bibliothek.
- Ein standortbezogener Audiopfad liefert die bestehende NotebookLM-Folge „Die Context7 Versionsfalle bei Spring Boot“ im statischen Build aus. Der Text der Folge und ihre bisherigen Themenquellen werden unverändert übernommen ([fachliche Prüfung und Downloadnachweis](0091-complete-extra-podcasts.md#nachweise)).
- Für die Beispielfolge gilt der belegte Tag der ersten öffentlichen Aufnahme in den Lernluchs-Katalog (29.11.2026). Bei Quellen ohne bekanntes Datum bleibt die Anzeige frei; Prüftag und Veröffentlichungsdatum bleiben unabhängig. Das Format folgt dem Muster „Dez 26“.
- Bisherige lokale Gehört-Markierungen der Folge behalten ihren gespeicherten Schlüssel. Der alte Link entfällt in der Oberfläche.
- Die Folge lädt erst nach Start oder Download. Standard-Browsersteuerung für Pause und Zeitsprung; die Bedienleiste bleibt beim Wechsel zu einem anderen Thema, zur Hilfe oder zu einem Lerncheck bedienbar.
- Abnahme auf Windows in breiter und schmaler Browseransicht: Quelle öffnen, Datum und Download sehen, Wiedergabe starten, Ansicht wechseln, Zeitposition verändern und pausieren. Die Folge muss über den GitHub-Pages-Basispfad erreichbar sein. Android wird über das mobile Chromium-Projekt abgedeckt; kein Android-Gerät oder Emulator vorgesehen.
- Das ursprüngliche Notebook nur dann zur Löschung vorlegen, wenn der Studio-Inhalt eindeutig auf diese Folge beschränkt und die lokale Kopie bestätigt ist.

## Nachweise

- Startbasis: sauberer zugewiesener Codex-Worktree, neue Story auf `codex/bundled-podcasts` aus aktuellem `main` (6a654d9).
- Veröffentlichungsdatum: öffentlich verlinkte Folge und 14:01 Laufzeit sind im Protokoll zur früheren Integration belegt; Erstaufnahme in den Themenkatalog am 29.11.2026 (74a8bbd). Ein davon abweichendes Freigabedatum in NotebookLM ist nicht belegt. Versionierte M4A-Datei gegen den Originaldownload geprüft: 10.270.099 Byte, identische SHA-256-Prüfsumme.
- RED: Katalogtest erwartet die mitgelieferte Datei anstelle des externen Links (1 fachlich fehlgeschlagen, 26 übersprungen; 2,48 s; Exitcode 1). Desktop-E2E erwartet das Veröffentlichungsdatum in der Quellenzeile (1 fachlich fehlgeschlagen; 11,29 s; Exitcode 1).
- GREEN: Katalogsuite 27 bestanden (2,40 s, Exitcode 0). Gezielter Chromium-E2E für Desktop und Mobil 2 bestanden (4,94 s, Exitcode 0). Er bestätigt Datum, Download-Attribut, alte Gehört-Markierung, Medienabruf nach Wiedergabestart, fortgesetztes Abspielen beim Ansichtswechsel sowie Pause und Zeitsprung.
- Einmaliges fokussiertes Subagentenreview gegen 6a654d9: Scrollbereich der Detailansicht endet oberhalb des Players, Quellenzeile aus der Listenkomponente gelöst und Datumsbeleg präzisiert. Erweiterter Desktop-/Mobil-E2E bestätigt erfolgreichen M4A-Download und Weiterlaufen im Lerncheck (2 bestanden, 6,59 s, Exitcode 0).
- Abschließende Pflichtsuite nach Vertikalextraktion mit Node 24.22.1: `check` mit Pages-Basispfad `/lernluchs/` bestanden (117,29 s, Exitcode 0), darunter 252 Unit-/Komponententests (83,50 s), 38 Inhaltsprüfungen (3,37 s), 12 Runner-Selbsttests, 4 Vertikalgrenztests, Formatierung, Lint, Typen, Architektur, Lizenzen und Produktionsbuild. Audit ohne Schwachstellen bei unverändertem Abhängigkeitsstand. Echte Modelltests 42 bestanden (15,15 s, Exitcode 0), vollständige lokale Desktop-/Mobil-Chromium-E2E 94 bestanden (149,72 s, Exitcode 0). Vertikalumfang Audioplayer und Themen sowie Whitespace geprüft.
- Lokaler Produktionsbuild in Chrome: Wiedergabe vom Pages-Pfad `/lernluchs/podcasts/context7-spring-boot.m4a` und überdeckungsfreie Detailansicht bestätigt. Beim Schließen verschwindet der Layoutbereich und das Audioelement gibt die Quelle frei. Bereits vor der Extraktion waren Datum, native Steuerung, Weiterlaufen beim Wechsel zur Hilfe und Zeitsprung mit Pause geprüft; der Server lieferte einen M4A-Bytebereich mit HTTP 206.
- Manuelle Browserabnahme und Commit-Freigabe erfolgt. Die Löschung des ursprünglichen NotebookLM-Notebooks wurde bestätigt.
- Vertikalextraktion auf Nutzerwunsch: RED im öffentlichen Einstiegspunkttest, da `audio-player` noch fehlte (1 fachlich fehlgeschlagen und 1 bestanden, 28,62 s, Exitcode 1). GREEN nach Extraktion mit 7 Architektur-/App-Tests (12,07 s, Exitcode 0) und 2 Desktop-/Mobil-E2E (10,54 s, Exitcode 0). Der Browsertest liegt als Zusammenspiel der Vertikalen unter `e2e/app` und bestätigt zusätzlich das Schließen des Players im Lerncheck.
- Fokussiertes Subagentenreview der wiedereröffneten Änderung: Vertikalgrenzen bestätigt. Sichtbarkeit des Wurzelelements als Layoutvertrag dokumentiert und im E2E beim Öffnen und Schließen geprüft. Ungenutzte URL aus dem React-Zustand entfernt. Der Vorschlag, das bestehende Wiederanlaufverhalten nach einem Medienladefehler zu ändern, liegt außerhalb der verhaltenserhaltenden Extraktion.
