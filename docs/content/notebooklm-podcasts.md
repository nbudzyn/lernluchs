# Podcasts aus Primärquellen mit NotebookLM

Auf ausdrücklichen Auftrag lokal deutsche Audio-Zusammenfassungen aus Primärquellen
bestehender Themen erzeugen und öffentliche Audio-Links übernehmen.
Die statische App erhält weder Google-Anmeldung noch KI-Zugriff.

## Auftrag und Stoppkriterium

- **Nur beauftragen:** keine Downloads oder Integration bereits fertiger Audios. Bestand nur zur Duplikatvermeidung prüfen.
- **Alles aktuell kostenlos Mögliche beauftragen:** sowohl sofortige als auch spätere Erzeugung ausschöpfen. Nach jedem bestätigten Auftrag das nächste geeignete Thema bearbeiten. Ein erschöpfter Sofortmodus, eine volle Warteschlange oder eine Nutzungswarnung allein beendet den Auftrag nicht.
- Erst stoppen, wenn die aktuelle Oberfläche **keinen der beiden kostenlosen Wege mehr anbietet**, alle geeigneten Themen bereits beauftragt sind oder ein konkretes Hindernis die Fortsetzung verhindert. Verbleibendes Hindernis benennen; keine feste Auftragszahl annehmen.
- Keine Abos, Testabos, Upgrades, Cloud-Abrechnung oder kostenpflichtigen APIs aktivieren. Nicht auf eine Rücksetzung warten und keine automatische Wiederaufnahme einrichten.

## Lokales Skript

Nach `npm ci` nutzt das Skript installiertes Google Chrome und semantische
Steuerelemente; bei schmaler Ansicht „Sources“/„Studio“.

```powershell
# Themen-IDs und Anzahl textueller Primärquellen:
node scripts/notebooklm-podcasts.mjs plan
# Einmalig selbst im getrennten Profil anmelden, danach Fenster schließen:
node scripts/notebooklm-podcasts.mjs login
# Einen Auftrag vorbereiten und erst nach vollständigem Import beauftragen:
node scripts/notebooklm-podcasts.mjs start --topic research-plan-tasks
# Nur auf Fortsetzungssignal des Entwicklers:
node scripts/notebooklm-podcasts.mjs check
# Weitere ausdrücklich gewählte Themen, höchstens zwei:
node scripts/notebooklm-podcasts.mjs start --topic java-ai-applications --topic spec-driven-development-openspec --max 2
```

Profil/Zuordnung/Status: `%LOCALAPPDATA%\Lernluchs\notebooklm-podcasts`,
sonst Benutzerverzeichnis. `--state-dir` und `--profile` erlauben andere lokale
Verzeichnisse außerhalb des Repositorys. Angemeldetes getrenntes Profil darf
wiederverwendet werden, gleichzeitig geöffnetes nicht übernehmen.
Fenstergröße etwa mit `--viewport 800x650`.

Kein Hintergrunddienst: Nach dem beauftragten Lauf Browser schließen und Aufruf
beenden, ohne auf fertige Audios zu warten. Ein Sammelauftrag darf mehrere Themen umfassen.
Auch bei langer Wartezeit nutzt `check` den gespeicherten Auftrag. Überschreitet
Quellenimport sein Zeitfenster, setzt erneutes `start` denselben Auftrag fort.
Unklaren Erzeugungsstart nicht automatisch erneut absenden.
`start` übernimmt keine fertigen Audios. Bereits sichtbare fertige oder geplante
Aufträge verhindern eine neue Erzeugung; ihre Übernahme bleibt `check` vorbehalten.
Bei vorhandenem gleichnamigem Notebook ohne lokale Zuordnung hält der Helfer vor
einem neuen Notebook an; nach Prüfung mit `--notebook-url` eindeutig zuordnen.

