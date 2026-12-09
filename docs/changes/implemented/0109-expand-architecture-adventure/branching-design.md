# Verzweigte Fassung 3

Dieser redaktionelle Entwurf gehört zur [abgeschlossenen Spec](../0109-expand-architecture-adventure.md).
Die sprachlich verständlichere Fassung ersetzt weder die gespeicherten Wege der
Fassung 1 noch die Struktur der Fassung 2. Neue Geschichten verwenden Fassung 3.

## Echte Entscheidungen und Erzählereignisse

Der bisherige Anfang mit sieben Entscheidungskapiteln bleibt erhalten. Die acht
anschließenden Verläufe bekommen jeweils fünf weitere Entscheidungskapitel mit
zwei oder drei fachlich begründeten Vorgehensweisen. Die Alternativen führen in
getrennte Folgeszenen und Abschlüsse; kein Zweig wird wieder zusammengeführt.
Kein Weg enthält eine Rückkante.

Jede Option hat ein konkretes Praxisziel. Unterschiedliche Optionen bedeuten
unterschiedliche Arbeit, Ergebnisse oder untersuchte Fragen. Nicht gewählte
Verfahren werden auf dem gewählten Weg nicht stillschweigend als ausgeführt
vorausgesetzt. Sicherheitssperren bleiben aktiv, wenn ein anderer Untersuchungsweg
gewählt wird. Framework- und Plattformversuche bleiben vom freigegebenen Produkt
getrennt.

Erzählereignisse sind eigene Kapitel: Sie zeigen eine Beobachtung, eine Folge der
gewählten Arbeit oder ein neues Problem. Sie besitzen eine explizite Fortsetzung
mit stabiler Übergangs-ID. Sie bieten keine Praxisziel-Option an und verlangen
keine Lernmarkierung. Die Oberfläche nennt ihre Fortsetzung „Weiterlesen“.
Damit werden lineare Erzählteile nicht als vermeintliche Entscheidungen ausgegeben.

## Struktur und Umfang des Entwurfs

| Bereich | Entscheidungskapitel | Optionen | Getrennte Abschlüsse |
| --- | ---: | ---: | ---: |
| Erhaltener Anfang | 7 | 14 | Fortsetzung in acht Verläufe |
| Kleiner Support-Ablauf | 5 | 10 | 6 |
| Wissen und Dokumentation | 5 | 10 | 6 |
| Spring-Integration | 5 | 10 | 6 |
| LangChain-Integration | 5 | 11 | 7 |
| Auswertung und Migration | 5 | 11 | 7 |
| Ticketfreigabe | 5 | 10 | 6 |
| Begrenzte Entwicklungsarbeit | 5 | 10 | 6 |
| Wiederaufnahme und Zusammenarbeit | 5 | 11 | 7 |
| Gesamt | 47 | 97 | 51 |

Die 97 Optionen enthalten die 13 bisherigen und 83 zusätzlichen unterschiedlichen
Praxisziele; ein bisheriges Ziel kommt an zwei Anfangsoptionen vor. Der Abgleich
mit dem aktuellen öffentlichen Themenbestand bleibt die maßgebliche Deckungsprüfung.

Je Verlauf sind zwei Einführungsereignisse und je Entscheidungsknoten zwei
vorbereitende beziehungsweise weiterführende Ereignisse vorgesehen. Sie zeigen
konkrete Arbeit und Beobachtungen; ihre Texte werden ausdrücklich nicht aus
Praxiszielnamen erzeugt. Die fünf Entscheidungsknoten verteilen sich so, dass ein
Weg nach dem bisherigen Anfang zwei oder drei neue Entscheidungen durchläuft.
Der Entwurf hat damit 12–15 Leseschritte pro vollständigem Weg.

Rechnerisch entstehen 194 Kapitel: 47 Entscheidungskapitel, 96 Erzählereignisse
und 51 Abschlüsse. Diese Zahlen sind vor Abschluss aus den fertigen Daten erneut
zu prüfen. Der Entwurf hat keine Ein-Option-Entscheidung. Der Anteil linearer
Erzählereignisse wird zusätzlich ausgewiesen: 96 von 194 Kapiteln insgesamt,
beziehungsweise 96 von 143 nicht abschließenden Kapiteln. Die Ereignisse werden
also nicht zur Schönung der Auswahlquote verschwiegen.

## Grundlagenverläufe

