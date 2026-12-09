import type { AdventureId, Chapter, Story } from "./contracts";
import { chapters } from "./chapters";
import { expandedChapters } from "./expandedChapters";
import { revisedChapters } from "./revisedChapters";
import { warehouseChapters } from "./warehouseChapters";
import { steampunkChapters } from "./steampunkChapters";
import { publication } from "./publication";

type Publication = {
  publishedAt: string;
  reviewedAt: string;
  reviewDueAt: string;
  sources: readonly { title: string; url: string }[];
};
type Adventure = {
  id: AdventureId;
  title: string;
  heading: string;
  eyebrow: string;
  introduction: string;
  emptyTitle: string;
  emptyText: string;
  currentVersion: NonNullable<Story["contentVersion"]>;
  versions: Partial<
    Record<NonNullable<Story["contentVersion"]>, readonly Chapter[]>
  >;
  publication: Publication;
};

export const adventures: readonly Adventure[] = [
  {
    id: "support",
    title: "Support-Assistent",
    heading: "Dein Support-Assistent. Dein Weg.",
    eyebrow: "Vom One-Shot zum verlässlichen System",
    introduction:
      "Ein Prompt ist der Anfang. Was danach passiert, entscheidest du – Schritt für Schritt.",
    emptyTitle: "„Das lasse ich mir schnell bauen.“",
    emptyText:
      "Du startest mit einer per KI erzeugten Support-App. Der erste Versuch beeindruckt. Dann kommt die erste Anfrage, auf die er keine gute Antwort hat.",
    currentVersion: 3,
    versions: { 1: chapters, 2: expandedChapters, 3: revisedChapters },
    publication,
  },
  {
    id: "warehouse",
    title: "Lagerverwaltung",
    heading: "Dein Lager. Dein Weg.",
    eyebrow: "Eine Frühschicht im Lager Nordkai",
    introduction:
      "Elf Kartons sind da. Zwölf stehen im System. Um sechzehn Uhr kommt die Abholung. Was baust du als Nächstes?",
    emptyTitle: "Die Palette stimmt nicht.",
    emptyText:
      "Zwischen Rampe, Packtisch und Versand entscheidet sich, ob deine KI-App im Lager hilft. Du entwickelst sie mit Mira, Cem und Jana – und trägst die Folgen deiner Entscheidungen.",
    currentVersion: 1,
    versions: { 1: warehouseChapters },
    publication: {
      publishedAt: "2026-12-09",
      reviewedAt: "2026-12-09",
      reviewDueAt: "2027-03-09",
      sources: [
        {
          title: "Oracle: Direct Store Delivery",
          url: "https://docs.oracle.com/en/industries/retail/store-inventory-op-cloud/latest/rsoug/direct-store-delivery.htm",
        },
        {
          title: "Oracle: Cycle Count",
          url: "https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/famml/cycle-count.html",
        },
        {
          title: "DHL: Picking and packing",
          url: "https://www.dhl.com/discover/en-br/logistics-advice/picking-and-packing",
        },
        {
          title: "GS1: 2D Implementation Guideline",
          url: "https://ref.gs1.org/guidelines/2d-in-retail/",
        },
        {
          title: "Zebra: LI4278 Quick Start Guide",
          url: "https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/li4278-qsg-en.pdf",
        },
        {
          title: "DHL: Returns Management",
          url: "https://www.dhl.com/discover/en-us/global-logistics-advice/essential-guides/guide-for-b2b-e-commerce-returns",
        },
        {
          title: "Aristoteles: Poetics",
          url: "https://classics.mit.edu/Aristotle/poetics.1.1.html",
        },
        {
          title: "Hitchcock: My own methods",
          url: "https://www.bfi.org.uk/sight-and-sound/features/alfred-hitchcock-my-own-methods",
        },
      ],
    },
  },
  {
    id: "steampunk",
    title: "Der Messingautomat",
    heading: "Der Messingautomat von Grauhafen",
    eyebrow: "Ein Mechanikus. Ein Räderhirn. Das Abendhochwasser.",
    introduction:
      "Amandus schneidet seine Steuerwalzen selbst. Du allein vermagst ihm deine Absicht verständlich zu machen. Nun steigt der Fluss.",
    emptyTitle: "Ein Arbeitsbrief für eine ganze Stadt",
    emptyText:
      "Am Morgen hob dein kupferner Gefährte Wasser aus einem Probebassin. Am Abend soll er Grauhafen retten. Meister Severin reicht dir seinen Prüfzirkel; an der Werkstatttür wartet die Schleusenwärterin.",
    currentVersion: 1,
    versions: { 1: steampunkChapters },
    publication: {
      publishedAt: "2026-12-10",
      reviewedAt: "2026-12-10",
      reviewDueAt: "2027-03-10",
      sources: [
        {
          title:
            "Jules Verne: Der Nautilus – historische deutsche Stilvorlage [DE]",
          url: "https://projekt-gutenberg.org/authors/jules-verne/books/zwanzigtausend-meilen-unterm-meer-erster-band/chapter/12/",
        },
        {
          title:
            "Joseph Campbell Foundation: Joseph Campbell and the Hero’s Journey",
          url: "https://www.jcf.org/learn/joseph-campbell-heros-journey",
        },
      ],
    },
  },
];

export function adventureForStory(story: Story): Adventure {
  return adventures.find(
    (adventure) => adventure.id === (story.adventureId ?? "support"),
  )!;
}