Nach bestätigter Beauftragung sofort informieren und grobe Fertigstellungsschätzung
anhand sichtbarer Warteschlange/bisheriger Zeiten nennen; deutlich verschiedene
Erwartungen getrennt angeben, keine zugesicherte Dauer behaupten.
Für Fertigstellungsprüfung, Download und Integration danach auf ein
Entwickler-Fortsetzungssignal warten: kein automatisches Polling, Watcher oder
geplante Wiederaufnahme. Weitere vom Nutzer freigegebene Themen dürfen währenddessen
vorbereitet und abgesendet werden; bei einem Sammelauftrag gilt das Stoppkriterium oben.
Unabhängige Storyarbeit darf weitergehen; Aufträge erhalten.

`check` prüft Audio-Links auch unangemeldet. `ready-podcasts.json` enthält nur
öffentliche Übernahmemetadaten. Beim Thema vorhandene URLs und bewahrte
Markierungsschlüssel mitgelieferter Folgen gelten als integriert.
Das Skript ändert keine App-Dateien und ersetzt weder Spec/TDD noch Review/Freigabe.

Gleicher Monat, Themen-ID und Menge der Primärquellen-URLs bedeutet denselben
Auftrag; neuer Monat/geänderte URLs eine neue Zuordnung. Quellenprüfung und
wesentliche Importlücken redaktionell bewerten. Geänderte Google-Oberfläche kann
Anpassung erfordern; Kontingente nicht durch Upgrade/Zahlung erweitern.

### Bei geänderter Oberfläche

1. Nach dem ersten Oberflächenfehler lokale Diagnose und aktuellen UI-Zustand prüfen. Den unverändert fehlschlagenden Skriptweg nicht für jedes weitere Thema wiederholen; vorhandene lokale Helfer im Statusverzeichnis prüfen und einen verifizierten Ablauf wiederverwenden.
2. Freigabedialog vollständig laden lassen. „Kopien zulassen“ kann erst nach Auswahl des Linkzugriffs erscheinen. Nach dem Speichern die deaktivierte Kopieroption erneut prüfen.
3. Erzeugungsschaltflächen können „Jetzt generieren“, „Erstellen“ oder „Später generieren“ heißen. Bei unklarem Ergebnis denselben Auftrag prüfen und auf erneutes Absenden verzichten.
   Bereichsschaltflächen wie „Studio“ und „Sources“ können als Knopf oder als Reiter erscheinen; beide Angebote gleichberechtigt annehmen.
   Längenauswahl als Radiobutton oder Menüschaltfläche unterstützen; den zugänglichen Namen statt eingeblendeter Symboltexte prüfen. Die Quellenanzahl kann mit „Quellen“ beschriftet sein. Bei zunächst alten Freigabewerten den Dialog erneut öffnen und nur bestätigte gespeicherte Werte übernehmen.
4. Der Helfer prüft die Original-URLs vor der Auswahl und vor der Konfiguration.
   Überlagerte Quellen-Checkboxen über Fokus und Leertaste bedienen, ohne die
   Quellenschaltfläche zu öffnen. Freigabewerte über zugängliche Namen und den
   nach dem Speichern erneut geladenen Dialog prüfen; ein bestimmtes
   `aria-label`-Attribut ist kein verlässlicher Zustandsnachweis.

## Wiederaufnahme und Auswahl

1. Lokalen Status und passende vorhandene Notebooks gemeinsam prüfen. Bei Übernahme zuerst fertige, nicht integrierte Podcasts übernehmen, dann laufende prüfen und erst danach neue beauftragen.
2. Themen nach Nutzerauftrag auswählen. Priorisierung bleibt lokal.
3. Nur `primary`-Quellen mit `mediaType: "text"` aus `src/verticals/topics/topics.ts` verwenden. Nach [Quellenregeln](source-selection.md) prüfen.

## Notebook vorbereiten

