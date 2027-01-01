# Welche Skills ergänzen sich? Lernluchs und Matt Pocock

**Stand 1. Januar 2027 · Einmalige Analyse, keine Projektvorgabe**

Für eine Story vom ersten Gespräch bis zum Review bieten beide Sammlungen viel. Wo man stecken bleibt, entscheidet über die bessere Ergänzung. Fehlt bei einem sporadischen Fehler schon eine verlässliche Reproduktion, bietet Pocock einen eigenen Diagnoseablauf. Steht der Test bereits und geht sein Fehler im CI-Protokoll unter, hilft unser Silent-Runner. Beides kann am selben Fehler nützlich sein.

| Einordnung nach Hauptaufgabe | Lernluchs | Pocock |
|---|---:|---:|
| Gleiches Kernproblem | 3 | 3 |
| Gemeinsame Teilaufgabe | 8 | 9 |
| Eigenständige Hauptaufgabe ohne direktes Gegenstück | 7 | 27 |
| **Geprüfte Skill-Ordner** | **18** | **39** |

**So ist die Tabelle zu lesen.** Ein Skill zählt pro Sammlung genau einmal. Gleich bedeutet, dass ein Entwickler für denselben Auftrag ein vergleichbares Ergebnis erwarten kann. Teilweise bedeutet, dass ein konkreter Arbeitsschritt gemeinsam ist, aber Umfang oder Ergebnis abweichen. Ein gleiches Werkzeug oder Wort im Namen genügt nicht. Bei eigenständigen Aufgaben nenne ich die nächste Berührung, wo sie leicht zu Verwechslungen führt. Die Einordnung ist mein Urteil. Die verlinkten Dateien sind die Belege.

