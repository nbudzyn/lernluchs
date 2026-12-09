import { expect, it } from "vitest";
import { chapters } from "../../../src/verticals/architecture-adventure/chapters";
import { expandedChapters } from "../../../src/verticals/architecture-adventure/expandedChapters";
import { revisedChapters } from "../../../src/verticals/architecture-adventure/revisedChapters";
import { warehouseChapters } from "../../../src/verticals/architecture-adventure/warehouseChapters";

it("uses German double quotation marks and concrete interface language throughout the stories", () => {
  const problems = [
    ...chapters,
    ...expandedChapters,
    ...revisedChapters,
    ...warehouseChapters,
  ].flatMap((chapter) => {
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