- Pro Thema/Podcast neues Notebook: exakt `<aktueller Thementitel> - Primärquellen`. Gleicher Name allein rechtfertigt keinen neuen Auftrag; Quellen, Studio-Aufträge und lokale Zuordnung prüfen.
- Google-Anmeldung nimmt der Nutzer selbst im vorgesehenen Profil vor. Keine Zugangsdaten aus anderen Profilen übernehmen.
- „Quelle hinzufügen“ → „Websites“: URLs gemeinsam zeilenweise einfügen, getrennt importieren. Auf jeden erfolgreichen Import warten; Original-URLs, Anzahl und Auswahl prüfen. Das Skript prüft URLs aus gerenderten Quellenzeilen und hält bei fehlendem/abweichendem Nachweis an. Wesentliche nicht importierbare Quelle: Thema zurückstellen.
- „Notebook freigeben“ → „Nutzer mit einem Link“ → **Speichern**; gespeicherten Status prüfen. Nicht mit „Öffentlicher Zugriff“ verwechseln. Keine Personen einladen/benachrichtigen. Kopieren/Duplizieren nicht erlauben, wenn dafür ungeklärte Rechte an Fremdinhalten nötig sind.

## Audio beauftragen

Format „Detaillierte Analyse“, Sprache „Deutsch“, alle vorgesehenen Quellen.
Aktuelle Längenwahl prüfen; „Standard“ verwenden und 35 Minuten im Prompt anstreben.
Tatsächliche Laufzeit später ablesen, nicht vom Wunsch ableiten.

Zielgruppe, Stichtag und konkreten Sechsmonatszeitraum im Fokusfeld angeben.
Aus dem Berliner Stichtag des Auftrags auch die gesprochene Datumsangabe ableiten.
Für die Tage 1 bis 10 „Anfang“ verwenden, für 11 bis 20 „Mitte“ und ab 21 „Ende“,
jeweils mit Monatsname und Jahr, etwa „Anfang November 2032“.

> Erstellt einen ausführlichen deutschsprachigen Podcast zum Thema <Thementitel>.
> Adressat: Senior Java/Web-Entwickler mit KI im <aktueller Monat und Jahr>.
> Wunschdauer: ungefähr 35 Minuten. Verbindet die wesentlichen Inhalte aller
> ausgewählten Primärquellen zu einer zusammenhängenden, fachlich gehaltvollen
> Diskussion. Behandelt die zum Thema passenden Arbeitsweisen, Beispiele für
> Java-/Webentwicklung, Entscheidungen, Grenzen und begründete Gegenpositionen.
> Ordnet belegte Entwicklungen vom <Beginn des Sechsmonatszeitraums> bis zum
> <Stichtag> ein und nutzt passende zeitlose Grundlagen. Beschränkt
> Tatsachenbehauptungen auf die Quellen, kennzeichnet persönliche Positionen
> als solche und erfindet keine Entwicklungen. Keine pauschalen Ansagen darüber,
> dass aktuelle Neuigkeiten fehlen.
> Nennt im Gespräch einmal beiläufig „<grobe Datumsangabe>“ als zeitliche
> Einordnung dieser Folge.

Themenschwerpunkte ergänzen; Prompt ist Erzeugungsanweisung, keine Notebook-Quelle.

