import { expect, it } from "vitest";
import {
  publishedEditions,
  stepsOf,
} from "../../../src/verticals/architecture-adventure/editions";

// Alle veröffentlichten Fassungen, keine von Hand gepflegte Auswahl.
// steampunk@1 enthält vier „Wechsel“-Stellen gegen das Glossar; ihr Text darf
// nach Veröffentlichung nicht geändert werden und bleibt deshalb ausgenommen.
// Die Korrekturfassung steampunk@2 und jede spätere Fassung läuft voll mit.
const publishedStories = publishedEditions
  .filter(
    (edition) => !(edition.adventureId === "steampunk" && edition.version < 2),
  )
  .flatMap((edition) => [...stepsOf(edition)]);

it("uses German double quotation marks and concrete interface language throughout the stories", () => {
  const problems = publishedStories.flatMap((chapter) => {
    const text = [
      chapter.title,
      ...chapter.paragraphs,
      ...chapter.choices.flatMap((choice) => [
        choice.title,
        choice.consequence,
      ]),
    ].join(" ");
    const matches = text.match(
      /[‚‘"]|\bVertr(?:ag|äge|ags)[\p{L}]*|hinter Modulgrenzen|[Ww]erkzeug[\p{L}]*|[\p{L}]*[Zz]ettel[\p{L}]*|\bWechsel\b|Beim Ausprobieren(?! von Hand)|auch die bisherigen Fälle bestehen weiterhin|ohne aus einem Lauf eine allgemeine Regel zu machen/gu,
    );
    return matches
      ? [`${chapter.id}: ${[...new Set(matches)].join(", ")}`]
      : [];
  });
  expect([...new Set(problems)]).toEqual([]);
});
