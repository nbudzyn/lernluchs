## Umsetzende Projekte direkt am Praxisziel öffnen

Als Lernender möchte ich am Praxisziel sehen, in welchen Projekten ich es
umgesetzt habe, und von dort zum jeweiligen Projekt und zurück wechseln.

### Umfang und Entscheidungen

Nur Projekte (`project-planning`) und Themen (`topics`) sowie App-Komposition.
Projekte kapselt Laden, Schreiben und Auswertung des einzigen lokalen
Projektbestands. Ein öffentlicher Hook liefert über stabile Themen- und
Teilthemen-IDs die Projektverweise und separat die umgesetzten Zielreferenzen
ohne Namen für die Folgestory. App verbindet die öffentlichen Schnittstellen.
Themen erhält nur Lesezugriff und die Öffnungsaktion.

Design A ist nach Vergleich dreier unabhängiger Entwürfe freigegeben.
Eine kompakte Zeile unter dem Ziel nennt z. B. „Umgesetzt in Nordkai,
Werkstatt und 1 weiteren“. Unterstrichene Projektverweise, dezenter
Aufklapppfeil und genau ein Hinweis zur Rücknahme im jeweiligen Projekt
pro Thema mit Umsetzungen. Auf Desktop und Mobil konsistent und platzsparend.

### Abnahme und Risiken

1. Nur „Vorgesehen“ zeigt weder Verweise noch Hinweis. Manuelle Haken
   bleiben unabhängig, sichtbar und editierbar, Schwerpunkte unverändert.
2. Bei drei Umsetzungen stehen die zwei jüngsten Projekte in Tab-Reihenfolge
   direkt am Ziel. Weitere lassen sich ein- und ausklappen. Gleichnamige
   Projekte öffnen per ID das richtige Projekt.
3. Aus dem Thema ein Projekt öffnen und zurückkehren. Auch beim Einstieg
   aus einem Projekt dessen Rückweg und den Wechsel über einen Verweis prüfen.
4. Umbenennen, Startdatum ändern, Zurücknehmen, Löschen und Neuladen
   aktualisieren die Anzeige. Projektaktionen ändern nur den Projektspeicher.
   Keine neue Persistenz, keine Änderung an Lernstand, Anteil oder Abenteuer.
   Auf veraltete Verweise und verlorenen Navigationskontext achten.

### Nachweise

- RED im App-Test mit drei Umsetzungen und einem vorgesehenen Projekt.
  Am Ziel fehlten beide direkten Verweise und die Aufklappaktion.
- GREEN im App-Test einschließlich gleichnamiger Projekte, Rücknahme per
  stabiler ID, unabhängigem manuellem Haken und eindeutigen Zielreferenzen.
- Browserablauf in Desktop- und Mobil-Chromium mit dem Projekt „Portal“.
  Vorgesehenes Ziel per Suche öffnen, manuell abhaken, zurückkehren,
  umsetzen, aus dem Thema wieder in die Suche wechseln. Nach Neuladen
  über die Themenliste direkt das Projekt öffnen, Umsetzung zurücknehmen
  und per Browser-Zurück zum weiter manuell markierten Ziel zurückkehren.
  Beide Varianten bestanden. Darstellung anhand beider Ansichten geprüft.

### Review

Ein unabhängiges Review des Story-Diffs einschließlich App, beider Vertikalen,
Tests und Styles prüfte Funktion, Datenschutz, Architektur und Wartbarkeit
nach den 24 Fowler-Smells. Beide Empfehlungen übernommen. RED zeigte den
verlorenen Lernpfad nach der Projektnavigation sowie den alten Aufklappzustand
bei drei, zwei und erneut drei Projekten. Pfad- und Schwerpunktfilter im
Projektaufruf gelten nun temporär, die übrigen Einstiege behalten ihr Verhalten.
Der Schalter besitzt seinen Aufklappzustand nur solange es weitere Projekte gibt.

### Abschlussprüfungen

- GREEN nach den Reviewkorrekturen. Dokumentationstest bestanden, `check`
  einschließlich 412 Unit- und Komponententests, 47 Inhaltsprüfungen,
  Architektur und Build erfolgreich. 42 echte KI-Modelltests bestanden.
- Desktop- und Mobil-Chromium einschließlich Filtererhalt und Rückweg
  bestanden. Insgesamt 129 bestanden und ein Fall übersprungen (122,86 s).
- OSV für 253 Pakete erfolgreich. Der aktuelle Nachweis gilt bei unveränderter
  Lockdatei weiter. Keine neuen Abhängigkeiten oder fachlichen Inhalte.
- Manuelle Abnahme und Commit-Freigabe erfolgt.
