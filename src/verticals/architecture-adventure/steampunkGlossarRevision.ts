import { steampunkFoundationArcs } from "./steampunkFoundations";
import { steampunkOperationArcs } from "./steampunkOperations";

// Veröffentlichte Texte bleiben unverändert; die Glossar-Korrektur entsteht
// deshalb als neue Bausteinrevision aus dem Material von Revision 1 mit
// einzelnen Ersetzungen. Das vermeidet eine zweite editierbare Materialkopie,
// und eine nicht gefundene Textstelle bricht die Auflösung sofort.
type TextEdit = { readonly from: string; readonly to: string };

function withReplacements<T>(source: T, edits: readonly TextEdit[]): T {
  let text = JSON.stringify(source);
  for (const { from, to } of edits) {
    if (!text.includes(from))
      throw new Error(`Textstelle für die Revision nicht gefunden: ${from}`);
    text = text.replaceAll(from, to);
  }
  return JSON.parse(text) as T;
}

export const revisedSteampunkFoundationArcs = withReplacements(
  steampunkFoundationArcs,
  [
    {
      from: "Kein Wächter hatte den Wechsel bemerkt.",
      to: "Kein Wächter hatte den Einsatz bemerkt.",
    },
  ],
);

export const revisedSteampunkOperationArcs = withReplacements(
  steampunkOperationArcs,
  [
    {
      from: "einen vollständig gemessenen Wechsel mit möglicher Rückkehr",
      to: "einen vollständig gemessenen Umstieg mit möglicher Rückkehr",
    },
    {
      from: "bestandene Vergleich rechtfertigt den Wechsel.",
      to: "bestandene Vergleich rechtfertigt den Umstieg.",
    },
    { from: "einen Wechsel vermieden", to: "einen Umstieg vermieden" },
  ],
);
