import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { TopicHelp } from "../../../src/verticals/help";

afterEach(cleanup);

function sections() {
  render(<TopicHelp />);
  const help = screen.getByRole("region", { name: "Hilfe" });
  return [
    help,
    ...Array.from(help.querySelectorAll("section")),
  ] as HTMLElement[];
}

it("explains every area with the recurring symbols first", () => {
  const [help, symbols] = sections();
  expect(
    within(help)
      .getAllByRole("heading")
      .map((heading) => heading.textContent),
  ).toEqual([
    "Hilfe",
    "Symbole, die mehrfach auftauchen",
    "Themenübersicht",
    "Projekte",
    "Architektur-Abenteuer",
  ]);
  for (const text of [
    "Der Stift mit Funkeln steht für „Mit KI entwickeln“, der Chip in Codeklammern für „KI-Anwendungen entwickeln“ und das Zahnrad mit Schild für „KI auswählen, betreiben und verantworten“.",
    "filtert nach allen Lernpfaden mit diesem Thema",
    "startet einen Lerncheck",
    "Thema gelernt",
    "Praxisziele teilweise erreicht",
    "Alle Praxisziele erreicht",
    "ein gesperrtes Häkchen ist in einem Projekt umgesetzt – im Projekt nimmst du es zurück.",
    "← kennzeichnet einen Zurück-Knopf; in Hilfe und Impressum wirkt die Browser-Zurück-Taste genauso.",
  ]) {
    expect.soft(within(symbols).queryByText(text), text).not.toBeNull();
  }
  expect(within(symbols).getAllByRole("listitem").at(-1)?.textContent).toBe(
    "← kennzeichnet einen Zurück-Knopf; in Hilfe und Impressum wirkt die Browser-Zurück-Taste genauso.",
  );
});

it("describes the current surface of every area", () => {
  const [, , topics, projects, adventure] = sections();
  for (const [area, texts] of [
    [
      topics,
      [
        "Ohne Auswahl steht rechts die Einladung „Wähle links ein Thema aus, um mehr darüber zu erfahren.“",
        "Klick auf ein Thema öffnet es; auf schmalen Bildschirmen bringt „Zur Themenliste“ die Liste zurück.",
        "Über der Liste wechselst du zwischen Themen und „Kommt mir bekannt vor“",
        "Unter „Filter“ kombinierst du Schwerpunkte und Lernpfade.",
        "Aktive Lernpfade stehen über der Themenliste",
        "Klick auf einen Lernpfad filtert auf diesen einen Lernpfad",
        "„Suche mit KI“ findet passende Themen zu deiner Frage – lokal auf deinem Gerät",
        "Willst du einen Agenten bauen? Wähle „KI-Anwendungen entwickeln“ und gib „Agenten“ im Schnellfilter ein. Ein passendes Praxisziel genügt. Im Thema siehst du weiterhin alle Ziele.",
        "Passt das geöffnete Thema nicht mehr zum Filter, schließt es und die Einladung erscheint wieder.",
        "Im Thema setzt du Häkchen für „gelesen / gehört / gesehen“ und für „im Projekt umgesetzt“.",
      ],
    ],
    [
      projects,
      [
        "„Neues Projekt“ braucht nur Namen und Startdatum.",
        "„Meine Planung“ zeigt die eigene Auswahl, „Praxisziele auswählen“ alle Ziele in den Spalten „Vorgesehen“ und „Umgesetzt“.",
        "Die Suche „Mit lokaler KI suchen“ läuft auf diesem Gerät, „Anwendung“ filtert auf „Noch nie angewendet“ oder „Bereits angewendet“.",
        "Das runde i öffnet die Kurzinfo mit „Zum Thema →“.",
        "„Umgesetzt in …“ nennt weitere Projekte mit demselben Praxisziel.",
        "Bearbeiten und „Löschen“ betreffen nur dieses Projekt; beim Löschen gehen seine Zuordnungen verloren.",
      ],
    ],
    [
      adventure,
      [
        "„Neue Geschichte“ beginnt das gewählte Abenteuer mit dem ersten One-Shot.",
        "Jede Geschichte steht mit „Am Anfang“, „N Schritte gelesen“ oder „N Schritte, abgeschlossen“ in der Liste.",
        "Abgeschlossene Geschichten liegen unter „abgeschlossene Abenteuer“; aufklappen und eine Geschichte wählen.",
        "„Wie gehst du weiter vor?“ zeigt die Wege, „Diesen Weg wählen“ entscheidet – danach steht die Entscheidung fest.",
        "„Gesperrt“ öffnet sich, sobald du das Praxisziel abhakst oder das Thema lernst.",
        "„Zum Thema: …“ öffnet das Thema zu diesem Weg.",
        "„Praxisziel entfallen“ lässt dich diesen Weg bis zum Ende weiterspielen.",
        "Die Leiste „Besuchte Schritte“ bringt dich zu jedem gelesenen Schritt zurück.",
        "„Umbenennen“ und „Löschen“ gelten nur der markierten Geschichte; alles bleibt auf diesem Gerät.",
      ],
    ],
  ] as [HTMLElement, string[]][]) {
    for (const text of texts) {
      expect.soft(within(area).queryByText(text), text).not.toBeNull();
    }
  }
  expect(
    screen.getByRole("img", { name: "Praxisziele: ein Drittel erreicht" }),
  ).toBeTruthy();
  expect(
    screen.getByRole("img", { name: "Praxisziele: vollständig erreicht" }),
  ).toBeTruthy();
  expect(screen.getByRole("img", { name: "Gesperrt" })).toBeTruthy();
});

it("stays free of the old wording", () => {
  render(<TopicHelp />);
  for (const text of [
    /Beim ersten Besuch/,
    /Der Schnellfilter durchsucht/,
    /Hilfe zu Themen/,
    /^Klick auf ein Thema öffnet das Thema$/,
  ]) {
    expect.soft(screen.queryByText(text), String(text)).toBeNull();
  }
});