`revisedFoundations.ts` enthält vier voneinander unabhängige Verläufe mit zusammen
41 zusätzlichen Praxiszielen. Die Knotenbezeichnungen in der Tabelle sind interne
redaktionelle Kennungen, keine Vorschau in der Lernendenoberfläche.

| Verlauf / Knoten | Konkreter Anlass | Unterschiedliche Vorgehensweisen |
| --- | --- | --- |
| klein / investigate | Rollenwechsel liefert eine Anleitung für ein neues Konto | Leas Arbeitsbedarf klären oder die vorhandene Suche untersuchen |
| klein / people | Zweite Kollegin übernimmt einen beaufsichtigten Versuch | Verantwortliche dokumentieren oder menschliche Prüfung praktisch üben |
| klein / search | Mehrdeutige Begriffe und mehrfach vorhandene Suche | Fachbegriffe vereinheitlichen oder Zuständigkeiten und Wiederverwendung klären |
| klein / matching | Neuerer Artikel gilt nicht für jede Kundengruppe | Auswahlregel skizzieren oder KI-Vorschlag an Originalen widerlegen |
| klein / constraints | Vereinbarte Archivregel ist weder begründet noch technisch abgesichert | Zweck und Fundstelle festhalten oder Kennzeichnung testen |
| Wissen / repair-knowledge | Quellenlink führt auf eine leere Seite | Texte nach Aufgabe gliedern oder versioniertes OKF-Wissenspaket erproben |
| Wissen / handover | Mensch und Entwickler vermissen unterschiedliche Nachweise | Definition of Done vereinbaren oder Java-Dokumentation erzeugen und prüfen |
| Wissen / agent-entry | Coding-KI findet in der Einstiegsdatei den Build nicht | Kurze AGENTS.md verwenden oder lange Regeln gezielt auslagern |
| Wissen / migration-plan | Zwei Beispiele verwenden verschiedene Felder | Fakten recherchieren oder geklärte Umstellung in überprüfbare Aufgaben zerlegen |
| Wissen / useful-context | Alter Feldname hängt noch im Gespräch | Maßgebliche Ausschnitte bereitstellen oder Widerspruch auflösen und neu beginnen |
| Spring / pilot | Einzelne Modellfunktion und mehrstufiger Ablauf konkurrieren um die nächste Probe | Anbieter-SDK oder getrennte Spring-AI-Alibaba-Integration |
| Spring / routing | Kandidaten unterscheiden sich in Qualität und Wartezeit | Auswahlregel evaluieren oder strukturierte Auswahlwerte sicher verarbeiten |
| Spring / visible-origin | Grafik verliert Herkunft; Chat wird für Mensch gehalten | Content Credentials prüfen oder KI-Beteiligung passend kennzeichnen |
| Spring / web-controls | Fremder Kundentreffer verhindert Veröffentlichung | Risiken konkreten Anforderungen zuordnen oder bekannte Zugriffskontrolle testen |
| Spring / sensitive-data | Telefonnummer und Schlüssel stehen in gesperrten Beispieldateien | Anfragedaten minimieren oder Schlüsselbereitstellung und Rechte absichern |
| LangChain / trust | FAQ-Testdatei enthält einen fremden Uploadauftrag | Inhalte nach Herkunft als Daten behandeln oder ausführbare Aktionen kontrollieren |
| LangChain / local-experiment | Kollegin möchte ohne externen Modelldienst testen | Lokales Modell oder lokale Coding-Umgebung pilotieren |
| LangChain / development-place | Kleine Korrektur benötigt passende Entwicklungsumgebung | Oberflächen vergleichen oder lokalen beziehungsweise asynchronen Arbeitsort wählen |
| LangChain / spec-method | Begrenzter Folgeauftrag verliert seine Begründung | OpenSpec, Spec Kit oder Kiro einzeln praktisch erproben |
| LangChain / workflow-fit | Interne Plattformprobe und widersprüchlicher Java-Entwurf | Kontrollierten Plattformablauf untersuchen oder Spec und Code abgleichen |

Die neuen Szenen übertragen die bereits in den beiden redaktionellen Anhängen
geprüften Verfahren auf andere fiktive Entscheidungssituationen. Sie behaupten
keine neuen API-Details, Leistungszahlen, Versionskompatibilität oder
Sicherheitsgarantien. Neue Erhebung von Quellenprüfdaten wird daraus nicht abgeleitet.
Ausgeführte RED-/GREEN-, Browser- und Reviewnachweise stehen ausschließlich in
der Haupt-Spec.
