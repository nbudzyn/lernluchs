## GUI vereinfachen – Hilfe und Impressum unabhängig von der Position prüfen

Der Impressum-Browsertest prüft, dass Hilfe und Impressum auf Desktop und
Mobilgeräten erreichbar sind. Er setzt keine Anordnung oder identischen
Schaltflächenmaße voraus. Die freigegebenen Inhalte, die vergleichbare
Darstellung der beiden Ansichten und der Schutz vor Seitenüberlauf bleiben geprüft.

### Umfang und Abnahme

Verhaltenserhaltender Testumbau nur in der Vertikale Impressum. Keine Änderung
der Oberfläche, der Inhalte, der Speicherung oder der Abhängigkeiten. Deshalb
ist kein neuer GUI-Entwurf erforderlich. Die Hauptnavigation folgt separat
und prüft dann die gewählte Reihenfolge Hilfe vor Impressum.

Die Bedienelemente müssen sichtbar und bedienbar sein. Beide Ansichten
müssen nach der jeweiligen Aktion sichtbar sein. Tastatur und Zeiger prüfen.
So fällt auch ein fehlendes Ziel auf, ohne bestimmte Koordinaten festzulegen.
Auf 390 und 1280 Pixeln im hellen und dunklen Modus prüfen.

### Nachweise

Verhaltenserhaltende Änderung ohne neues Produktverhalten. Vor dem Umbau
bestanden beide Chromium-Fälle des Impressum-Tests.

- Beide Chromium-Fälle nach dem Umbau grün. Die Inhalts- und
  Darstellungsprüfungen sind unverändert. Sichtbarkeit, Erreichbarkeit mit
  Tab und Öffnen per Klick ersetzen die bisherigen Positionsannahmen.
- Einmaliges unabhängiges Review von Test, Backlog und Spec. Empfehlung
  übernommen, den Fokus mit echten Tab-Tastendrücken statt per Skript
  zu bewegen. Der Test erkennt einen wiederholten Fokus und meldet die
  noch nicht erreichten Bedienelemente.
- Explorativ in isoliertem Playwright-Chromium bei 390 und 1280 Pixeln
  mit hellem und dunklem Farbschema beide Ziele über Tab und Enter bzw.
  per Klick geöffnet. Alle acht Bedienfolgen erfolgreich.
- Dokumentationstest, Node-24-Pfadprüfung, vollständiger Check mit Build
  und Chromium-Suite grün (133 bestanden, ein reiner Mobilfall auf Desktop
  planmäßig übersprungen). Die grünen Modelltests und der OSV-Nachweis
  gelten bei unveränderten Eingaben weiter. Paketliste per Git mit dem
  gescannten Stand verglichen. Eine fachliche Vertikale (Impressum).
- Manuelle Abnahme und Commit-Freigabe erfolgt.
