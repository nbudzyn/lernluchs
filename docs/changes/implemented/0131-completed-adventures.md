## GUI vereinfachen – abgeschlossene Abenteuer bündeln

Architektur-Abenteuer zeigt angefangene Geschichten weiter einzeln. Ab der ersten
abgeschlossenen Geschichte gibt es genau eine aufklappbare Karte „1 abgeschlossenes
Abenteuer“ bzw. „17 abgeschlossene Abenteuer“ mit tatsächlicher Anzahl.
Lesen, Umbenennen und Löschen bleiben möglich. Am Ende steht z. B. „12 Schritte,
abgeschlossen“. Nach Abschluss, Löschen, Abbruch, Speicherfehler und Browserwechsel
müssen Auswahl, Karte, Anzahl und Lesestand zusammenpassen.

### Umfang und Abnahme

Nur Architektur-Abenteuer. Die vorab gezeigte GUI-Vorschau dient als Vorlage.
Der gespeicherte Weg entscheidet über den Abschluss, auch beim Zurückblättern.
Keine Änderung an Speicherformat, Inhalten, Lernstand oder Abhängigkeiten.
Offene Geschichten bleiben direkt zugänglich. Die Sammelkarte zeigt bei
eingeklappter Auswahl weiterhin, auf welche Geschichte sich die Aktionen beziehen.
Die letzte Seite nennt die tatsächliche Schrittzahl. Frühere Seiten behalten
ihre Positionsangabe. Beim Wechsel der Geschichte darf keine offene Bearbeitung
oder Löschbestätigung auf eine andere Geschichte übergehen.

Auf Desktop und Mobil in Chromium mehrere Abschlüsse, Umbenennen, Abbrechen,
Löschen bis zum letzten Eintrag und erneutes Öffnen prüfen. Bei Speicherfehler
müssen Anzahl und Auswahl dem letzten gespeicherten Stand entsprechen.

### Nachweise

- RED für die fehlende Sammelkarte mit zwei abgeschlossenen und einer offenen
  Geschichte. Bei gleichem Entscheidungsverlauf unterscheiden sich die
  Fassungen im Abschluss. GREEN mit 14 Studiotests und 19 Browserfällen,
  ein reiner Mobilfall auf Desktop planmäßig übersprungen.
- Einmaliges unabhängiges Review der Änderung in Architektur-Abenteuer,
  Tests, Spec und Backlog. Beide Befunde umgesetzt. RED für die fehlende
  Kennzeichnung bei Namensgleichheit sowie die übernommene Seitennummer
  einer gelöschten Geschichte. Die Auswahl und die Löschbestätigung nennen
  den Abschlussstatus. Bei fehlender Geschichten-ID gilt der letzte besuchte
  Schritt der Ersatzgeschichte. GREEN mit allen 15 Studiotests.
- Dokumentationstest und vollständiger Check mit Build, 416 Unit- und
  Komponententests sowie 47 weiteren Prüfungen bestanden.
- Beide getrennten KI-Modellläufe mit 42 Fällen bestanden. RED für den
  Überlauf der Schaltflächen über den Kartenrand auf Desktop und Mobil.
  Nach Korrektur der Breitenberechnung GREEN mit 19 Abenteuerfällen und
  der vollständigen Chromium-Suite (133 bestanden, ein reiner Mobilfall auf
  Desktop planmäßig übersprungen). Abschließender Check samt Build grün.
- Explorativ in isoliertem Playwright-Chromium bei 1280, 390 und 320 Pixeln
  mit zwei Abschlüssen geprüft. Tastatur, Zurück und Vorwärts, Umbenennen,
  Abbruch, Löschen bis zum letzten Abschluss und Neuladen waren konsistent.
  Sichtprüfung und Messung bestätigten die Einhaltung der Kartenbreite.
- Auf Wunsch die Wiederverwendung des lokalen OSV-Nachweises in der
  Prüfanleitung ergänzt. Erfolgreicher Offline-Scan vom selben Prüftag
  mit unveränderter Paketliste übernommen (Git-Vergleich zu 8252d21).
  Eine fachliche Vertikale. Commitbereich erst nach Commit vorhanden.
- Manuelle Abnahme und Commit-Freigabe erfolgt.
