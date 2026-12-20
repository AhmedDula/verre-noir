// Six scents. Every one of them is invented for this concept build; nothing here is for sale.

export type ScentFamily = "Leather" | "Powdery" | "Marine" | "Resinous" | "Woody" | "Floral";
export type ScentWeight = "light" | "balanced" | "deep";
export type ScentRoom = "cold" | "warm";

export interface Scent {
  slug: string;
  name: string;
  family: ScentFamily;
  /** How close the composition sits: used by the consult scoring. */
  weight: ScentWeight;
  /** The room it was composed for: used by the consult scoring. */
  room: ScentRoom;
  tint: string;
  volume: string;
  /** Illustrative only. Nothing here can be bought. */
  price: number;
  line: string;
  idea: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
}

export const house = {
  wordmark: "Verre Noir",
  statement:
    "Six compositions built around one idea: a scent should behave like a room you walk into and then cannot quite leave. No top-note fireworks. A slow opening, a long middle, a drydown that stays on the collar.",
  concept:
    "Verre Noir is a design concept, not a perfume house. The scents, the notes and the numbers are invented for this build and nothing here can be bought.",
  city: "Built as a study, 2026",
};

export const scents: Scent[] = [
  {
    slug: "nuit-de-cuir",
    name: "Nuit de Cuir",
    family: "Leather",
    weight: "deep",
    room: "warm",
    tint: "#5b1f22",
    volume: "50 ml",
    price: 180,
    line: "Leather worn soft by a coat, then left in a cold hallway.",
    idea: "A cuir that never turns sweet. Birch tar over a suede base, kept dry by cedar and a thread of saffron.",
    notes: {
      top: ["Saffron", "Bergamot"],
      heart: ["Birch leather", "Cedar"],
      base: ["Suede", "Vetiver"],
    },
  },
  {
    slug: "iris-cendre",
    name: "Iris Cendre",
    family: "Powdery",
    weight: "light",
    room: "cold",
    tint: "#6b5a70",
    volume: "50 ml",
    price: 195,
    line: "Cold iris, the smell of a stone stair after rain.",
    idea: "Iris root aged three years, cut with angelica and a mineral note that keeps the powder from going soft.",
    notes: {
      top: ["Angelica", "Violet leaf"],
      heart: ["Iris root", "Orris butter"],
      base: ["Grey amber", "Musk"],
    },
  },
  {
    slug: "sel-de-mer",
    name: "Sel de Mer",
    family: "Marine",
    weight: "light",
    room: "cold",
    tint: "#2c3f45",
    volume: "50 ml",
    price: 165,
    line: "Salt on skin at the end of a long swim.",
    idea: "A marine without melon or calone sweetness: salt accord, wet stone and a dry driftwood base.",
    notes: {
      top: ["Sea salt", "Grapefruit peel"],
      heart: ["Wet stone", "Immortelle"],
      base: ["Driftwood", "Ambergris"],
    },
  },
  {
    slug: "ambre-fume",
    name: "Ambre Fumé",
    family: "Resinous",
    weight: "deep",
    room: "warm",
    tint: "#6b3a12",
    volume: "50 ml",
    price: 210,
    line: "Amber held over a flame until it darkens.",
    idea: "Labdanum and benzoin pushed until smoky, then cooled with a single black pepper note.",
    notes: {
      top: ["Black pepper", "Elemi"],
      heart: ["Labdanum", "Benzoin"],
      base: ["Incense", "Tonka"],
    },
  },
  {
    slug: "bois-de-pluie",
    name: "Bois de Pluie",
    family: "Woody",
    weight: "balanced",
    room: "cold",
    tint: "#33402f",
    volume: "50 ml",
    price: 175,
    line: "A wet forest floor, minutes after the rain stops.",
    idea: "Vetiver and geosmin, kept green and damp, with cypress standing behind it.",
    notes: {
      top: ["Petrichor", "Green mandarin"],
      heart: ["Vetiver", "Cypress"],
      base: ["Oakmoss", "Cedar"],
    },
  },
  {
    slug: "tubereuse-nocturne",
    name: "Tubéreuse Nocturne",
    family: "Floral",
    weight: "balanced",
    room: "warm",
    tint: "#8a6a5c",
    volume: "50 ml",
    price: 205,
    line: "Tuberose at two in the morning, when it turns almost animal.",
    idea: "The flower without its sweetness: tuberose absolute, a green stem note and a warm skin base.",
    notes: {
      top: ["Green stem", "Neroli"],
      heart: ["Tuberose absolute", "Jasmine"],
      base: ["Sandalwood", "Civet accord"],
    },
  },
];

export const families: ScentFamily[] = ["Leather", "Powdery", "Marine", "Resinous", "Woody", "Floral"];

/**
 * Every material used by the six compositions, grouped by family.
 * Each note appears in exactly one family; tests/data.test.ts keeps this
 * in sync with the scents above.
 */
export const noteFamilies: Record<string, string[]> = {
  Citrus: ["Bergamot", "Grapefruit peel", "Green mandarin", "Neroli"],
  Floral: ["Violet leaf", "Iris root", "Orris butter", "Tuberose absolute", "Jasmine", "Immortelle", "Green stem"],
  Wood: ["Cedar", "Cypress", "Sandalwood", "Driftwood", "Oakmoss"],
  Root: ["Vetiver", "Angelica"],
  "Resin & amber": ["Labdanum", "Benzoin", "Elemi", "Incense", "Grey amber", "Ambergris", "Tonka"],
  Animal: ["Musk", "Civet accord", "Suede", "Birch leather"],
  "Mineral & spice": ["Wet stone", "Sea salt", "Petrichor", "Black pepper", "Saffron"],
};

export function getScent(slug: string): Scent | undefined {
  return scents.find((scent) => scent.slug === slug);
}

/** Every note in the collection, with the compositions that use it. */
export function allNotes(): { note: string; scents: string[] }[] {
  const map = new Map<string, string[]>();
  for (const scent of scents) {
    for (const note of [...scent.notes.top, ...scent.notes.heart, ...scent.notes.base]) {
      const usedBy = map.get(note) ?? [];
      usedBy.push(scent.name);
      map.set(note, usedBy);
    }
  }
  return [...map.entries()]
    .map(([note, usedBy]) => ({ note, scents: usedBy }))
    .sort((a, b) => a.note.localeCompare(b.note));
}