**Quellen und Umfang.** [Unsere 18 Projekt-Skills](../../.agents/skills/) im Commit `c957708128b2c2bd2f18f0a81f4266e50b59f31d` und [mattpocock/skills bei 558baad](https://github.com/mattpocock/skills/tree/558baad362af1352fb24c7998d758ba15ed8d581). Dort verlinkt die [Haupt-README](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/README.md#reference) 27 Skill-Dateien aus Engineering und Productivity. Ich berücksichtige zusätzlich drei aus `misc` (M) und neun aus `in-progress` (E für Entwurf). Die Kennzeichnung folgt dem Verzeichnis, sie ist kein Qualitätsurteil. Ohne Entwürfe bleiben **zwei** direkte Paare. Bewertet sind die Anweisungen und der Paketaufbau. Kein Vergleich erzeugter Codequalität, keine Installation fremder Hooks. Lokale Links zeigen auf die Arbeitskopie und können sich nach dem genannten Commit ändern.

## 1. Drei direkte Paare

### Eine Verhaltensänderung testgetrieben entwickeln

[implement-with-tdd][l-implement-with-tdd] und [tdd][p-tdd] verlangen pro Schritt einen zuerst fehlschlagenden Test und die kleinste passende Implementierung. Dann folgt der nächste Schritt.

- **Bei uns** muss der Fehler fachlich stimmen. Ein schon grüner Test verlangt eine Abdeckungsprüfung. Ein reines Refactoring braucht grüne Nachweise vor und nach dem Umbau. Testzuschnitt und Fallorganisation stehen separat in [design-regression-tests][l-design-regression-tests].
- **Bei Pocock** legt der Entwickler die öffentlichen Testgrenzen vor dem ersten Test mit fest. Der Agent soll erklären, welche Fehler jede Grenze erfasst und welche sie übersieht. Beispiele behandeln aus der Implementierung nachgerechnete Sollwerte, unrealistische Mocks und zu früh entworfene Testserien. Refactoring ist der Reviewphase zugeordnet.
- **Praktische Folge.** Bei einer geänderten Preisregel würde unser Skill zuerst das fachliche Scheitern absichern. Pocock verlangt vorher die Entscheidung, ob der Test etwa am Warenkorb oder an einer öffentlichen Preisberechnung ansetzt. Das kostet Abstimmung und kann späteren Testumbau vermeiden.

### Eine Änderung gegen Anforderungen und Qualitätsregeln prüfen

[review-code-changes][l-review-code-changes] und [code-review][p-code-review] verlangen eine nachvollziehbare Diff-Basis, berücksichtigen neue Dateien und verwenden Fowler als Prüfhilfe.

| Entscheidung | Lernluchs | Pocock |
|---|---|---|
| Perspektiven | Ein gemeinsamer Prüfauftrag mit engen Lesegrenzen. Genau ein Reviewer ist eine [Projektregel](../quality/code-review.md), der portable Skill behandelt Delegation bedingt. | Getrennte Agenten für Standards und Spec, parallel mit eigenem Kontext. Ohne Spec entfällt diese Achse mit Hinweis. |
| Prüfraster | [24 Smells](../../.agents/skills/review-code-changes/references/code-smells.md) als Liste. Je Befund Beleg, Wirkung, Priorität und konkrete Änderung. | 12 Smells mit Erkennungsmerkmal und Gegenmaßnahme. Abweichende dokumentierte Projektstandards haben Vorrang. |
| Ergebnis | Überlappungen bündeln, nach Risiko und Aufwand priorisieren, Ablehnungen begründen und Endstand prüfen. | Befunde je Achse getrennt lassen, je Achse Anzahl und schwerstes Problem nennen. Keine gemeinsame Rangliste. |

Ein sauber gebauter Rabatt mit dem falschen Grenzwert kann auf der Standards-Achse bestehen und an der Spec scheitern. Diese Trennung lässt sich auch in einem einzigen Reviewbericht verwenden. Zwei Reviewer würden dagegen die heutige Projektregel ändern.

### Private TypeScript-Module vor fremden Importen schützen

[enforce-typescript-module-boundaries][l-enforce-typescript-module-boundaries] und [setup-ts-deep-modules][p-setup-ts-deep-modules] **(E)** nutzen dependency-cruiser, um öffentliche Grenzen automatisch zu kontrollieren.

- **Bei uns** bestimmt die vorhandene Architektur die Regeln. Typabhängigkeiten, Aliase, Re-Exporte und Zyklen werden gezielt geprüft. Ein zusätzlicher SWC-Durchlauf erfasst Syntax wie berechnete Imports. Der Skill beschreibt, wie die Prüfungen im Zielprojekt entstehen.
- **Bei Pocock** entscheidet die Verzeichnistiefe. Dateien direkt im Paket sind öffentlich, Unterordner privat. Eine [mitgelieferte Konfiguration](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/in-progress/setup-ts-deep-modules/dependency-cruiser.config.cjs) unterscheidet Eigen- und Fremdzugriff. Der Skill setzt ein flaches Paketmodell voraus.
- **Konkreter Konflikt.** Eine interne Hilfsdatei neben `index.ts` wäre bei Pocock ein möglicher öffentlicher Einstieg. In Lernluchs sind [nur explizite Einstiegspunkte](../governance/durable-rules.md#architektur-und-änderungen) freigegeben. Die Konfiguration wäre daher nicht unverändert austauschbar.

## 2. Gemeinsame Teilaufgaben

| Unser Skill | Pococks nächste Entsprechung | Gemeinsamer Schritt und entscheidender Unterschied |
|---|---|---|
| [refine-user-stories][l-refine-user-stories] | [grilling][p-grilling], [grill-me][p-grill-me], [grill-with-docs][p-grill-with-docs], [to-tickets][p-to-tickets] | Wir klären umsetzungsrelevante Fragen und schneiden abnehmbare Ergebnisse. Pocock trennt Interview und Zuschnitt. Er fragt nur Entscheidungen ab, deren Voraussetzungen feststehen. Die dokumentierende Variante pflegt Fachbegriffe und Entscheidungen. Tickets bekommen explizite Blockierbeziehungen. |
| [manage-markdown-specs][l-manage-markdown-specs] | [to-spec][p-to-spec], [to-tickets][p-to-tickets] | Wir erhalten den ursprünglichen Backlogtext und führen Nachweise bis zur Archivierung. Pocock verdichtet ein bereits geführtes Gespräch ohne weiteres Interview zu einer Spec und veröffentlicht sie im konfigurierten Tracker. Lokales Markdown ist eine seiner Optionen. |
| [design-regression-tests][l-design-regression-tests] | [tdd][p-tdd] | Beide suchen belastbare Verhaltensprüfungen. Wir regeln Fallgruppen, Datenkennungen, Isolation und Negativbeispiele. Pocock präzisiert die Grenze zum System und die Aussagekraft des erwarteten Ergebnisses. Unser Testentwurf funktioniert auch nach der Implementierung. |
| [design-vertical-slice-architecture][l-design-vertical-slice-architecture] | [codebase-design][p-codebase-design] | Beide wollen viel Funktion hinter einer kleinen Schnittstelle. Wir ordnen Verantwortung, Zustandsinstanzen und Abhängigkeitsrichtungen. Pocock vergleicht alternative Schnittstellen nach Änderungsaufwand und Testbarkeit. Ein tiefes Modul braucht dort keine bestimmte Vertikalenstruktur. |
| [manage-git-worktrees][l-manage-git-worktrees] | [implement-spec][p-implement-spec] | Beide isolieren parallele Arbeit. Wir regeln Besitz, Fortsetzung und sichere Integration. Pocock plant verfügbare Tickets als Graph, startet je Ticket einen Agenten im eigenen Worktree und lässt über einen Integrationsbranch zusammenführen. |
| [manage-agent-instructions][l-manage-agent-instructions] | [writing-for-agents][p-writing-for-agents] | Wir begrenzen Lesen, Werkzeugausgabe und Wiederholung während der Arbeit. Pocock reduziert die Last schon beim Schreiben durch präzise Auslöser und gestufte Verweise. |
| [organize-project-instructions][l-organize-project-instructions] | [writing-for-agents][p-writing-for-agents], [retro][p-retro] | Wir legen Zuständigkeiten und einen verbindlichen Aufgabenindex fest und testen typische Lesepfade. Pocock unterscheidet ständig geladenen Kontext vom Wissen, das Menschen zum Auffinden brauchen. Wiederkehrende Navigationsfehler liefern Änderungsanlässe. |
| [maintain-agent-skills][l-maintain-agent-skills] | [retro][p-retro], [writing-for-agents][p-writing-for-agents] | Wir entscheiden über Pflegeort, Einzelübernahme, Metadaten, Größenvergleich und Übersicht. Pocock untersucht konkrete Sitzungen und fragt zuerst, ob eine automatische Prüfung den Fehler künftig verhindern könnte. Sein Schreibleitfaden hilft bei der Ausarbeitung. |

Die Zuordnungen sind mehrdeutig. So löst Pococks `tdd` Teile zweier hiesiger Aufgaben. In den Summen steht es nur beim direkten Paar. Seine drei Interview-Einstiege sind getrennte Ordner, aber keine drei unabhängigen Interviewmethoden.

## 3. Was bei uns fehlt

Diese 27 Skills haben im Vergleich eine eigenständige Hauptaufgabe. Manche Teilhandlungen kommen in unserem Projekt vor. So existiert eine [Timeout-Diagnose](../quality/timeout-diagnostics.md), aber kein separat übertragbares Diagnoseverfahren für beliebige Fehler.

### Planung, Produkt und Code

| Pocock | Was das Team zusätzlich bekäme |
|---|---|
| [diagnosing-bugs][p-diagnosing-bugs] | Erst ein schnelles, reproduzierbares Fehlersignal herstellen. Fall verkleinern, Hypothesen mit Messungen unterscheiden, Korrektur testen und Instrumentierung aufräumen. Das setzt früher an als unser Regressionstest. |
| [domain-modeling][p-domain-modeling] | Widersprüchliche Begriffe anhand konkreter Situationen klären. Glossar und begründete Architekturentscheidungen (ADRs) miteinander verbinden. |
| [prototype][p-prototype] | Eine einzelne offene Designfrage mit einer Wegwerfversion beantworten. Zustand sichtbar machen, Versuch auf separatem Branch erhalten und Entscheidung für die Umsetzung festhalten. |
| [wayfinder][p-wayfinder] | Ein Vorhaben über mehrere Sitzungen als Karte offener Entscheidungen planen. Neue Fragen werden erst konkretisiert, wenn ihre Voraussetzungen bekannt sind. |
| [triage][p-triage] | Eingehende Issues und externe PRs nach Bearbeitungszustand sortieren, prüfen, Rückfragen wiederaufnehmen und ausführbare Aufträge schreiben. |
| [improve-codebase-architecture][p-improve-codebase-architecture] | Bestehenden Code gezielt nach lohnenden Umbauten durchsuchen, Kandidaten als HTML-Bericht gegenüberstellen und die gewählte Variante diskutieren. Unsere Entwurfsregeln erstellen keinen solchen Bericht. |
| [implement][p-implement] | Umsetzung eines Auftrags bis zu Commit, nachgelagertem Review und Korrekturcommits koordinieren. Unser [Story-Ablauf](../changes/README.md) koordiniert ähnliche Schritte außerhalb der Skills und verlangt eine andere Reihenfolge. |
| [pr][p-pr] | Eine lesbare Pull-Request-Beschreibung mit Vorher/Nachher-Belegen und konkretem Merge-Risiko verfassen. |
| [research][p-research] | Allgemeine Recherche an einen frischen Hintergrundagenten vergeben und Aussagen mit Primärquellen in einer Markdown-Datei belegen. Unsere Technologiebewertung zielt auf eine Einsatzentscheidung. |
| [wizard][p-wizard] | Wiederholbare manuelle Einrichtungsschritte in ein interaktives Bash-Skript mit Zwischenprüfungen übersetzen. |

### Zusammenarbeit und Lernen

| Pocock | Was das Team zusätzlich bekäme |
|---|---|
| [ask-matt][p-ask-matt] | Von einer konkreten Situation zur passenden Folge von Skills navigieren. Unsere [Auswahlhilfe](../skills.md) ist eine statische Entscheidungshilfe. |
| [setup-matt-pocock-skills][p-setup-matt-pocock-skills] | Tracker, Triage-Bezeichnungen und Ablage für Fachbegriffe erkunden und für nachfolgende Skills konfigurieren. |
| [handoff][p-handoff] | Für einen neuen Agenten eine zeitlich eingeordnete, bereinigte Notiz mit Verweisen, erneut zu prüfendem Zustand und passenden Skills erzeugen. |
| [to-questionnaire][p-to-questionnaire] | Fehlendes Wissen Dritter durch einen adressatengerechten, asynchron ausfüllbaren Fragebogen erheben. |
| [wait-what][p-wait-what] | Eine unverständliche letzte Antwort neu erklären, mit Kontext, vereinfachter Sprache und Projektvokabular. |
| [teach][p-teach] | Über mehrere Sitzungen unterrichten und Lernziele, Übungen und Fortschritt in einem eigenen Arbeitsbereich festhalten. |

### Weitere Ordner außerhalb der Hauptübersicht

| Pocock | Eigenständige Aufgabe |
|---|---|
| [git-guardrails-claude-code][p-git-guardrails-claude-code] M | Bestimmte Git-Befehle in Claude Code vor der Ausführung blockieren. Enthält ein [Shell-Skript](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/misc/git-guardrails-claude-code/scripts/block-dangerous-git.sh). Ein einzelner Agent kann einen verbotenen Befehl auslösen, auch wenn ihm der Worktree gehört. |
| [migrate-to-shoehorn][p-migrate-to-shoehorn] M | Unsichere Typzusicherungen in TypeScript-Testdaten systematisch auf die Bibliothek Shoehorn umstellen. |
| [scaffold-exercises][p-scaffold-exercises] M | Verzeichnisse und Dateien für Kursübungen, Lösungen und Erklärungen nach prüfbaren Konventionen erzeugen. |
| [claude-handoff][p-claude-handoff] E | Übergabe direkt an einen startenden Hintergrundagenten statt nur als Notiz. |
| [ea][p-ea] E | Delegierte Aufgaben und erworbenes Wissen über Sitzungen hinweg in einem persönlichen Wiki koordinieren. |
| [loop-me][p-loop-me] E | Wiederkehrende Abläufe im Gespräch bis zu einer umsetzbaren Automatisierungsbeschreibung ausarbeiten. |
| [perfect-docs][p-perfect-docs] E | Bibliotheksdokumentation auf Lernreihenfolge, vollständige API-Abdeckung, gültige Beispiele und Weiterleitungen prüfen. Unsere Lesepfade richten sich an Agenten. |
| [software-factory][p-software-factory] E | Gemeinsames Vokabular für Aufgaben, Ausführungen und angeschlossene Dienste einer automatisierten Entwicklungsumgebung definieren. |
| [writing-fragments][p-writing-fragments] E | Vor dem Entwurf einzelne Beobachtungen und Rohmaterial sammeln. |
| [writing-beats][p-writing-beats] E | Aus vorhandenem Material eine Folge von Argumentationsschritten mit passenden Voraussetzungen formen. |
| [writing-shape][p-writing-shape] E | Artikel absatzweise mit dem Autor ausarbeiten und zwischenzeitliche manuelle Änderungen erhalten. |

## 4. Was Pococks Sammlung nicht als eigene Aufgabe abdeckt

| Unser Skill | Eigenständiger Nutzen | Nächste Berührung bei Pocock |
|---|---|---|
| [enforce-git-worktree-locks][l-enforce-git-worktree-locks] | Konkurrierende Schreiber im selben Arbeitsordner erkennen, Sitzung zuordnen und nach Abbruch kontrolliert wiederaufnehmen. Beschreibt die Einrichtung für Codex und Qwen Code. | [Git-Schutz][p-git-guardrails-claude-code] filtert Befehle. Zwei Agenten können sich aber auch mit zwei gewöhnlichen Dateiänderungen überschreiben. |
| [scan-git-secrets-with-gitleaks][l-scan-git-secrets-with-gitleaks] | Commits oder Historie systematisch auf Geheimnisse prüfen, Ausnahmen auf einzelne Funde beschränken. | [Diagnose][p-diagnosing-bugs] fordert geschwärzte Ausgaben. Das durchsucht keine vorhandene Historie. |
| [scan-npm-dependencies-with-osv][l-scan-npm-dependencies-with-osv] | npm-Abhängigkeiten offline prüfen und vorhandene Ergebnisse nur bei passender Datenbank, Version und Eingabe übernehmen. | [retro][p-retro] empfiehlt automatisierte Prüfungen, liefert aber kein OSV-Verfahren. |
| [run-silent-vitest-playwright-tests][l-run-silent-vitest-playwright-tests] | Testergebnis aus Prozess und Bericht abgleichen, Erfolg verkürzen, instabile Tests und Fehler sichtbar halten. | [implement][p-implement] legt Testzeitpunkte fest, keine Auswertung der Runner-Berichte. |
| [plan-verification][l-plan-verification] | Bestimmen, welche Nachweise nach Änderungen an Daten, Werkzeugen oder Konfiguration weiter gelten. | [implement][p-implement] fordert eine abschließende Suite. Ob ein früheres Ergebnis noch gilt, ist eine andere Entscheidung. |
| [prepare-change-handoff][l-prepare-change-handoff] | Menschliche Abnahme vorbereiten und Abnahme, Commit und Veröffentlichung getrennt behandeln. | [handoff][p-handoff] wechselt den Agenten. [pr][p-pr] schreibt für Reviewer. Beide haben einen anderen Adressaten oder Freigabezweck. |
| [evaluate-technology-adoption][l-evaluate-technology-adoption] | Zehn Belegarten nach Aussagekraft gewichten, Pilot und Einführung anhand der Kosten bis zur Abnahme bewerten. | [research][p-research] liefert die Faktenbasis. Versuchsaufbau und Einsatzentscheidung bleiben offen. |

## 5. Stil und Aufbau

| Beobachtung | Lernluchs | Pocock |
|---|---|---|
| Auswahl | 18 gleichrangige Ordner, [Auswahlhilfe](../skills.md) für Menschen und [Pflichtpfade](../INDEX.md) für Agenten. | 20 Engineering, 7 Productivity, 3 Misc, 9 In-progress. [ask-matt][p-ask-matt] empfiehlt Wege durch die Sammlung. |
| Sprache und Namen | Deutsche Stichpunkte mit englischem Tätigkeitsnamen. Beispielsweise nennt `scan-npm-dependencies-with-osv` Tätigkeit, Eingabe und Werkzeug. | Englisch. Neben präzisen Fachbegriffen stehen kurze Gesprächsbefehle wie `wait-what` und Rollen wie `ea`. Leicht im Gespräch aufzurufen, teils erst mit Beschreibung eindeutig. |
| Umfang des Einstiegs | Median **1.014 Zeichen**, Spanne 521 bis 3.220. | Median **4.106 Zeichen**, Spanne 156 bis 12.608. Wesentlich größere Streuung zwischen reinem Aufruf und ausführlichem Verfahren. |
| Metadaten | 18-mal nur `name` und `description`. | 24-mal `disable-model-invocation: true`, viermal `argument-hint`, 38 Ordner mit `agents/openai.yaml`. Die README trennt bewusst expliziten Aufruf durch den Nutzer und automatische Auswahl. Die Wirkung hängt vom jeweiligen Client ab. |
| Begleitmaterial | 1 von 18 mit weiterer Datei, der Smell-Liste. Technische Skills beschreiben die Einrichtung. Die Skripte des Projekts werden beim Kopieren nicht mitgenommen. | 17 von 39 mit zusätzlichen Dateien jenseits von `agents/openai.yaml`. Beispiele sind ein [Diagnoseskript als Vorlage](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/diagnosing-bugs/scripts/hitl-loop.template.sh), Testbeispiele und Tracker-Vorlagen. |
| Verknüpfung | Keine verpflichtenden Aufrufe anderer Skills. Ein Projekt verbindet die Bausteine. | Manche Skills bestehen fast nur aus Aufrufen. [grill-me][p-grill-me] ruft [grilling][p-grilling] auf. [grill-with-docs][p-grill-with-docs] kombiniert es mit [domain-modeling][p-domain-modeling]. Kopiert man nur den Einstieg, fehlen die Verfahren. |

**Messweise.** Gezählt wurden die versionierten `SKILL.md` unter den beiden Skill-Wurzeln, einschließlich Frontmatter, mit normalisierten Zeilenenden und ohne äußere Leerzeichen. Ordner mit mehreren Begleitdateien zählen einmal. Die Zeichenzahl beschreibt den Einstiegstext. Sie misst weder die Kosten einer ganzen Sitzung noch die Wirksamkeit.

### Wie unterschiedlich sich die Anweisungen lesen

- **Regel oder begründete Entscheidung.** Unser Review nennt 24 Begriffe. Pocock nimmt sich bei zwölf Begriffen Platz für Symptom und mögliche Reparatur. Für einen Reviewer, der den Begriff schon kennt, genügt oft die Liste. Wer beurteilen muss, wann ein Hinweis trägt, bekommt bei Pocock mehr Hilfe.
- **Kurzer Einstieg oder selbstständiges Paket.** Unser kürzester Skill beschreibt selbst den Testzyklus. Pococks kürzester delegiert das Interview vollständig. Die Länge einer einzelnen Datei sagt daher wenig darüber aus, wie viel Kontext zur Ausführung erforderlich ist.
- **Wann Text entfallen kann.** Unser Pflege-Skill vergleicht Regelabdeckung und Umfang. [writing-for-agents][p-writing-for-agents] schlägt einen anderen Test vor. Führt der Agent dieselbe Aufgabe ohne den Satz genauso gut aus? Das lässt sich mit identischen Aufgaben und demselben Modell prüfen. Es passt besonders gut zur Frage, welche Selbstverständlichkeiten man streichen kann.
- **Wo Entscheidungen fallen.** Pococks [implement][p-implement] sieht nach den Tests einen Commit und erst danach das Review vor. Unsere [Projektregeln](../../AGENTS.md) verlangen Review, Abnahme und ausdrückliche Commit-Freigabe. Ein unverändert kopierter Ablauf würde hier eine Entscheidung vorwegnehmen, die beim Entwickler liegt.

## 6. Was ich zuerst ausprobieren würde

| Priorität | Versuch | Woran der Nutzen erkennbar wäre |
|---|---|---|
| 1 | Eine vergangene Änderung einmal gegen die Spec und einmal gegen die Standards lesen. Beide Ergebnisse getrennt ausweisen, innerhalb des vorhandenen Reviewerauftrags. | Sieht man eine fehlende Anforderung, die in der gemeinsamen Befundliste unterging? |
| 2 | Bei einem sporadischen Fehler [diagnosing-bugs][p-diagnosing-bugs] als Vorbild nehmen. Vor der Korrektur ein schnelles, wiederholbares Signal definieren. | Kann ein zweiter Entwickler den Fehler mit derselben Eingabe reproduzieren und die Korrektur nachweisen? |
| 3 | Bei der nächsten Retrospektive einen wiederkehrenden Agentenfehler auswählen. Erst eine deterministische Prüfung erwägen, dann einen besseren Verweis, zuletzt zusätzlichen Regeltext. | Wird der Fehler bei derselben Aufgabe erkannt, ohne dass der ständig geladene Text wächst? |

Für Kollegen, die nur einzelne Ordner übernehmen, würde ich den unabhängigen Aufbau beibehalten. Den größten unmittelbaren Gewinn versprechen die getrennten Reviewfragen und die Diagnosemethodik. Eine Übernahme des vollständigen Tracker- und Agentenablaufs würde dagegen Entscheidungen zu Zuständigkeit, Freigaben und Parallelität erfordern.

[l-design-regression-tests]: ../../.agents/skills/design-regression-tests/SKILL.md
[l-design-vertical-slice-architecture]: ../../.agents/skills/design-vertical-slice-architecture/SKILL.md
[l-enforce-git-worktree-locks]: ../../.agents/skills/enforce-git-worktree-locks/SKILL.md
[l-enforce-typescript-module-boundaries]: ../../.agents/skills/enforce-typescript-module-boundaries/SKILL.md
[l-evaluate-technology-adoption]: ../../.agents/skills/evaluate-technology-adoption/SKILL.md
[l-implement-with-tdd]: ../../.agents/skills/implement-with-tdd/SKILL.md
[l-maintain-agent-skills]: ../../.agents/skills/maintain-agent-skills/SKILL.md
[l-manage-agent-instructions]: ../../.agents/skills/manage-agent-instructions/SKILL.md
[l-manage-git-worktrees]: ../../.agents/skills/manage-git-worktrees/SKILL.md
[l-manage-markdown-specs]: ../../.agents/skills/manage-markdown-specs/SKILL.md
[l-organize-project-instructions]: ../../.agents/skills/organize-project-instructions/SKILL.md
[l-plan-verification]: ../../.agents/skills/plan-verification/SKILL.md
[l-prepare-change-handoff]: ../../.agents/skills/prepare-change-handoff/SKILL.md
[l-refine-user-stories]: ../../.agents/skills/refine-user-stories/SKILL.md
[l-review-code-changes]: ../../.agents/skills/review-code-changes/SKILL.md
[l-run-silent-vitest-playwright-tests]: ../../.agents/skills/run-silent-vitest-playwright-tests/SKILL.md
[l-scan-git-secrets-with-gitleaks]: ../../.agents/skills/scan-git-secrets-with-gitleaks/SKILL.md
[l-scan-npm-dependencies-with-osv]: ../../.agents/skills/scan-npm-dependencies-with-osv/SKILL.md
[p-ask-matt]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/ask-matt/SKILL.md
[p-code-review]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/code-review/SKILL.md
[p-codebase-design]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/codebase-design/SKILL.md
[p-diagnosing-bugs]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/diagnosing-bugs/SKILL.md
[p-domain-modeling]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/domain-modeling/SKILL.md
[p-grill-with-docs]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/grill-with-docs/SKILL.md
[p-implement-spec]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/implement-spec/SKILL.md
[p-implement]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/implement/SKILL.md
[p-improve-codebase-architecture]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/improve-codebase-architecture/SKILL.md
[p-pr]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/pr/SKILL.md
[p-prototype]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/prototype/SKILL.md
[p-research]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/research/SKILL.md
[p-retro]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/retro/SKILL.md
[p-setup-matt-pocock-skills]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/setup-matt-pocock-skills/SKILL.md
[p-tdd]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/tdd/SKILL.md
[p-to-spec]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/to-spec/SKILL.md
[p-to-tickets]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/to-tickets/SKILL.md
[p-triage]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/triage/SKILL.md
[p-wayfinder]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/wayfinder/SKILL.md
[p-wizard]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/wizard/SKILL.md
[p-claude-handoff]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/in-progress/claude-handoff/SKILL.md
[p-ea]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/in-progress/ea/SKILL.md
[p-loop-me]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/in-progress/loop-me/SKILL.md
[p-perfect-docs]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/in-progress/perfect-docs/SKILL.md
[p-setup-ts-deep-modules]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/in-progress/setup-ts-deep-modules/SKILL.md
[p-software-factory]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/in-progress/software-factory/SKILL.md
[p-writing-beats]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/in-progress/writing-beats/SKILL.md
[p-writing-fragments]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/in-progress/writing-fragments/SKILL.md
[p-writing-shape]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/in-progress/writing-shape/SKILL.md
[p-git-guardrails-claude-code]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/misc/git-guardrails-claude-code/SKILL.md
[p-migrate-to-shoehorn]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/misc/migrate-to-shoehorn/SKILL.md
[p-scaffold-exercises]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/misc/scaffold-exercises/SKILL.md
[p-grill-me]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/productivity/grill-me/SKILL.md
[p-grilling]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/productivity/grilling/SKILL.md
[p-handoff]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/productivity/handoff/SKILL.md
[p-teach]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/productivity/teach/SKILL.md
[p-to-questionnaire]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/productivity/to-questionnaire/SKILL.md
[p-wait-what]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/productivity/wait-what/SKILL.md
[p-writing-for-agents]: https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/productivity/writing-for-agents/SKILL.md
