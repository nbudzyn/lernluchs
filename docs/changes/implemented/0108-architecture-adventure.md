## Architekturdesign einer Anwendung vom einfachen zum Komplexen als "Choose a your own-adventure"
Die Anwendung bietet eine fortlaufende Geschichte an. In der Geschichte wird eine Anwendung entwickelt - von Anfang an mit KI.
Die Geschichte beginnt elementar bei "Level 0" (keine Anwendung oder einmaliger naiver Prompt).
Jeder Schritt endet mit einem Folgeschritt oder - bevorzugt - einer Entscheidung zwischen zwei oder wenigen Möglichkeiten. Die Entscheidung betrifft jeweils ein Folgethema oder
Folge-Teilthema (im Sinne der Praxisziele) - entweder Möglichkeiten, die einander ausschließen, der Möglichkeiten, die nur in sehr komplexen Anwendungen kombiniert auftreten.

(Choose a your own-adventure)

Der Lernende trifft die Entscheidung und kann damit die Geschichte weiterlesen.
Eine Entscheidung wird immer angezeigt, kann aber blockiert sein.
- Entscheidung blockiert, wenn weder das Thema gelernt ist (Haken) noch das Praxisziel abgehakt.
- Naviation von den Optionen zum Thema möglich.

Der Baum ist so sortiert, wie ein inkrementell und nach YAGNI geführtes Projekt sich entwickeln würde: Erst einfache, triviale Lösungen, die schon eine funktionierende Anwendung ergeben, später Ergänzung weitere Technologie oder Tools um weitere Funktionen oder Qualitätsattribute hinzuzufügen.
- Priorisierung kann sich an Grundlagenwissen / bewährt / ... orientieren
- Tools auf einem Zweig dürfen sich nicht wiedersprechen (nicht C#, aber ein Java-Tool etc.).

Irgendwann ist die Geschichte beendet (Blatt).

Der Stand wird gespeichert - der Lernende kann jederzeit eine neue Geschichte starten, es gibt beliebig viele Geschichten gleichzeitig. Jede Geschichte basiert auf demselben Baum.

Der Lernende kann die Geschichten umbenennen und löschen.

Drei alternative GUI-Vorschläge (Subagenten)

Neue Vertikale.

Klären: Einmalige kreativ-fantasievolle Geschichte? Oder eher in "du"-Form und abstrakt, so dass sich der Lernende unter "die Software" sein eigenes / nächstes Projekt vorstellen könnte?

Glossar ergänzen

## Verbindliches Refinement und Ziel

Die nachfolgenden Entscheidungen ersetzen die offenen Alternativen des übernommenen Backlogtexts.
Die Lernenden entwickeln in Du-Form einen fiktiven Support-Assistenten mit eingebetteter KI und
Werkzeugzugriff. Szenischer Projektalltag, keine Lernluchs-Beispielanwendung. Level 0 beginnt
mit einer per naivem One-Shot-Prompt erzeugten Anwendung. Konkrete Probleme führen zu
präziseren Verfahren, Stabilisierung und erst bei Bedarf zusätzlicher Architektur.

Lesestudio: Geschichtenleiste, ruhiger Kapitelbereich und sichtbare Entscheidungskarten.
Nur aktuelles Kapitel und bereits besuchte Schritte sind lesbar. Keine Baumansicht,
keine zukünftigen Kapitel und beim Nachlesen keine nachträgliche Auswahl früherer Alternativen.
Jede Entscheidung referenziert ausdrücklich ein bestehendes Teilthema mit Praxisziel.
Freigabe: genau dieses Praxisziel erledigt ODER dessen gesamtes Thema gelernt.
Ein späterer Widerruf von Lernmarkierungen verändert bestehende Geschichten nicht.

## Umfang und Architektur

- Neue Vertikale `architecture-adventure`: öffentlicher redaktioneller Entscheidungsbaum,
  validierte unveränderliche Verläufe, lokale Geschichtenverwaltung und Lesestudio.
- Zweite betroffene Vertikale `topics`: schmale öffentliche Teilthemenreferenzen und
  gezieltes Öffnen eines Themas unabhängig von vorhandenen Filtern.
- App verbindet JSX, Themenreferenzen, Lernmarkierungen und Öffnungsanforderung ausdrücklich.
  Keine fachliche Logik in App; keine gegenseitigen Vertikalimporte. Lernstand unverändert.
- Geschichten sind ausschließlich lokal unter einem eigenen versionierten Speicherschlüssel.
  Keine externe KI-Ausführung: Der Support-Assistent ist ausschließlich Erzählgegenstand.
- Keine neuen Abhängigkeiten. Keine Synchronisation, Fragenpools oder Themenänderungen.
- Drei eigenständige GUI-Entwürfe und Erzählstile wurden vorgestellt; Lesestudio und
  szenischer Projektalltag sind ausgewählt.

## Abnahme und Risiken

1. Neue Geschichte beginnt mit One-Shot-Support-App auf Level 0, KI bereits eingebettet.
2. Entscheidungen bleiben sichtbar, bei fehlender Freigabe gesperrt; Themenzugang bleibt
   bedienbar. Freigabe wirkt nach Rückkehr ohne Reload.
3. Fachlich konsistente, endliche Wege vom Einfachen zu bedarfsabhängiger Komplexität.
   Java-Frameworkalternativen werden auf einem Weg nicht vermischt.
4. Zurück-/Vorblättern liest ausschließlich besuchte Kapitel. Alte Entscheidungen können
   weder über UI noch über die fachliche Fortschreibfunktion geändert werden.
5. Beliebig viele Geschichten erstellen, wechseln, umbenennen, nach Bestätigung löschen;
   Reload erhält Verläufe und Namen. Speicherfehler melden und nicht als gespeichert ausgeben.
6. Beschädigte Daten nicht still überschreiben; isoliertes ausdrückliches Zurücksetzen nur
   des Abenteuer-Eintrags. Andere lokale Daten bleiben erhalten.
7. Responsive Tastatur-/Desktop-/Mobilbedienung, sichtbarer Fokus und sinnvolle Fokusführung.
8. Integrationstest prüft Teilthemenreferenzen gegen öffentliche Themenverträge.

Risiken: Eine vollständige Welt aller Architekturen ist kein Ziel. Kuratierte Wege sind
Beispiele, keine universelle Reifegradleiter; ein früher Abschluss ist ein gültiges Ergebnis.
Stabile Kapitel-/Entscheidungs-IDs und streng geprüfte Pfade verhindern die automatische
Umdeutung gespeicherter Entscheidungen bei späteren Inhaltsänderungen.

## Fachliche Vorprüfung vor Implementierung

Prüftag: 07.12.2026. Szenen und Probleme sind fiktive didaktische Beispiele.

| Aussage | Primärquelle | Grenze und redaktionelle Übertragung |
| --- | --- | --- |
| Einfache Abläufe zuerst, komplexere Agenten nur bei passendem Bedarf | [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents) | Herstellererfahrung, kein allgemeiner Produktivitätsnachweis; keine versionsabhängigen Toolbehauptungen übernehmen. |
| Modell schlägt Toolaufrufe vor, Anwendung führt sie aus; lesende und schreibende Tools unterscheiden | [Spring AI: Tool Calling](https://docs.spring.io/spring-ai/reference/api/tools.html) | Kein automatischer Berechtigungs- oder Korrektheitsnachweis. Übertragung auf Support nur als Beispielszenario. |
| TDD beginnt mit nächstem fehlschlagenden Test und verbessert Struktur nach GREEN | [Martin Fowler: TDD](https://martinfowler.com/bliki/TestDrivenDevelopment.html) | Tests decken nur gewählte Beispiele ab; Agentenqualität braucht ergänzende Auswertung. |

Bestehende Teilthemen liefern die weiterführenden Quellen. Ihre Technologieversionen
werden nicht neu behauptet. Architekturentscheidungen sind an den jeweiligen Bedarf gebunden.

## Geplanter Browsernachweis

Neue Geschichte → gesperrte Entscheidung → Thema → Praxisziel markieren → zur Geschichte →
Entscheidung treffen → zurückblättern ohne Änderungsmöglichkeit → neu laden → zweite
Geschichte erstellen/umbenennen/löschen. Desktop und Mobil über E2E; sichtbare Browserabnahme
zusätzlich vor Commit. Manuelle Nutzerabnahme und Commit-Freigabe sind erfolgt.

## Umsetzung und Nachweise

| Scheibe | RED | GREEN |
| --- | --- | --- |
| Redaktioneller Baum und Verlauf | 3 Tests rot: One-Shot-Kapitel und Entscheidungen fehlen, Freigabe und unveränderlicher Verlauf fehlen. | 3 Tests grün; 15 erreichbare Kapitel, acht Enden, genaue Teilthemenfreigabe und ausschließliches Fortschreiben. |
| Persistenz und Lesestudio | 6 Tests rot: unabhängige Speicherung, Datenvalidierung, Speicherfehler und Geschichtenoberfläche fehlen. | 9 Vertikaltests grün; Nachlesen, unabhängige Geschichten, Umbenennen/Löschen und ausdrücklich isoliertes Zurücksetzen. |
| Themenintegration | 2 Tests rot: öffentliche Teilthemenbezüge und App-Einstieg fehlen. | 7 gezielte App-/Architekturtests grün einschließlich bestehender App-Abläufe. |
| Browserabläufe | Durch die obigen REDs fachlich vorgegeben. | 4 E2E grün auf Desktop-/Mobil-Chromium: Themenfreigabe, unveränderliches Nachlesen, Reload, Verwaltung und Abschluss nach Widerruf von Lernmarkierungen. |

Keine neuen Abhängigkeiten. Quellen-Lesezeiten sind redaktionelle Schätzungen für
englische Haupttexte; die Geschichte verweist zusätzlich auf die bestehenden Themenquellen.
Das einmalige fokussierte Subagentenreview und die abschließenden Prüfungen sind unten dokumentiert.

## Einmaliges fokussiertes Subagentenreview

Basis: `8f3def7258b2d5e66b5b2f734021655a501f6f0f`, Branch `codex/support-adventure`.
Geprüft wurden der gesamte Story-Diff und ausdrücklich die neuen Abenteuer-Dateien,
Vertikal-/App-Tests und Browserabläufe; ausschließlich lesend nach Reviewvertrag und
24-Smell-Raster. Ein mittlerer Fund: Fokus und Leseposition beim Themenwechsel.
Umgesetzt: angefordertes Thema fokussiert seine eigene Überschrift nach dem Rendern;
der Rückweg stellt Leseposition und Fokus des auslösenden Themenbuttons wieder her.
Zusätzlich responsiv passende Formulierung beim leeren Lesestudio.

RED der Reviewkorrektur: Themenüberschrift blieb bei Tastatureinstieg auf Desktop
und Mobil inaktiv. GREEN: 4 gezielte E2E grün einschließlich Fokusziel und sichtbarem
Rücksprung nach gescrolltem Kapitel. Keine weiteren belegten Funde, keine zweite Reviewrunde.

## Abschließende Abnahme

Sichtbar geprüft in Chromium bei 1440 Pixeln (hell) und 390 Pixeln (dunkel):
Lesestudio, echte Themen-/Praxisziel-Freigabe, Kapitelwechsel, gespeicherter Verlauf,
keine Baumansicht und kein horizontaler Überlauf. Die ergänzten E2E prüfen außerdem
Tastaturfokus und Leseposition auf Desktop und Mobil.
OSV 2.7.1: Offline-Prüfung mit lokaler npm-Datenbank vom 07.12.2026 grün.
Abschließende Verifikation fand zusätzlich zwei Integrationsgrenzen:
Das gewachsene Hauptbundle überschritt 500 kB; ein eigener Abenteuer-Build-Chunk
erhält die vorhandene Größenprüfung unverändert. Neue Touchstile erfassten zunächst
auch übergebene Themeninhalte; sie sind jetzt ausschließlich auf eigene Steuerelemente
begrenzt. Die Bereichsumschaltung ist als Gruppe von Ansichtsschaltern ausgezeichnet;
die bestehende Themen-Navigation bleibt eindeutig. 12 gezielte Desktop-/Mobil-E2E
für Abenteuer, Quellen und Hilfe danach grün, ohne Änderung einer dritten Vertikale.

Endgültiges `npm run check`: grün, 301 Unit-/Komponententests, 42 Inhaltsprüfungen,
Runner-Selbsttests, Formatierung, Lint, Typen, Architektur, Lizenzen und Produktionsbuild;
Exitcode 0. Vollständiger Lauf nach den Integrationskorrekturen: 97,75 Sekunden.
Hauptbundle etwa 259 kB, Abenteuer-JavaScript etwa 35 kB; alle Chunks unter 500 kB.
Whitespacediff und Umfang geprüft: genau `architecture-adventure` und `topics`.
Abschließendes `test:e2e:local -- --workers=4`: 102 Tests grün, 97,84 Sekunden,
Desktop-/Mobil-Chromium einschließlich beider KI-Suchabläufe; Exitcode 0.
Produktionsfassung zusätzlich in Chromium geöffnet: separate Bundles laden,
neue Geschichte startet am One-Shot, Entscheidungen sind gesperrt und lokale
Speicherung funktioniert. Kein horizontaler Überlauf bei 1440 Pixeln.
Manuelle Nutzerabnahme und Commit-Freigabe sind erfolgt. Der Ausbau auf alle
Praxisziele und längere Geschichten ist als nächste Backlog-Story festgehalten.
Die ausdrückliche Integrationsfreigabe gilt für `origin/main`.
Nach Ergänzung der Folge-Story: gezielter Dokumentationstest grün (1 Test,
1,71 Sekunden, Exitcode 0). Die produktrelevanten Dateien und Prüf-Eingaben der
vollständigen Pflichtsuite sind unverändert.
