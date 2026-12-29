# Test-Timeouts diagnostizieren

Diese Anleitung nur lesen, wenn ein Test-Timeout gemeldet wurde. Bei normalen
Testläufen bleiben die Details ungelesen. Die lokale Datenerfassung läuft
unabhängig davon automatisch; eine ausführliche Auswertung erfolgt erst nach
Entscheidung des Entwicklers über die Folgemaßnahme. Diagnoseartefakte nur
gezielt zur offenen Frage lesen, nicht pauschal vollständig ins Modell laden.

## Lokale Parallelität

Für lokale Windows-Läufe auf einem Host, auf dem die Standardparallelität
bereits zu Zeitüberschreitungen geführt hat, können zwei Vitest-Worker und vier
Playwright-Worker als gemessenes Profil dienen. Die laufbezogenen Optionen
sind `VITEST_MAX_WORKERS=2` für `npm run check` und
`npm run --silent test:e2e:local -- --workers=4` für Desktop und Mobil.
Für andere Hosts die Parallelität anhand ihrer Laufzeiten und Fehler prüfen.

## Lauf und Abschluss prüfen

Der Runner meldet erst nach Prozessende; stille Ausgabe belegt keinen Stillstand.
Statusabfragen bündeln und mit Abstand ausführen. Bei ungewöhnlicher Dauer früh
das Temp-Protokoll prüfen: Testanzahl und Aktualisierung zeigen Fortschritt oder hängenden Abschluss.

Nur eine kompakte Zeile mit erwarteten, abgeschlossenen, fehlgeschlagenen Tests,
letzter Aktualisierung und vorhandenem Abschlussbericht ausgeben.
Reporter-Statusmarker zählen; „failed“ im Testtitel ist kein Fehler.
Keine Erfolgszeilen, Vollprotokolle oder unveränderten Zwischenstände ausgeben.
Details nur zur offenen Frage lesen; vollständige Fehlerdetails dem Runner-Abschluss
überlassen. Fehlt er dauerhaft, nur betroffene Fehlerblöcke vollständig ausgeben,
bereits erhaltene Details nicht wiederholen.

Nach abgeschlossenen Fällen ohne Bericht Kindprozesse/Testserver prüfen.
Festhängenden Server nur bei eindeutiger Zuordnung zum eigenen Lauf und bestätigtem
Ende der Testfälle beenden; dann ursprünglichen Runner abschließen lassen.
Nur sein Bericht und Exitcode belegen den Prüfstatus, keine Einzelzeilen.
Tests nicht allein wegen hängenden Prozessabschlusses wiederholen.

## Diagnose des mobilen Quellenfalls

Der Quellenfall `e2e/verticals/topics/topic-sources.spec.ts` zeichnet einen Trace
und Checkpoints vor/nach der Themenauswahl auf; bei Fehlern kommt ein Screenshot
hinzu. `diagnostics.json` enthält Seitenzustand einschließlich lokaler
Testpräferenzen, Navigation, Request-/Browserfehler, offene Requests und
Ressourcenstichproben im Sekundentakt. Bereits während des Falls gespeicherte
Stichproben bleiben auch bei blockierter Seite verfügbar. Die Dateien liegen
unter dem laufbezogenen Temp-Verzeichnis des Silent-Runners und werden über den
JSON-Bericht referenziert; `--log-dir` macht das Ziel vorab bekannt. Bei eigenen
verschachtelten Zielen muss deren Elternverzeichnis bereits existieren.

CPU-Zähler des Hosts sind kumulativ: Aus Differenzen von Gesamt- und Leerlaufzeit
ergibt sich die Auslastung zwischen Stichproben. Worker-CPU und Worker-Speicher
beschreiben den Testprozess, nicht den Browser oder Vite; freier Arbeitsspeicher
und Host-CPU erfassen die gemeinsame Ressourcenlage. Lange Stichprobenabstände
zeigen verzögerte Node-Ausführung. Diese Hinweise zusammen mit Trace,
Navigations-/Requestzeiten und sichtbarer Ansicht bewerten; keine Ursache aus
einer einzelnen Kennzahl ableiten.

Ein begrenzter Parallelitätsvergleich nutzt dieselbe mobile Themenauswahl
(`--vertical topics --project=mobile-chromium`) einmal zum Aufwärmen, danach drei
unabhängige Läufe je Variante mit unveränderter Standardparallelität bzw.
`--workers=2`. Die Startreihenfolge innerhalb der Paare wechseln, keine
gleichzeitigen Läufe starten und je Lauf ein eigenes externes Logziel wählen.
Testdauer des Quellenfalls und Gesamtdauer mit Streuung lokal vergleichen.
Bei nicht reproduziertem Timeout keine unbelegte Ursache behaupten oder allein
wegen eines früheren grünen Zweierlaufs die Standardparallelität ändern.

## Entwickler informieren und Entscheidung einholen

Erkennt Codex bei einem künftigen Testlauf den mobilen Quellen-Timeout,
informiert es den Entwickler im aktuellen Chat über den fehlgeschlagenen Fall
und die verfügbaren lokalen Diagnoseartefakte. Es bietet ausdrücklich drei
Optionen an: den Fehler anhand der Belege beheben, eine konkrete Bug-Story mit
Reproduktionsbedingungen und offenen Ursachenfragen anlegen oder nichts tun.
Der Entwickler entscheidet über die Folgemaßnahme; der rote Prüfstatus bleibt
unabhängig davon sichtbar. Rohdiagnosen werden nicht nach Git oder an externe
Dienste übertragen.