Kostenlose Wege nach dem [Stoppkriterium](#auftrag-und-stoppkriterium) nutzen.
Nach dem Absenden die unmittelbare Start- oder Planungsbestätigung prüfen und lokal
festhalten. Für Auftragsdaten gilt die [Datenschutzregel](../governance/durable-rules.md#produkt-und-datenschutz).

## Fertiges Audio übernehmen

1. Fertiges Audio von Fehler/Wartezustand unterscheiden; Titel, tatsächliche Laufzeit und Deutsch anhand der Oberfläche prüfen.
2. Audio-Freigabelink ermitteln und öffentlichen Zugriff zusätzlich prüfen; Notebook-Link ersetzt keinen fehlenden Audio-Link.
3. Beim Thema `type: "audio-summary"`, `mediaType: "audio"`, `origin: "secondary"`, `language: "de"`, tatsächliche Laufzeit/Prüftag eintragen. Auch aus Primärquellen erzeugtes Audio bleibt Sekundärquelle.
4. Vor bisherigen Sekundärquellen anordnen, bestehende Podcasts erhalten. HTTPS, Eindeutigkeit, Quellenobergrenze und Datumsregeln beachten. Keine vorgeschaltete Nutzer-Hörprobe erforderlich.
5. Nach [Prüfumfang](../quality/verification-strategy.md#prüfumfang-und-nachweise) prüfen. Reihenfolge, Sprache, Laufzeit und Link im lokalen App-Browser nachweisen; Auftrag lokal als integriert markieren.
6. Das für diese Folge neu angelegte Arbeitsnotebook danach löschen, sobald die heruntergeladene M4A-Datei lokal gesichert, gemäß dem folgenden Ablauf als öffentliches Release Asset vollständig geprüft, in der App eingebunden und ihre Wiedergabe dort bestätigt ist. Vorher Notebook-Zuordnung und unveränderte Audiodatei abgleichen; nach dem Löschen das Verschwinden aus der Notebook-Liste prüfen und die Bereinigung nur lokal im Auftragsstatus festhalten. Keine Bestandsnotebooks oder Notebooks mit noch benötigten weiteren Aufträgen/Artefakten löschen. Die lokale Audiodatei und `previousCompletionUrl` als Markierungsschlüssel erhalten; die App benötigt den anschließend entfallenden externen Notebook-/Audiolink nicht zur Wiedergabe.

### Podcast veröffentlichen

Die Originalaufnahme außerhalb von Git sichern. Für die lokale Vorschau eine Kopie in
`podcast-preview/` ablegen. Im Thema als dauerhaften Schlüssel z. B.
`url: "podcasts/beispiel.m4a"` verwenden. Den bisherigen Audio-Link in
`previousCompletionUrl` erhalten. Bei einem Ersatz beide Schlüssel unverändert lassen.
Für die Vorschau in `.env.local` die Zeile
`VITE_PODCAST_PREVIEW=podcasts/beispiel.m4a` setzen und den Entwicklungsserver
neu starten. Nur diese Folge kommt dann aus der lokalen Kopie.

1. Nur die zu veröffentlichenden Aufnahmen im Ordner bereitstellen.
   Mit Node 24 `node scripts/podcast-releases.mjs inspect podcast-preview`
   ausführen und die Zuordnung zum Thema prüfen.
2. Ausschließlich für `node scripts/podcast-releases.mjs publish podcast-preview`
   ein auf dieses Repository beschränktes `GH_TOKEN` mit Contents-Schreibrecht
   im Prozess bereitstellen. Keine Zugangsdaten in Dateien eintragen.
   Veröffentlichungen nacheinander starten. Der Ablauf verwendet die SHA-256 im Namen,
   sucht vorhandene Uploads und legt nach 900 Dateien oder bei gesperrtem Release
   die nächste Nummer an. Nach Unterbrechung denselben Befehl wiederholen.
   Bei falschen Daten anhalten und die Zuordnung klären. Keine Assets überschreiben.
3. Erst nach anonymem Download und Byteprüfung aller ausgewählten Dateien wird
   `src/verticals/topics/podcastAssets.json` ersetzt. Den Diff prüfen, die Vorschauzeile
   entfernen, den Server neu starten und Wiedergabe und Download der öffentlichen Folge
   prüfen. Erst dann gemäß Schritt 6 das Arbeitsnotebook bereinigen.
4. Alte Versionen standardmäßig behalten. Frühestens 48 Stunden nach nachweislich
   erfolgreichem Pages-Deployment der neuen Zuordnung darf eine separat freigegebene
   Bereinigung erfolgen. Vorher die produktive Zuordnung und alle Verweise erneut prüfen.
   Bei Fehlschlag, Rollback oder Unklarheit alles erhalten. Der Publisher löscht nie.

## Grundlagen

Oberfläche und Originalquellen geprüft am 21.10.2026; beim Ausführen aktuelle
Beschriftungen und Limits prüfen.

- [Audio erstellen und teilen](https://support.google.com/gemininotebook/answer/16212820)
- [Quellen hinzufügen](https://support.google.com/gemininotebook/answer/16215270)
- [Limits und spätere Erzeugung](https://support.google.com/gemininotebook/answer/17670842)
