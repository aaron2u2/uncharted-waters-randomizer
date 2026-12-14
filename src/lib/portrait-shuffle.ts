/** Portrait IDs from the US SNES hex guide (citanes26), file offsets verified on the headered ROM. */

import { PLACE_COAST, PORT_PLACES, type PortPlace } from "./port-places";
import { CAPITAL_CITIES, PLACE_NATIONS } from "./place-nations";

export const HEADER_SIZE = 512;
export const MATE_STRIDE = 7;
/** Decimal file offset of The Hero's picture byte in the 512-byte-header .smc. */
export const MATE_BASE_HEADERED = 64758;
/** Not portraits. A 289-entry graphics table whose first bytes happen to be 00, 01, 02… Rewriting them removes coastline. */
export const ROSTER_BASE_HEADERED = 328196;
export const ROSTER_STRIDE = 5;
/** Party name list. 15-byte records, null padded. Hero is "Leon Franco"; the patch never writes that slot. */
export const NAME_BASE_HEADERED = 68583;
export const NAME_STRIDE = 15;
export const NAME_FIELD = 15;
/** Age, then charisma, wisdom, intelligence, courage, strength. Four unused bytes follow. */
export const AGE_BASE_HEADERED = 66414;
export const AGE_STRIDE = 10;

export type Portrait = {
  id: number;
  name: string;
  group: "Hero" | "Court & town" | "Princess & waitresses" | "Mates";
  sex: "f" | "m";
};

export const PORTRAITS: Portrait[] = [
  { id: 0x00, name: "The Hero", group: "Hero", sex: "m" },
  { id: 0x01, name: "King of Portugal", group: "Court & town", sex: "m" },
  { id: 0x02, name: "King of Spain", group: "Court & town", sex: "m" },
  { id: 0x03, name: "Sultan of Turkey", group: "Court & town", sex: "m" },
  { id: 0x04, name: "Guild Master", group: "Court & town", sex: "m" },
  { id: 0x05, name: "Shipyard Guy", group: "Court & town", sex: "m" },
  { id: 0x06, name: "Marketplace Owner", group: "Court & town", sex: "m" },
  { id: 0x07, name: "Innkeeper", group: "Court & town", sex: "m" },
  { id: 0x08, name: "The Old Sailor", group: "Court & town", sex: "m" },
  { id: 0x09, name: "Harbour Master", group: "Court & town", sex: "m" },
  { id: 0x0a, name: "Palace Guard", group: "Court & town", sex: "m" },
  { id: 0x0b, name: "Old Woman at the Lodge", group: "Court & town", sex: "f" },
  { id: 0x0c, name: "The Princess", group: "Princess & waitresses", sex: "f" },
  { id: 0x0d, name: "Carlotta", group: "Princess & waitresses", sex: "f" },
  { id: 0x0e, name: "Marguerite", group: "Princess & waitresses", sex: "f" },
  { id: 0x0f, name: "Selma", group: "Princess & waitresses", sex: "f" },
  { id: 0x10, name: "Maria", group: "Princess & waitresses", sex: "f" },
  { id: 0x11, name: "Isabel", group: "Princess & waitresses", sex: "f" },
  { id: 0x12, name: "Sharee", group: "Princess & waitresses", sex: "f" },
  { id: 0x13, name: "Rosanna", group: "Princess & waitresses", sex: "f" },
  { id: 0x14, name: "Paulina", group: "Princess & waitresses", sex: "f" },
  { id: 0x15, name: "Matilde", group: "Princess & waitresses", sex: "f" },
  { id: 0x16, name: "Nina", group: "Princess & waitresses", sex: "f" },
  { id: 0x17, name: "Julia", group: "Princess & waitresses", sex: "f" },
  { id: 0x18, name: "Bonita", group: "Princess & waitresses", sex: "f" },
  { id: 0x19, name: "Clara", group: "Princess & waitresses", sex: "f" },
  { id: 0x1a, name: "Patoria", group: "Princess & waitresses", sex: "f" },
  { id: 0x1b, name: "Lucetta", group: "Princess & waitresses", sex: "f" },
  { id: 0x1c, name: "Sharon", group: "Princess & waitresses", sex: "f" },
  { id: 0x1d, name: "Preetha", group: "Princess & waitresses", sex: "f" },
  { id: 0x1e, name: "Oharu", group: "Princess & waitresses", sex: "f" },
  { id: 0x1f, name: "Mei Ling", group: "Princess & waitresses", sex: "f" },
  { id: 0x20, name: "Olivia", group: "Princess & waitresses", sex: "f" },
  { id: 0x21, name: "Fernando", group: "Mates", sex: "m" },
  { id: 0x22, name: "Alfonso", group: "Mates", sex: "m" },
  { id: 0x23, name: "Christopher", group: "Mates", sex: "m" },
  { id: 0x24, name: "Americus", group: "Mates", sex: "m" },
  { id: 0x25, name: "Dias", group: "Mates", sex: "m" },
  { id: 0x26, name: "Benedetto", group: "Mates", sex: "m" },
  { id: 0x27, name: "Vicente", group: "Mates", sex: "m" },
  { id: 0x28, name: "Cyran", group: "Mates", sex: "m" },
  { id: 0x29, name: "Regis", group: "Mates", sex: "m" },
  { id: 0x2a, name: "Jose", group: "Mates", sex: "m" },
  { id: 0x2b, name: "Roberto", group: "Mates", sex: "m" },
  { id: 0x2c, name: "Rinaldo", group: "Mates", sex: "m" },
  { id: 0x2d, name: "Francisco", group: "Mates", sex: "m" },
  { id: 0x2e, name: "Oswaldo", group: "Mates", sex: "m" },
  { id: 0x2f, name: "Nicolas", group: "Mates", sex: "m" },
  { id: 0x30, name: "Ammul", group: "Mates", sex: "m" },
  { id: 0x31, name: "Miguel", group: "Mates", sex: "m" },
  { id: 0x32, name: "Aljeuna", group: "Mates", sex: "m" },
  { id: 0x33, name: "Conrad", group: "Mates", sex: "m" },
  { id: 0x34, name: "Marco", group: "Mates", sex: "m" },
];

const NAME_BY_ID = new Map(PORTRAITS.map((p) => [p.id, p.name]));

/** Names to write when this portrait is worn by a mate. Roles that are not personal names use a stand-in. */
const GIVEN_NAMES = new Map<number, string>([
  [0x00, "Leon"],
  [0x01, "Manuel"],
  [0x02, "Ferdinand"],
  [0x03, "Bayezid"],
  [0x04, "Bertrand"],
  [0x05, "Randall"],
  [0x06, "Martin"],
  [0x07, "Bob"],
  [0x08, "Rocco"],
  [0x09, "Pierre"],
  [0x0a, "Jeeves"],
  [0x0b, "Mary"],
  [0x0c, "Christiana"],
]);

export function portraitName(id: number): string {
  return NAME_BY_ID.get(id) ?? `Unknown ${id.toString(16).toUpperCase()}`;
}

/** Party-list name that belongs to a portrait. The hero’s own slot is never written. */
export function portraitGivenName(id: number): string {
  return GIVEN_NAMES.get(id) ?? portraitName(id);
}

/** Slots whose picture byte is documented and checked in the US ROM. */
export const MATE_SLOTS = [
  { name: "The Hero", id: 0x00 },
  { name: "Fernando", id: 0x21 },
  { name: "Alfonso", id: 0x22 },
  { name: "Christopher", id: 0x23 },
  { name: "Americus", id: 0x24 },
  { name: "Dias", id: 0x25 },
  { name: "Benedetto", id: 0x26 },
  { name: "Vicente", id: 0x27 },
  { name: "Cyran", id: 0x28 },
  { name: "Regis", id: 0x29 },
  { name: "Jose", id: 0x2a },
  { name: "Roberto", id: 0x2b },
  { name: "Rinaldo", id: 0x2c },
  { name: "Francisco", id: 0x2d },
  { name: "Oswaldo", id: 0x2e },
  { name: "Nicolas", id: 0x2f },
  { name: "Ammul", id: 0x30 },
  { name: "Miguel", id: 0x31 },
  { name: "Aljeuna", id: 0x32 },
  { name: "Conrad", id: 0x33 },
  { name: "Marco", id: 0x34 },
] as const;

export type MatePool = "males" | "females" | "all";

export const MATE_POOLS: readonly { id: MatePool; label: string }[] = [
  { id: "males", label: "Males only" },
  { id: "females", label: "Females only" },
  { id: "all", label: "Random (all)" },
];

export type ShuffleOptions = {
  seed: string;
  /**
   * null: mates keep their own faces and names.
   * males / females / all: shuffle from that pool, and write each portrait’s name.
   */
  matePool: MatePool | null;
  headered: boolean;
  /**
   * "vanilla" keeps Leon on portrait 00.
   * "random" leaves the shuffle alone, so a mate may wear 00.
   * A portrait id forces that face onto Leon. The mate who rolled it, if any, wears the face Leon was going to get.
   */
  heroPortrait: "vanilla" | "random" | number;
};

export type Assignment = {
  name: string;
  fromId: number;
  toId: number;
  /** File offsets of the picture byte. Roster and, when this person is a mate, the mate record. */
  offsets: number[];
  /** Set only for a mate other than the hero, and only when renaming is on. */
  givenName: string | null;
  nameOffset: number | null;
};

export function slotOffset(index: number, headered: boolean): number {
  const base = headered ? MATE_BASE_HEADERED : MATE_BASE_HEADERED - HEADER_SIZE;
  return base + index * MATE_STRIDE;
}

export function rosterOffset(id: number, headered: boolean): number {
  const base = headered ? ROSTER_BASE_HEADERED : ROSTER_BASE_HEADERED - HEADER_SIZE;
  return base + id * ROSTER_STRIDE;
}

export function nameOffset(mateIndex: number, headered: boolean): number {
  const base = headered ? NAME_BASE_HEADERED : NAME_BASE_HEADERED - HEADER_SIZE;
  return base + mateIndex * NAME_STRIDE;
}

export function ageOffset(mateIndex: number, headered: boolean): number {
  const base = headered ? AGE_BASE_HEADERED : AGE_BASE_HEADERED - HEADER_SIZE;
  return base + mateIndex * AGE_STRIDE;
}

export function encodeName(name: string): number[] {
  const bytes: number[] = [];
  for (const ch of name) {
    const code = ch.charCodeAt(0);
    if (code < 32 || code > 126) throw new Error(`Name is not simple text: ${name}`);
    bytes.push(code);
  }
  if (bytes.length >= NAME_FIELD) throw new Error(`Name is too long for a 15-byte slot: ${name}`);
  while (bytes.length < NAME_FIELD) bytes.push(0);
  return bytes;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleIds(ids: number[], rng: () => number): number[] {
  const out = ids.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i]!;
    out[i] = out[j]!;
    out[j] = tmp;
  }
  return out;
}

export const ARCHETYPES = ["Genius", "Warrior", "Balanced", "Wild", "Hero"] as const;
export type Archetype = (typeof ARCHETYPES)[number];

/** Four Genius, four Warrior, four Balanced, six Wild, two Hero. Shuffled onto the twenty mates. */
const ARCHETYPE_POOL: Archetype[] = [
  "Genius", "Genius", "Genius", "Genius",
  "Warrior", "Warrior", "Warrior", "Warrior",
  "Balanced", "Balanced", "Balanced", "Balanced",
  "Wild", "Wild", "Wild", "Wild", "Wild", "Wild",
  "Hero", "Hero",
];

export type MateRoll = {
  index: number;
  name: string;
  archetype: Archetype;
  battle: number;
  sailing: number;
  charisma: number;
  wisdom: number;
  intelligence: number;
  courage: number;
  strength: number;
};

function die(rng: () => number, sides: number): number {
  return 1 + Math.floor(rng() * sides);
}

/** Parent plus 1d20. Values above 105 become 105, then 10 is subtracted. */
function fromParent(parent: number, rng: () => number): number {
  const rolled = parent + die(rng, 20);
  return (rolled > 105 ? 105 : rolled) - 10;
}

function rollArchetype(archetype: Archetype, rng: () => number): Pick<MateRoll, "charisma" | "wisdom" | "intelligence" | "courage" | "strength"> {
  if (archetype === "Genius") {
    const charisma = 40 + die(rng, 30) + die(rng, 30);
    const courage = 40 + die(rng, 30);
    const strength = fromParent(courage, rng);
    const wisdom = 60 + die(rng, 40);
    const intelligence = fromParent(wisdom, rng);
    return { charisma, wisdom, intelligence, courage, strength };
  }
  if (archetype === "Warrior") {
    const charisma = 40 + die(rng, 30) + die(rng, 30);
    const wisdom = 40 + die(rng, 30);
    const intelligence = fromParent(wisdom, rng);
    const courage = 60 + die(rng, 40);
    const strength = fromParent(courage, rng);
    return { charisma, wisdom, intelligence, courage, strength };
  }
  if (archetype === "Balanced") {
    const charisma = 35 + die(rng, 30) + die(rng, 30);
    const courage = 35 + die(rng, 30) + die(rng, 30);
    const wisdom = 35 + die(rng, 30) + die(rng, 30);
    const strength = fromParent(courage, rng);
    const intelligence = fromParent(wisdom, rng);
    return { charisma, wisdom, intelligence, courage, strength };
  }
  if (archetype === "Wild") {
    const charisma = 35 + die(rng, 60);
    const courage = 35 + die(rng, 60);
    const strength = fromParent(courage, rng);
    const wisdom = 35 + die(rng, 60);
    const intelligence = fromParent(wisdom, rng);
    return { charisma, wisdom, intelligence, courage, strength };
  }
  const charisma = 60 + die(rng, 20) + die(rng, 20);
  const courage = 60 + die(rng, 20) + die(rng, 20);
  const wisdom = 60 + die(rng, 20) + die(rng, 20);
  const strength = fromParent(courage, rng);
  const intelligence = fromParent(wisdom, rng);
  return { charisma, wisdom, intelligence, courage, strength };
}

/** Vanilla battle, then sailing. Index 0 is the hero. Randomize Mate Stats leaves these in place. */
export const MATE_LEVELS: readonly (readonly [number, number])[] = [
  [1, 1],
  [6, 5],
  [10, 10],
  [8, 6],
  [7, 7],
  [28, 28],
  [5, 4],
  [5, 6],
  [3, 2],
  [4, 7],
  [1, 1],
  [1, 1],
  [1, 2],
  [1, 1],
  [1, 1],
  [1, 1],
  [2, 1],
  [1, 1],
  [5, 1],
  [2, 3],
  [1, 1],
];

/** Separate stream from the portrait shuffle, so faces stay put when this is on. Hero is not rolled. */
export function rollMateStats(seed: string): MateRoll[] {
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0stats`));
  const classes = ARCHETYPE_POOL.slice();
  for (let i = classes.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = classes[i]!;
    classes[i] = classes[j]!;
    classes[j] = tmp;
  }
  return MATE_SLOTS.slice(1).map((slot, position) => {
    const archetype = classes[position]!;
    const [battle, sailing] = MATE_LEVELS[position + 1]!;
    return {
      index: position + 1,
      name: slot.name,
      archetype,
      battle,
      sailing,
      ...rollArchetype(archetype, rng),
    };
  });
}

/** The five attributes follow age. Age is not written. Battle and sailing stay with the mate. */
export function mateStatHunks(seed: string, headered: boolean): { offset: number; bytes: number[] }[] {
  return rollMateStats(seed).map((mate) => ({
    offset: ageOffset(mate.index, headered) + 1,
    bytes: [mate.charisma, mate.wisdom, mate.intelligence, mate.courage, mate.strength],
  }));
}

/** Every mate's battle and sailing bytes, the two bytes before the picture, become 1. */
export function mateLevelHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  return MATE_SLOTS.slice(1).map((_, position) => ({
    offset: slotOffset(position + 1, headered) - 2,
    bytes: [1, 1],
  }));
}

/** Hero's starting-port word. One little-endian port index per mate, same order as the picture table. */
export const MATE_PORT_BASE_HEADERED = 66077;
export const MATE_PORT_STRIDE = 2;
/**
 * Port-name order in the ROM. The last 20 are supply ports: a harbour and nothing else.
 * The first 50 all have an inn, so a free mate placed there can be recruited.
 */
export const PORT_NAMES = [
  "Lisbon", "Seville", "Istanbul", "Genoa", "Venice", "Pisa", "Marseille", "Valencia", "Algiers", "Majorca",
  "Tunis", "Naples", "Alexandria", "Trebizond", "Azov", "London", "Bordeaux", "Oslo", "Hamburg", "Antwerp",
  "Santo Domingo", "Jamaica", "Guatemala", "Panama", "Veracruz", "Caracas", "Pernambuco", "Argin", "San Jorge", "Sofala",
  "Mozambique", "Mombasa", "Muscat", "Baghdad", "Aden", "Mecca", "Hormuz", "Goa", "Diu", "Malacca",
  "Ceylon", "Sumatra", "Java", "Amboina", "Ternate", "Calicut", "Cochin", "Nagasaki", "Macao", "Zeiton",
  "Nova Granada", "Rio de Janeiro", "Da Nang", "Guam", "Kailua", "Eureka", "Virginia", "Copiapo", "Rio Grande", "Cape Town",
  "Luanda", "Verde", "Injiga", "Madang", "Leveque", "Tanisk", "Sibir", "Chanchan", "Ruwen", "Acapulco",
] as const;
export const INN_PORT_COUNT = 50;

/** Map tile of each port, in PORT_NAMES order: screen x, screen y, tile x, tile y. */
export const PORT_TILES: readonly (readonly [number, number, number, number])[] = [
  [32, 8, 3, 12], [32, 10, 6, 5], [38, 9, 11, 2], [36, 8, 2, 10], [36, 8, 11, 0],
  [36, 9, 5, 1], [35, 9, 1, 2], [33, 10, 10, 6], [34, 11, 1, 8], [36, 10, 6, 7],
  [35, 10, 10, 11], [36, 9, 11, 9], [38, 11, 6, 7], [40, 9, 5, 10], [40, 7, 5, 7],
  [34, 5, 5, 5], [34, 7, 5, 10], [35, 5, 5, 2], [35, 5, 8, 11], [34, 6, 9, 3],
  [19, 16, 12, 0], [18, 16, 10, 7], [16, 16, 8, 8], [17, 17, 9, 9], [14, 15, 8, 10],
  [19, 17, 7, 9], [26, 22, 10, 12], [32, 18, 5, 11], [34, 18, 5, 10], [42, 23, 0, 4],
  [42, 21, 8, 12], [42, 20, 5, 4], [45, 14, 8, 11], [44, 12, 3, 2], [42, 16, 5, 5],
  [41, 13, 5, 9], [45, 13, 4, 9], [48, 16, 7, 4], [47, 13, 7, 10], [53, 18, 9, 9],
  [50, 18, 11, 11], [53, 21, 6, 6], [55, 22, 4, 7], [59, 21, 4, 9], [58, 22, 0, 3],
  [49, 17, 5, 10], [49, 18, 11, 1], [59, 12, 6, 2], [56, 14, 5, 6], [57, 13, 12, 3],
  [17, 18, 11, 1], [22, 31, 8, 11], [55, 16, 6, 8], [64, 15, 10, 11], [1, 16, 8, 5],
  [8, 8, 13, 7], [19, 9, 5, 7], [20, 27, 10, 11], [25, 26, 10, 2], [39, 27, 6, 7],
  [37, 22, 6, 9], [30, 16, 1, 7], [40, 4, 5, 5], [62, 22, 9, 11], [57, 26, 9, 9],
  [64, 5, 1, 6], [48, 4, 10, 7], [18, 24, 3, 4], [41, 19, 3, 1], [12, 15, 9, 5],
];

/**
 * Fleets already in a harbor at the start of a new game. 16 bytes each.
 * Record 0 is Leon: bytes 0–3 are Lisbon, and bytes 9–10 are the purse word
 * copied into his gold. The other twenty records are NPC fleets.
 * Only the tile is rewritten. Gold, the trailing 03, and the single 0x80 stay put.
 */
export const FLEET_HARBOR_BASE_HEADERED = 0xfe12;
export const FLEET_HARBOR_STRIDE = 16;
/** Leon's fleet. Random Starting Location is the only flag that moves him. */
export const HERO_FLEET_INDEX = 0;
const FLEET_HARBOR_VANILLA = [
  0, 0, 4, 5, 0, 6, 7, 1, 9, 1, 16, 2, 12, 33, 32, 2, 38, 44, 22, 25, 29,
] as const;

/**
 * One plotted voyage. 51 bytes. Bytes 0–3 and byte 5 are the port being sailed toward,
 * and bytes 9–50 are that port's waypoint list. Byte 4 and byte 8 stay on the slot:
 * those are the mission markers and are not shuffled.
 */
export const FLEET_VOYAGE_BASE_HEADERED = 0xf7b3;
export const FLEET_VOYAGE_STRIDE = 0x33;
const FLEET_VOYAGE_VANILLA = [
  "2408020a02030204a41f091f0a200b210a220923092408ff000000000000000000000000000000000000000000000000000000",
  "2206090302130437a42309220a210b200b1f0a1e091f08200721062206ff000000000000000000000000000000000000000000",
  "1a160a0c021a066aa4230a2209210a200b1f0c1e0d1d0e1e0f1d101e11ff000000000000000000000000000000000000000000",
  "111109090117089da41f071e061d051c061b071a081909180a170b160cff000000000000000000000000000000000000000000",
  "220b010801080ad0a4230a220bff00000000000000000000000000000000000000000000000000000000000000000000000000",
  "210a0a0602070103a5ff0000000000000000000000000000000000000000000000000000000000000000000000000000000000",
  "12100a0702150336a51f091e081d071c061b071a081909180a170b160cff000000000000000000000000000000000000000000",
  "13100c0002140569a52309220a210b200b1f0a1e091d081c071b081a09ff000000000000000000000000000000000000000000",
  "101008080116079ca51f091e081d071c061b051a06190718081709160aff000000000000000000000000000000000000000000",
  "0e0f080a011809cfa5210620051f041e031d041c051b041a0519061807ff000000000000000000000000000000000000000000",
  "260b0607020c0202a6270a260bff00000000000000000000000000000000000000000000000000000000000000000000000000",
  "2809050a020d0435a6270a2809ff00000000000000000000000000000000000000000000000000000000000000000000000000",
  "28070507020e0668a62d0d2e0e2f0f2f1030112f122e132d142c152b16ff000000000000000000000000000000000000000000",
  "24090b09010b089ba62e0f2f1030112f122e132d142c152b162b172b18ff000000000000000000000000000000000000000000",
  "230a0a0b010a0acea625082409230aff0000000000000000000000000000000000000000000000000000000000000000000000",
  "24080b0001040101a72e0e2f0f2f1030112f122e132d142c152b162b17ff000000000000000000000000000000000000000000",
  "2409050101050334a73915381637153614351334123311321231133014ff000000000000000000000000000000000000000000",
  "3010070401250567a7110f120e130d140c150b160b170c180d190e1a0fff000000000000000000000000000000000000000000",
  "32120b0b0128079aa71410150f160e170d180d190e1a0f1b101c111d12ff000000000000000000000000000000000000000000",
  "220b0108010809cda72b182a19291a281b271c261b251a241923182217ff000000000000000000000000000000000000000000",
] as const;

function voyageBytes(hex: string): number[] {
  const bytes: number[] = [];
  for (let i = 0; i < hex.length; i += 2) bytes.push(Number.parseInt(hex.slice(i, i + 2), 16));
  if (bytes.length !== FLEET_VOYAGE_STRIDE) throw new Error("Voyage record is the wrong length.");
  return bytes;
}

export type FleetHarbor = { index: number; fromPort: number; port: number };
export type FleetVoyage = {
  index: number;
  kind: number;
  marker: number;
  fromPort: number;
  port: number;
};
export type FleetRoll = {
  harbors: FleetHarbor[];
  voyages: FleetVoyage[];
  voyageBytes: number[][];
};

/** Separate stream. Harbors may repeat. Voyages are a shuffle of the vanilla destinations. */
export function rollNpcFleets(seed: string): FleetRoll {
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0fleets`));
  const vanilla = FLEET_VOYAGE_VANILLA.map(voyageBytes);
  const order = shuffleIds(vanilla.map((_, index) => index), rng);
  const voyageBytesOut = vanilla.map((slot, index) => {
    const src = vanilla[order[index]!]!;
    const next = src.slice();
    next[4] = slot[4]!;
    next[6] = slot[6]!;
    next[7] = slot[7]!;
    next[8] = slot[8]!;
    return next;
  });
  // Record 0 is still rolled so the other twenty stay on this stream. It is not returned.
  const harbors = FLEET_HARBOR_VANILLA.map((fromPort, index) => ({
    index,
    fromPort,
    port: Math.floor(rng() * PORT_TILES.length),
  }));
  return {
    harbors: harbors.filter((harbor) => harbor.index !== HERO_FLEET_INDEX),
    voyages: voyageBytesOut.map((bytes, index) => ({
      index,
      kind: bytes[4]!,
      marker: bytes[8]!,
      fromPort: vanilla[index]![5]!,
      port: bytes[5]!,
    })),
    voyageBytes: voyageBytesOut,
  };
}

/** Leon's berth. Own stream, so the NPC fleets do not move when this is toggled. Supply ports are left out. */
export function rollHeroPort(seed: string): FleetHarbor {
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0start`));
  return {
    index: HERO_FLEET_INDEX,
    fromPort: FLEET_HARBOR_VANILLA[HERO_FLEET_INDEX]!,
    port: Math.floor(rng() * INN_PORT_COUNT),
  };
}

export function heroPortHunks(
  seed: string,
  headered: boolean,
  moves: readonly PortMove[] | null = null,
): { offset: number; bytes: number[] }[] {
  const roll = rollHeroPort(seed);
  const harborBase = headered ? FLEET_HARBOR_BASE_HEADERED : FLEET_HARBOR_BASE_HEADERED - HEADER_SIZE;
  return [
    {
      offset: harborBase + HERO_FLEET_INDEX * FLEET_HARBOR_STRIDE,
      bytes: moves ? movedPortBytes(roll.port, moves) : [...PORT_TILES[roll.port]!],
    },
  ];
}

/**
 * Hulls Hermes can be refit as. Caravel is the yard's Latin caravel.
 * Redonda is the same hull with 4-point sails, so it is not offered.
 * Six bytes: crew, guns, hold, and the hull byte. The name stays Hermes.
 * Both copies of the starting fleet get the same six bytes.
 *
 * Current durability, handling, and power are a separate three bytes on the
 * flagship (headered 0x10440). Changing the hull leaves them at the worn
 * caravel values, 18 / 92 / 73, until a repair copies the hull's maximum
 * over them. live order is durability, handling, power. Guns, crew, cargo,
 * and the record's last byte are not touched.
 */
export const START_SHIPS = [
  { id: "caravel", name: "Caravel", crew: 20, guns: 10, cargo: 70, durability: 30, power: 75, handling: 100, stats: [0x14, 0x00, 0x0a, 0x46, 0x00, 0x01] },
  { id: "bergantin", name: "Bergantin", crew: 25, guns: 20, cargo: 105, durability: 40, power: 67, handling: 95, stats: [0x19, 0x00, 0x14, 0x69, 0x00, 0x21] },
  { id: "nao", name: "Nao", crew: 60, guns: 30, cargo: 310, durability: 50, power: 88, handling: 60, stats: [0x3c, 0x00, 0x1e, 0x36, 0x01, 0x55] },
  { id: "carrack", name: "Carrack", crew: 90, guns: 40, cargo: 420, durability: 60, power: 77, handling: 57, stats: [0x5a, 0x00, 0x28, 0xa4, 0x01, 0x75] },
  { id: "galleon", name: "Galleon", crew: 160, guns: 50, cargo: 490, durability: 70, power: 72, handling: 48, stats: [0xa0, 0x00, 0x32, 0xea, 0x01, 0x99] },
] as const;

const START_SHIP_STATS_HEADERED = [0x102db, 0x10e5d] as const;
/** Flagship current durability, handling, power. Headered. Guns and crew follow and stay. */
const START_SHIP_LIVE_HEADERED = 0x10440;

export type StartShip = (typeof START_SHIPS)[number];
export type ShipMode = "random" | "bergantin" | "nao" | "carrack" | "galleon";

export const SHIP_MODES: readonly { id: ShipMode; label: string }[] = [
  { id: "bergantin", label: "Bergantin" },
  { id: "nao", label: "Nao" },
  { id: "carrack", label: "Carrack" },
  { id: "galleon", label: "Galleon" },
  { id: "random", label: "Random" },
];

export function rollStartShip(seed: string, mode: ShipMode = "random"): StartShip {
  if (mode !== "random") {
    const picked = START_SHIPS.find((ship) => ship.id === mode);
    if (!picked) throw new Error(`Unknown ship: ${mode}`);
    return picked;
  }
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0ship`));
  return START_SHIPS[Math.floor(rng() * START_SHIPS.length)]!;
}

export function startShipHunks(seed: string, mode: ShipMode, headered: boolean): { offset: number; bytes: number[] }[] {
  const ship = rollStartShip(seed, mode);
  const stats = [...ship.stats];
  const live = [ship.durability, ship.handling, ship.power];
  const hunks = [
    ...START_SHIP_STATS_HEADERED.map((offset) => ({ offset, bytes: stats })),
    { offset: START_SHIP_LIVE_HEADERED, bytes: live },
  ];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

export function npcFleetHunks(
  seed: string,
  headered: boolean,
  moves: readonly PortMove[] | null = null,
): { offset: number; bytes: number[] }[] {
  const roll = rollNpcFleets(seed);
  const harborBase = headered ? FLEET_HARBOR_BASE_HEADERED : FLEET_HARBOR_BASE_HEADERED - HEADER_SIZE;
  const voyageBase = headered ? FLEET_VOYAGE_BASE_HEADERED : FLEET_VOYAGE_BASE_HEADERED - HEADER_SIZE;
  const voyages = roll.voyageBytes.map((bytes) => (moves ? movedVoyage(bytes, moves).bytes : bytes));
  return [
    ...roll.harbors.map((harbor) => ({
      offset: harborBase + harbor.index * FLEET_HARBOR_STRIDE,
      bytes: moves ? movedPortBytes(harbor.port, moves) : [...PORT_TILES[harbor.port]!],
    })),
    { offset: voyageBase, bytes: voyages.flat() },
  ];
}

/**
 * In-port pay is one shared line: new gold = min(10000, gold + economy × 5).
 * ×15 still fits that instruction (the multiplier only goes to 15), and 40000
 * replaces the 10000 already pushed, so the line stays put.
 * Headered 0x28642 is 10 27 (10000). Headered 0x2864A is the ×5.
 *
 * Spain is harbor slots 6–10 and Turkey is 11–15. A new game copies bytes 9–10
 * of those records into the purse, so those ten start at 40000. Portugal is
 * 1–5, the pirates are 16–20, and Leon is 0. Their purses stay vanilla.
 * The pay line is not per country, so once it runs it uses the new formula
 * for whichever fleet it was called for.
 */
const NPC_PAY_CAP_FILE = 0x28642;
const NPC_PAY_MUL_FILE = 0x2864a;
const RICH_NPC_GOLD = [0x40, 0x9c] as const;
const RICH_NPC_SLOTS = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15] as const;

export function richerNpcHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  const shift = headered ? 0 : HEADER_SIZE;
  const harborBase = FLEET_HARBOR_BASE_HEADERED - shift;
  return [
    { offset: NPC_PAY_CAP_FILE - shift, bytes: [...RICH_NPC_GOLD] },
    { offset: NPC_PAY_MUL_FILE - shift, bytes: [0x5f] },
    ...RICH_NPC_SLOTS.map((index) => ({
      offset: harborBase + index * FLEET_HARBOR_STRIDE + 9,
      bytes: [...RICH_NPC_GOLD],
    })),
  ];
}

/** Trade zone from the Port Dev sheet. Same order as PORT_NAMES. Supply ports are not zoned. */
const PORT_ZONES = [
  "Mediterranean", "Mediterranean", "Mediterranean", "Mediterranean", "Mediterranean", "Mediterranean", "Mediterranean", "Mediterranean", "Mediterranean", "Mediterranean",
  "Mediterranean", "Mediterranean", "Mediterranean", "Mediterranean", "North Europe", "North Europe", "North Europe", "North Europe", "North Europe", "North Europe",
  "America", "America", "America", "America", "America", "America", "America", "West Africa", "West Africa", "East Africa",
  "East Africa", "East Africa", "Arabia", "Arabia", "Arabia", "Arabia", "Arabia", "Southeast Asia", "Arabia", "Southeast Asia",
  "Southeast Asia", "Southeast Asia", "Southeast Asia", "Southeast Asia", "Southeast Asia", "Southeast Asia", "Southeast Asia", "East Asia", "East Asia", "East Asia",
] as const;

/** These ten do not change ports. The other ten do. */
const STATIONARY_MATES = new Set([
  "Miguel", "Aljeuna", "Roberto", "Conrad", "Francisco",
  "Ammul", "Marco", "Nicolas", "Oswaldo", "Rinaldo",
]);

/** North Europe and the Mediterranean, including Seville and Istanbul. */
function countsAsEurope(port: number): boolean {
  const zone = PORT_ZONES[port];
  return zone === "North Europe" || zone === "Mediterranean";
}

export const PORT_DEV_BASE_HEADERED = 65378;
export const PORT_DEV_STRIDE = 14;

/** Economic development, then industrial development, each a 16-bit value followed by two zero bytes. */
export function portDevOffset(portIndex: number, headered: boolean): number {
  const base = headered ? PORT_DEV_BASE_HEADERED : PORT_DEV_BASE_HEADERED - HEADER_SIZE;
  return base + portIndex * PORT_DEV_STRIDE;
}

/** Lisbon, Seville, and Istanbul keep the numbers in the ROM. */
const DEV_EXEMPT = new Set([0, 1, 2]);
const VANILLA_DEV = [
  { eco: 800, ind: 800 },
  { eco: 950, ind: 950 },
  { eco: 820, ind: 820 },
] as const;

export type PortDev = {
  index: number;
  name: string;
  base: number | null;
  eco: number;
  ind: number;
  exempt: boolean;
};

/** Separate stream from portraits, stats, and starting ports. */
export function rollPortDev(seed: string): PortDev[] {
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0dev`));
  const bases: number[] = [];
  for (let n = 1; n <= 47; n++) bases.push(n * 18 + (1 + Math.floor(rng() * 100)));
  const shuffled = shuffleIds(bases, rng);
  let cursor = 0;
  return PORT_NAMES.slice(0, INN_PORT_COUNT).map((name, index) => {
    if (DEV_EXEMPT.has(index)) {
      const vanilla = VANILLA_DEV[index]!;
      return { index, name, base: null, eco: vanilla.eco, ind: vanilla.ind, exempt: true };
    }
    const base = shuffled[cursor++]!;
    const share = 0.35 + rng() * 0.3;
    const eco = Math.round(base * share);
    return { index, name, base, eco, ind: base - eco, exempt: false };
  });
}

export function portDevHunks(seed: string, headered: boolean): { offset: number; bytes: number[] }[] {
  return rollPortDev(seed)
    .filter((port) => !port.exempt)
    .map((port) => ({
      offset: portDevOffset(port.index, headered),
      bytes: [port.eco & 0xff, (port.eco >> 8) & 0xff, 0x00, 0x00, port.ind & 0xff, (port.ind >> 8) & 0xff],
    }));
}

/** Every market port starts at economic 50 and industrial 50. Supply ports have no such figures. */
export function flatDevHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  return [
    ...Array.from({ length: INN_PORT_COUNT }, (_, index) => ({
      offset: portDevOffset(index, headered),
      bytes: [0x32, 0x00, 0x00, 0x00, 0x32, 0x00],
    })),
  ];
}

/**
 * Market (koueki) and shipyard (zousen) investment.
 * Every amount uses /25, and the support divisor is the constant 50,
 * so the step is always 7. The 0-or-1 roll stays.
 * 0x70 is the script NOP. 0x89 0x32 loads 50. 0xD6 is an unconditional jump.
 */
export function efficientInvestmentHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  const hunks = [
    // Market. Headered offsets in the bracket at $C457.
    { offset: 0x42a8a, bytes: [0x19] },
    { offset: 0x42a9e, bytes: [0x19, 0x00] },
    { offset: 0x42aa2, bytes: [0x00, 0x00] },
    { offset: 0x42aae, bytes: [0x19] },
    { offset: 0x42ab1, bytes: [0x00] },
    { offset: 0x42acd, bytes: [0x70, 0x70, 0x70] },
    { offset: 0x42adb, bytes: [0x89, 0x32, 0x70, 0x70, 0x70] },
    // Shipyard. Its middle bracket was amount/1000+50; it now matches the market.
    { offset: 0x4b472, bytes: [0x19] },
    { offset: 0x4b486, bytes: [0x19, 0x00] },
    { offset: 0x4b48a, bytes: [0x00, 0x00] },
    { offset: 0x4b496, bytes: [0x19, 0x00] },
    { offset: 0x4b49a, bytes: [0x00] },
    { offset: 0x4b4b8, bytes: [0xd6] },
    { offset: 0x4b4bf, bytes: [0x89, 0x32, 0x70, 0x70] },
  ];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

/** Portugal, Spain, then Turkey, one byte each, eight bytes into the development record. */
export function portControlOffset(portIndex: number, headered: boolean): number {
  return portDevOffset(portIndex, headered) + 8;
}

export const SUPPORT_MODES = [
  {
    id: "vanilla",
    label: "Vanilla randomization",
    detail: "Portugal gets two random ports, Spain gets five, and Turkey gets 8.",
  },
  {
    id: "capitals-only",
    label: "All but capitals to zero",
    detail: "Each country only gets their capital.",
  },
  {
    id: "zero",
    label: "Absolute zero",
    detail: "All ports have 0 support, including capitals. This means you can never get a discount in Lisbon.",
  },
  {
    id: "balanced",
    label: "Balanced randomization",
    detail: "Each country gets 5 random ports.",
  },
  {
    id: "portuguese",
    label: "Portuguese dominance",
    detail: "Portugal has a 50% chance to control every port, with Spain and Turkey given a much lower share.",
  },
  {
    id: "stronger",
    label: "Stronger opponents",
    detail: "Spain and Turkey combined will control a large portion of the ports in the game.",
  },
  {
    id: "mighty",
    label: "One mighty enemy",
    detail:
      "Spain or Turkey is given control of 75% of the game's ports. The other has none and its capital is set to 50/50 development. Portugal has only Lisbon.",
  },
  {
    id: "total",
    label: "Total randomization",
    detail: "Every port is randomly assigned to one of the 3 countries.",
  },
] as const;

export type SupportMode = (typeof SUPPORT_MODES)[number]["id"];

export type PortSupport = {
  index: number;
  name: string;
  portugal: number;
  spain: number;
  turkey: number;
  /** The losing capital in One mighty enemy. Its development is forced to 50 and 50. */
  ruined: boolean;
};

export type SupportRoll = {
  mode: SupportMode;
  mighty: "Spain" | "Turkey" | null;
  ports: PortSupport[];
};

function alliedSupport(rng: () => number): number {
  return 79 + 1 + Math.floor(rng() * 21);
}

function clearSupport(port: PortSupport) {
  port.portugal = 0;
  port.spain = 0;
  port.turkey = 0;
}

function giveSupport(port: PortSupport, country: "portugal" | "spain" | "turkey", rng: () => number) {
  clearSupport(port);
  port[country] = alliedSupport(rng);
}

/** Separate stream from portraits, stats, starting ports, and development. */
export function rollPortSupport(seed: string, mode: SupportMode): SupportRoll {
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0support\0${mode}`));
  const capitals = [
    { portugal: 100, spain: 0, turkey: 0 },
    { portugal: 0, spain: 100, turkey: 0 },
    { portugal: 0, spain: 0, turkey: 100 },
  ];
  const ports: PortSupport[] = PORT_NAMES.slice(0, INN_PORT_COUNT).map((name, index) => ({
    index,
    name,
    portugal: index < 3 ? capitals[index]!.portugal : 0,
    spain: index < 3 ? capitals[index]!.spain : 0,
    turkey: index < 3 ? capitals[index]!.turkey : 0,
    ruined: false,
  }));
  const others = () => shuffleIds(Array.from({ length: 47 }, (_, index) => index + 3), rng);

  if (mode === "zero") {
    for (const port of ports) clearSupport(port);
  } else if (mode === "vanilla") {
    const picked = others();
    const plan: ["portugal" | "spain" | "turkey", number][] = [
      ["portugal", 2],
      ["spain", 5],
      ["turkey", 8],
    ];
    let cursor = 0;
    for (const [country, count] of plan) {
      for (let n = 0; n < count; n++) giveSupport(ports[picked[cursor++]!]!, country, rng);
    }
  } else if (mode === "balanced") {
    const picked = others();
    const countries = ["portugal", "spain", "turkey"] as const;
    countries.forEach((country, group) => {
      for (let n = 0; n < 5; n++) giveSupport(ports[picked[group * 5 + n]!]!, country, rng);
    });
  } else if (mode === "portuguese" || mode === "stronger" || mode === "total") {
    for (const port of ports) {
      if (port.index < 3) continue;
      const roll = rng();
      const country =
        mode === "portuguese"
          ? roll < 0.5
            ? "portugal"
            : roll < 0.6
              ? "spain"
              : roll < 0.7
                ? "turkey"
                : null
          : mode === "stronger"
            ? roll < 0.35
              ? "spain"
              : roll < 0.7
                ? "turkey"
                : roll < 0.75
                  ? "portugal"
                  : null
            : roll < 1 / 3
              ? "portugal"
              : roll < 2 / 3
                ? "spain"
                : "turkey";
      if (country) giveSupport(port, country, rng);
    }
  } else if (mode === "mighty") {
    const spain = rng() < 0.5;
    const country = spain ? "spain" : "turkey";
    const ruined = ports[spain ? 2 : 1]!;
    for (const index of others().slice(0, 37)) giveSupport(ports[index]!, country, rng);
    clearSupport(ruined);
    ruined.ruined = true;
    return { mode, mighty: spain ? "Spain" : "Turkey", ports };
  }

  return { mode, mighty: null, ports };
}

export function supportHunks(roll: SupportRoll, headered: boolean): { offset: number; bytes: number[] }[] {
  return roll.ports.map((port) => ({
    offset: portControlOffset(port.index, headered),
    bytes: [port.portugal, port.spain, port.turkey],
  }));
}

/** Losing capital in One mighty enemy. Skipped when every port is already forced to 50. */
export function supportDevHunks(roll: SupportRoll, headered: boolean): { offset: number; bytes: number[] }[] {
  const ruined = roll.ports.find((port) => port.ruined);
  if (!ruined) return [];
  return [{ offset: portDevOffset(ruined.index, headered), bytes: [0x32, 0x00, 0x00, 0x00, 0x32, 0x00] }];
}

export const PORT_RECORD_BASE_HEADERED = 72206;
export const PORT_RECORD_STRIDE = 19;

/**
 * Land squares a port may move to, inside its own 14×14 screen, PORT_NAMES order.
 * A map byte is a 2×2 of sailing tiles. Only the quadrant vanilla ports already
 * occupy is land; the other quadrants of that byte are the water graphic, which
 * draws the anchor in the sea and wipes it when a ship leaves. Open sea, surf,
 * and ocean specks are never used. The water beside the square has to reach the
 * edge of the screen. Genoa/Venice, Pisa/Naples, and Oslo/Hamburg share a screen,
 * so a seed will not put both on the same tile.
 */
export const PORT_COAST_TILES: readonly (readonly (readonly [number, number])[])[] = [
  [[12,1],[13,1],[8,5],[6,9],[7,9],[3,12]],
  [[2,0],[4,2],[6,5],[8,9],[11,13]],
  [[10,0],[11,2],[7,6],[7,7],[13,7],[10,12],[11,12],[12,12],[2,13],[13,13]],
  [[11,0],[12,0],[13,1],[9,5],[10,6],[10,7],[10,8],[0,10],[1,10],[2,10],[13,11],[4,13]],
  [[11,0],[12,0],[13,1],[9,5],[10,6],[10,7],[10,8],[0,10],[1,10],[2,10],[13,11],[4,13]],
  [[5,1],[8,4],[9,5],[3,6],[4,6],[4,7],[2,8],[3,8],[11,8],[11,9],[13,12],[13,13]],
  [[8,1],[0,2],[1,2],[2,2],[7,2],[4,3],[5,3]],
  [[11,4],[12,4],[13,4],[10,5],[10,6],[11,8]],
  [[9,0],[1,8]],
  [[12,1],[10,4],[11,4],[12,4],[13,4],[6,6],[2,7],[3,7],[6,7],[2,8],[3,8],[4,8],[5,8]],
  [[9,8],[11,10],[10,11],[1,12],[10,12]],
  [[5,1],[8,4],[9,5],[3,6],[4,6],[4,7],[2,8],[3,8],[11,8],[11,9],[13,12],[13,13]],
  [[2,7],[3,7],[4,7],[5,7],[6,7],[10,8],[10,9],[8,11],[8,12],[8,13]],
  [[12,0],[13,1],[13,2],[6,7],[10,7],[5,8],[5,9],[5,10]],
  [[9,6],[10,6],[11,6],[12,6],[13,6],[4,7],[5,7],[6,7],[7,7],[6,13],[7,13],[8,13],[11,13]],
  [[3,0],[12,0],[13,0],[3,1],[5,4],[5,5],[0,8],[1,8],[2,8],[3,8],[13,12],[13,13]],
  [[12,0],[13,1],[12,3],[11,4],[7,7],[8,7],[5,9],[5,10],[5,11],[6,12],[7,13]],
  [[11,0],[12,0],[13,0],[3,2],[5,2],[3,3],[10,10],[0,11],[3,11],[8,11],[13,13]],
  [[11,0],[12,0],[13,0],[3,2],[5,2],[3,3],[10,10],[0,11],[3,11],[8,11],[13,13]],
  [[13,0],[7,2],[9,3],[10,3],[2,6],[3,7],[6,10],[8,11],[9,11],[11,13]],
  [[12,0],[13,0],[8,1],[10,1],[8,2],[9,2]],
  [[5,2],[2,3],[7,3],[8,3],[9,3],[10,3],[11,3],[2,4],[12,4],[12,5],[12,6],[10,7],[11,7],[12,7]],
  [[0,1],[13,4],[10,5],[11,5],[8,8],[8,9],[6,11],[11,12],[13,12],[8,13]],
  [[10,0],[8,5],[8,6],[9,8],[9,9],[9,10],[9,11],[10,12],[10,13]],
  [[6,1],[6,2],[10,6],[10,7],[8,9],[8,10],[8,11]],
  [[3,2],[5,2],[0,3],[10,5],[13,5],[4,6],[9,6],[4,7],[9,7],[6,9],[7,9]],
  [[13,8],[12,9],[10,12],[10,13]],
  [[0,8],[1,8],[2,8],[3,9],[4,10],[5,11],[5,12],[5,13]],
  [[5,10],[6,10],[2,11],[3,11],[8,11],[9,11],[10,12],[11,13]],
  [[4,0],[5,0],[2,1],[1,2],[0,3],[0,4],[2,6],[2,7],[2,8],[2,9],[1,10],[0,11]],
  [[4,3],[6,6],[8,8],[9,10],[8,11],[8,12]],
  [[7,2],[8,2],[12,3],[5,4],[10,4],[11,4],[5,5],[7,12],[7,13]],
  [[5,0],[5,1],[8,3],[9,3],[12,6],[12,7],[10,9],[9,10],[8,11],[8,12],[8,13]],
  [[3,2],[4,2],[2,3],[0,5],[8,5],[9,5],[0,6],[0,7],[11,7],[0,8],[11,8],[0,9],[0,10],[10,10],[11,10],[12,10],[13,10],[1,12]],
  [[2,1],[4,4],[5,5],[10,6],[8,7],[11,7],[12,7]],
  [[3,3],[3,4],[4,8],[5,9],[4,12],[5,12],[6,12],[9,12],[7,13]],
  [[7,0],[10,2],[11,3],[11,4],[11,5],[12,5],[4,8],[4,9],[4,10],[0,11],[4,11],[4,12]],
  [[7,4],[13,13]],
  [[0,4],[1,5],[5,8],[6,8],[7,9],[7,10],[6,12],[7,12],[8,12],[9,13]],
  [[4,0],[5,1],[6,2],[8,8],[9,9]],
  [[4,1],[0,4],[6,4],[1,5],[6,5],[2,6],[5,6],[4,7],[10,11],[11,11],[12,11],[8,13]],
  [[3,0],[3,1],[4,2],[4,6],[5,6],[6,6],[8,7],[11,8],[11,9],[12,10],[13,11]],
  [[2,7],[3,7],[4,7],[7,7],[8,7],[9,7],[10,8],[13,8]],
  [[8,8],[4,9],[5,9],[6,9],[10,10],[10,11],[1,12],[9,12],[1,13],[8,13]],
  [[2,0],[3,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,8]],
  [[0,2],[1,3],[2,4],[6,7],[5,8],[8,8],[6,9],[4,10],[5,10]],
  [[10,0],[11,1]],
  [[12,0],[6,1],[12,1],[6,2],[12,2],[7,3],[12,3],[7,4],[12,4],[7,5],[12,5],[7,6],[12,6],[7,7],[12,7],[8,8],[9,8],[12,8],[11,9],[12,9]],
  [[7,2],[8,2],[11,2],[12,2],[13,2],[6,3],[10,3],[0,4],[6,4],[6,5],[5,6],[4,7]],
  [[11,1],[12,2],[12,3],[10,5],[10,9],[5,10],[6,10],[3,12],[2,13]],
  [[0,1],[11,1],[12,1],[13,1],[2,4],[0,5],[4,5],[5,5],[11,6],[8,7],[9,7],[13,8],[13,9],[6,13],[10,13]],
  [[13,2],[12,3],[8,4],[6,5],[10,5],[9,8],[8,9],[8,10],[8,11],[7,12],[6,13]],
  [[3,1],[6,4],[6,8],[7,10],[6,11],[7,13]],
  [[13,3],[11,5],[11,6],[10,8],[11,8],[12,8],[13,8],[10,11],[11,11],[9,12],[12,12],[9,13],[12,13]],
  [[0,1],[1,1],[4,3],[5,3],[8,5],[9,5],[10,6],[10,7],[10,8],[10,9],[0,12],[1,12],[2,12],[3,12],[4,12],[5,12],[6,12],[7,12]],
  [[11,0],[11,1],[13,4],[13,5],[13,6],[13,7],[13,8],[11,13]],
  [[8,0],[8,1],[8,2],[8,3],[5,6],[5,7],[0,10],[1,11]],
  [[9,0],[6,4],[7,5],[10,11]],
  [[11,0],[10,1],[10,2],[10,3],[10,4],[10,5],[5,8],[6,8],[8,8],[8,9],[5,11],[6,12],[6,13]],
  [[3,0],[3,1],[3,2],[13,2],[12,3],[12,4],[2,5],[12,5],[8,6],[2,7],[6,7],[9,7],[10,7]],
  [[5,0],[5,1],[6,2],[7,3],[8,4],[9,5],[6,9]],
  [[3,2],[3,3],[1,6],[1,7],[2,8],[4,11],[4,13]],
  [[10,1],[2,5],[5,5],[0,7]],
  [[2,9],[3,9],[4,9],[5,9],[8,11],[9,11],[10,11],[11,11],[12,11],[13,11]],
  [[13,4],[13,5],[9,9],[10,9],[1,12],[3,12]],
  [[2,0],[3,0],[4,0],[9,0],[13,0],[0,1],[6,1],[7,1],[1,3],[2,5],[1,6]],
  [[6,7],[10,7],[4,9]],
  [[0,0],[1,1],[3,4],[3,5],[4,6],[6,7],[7,7],[6,9],[8,12],[9,13]],
  [[3,0],[3,1],[3,2],[1,4]],
  [[7,1],[8,2],[9,3],[9,4],[9,5],[10,5],[13,6],[12,8],[13,8]],
];

export type PortMove = {
  index: number;
  screenX: number;
  screenY: number;
  fromScreenX: number;
  fromScreenY: number;
  fromX: number;
  fromY: number;
  tileX: number;
  tileY: number;
  /** Sheet name of the screen the port ended on, when that screen is listed. */
  place: string | null;
  /** Trade zone to write. Null keeps the byte already in the ROM. */
  zone: number | null;
};

export const PORT_LOC_MODES = [
  {
    id: "local",
    label: "Randomized Locally",
    detail: "Market ports keep their screen and shift to another shore tile on it. Supply ports stay on their original tile.",
  },
  {
    id: "regional",
    label: "Randomized Regionally",
    detail: "Ports are randomly placed within the general area they appear in along a preset-list of available spots.",
  },
  {
    id: "total",
    label: "Total Randomization",
    detail: "Ports are randomly placed in an expanded range of locations through most of the world.",
  },
] as const;

export type PortLocMode = (typeof PORT_LOC_MODES)[number]["id"];

const PORT_LOC_FLAG: Record<string, Exclude<PortLocMode, "local">> = { r: "regional", t: "total" };

const PLACES_AT = new Map<string, PortPlace[]>();
for (const place of PORT_PLACES) {
  const key = `${place.x},${place.y}`;
  const list = PLACES_AT.get(key);
  if (list) list.push(place);
  else PLACES_AT.set(key, [place]);
}
const SUPPLY_SCREENS = new Set(PORT_TILES.slice(INN_PORT_COUNT).map((tile) => `${tile[0]},${tile[1]}`));

/** Zone checks. The two names on a shared screen use the same zone, so the first is enough. */
function screenPlace(x: number, y: number): PortPlace | undefined {
  return PLACES_AT.get(`${x},${y}`)?.[0];
}

/** Sheet name only when the screen lists one port. A shared screen must not rename both vanilla ports. */
function lonePlaceName(x: number, y: number): string | null {
  const list = PLACES_AT.get(`${x},${y}`);
  return list?.length === 1 ? list[0]!.name : null;
}

function drawItems<T>(items: readonly T[], count: number, rng: () => number): T[] {
  return shuffleIds(items.map((_, index) => index), rng)
    .slice(0, count)
    .map((index) => items[index]!);
}

function openPlaces(zone: number | "africa"): PortPlace[] {
  return PORT_PLACES.filter((place) => {
    if (SUPPLY_SCREENS.has(`${place.x},${place.y}`)) return false;
    if (!PLACE_COAST[`${place.x},${place.y}`]?.length) return false;
    return zone === "africa" ? place.zone === 2 || place.zone === 3 : place.zone === zone;
  });
}

/** North Europe and the Mediterranean, one pool. Supply screens and inland tiles stay out. */
function europePlaces(): PortPlace[] {
  return PORT_PLACES.filter((place) => {
    if (SUPPLY_SCREENS.has(`${place.x},${place.y}`)) return false;
    if (!PLACE_COAST[`${place.x},${place.y}`]?.length) return false;
    return place.zone === 0 || place.zone === 1;
  });
}

/** "random" is uniform over the capital list, including Lisbon. A fixed name uses that screen. */
function resolveCapitalPlace(seed: string, choice: string): PortPlace {
  let name = choice;
  if (choice === "random") {
    const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0portcapital`));
    name = CAPITAL_CITIES[Math.floor(rng() * CAPITAL_CITIES.length)]!;
  }
  const place = PORT_PLACES.find((item) => item.name === name);
  if (!place) throw new Error(`No Europe screen named ${name}.`);
  return place;
}

/** Capitals keep the zone byte. Europe follows y: 4–7 North Europe, 8–11 Mediterranean. */
function zoneToWrite(index: number, place: PortPlace, mode: PortLocMode): number | null {
  if (index < 3) return null;
  const zone = place.zone === 0 || place.zone === 1 ? (place.y <= 7 ? 1 : 0) : place.zone;
  if (mode === "total" || zone !== VANILLA_MARKET_ZONE[index]) return zone;
  return null;
}

function placedMove(index: number, place: PortPlace, rng: () => number, mode: PortLocMode): PortMove {
  const tile = PORT_TILES[index]!;
  const pick = tileOn(place, rng);
  return {
    index,
    screenX: place.x,
    screenY: place.y,
    fromScreenX: tile[0],
    fromScreenY: tile[1],
    fromX: tile[2],
    fromY: tile[3],
    tileX: pick[0],
    tileY: pick[1],
    place: place.name,
    zone: zoneToWrite(index, place, mode),
  };
}

/** One place each, so two names on one screen can both be drawn. Africa keeps one west place and one east place. */
function assignScreens(ports: number[], places: readonly PortPlace[], rng: () => number, africa: boolean): Map<number, PortPlace> {
  if (places.length < ports.length) throw new Error("Not enough screens for these ports.");
  let chosen: PortPlace[];
  if (africa) {
    const west = places.filter((place) => place.zone === 2);
    const east = places.filter((place) => place.zone === 3);
    if (west.length === 0 || east.length === 0) throw new Error("Africa needs a west screen and an east screen.");
    const westPlace = west[Math.floor(rng() * west.length)]!;
    const eastPlace = east[Math.floor(rng() * east.length)]!;
    const rest = places.filter((place) => place !== westPlace && place !== eastPlace);
    chosen = drawItems([westPlace, eastPlace, ...drawItems(rest, ports.length - 2, rng)], ports.length, rng);
  } else {
    chosen = drawItems(places, ports.length, rng);
  }
  const order = shuffleIds(ports, rng);
  return new Map(order.map((port, index) => [port, chosen[index]!]));
}

function tileOn(place: PortPlace, rng: () => number): readonly [number, number] {
  const coast = PLACE_COAST[`${place.x},${place.y}`];
  if (!coast?.length) throw new Error(`No coast at ${place.x}, ${place.y}.`);
  return coast[Math.floor(rng() * coast.length)]!;
}

function stayedMove(index: number): PortMove {
  const tile = PORT_TILES[index]!;
  return {
    index,
    screenX: tile[0],
    screenY: tile[1],
    fromScreenX: tile[0],
    fromScreenY: tile[1],
    fromX: tile[2],
    fromY: tile[3],
    tileX: tile[2],
    tileY: tile[3],
    place: lonePlaceName(tile[0], tile[1]),
    zone: null,
  };
}

function countryAt(move: PortMove): string | null {
  return move.place ? (PLACE_NATIONS[move.place]?.country ?? null) : null;
}

function europeMove(move: PortMove): boolean {
  const place = screenPlace(move.screenX, move.screenY);
  return !!place && (place.zone === 0 || place.zone === 1);
}

function northMove(move: PortMove): boolean {
  return europeMove(move) && move.screenY >= 4 && move.screenY <= 7;
}

function northPortCount(moves: readonly PortMove[]): number {
  return moves.filter((move) => move.index > 2 && move.index < INN_PORT_COUNT && northMove(move)).length;
}

function exchangeScreens(moves: PortMove[], a: number, b: number, mode: PortLocMode) {
  const left = moves[a]!;
  const right = moves[b]!;
  const placeA = screenPlace(left.screenX, left.screenY);
  const placeB = screenPlace(right.screenX, right.screenY);
  if (!placeA || !placeB) throw new Error("A capital swap left the Europe sheet.");
  moves[a] = {
    ...left,
    screenX: right.screenX,
    screenY: right.screenY,
    tileX: right.tileX,
    tileY: right.tileY,
    place: right.place,
    zone: zoneToWrite(a, placeB, mode),
  };
  moves[b] = {
    ...right,
    screenX: left.screenX,
    screenY: left.screenY,
    tileX: left.tileX,
    tileY: left.tileY,
    place: left.place,
    zone: zoneToWrite(b, placeA, mode),
  };
}

/**
 * Regional and total only. When two capitals would take the same country, swap one of
 * them with another Europe port and check again. The chosen main capital stays put
 * unless nothing else can separate the names. North Europe keeps two non-capital ports.
 */
function separateCapitalCountries(moves: PortMove[], mode: PortLocMode, rng: () => number) {
  for (let guard = 0; guard < 12; guard++) {
    const countries = [0, 1, 2].map((index) => {
      const country = countryAt(moves[index]!);
      if (!country) throw new Error(`No country for capital ${index}.`);
      return country;
    });
    if (new Set(countries).size === 3) return;
    const dupes = [0, 1, 2].filter((index) => countries.filter((country) => country === countries[index]).length > 1);
    const ordered = [...shuffleIds(dupes.filter((index) => index !== 0), rng), ...dupes.filter((index) => index === 0)];
    let swapped = false;
    for (const capital of ordered) {
      const partners = moves.filter((move) => {
        if (move.index < 3 || move.index >= INN_PORT_COUNT || !europeMove(move)) return false;
        const country = countryAt(move);
        if (!country || country === countries[capital]) return false;
        if (countries.some((used, index) => index !== capital && used === country)) return false;
        let north = northPortCount(moves);
        if (northMove(move) && !northMove(moves[capital]!)) north -= 1;
        if (!northMove(move) && northMove(moves[capital]!)) north += 1;
        return north >= 2;
      });
      if (partners.length === 0) continue;
      exchangeScreens(moves, capital, partners[Math.floor(rng() * partners.length)]!.index, mode);
      swapped = true;
      break;
    }
    if (!swapped) throw new Error("Could not give the three capitals different countries.");
  }
  throw new Error("Could not give the three capitals different countries.");
}

/** North half of a 14-tile screen is y 0–6. South half is y 7–13. */
function northHalf(tile: readonly [number, number]): boolean {
  return tile[1] <= 6;
}

/** Bottom-left corner of Genoa's screen: x ≤ 2 and y ≥ 10. */
function genoaCorner(tile: readonly [number, number]): boolean {
  return tile[0] <= 2 && tile[1] >= 10;
}

/** Tiles that match a shared-screen name. Empty when the name is not one of the six. */
function favoredShore(name: string, coast: readonly (readonly [number, number])[]): readonly (readonly [number, number])[] {
  if (name === "Pisa" || name === "Oslo") return coast.filter(northHalf);
  if (name === "Naples" || name === "Copenhagen") return coast.filter((tile) => !northHalf(tile));
  if (name === "Genoa") return coast.filter(genoaCorner);
  if (name === "Venice") return coast.filter((tile) => !genoaCorner(tile));
  return [];
}

function pickCoast(pool: readonly (readonly [number, number])[], rng: () => number): readonly [number, number] {
  return pool[Math.floor(rng() * pool.length)]!;
}

function pickTwoCoast(
  pool: readonly (readonly [number, number])[],
  rng: () => number,
): readonly [readonly [number, number], readonly [number, number]] {
  const first = Math.floor(rng() * pool.length);
  let second = Math.floor(rng() * (pool.length - 1));
  if (second >= first) second += 1;
  return [pool[first]!, pool[second]!];
}

/** Further north, then further west. */
function northernOf(a: readonly [number, number], b: readonly [number, number]): readonly [number, number] {
  if (a[1] !== b[1]) return a[1] < b[1] ? a : b;
  return a[0] <= b[0] ? a : b;
}

function writeTile(move: PortMove, tile: readonly [number, number]) {
  move.tileX = tile[0];
  move.tileY = tile[1];
}

const HALF_SCREENS = [
  { x: 36, y: 9, north: "Pisa", south: "Naples" },
  { x: 35, y: 5, north: "Oslo", south: "Copenhagen" },
] as const;

/**
 * Regional and total only, before capitals trade screens. A drawn name keeps its country.
 * Alone, Pisa/Oslo sit in the north half and Naples/Copenhagen in the south half.
 * Together, the further-north tile (further west if the row ties) is Pisa or Oslo,
 * even when both tiles fall in one half. Genoa is a bottom-left corner tile.
 * Together, Genoa is forced onto a corner and Venice takes any other shore.
 */
function fitSharedScreens(moves: PortMove[], rng: () => number) {
  for (const pair of HALF_SCREENS) {
    const on = moves.filter((move) => move.index < INN_PORT_COUNT && move.screenX === pair.x && move.screenY === pair.y);
    if (on.length === 0) continue;
    const coast = PLACE_COAST[`${pair.x},${pair.y}`];
    if (!coast || coast.length < 2) throw new Error(`No coast at ${pair.x}, ${pair.y}.`);
    if (on.length === 1) {
      const move = on[0]!;
      const pool = coast.filter((tile) => northHalf(tile) !== (move.place === pair.south));
      if (pool.length === 0) throw new Error(`No shore for ${move.place} on ${pair.x}, ${pair.y}.`);
      writeTile(move, pickCoast(pool, rng));
      continue;
    }
    if (on.length !== 2) throw new Error(`Too many ports on ${pair.x}, ${pair.y}.`);
    const [left, right] = pickTwoCoast(coast, rng);
    const northTile = northernOf(left, right);
    const southTile = northTile === left ? right : left;
    const northMove = on.find((move) => move.place === pair.north) ?? on[0]!;
    const southMove = on.find((move) => move !== northMove)!;
    writeTile(northMove, northTile);
    writeTile(southMove, southTile);
    northMove.place = pair.north;
    southMove.place = pair.south;
  }

  const on = moves.filter((move) => move.index < INN_PORT_COUNT && move.screenX === 36 && move.screenY === 8);
  if (on.length === 0) return;
  const coast = PLACE_COAST["36,8"];
  if (!coast?.length) throw new Error("No coast at 36, 8.");
  const corner = coast.filter(genoaCorner);
  const elsewhere = coast.filter((tile) => !genoaCorner(tile));
  if (corner.length === 0 || elsewhere.length === 0) throw new Error("Genoa's screen is missing a corner or another shore.");
  if (on.length === 1) {
    const move = on[0]!;
    const pool = move.place === "Genoa" ? corner : elsewhere;
    writeTile(move, pickCoast(pool, rng));
    return;
  }
  if (on.length !== 2) throw new Error("Too many ports on 36, 8.");
  const genoa = on.find((move) => move.place === "Genoa") ?? on[0]!;
  const venice = on.find((move) => move !== genoa)!;
  writeTile(genoa, pickCoast(corner, rng));
  writeTile(venice, pickCoast(elsewhere, rng));
  genoa.place = "Genoa";
  venice.place = "Venice";
}

/**
 * Local keeps every market port on its own screen and shifts it along that shore.
 * Supply ports are left on their original tile in every mode.
 * A capital other than Lisbon moves port 0 onto that Europe screen, on a free coast tile.
 * Regional moves the 50 market ports inside a region. Europe is North Europe and the
 * Mediterranean together. y 4–7 is North Europe and y 8–11 is the Mediterranean, and at
 * least two non-capital ports are placed in North Europe. West and East Africa share one
 * list, then the screen's x picks the zone. Lisbon, Seville, and Istanbul stay in Europe
 * and do not get a new trade zone.
 * Total ignores the starting zone except those three capitals. Two North Europe screens
 * are reserved, and every other zone is used. Ports are drawn by name, so Genoa/Venice,
 * Pisa/Naples, and Oslo/Copenhagen can both appear, only one, or neither. Every other
 * screen still holds one port.
 * When separateCountries is set, regional and total swap a duplicated capital with another
 * Europe port until Portugal, Spain, and Turkey would all take different countries.
 * The name stays with its tile, so that swap does not redo the shared-screen rubric.
 */
export function rollPortLocations(
  seed: string,
  mode: PortLocMode = "local",
  capitalChoice = "random",
  separateCountries = false,
): PortMove[] {
  if (mode === "local") {
    const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0portloc`));
    const used = new Map<string, Set<string>>();
    const moves = PORT_TILES.map((tile, index) => {
      if (index >= INN_PORT_COUNT) return stayedMove(index);
      const screenX = tile[0];
      const screenY = tile[1];
      const fromX = tile[2];
      const fromY = tile[3];
      const key = `${screenX},${screenY}`;
      const taken = used.get(key) ?? new Set<string>();
      const coast = PORT_COAST_TILES[index] ?? [];
      let open: readonly (readonly [number, number])[] = coast.filter(([x, y]) => !taken.has(`${x},${y}`));
      if (open.length === 0) open = coast;
      const pick = open[Math.floor(rng() * open.length)]!;
      taken.add(`${pick[0]},${pick[1]}`);
      used.set(key, taken);
      return {
        index,
        screenX,
        screenY,
        fromScreenX: screenX,
        fromScreenY: screenY,
        fromX,
        fromY,
        tileX: pick[0],
        tileY: pick[1],
        place: lonePlaceName(screenX, screenY),
        zone: null,
      };
    });
    const capital = resolveCapitalPlace(seed, capitalChoice);
    const home = PORT_TILES[0]!;
    if (capital.x === home[0] && capital.y === home[1]) return moves;
    const tileRng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0portloc\0capital-tile`));
    const coast = PLACE_COAST[`${capital.x},${capital.y}`] ?? [];
    const taken = new Set<string>();
    for (const move of moves) {
      if (move.index !== 0 && move.screenX === capital.x && move.screenY === capital.y) {
        taken.add(`${move.tileX},${move.tileY}`);
      }
    }
    let open: readonly (readonly [number, number])[] = coast.filter(([x, y]) => !taken.has(`${x},${y}`));
    if (open.length === 0) open = coast.slice();
    const favored = favoredShore(capital.name, open);
    if (favored.length > 0) open = favored;
    const pick = open[Math.floor(tileRng() * open.length)] ?? coast[0];
    if (!pick) throw new Error(`No coast at ${capital.x}, ${capital.y}.`);
    moves[0] = {
      index: 0,
      screenX: capital.x,
      screenY: capital.y,
      fromScreenX: home[0],
      fromScreenY: home[1],
      fromX: home[2],
      fromY: home[3],
      tileX: pick[0],
      tileY: pick[1],
      place: capital.name,
      zone: null,
    };
    return moves;
  }

  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0portloc\0${mode}`));
  const capital = resolveCapitalPlace(seed, capitalChoice);
  const assigned = new Map<number, PortPlace>();
  assigned.set(0, capital);
  const europe = europePlaces().filter((place) => place !== capital);
  const north = europe.filter((place) => place.y >= 4 && place.y <= 7);
  if (north.length < 2) throw new Error("Not enough North Europe screens.");
  const northScreens = drawItems(north, 2, rng);
  if (mode === "regional") {
    const europePorts = VANILLA_MARKET_ZONE.map((zone, index) => (zone === 0 || zone === 1 ? index : -1)).filter(
      (index) => index >= 0,
    );
    const northPorts = drawItems(
      europePorts.filter((index) => index > 2),
      2,
      rng,
    );
    northPorts.forEach((port, index) => assigned.set(port, northScreens[index]!));
    const taken = new Set<PortPlace>([capital, ...northScreens]);
    assignScreens(
      europePorts.filter((index) => !assigned.has(index)),
      europePlaces().filter((place) => !taken.has(place)),
      rng,
      false,
    ).forEach((place, port) => assigned.set(port, place));
    for (const pool of [2, 4, 5, 6, 7]) {
      const ports = VANILLA_MARKET_ZONE.map((zone, index) => ({ zone, index }))
        .filter((port) => (pool === 2 ? port.zone === 2 || port.zone === 3 : port.zone === pool))
        .map((port) => port.index);
      assignScreens(ports, openPlaces(pool === 2 ? "africa" : pool), rng, pool === 2).forEach((place, port) => {
        assigned.set(port, place);
      });
    }
  } else {
    const reserved: PortPlace[] = [...northScreens];
    for (const zone of [2, 3, 4, 5, 6, 7]) {
      const options = openPlaces(zone);
      if (options.length === 0) throw new Error(`No screen in zone ${zone}.`);
      reserved.push(options[Math.floor(rng() * options.length)]!);
    }
    const flexible = Array.from({ length: INN_PORT_COUNT }, (_, index) => index).filter((index) => index > 2);
    drawItems(flexible, reserved.length, rng).forEach((port, index) => assigned.set(port, reserved[index]!));
    const taken = new Set<PortPlace>(reserved);
    taken.add(capital);
    const capitalScreens = drawItems(
      europe.filter((place) => !taken.has(place)),
      2,
      rng,
    );
    assigned.set(1, capitalScreens[0]!);
    assigned.set(2, capitalScreens[1]!);
    for (const place of capitalScreens) taken.add(place);
    const rest = PORT_PLACES.filter((place) => !taken.has(place) && !SUPPLY_SCREENS.has(`${place.x},${place.y}`));
    assignScreens(
      flexible.filter((index) => !assigned.has(index)),
      rest,
      rng,
      false,
    ).forEach((place, port) => assigned.set(port, place));
  }

  const moves: PortMove[] = [];
  for (let index = 0; index < PORT_TILES.length; index++) {
    if (index >= INN_PORT_COUNT) {
      moves.push(stayedMove(index));
      continue;
    }
    const place = assigned.get(index);
    if (!place) {
      moves.push(stayedMove(index));
      continue;
    }
    moves.push(placedMove(index, place, rng, mode));
  }
  fitSharedScreens(moves, rng);
  if (separateCountries) separateCapitalCountries(moves, mode, rng);
  return moves;
}

function movedPortBytes(port: number, moves: readonly PortMove[]): number[] {
  const move = moves[port];
  if (!move) return [...PORT_TILES[port]!];
  return [move.screenX, move.screenY, move.tileX, move.tileY];
}

/** Map is 72 screens across and wraps east to west. Routes must step one screen at a time. */
const MAP_SCREENS_X = 72;
const VOYAGE_PATH = 9;
const VOYAGE_MAX_PAIRS = 20;

function screenDeltaX(from: number, to: number): number {
  const delta = to - from;
  const wrapped = delta > 0 ? delta - MAP_SCREENS_X : delta + MAP_SCREENS_X;
  return Math.abs(wrapped) < Math.abs(delta) ? wrapped : delta;
}

function screenDistance(from: readonly [number, number], to: readonly [number, number]): number {
  return Math.max(Math.abs(screenDeltaX(from[0], to[0])), Math.abs(to[1] - from[1]));
}

function stepScreen(from: readonly [number, number], to: readonly [number, number], step: number): [number, number] {
  const dx = screenDeltaX(from[0], to[0]);
  const dy = to[1] - from[1];
  const sx = dx === 0 ? 0 : dx > 0 ? 1 : -1;
  const sy = dy === 0 ? 0 : dy > 0 ? 1 : -1;
  const nx = from[0] + sx * Math.min(step, Math.abs(dx));
  const ny = from[1] + sy * Math.min(step, Math.abs(dy));
  return [((nx % MAP_SCREENS_X) + MAP_SCREENS_X) % MAP_SCREENS_X, ny];
}

/** Screens after `from`, ending on `to`, one screen at a time. */
function bridgeScreens(from: readonly [number, number], to: readonly [number, number], step: number): [number, number][] {
  const out: [number, number][] = [];
  let cursor: [number, number] = [from[0], from[1]];
  for (let guard = 0; guard < 90 && (cursor[0] !== to[0] || cursor[1] !== to[1]); guard++) {
    cursor = stepScreen(cursor, to, step);
    out.push(cursor);
  }
  return out;
}

/**
 * Coordinates follow the port. The morning sail reads the stops one screen at
 * a time and crashes on a gap, so a moved port keeps the old sea route only
 * for as long as a one-screen walk to the new screen still fits. The list
 * holds 20 stops. A longer crossing keeps the last 20 steps of that walk.
 */
function movedVoyage(record: number[], moves: readonly PortMove[]): {
  bytes: number[];
  waypointAt: number | null;
  waypointBytes: number[];
} {
  const next = record.slice();
  const move = moves[next[5]!];
  if (!move) return { bytes: next, waypointAt: null, waypointBytes: [] };
  const oldX = next[0]!;
  const oldY = next[1]!;
  next[0] = move.screenX;
  next[1] = move.screenY;
  next[2] = move.tileX;
  next[3] = move.tileY;
  if (move.screenX === oldX && move.screenY === oldY) return { bytes: next, waypointAt: null, waypointBytes: [] };
  const pairs: [number, number][] = [];
  for (let i = VOYAGE_PATH; i + 1 < next.length && next[i] !== 0xff; i += 2) pairs.push([next[i]!, next[i + 1]!]);
  let head = pairs;
  const last = head[head.length - 1];
  if (last && last[0] === oldX && last[1] === oldY) head = head.slice(0, -1);
  const anchor: [number, number] = head.length > 0 ? head[head.length - 1]! : [oldX, oldY];
  const dest: [number, number] = [move.screenX, move.screenY];
  const distance = screenDistance(anchor, dest);
  let combined: [number, number][];
  if (distance === 0) {
    combined = head.slice();
  } else if (distance > VOYAGE_MAX_PAIRS) {
    const walk = bridgeScreens(anchor, dest, 1);
    combined = walk.slice(Math.max(0, walk.length - VOYAGE_MAX_PAIRS));
  } else {
    const keep = Math.min(head.length, VOYAGE_MAX_PAIRS - distance);
    const trimmed = head.slice(head.length - keep);
    const bridgeFrom: [number, number] = trimmed.length > 0 ? trimmed[trimmed.length - 1]! : anchor;
    combined = [...trimmed, ...bridgeScreens(bridgeFrom, dest, 1)];
  }
  if (combined.length > VOYAGE_MAX_PAIRS) combined = combined.slice(combined.length - VOYAGE_MAX_PAIRS);
  for (let i = VOYAGE_PATH; i < next.length; i++) next[i] = 0;
  let at = VOYAGE_PATH;
  for (const [x, y] of combined) {
    next[at] = x;
    next[at + 1] = y;
    at += 2;
  }
  next[at] = 0xff;
  return { bytes: next, waypointAt: VOYAGE_PATH, waypointBytes: next.slice(VOYAGE_PATH, at + 1) };
}

/**
 * Rewrites every port's tile, and, outside local mode, a moved market port's trade zone.
 * Fleets berthed on that port follow unless a later flag moves them. Plotted voyages take
 * the new coordinates. Later flags that move a fleet pass skipHero / skipNpcs.
 */
export function portLocationHunks(
  seed: string,
  headered: boolean,
  skip: { skipHero?: boolean; skipNpcs?: boolean; mode?: PortLocMode; rename?: boolean; capital?: string; countries?: boolean } = {},
): { offset: number; bytes: number[] }[] {
  const moves = rollPortLocations(seed, skip.mode ?? "local", skip.capital ?? "random", !!skip.countries && (skip.mode ?? "local") !== "local");
  const hunks = moves.map((move) => ({
    offset: portNameOffset(move.index, headered) + 15,
    bytes: [move.screenX, move.screenY, move.tileX, move.tileY],
  }));
  if (skip.rename) {
    for (const move of moves) {
      if (!move.place || move.place === PORT_NAMES[move.index]) continue;
      hunks.push({ offset: portNameOffset(move.index, headered), bytes: encodeName(move.place) });
    }
  }
  for (const move of moves) {
    if (move.zone === null) continue;
    hunks.push({ offset: tradeZoneOffset(move.index, headered), bytes: [move.zone] });
  }
  const harborBase = headered ? FLEET_HARBOR_BASE_HEADERED : FLEET_HARBOR_BASE_HEADERED - HEADER_SIZE;
  FLEET_HARBOR_VANILLA.forEach((port, index) => {
    if (index === HERO_FLEET_INDEX && skip.skipHero) return;
    if (index !== HERO_FLEET_INDEX && skip.skipNpcs) return;
    hunks.push({
      offset: harborBase + index * FLEET_HARBOR_STRIDE,
      bytes: movedPortBytes(port, moves),
    });
  });
  if (!skip.skipNpcs) {
    const voyageBase = headered ? FLEET_VOYAGE_BASE_HEADERED : FLEET_VOYAGE_BASE_HEADERED - HEADER_SIZE;
    FLEET_VOYAGE_VANILLA.forEach((hex, index) => {
      const moved = movedVoyage(voyageBytes(hex), moves);
      const offset = voyageBase + index * FLEET_VOYAGE_STRIDE;
      hunks.push({ offset, bytes: moved.bytes.slice(0, 4) });
      if (moved.waypointAt !== null) {
        hunks.push({
          offset: offset + moved.waypointAt,
          bytes: moved.waypointBytes,
        });
      }
    });
  }
  return hunks;
}

/** Shown in the mate list when Corrections renames the port in the ROM. */
export function correctedPortName(name: string): string {
  if (name === "Istanbul") return "Constantinople";
  if (name === "Majorca") return "Syracusa";
  if (name === "Argin") return "Arguin";
  if (name === "Baghdad") return "Basra";
  return name;
}

function portNameOffset(portIndex: number, headered: boolean): number {
  const base = headered ? PORT_RECORD_BASE_HEADERED : PORT_RECORD_BASE_HEADERED - HEADER_SIZE;
  return base + portIndex * PORT_RECORD_STRIDE;
}

/** Grapes is six letters packed between nulls. Wine keeps that width so the next good stays put. */
const GRAPES_HEADERED = [0x125e3, 0x42c38];
const WINE_BYTES = [0x57, 0x69, 0x6e, 0x65, 0x20, 0x20];

export function correctionsHunks(
  headered: boolean,
  skip: { names?: ReadonlySet<number>; diuZone?: boolean } = {},
): { offset: number; bytes: number[] }[] {
  const goods = GRAPES_HEADERED.map((offset) => ({
    offset: headered ? offset : offset - HEADER_SIZE,
    bytes: WINE_BYTES,
  }));
  const names: readonly (readonly [number, string])[] = [
    [2, "Constantinople"],
    [9, "Syracusa"],
    [PORT_NAMES.indexOf("Argin"), "Arguin"],
    [PORT_NAMES.indexOf("Baghdad"), "Basra"],
  ];
  return [
    ...names
      .filter(([index]) => !skip.names?.has(index))
      .map(([index, name]) => ({ offset: portNameOffset(index, headered), bytes: encodeName(name) })),
    ...(skip.diuZone
      ? []
      : [{ offset: tradeZoneOffset(PORT_NAMES.indexOf("Diu"), headered), bytes: [TRADE_ZONES.indexOf("Southeast Asia")] }]),
    ...goods,
  ];
}

/** Byte 0 of the 5-byte market record. Indexes the eight staple lists. */
export const TRADE_ZONE_BASE_HEADERED = 73536;
export const TRADE_ZONE_STRIDE = 5;

export const TRADE_ZONES = [
  "Mediterranean",
  "North Europe",
  "West Africa",
  "East Africa",
  "Americas",
  "Arabia",
  "Far East",
  "Southeast Asia",
] as const;

export function tradeZoneOffset(portIndex: number, headered: boolean): number {
  const base = headered ? TRADE_ZONE_BASE_HEADERED : TRADE_ZONE_BASE_HEADERED - HEADER_SIZE;
  return base + portIndex * TRADE_ZONE_STRIDE;
}

/** Four item ids per port, in PORT_NAMES order. 0,0,0,0 sells nothing. A lone 0 is the Telescope. */
export const GUILD_BASE_HEADERED = 0x10b1f;
const GUILD_VANILLA: readonly (readonly number[])[] = [
  [11, 1, 7, 8], [11, 1, 9, 7], [1, 5, 8, 0], [0, 1, 11, 8], [2, 12, 3, 1],
  [0, 1, 7, 19], [1, 3, 0, 20], [4, 7, 0, 1], [0, 0, 0, 0], [0, 0, 0, 0],
  [0, 0, 0, 0], [9, 3, 11, 19], [0, 12, 1, 8], [0, 0, 0, 0], [0, 0, 0, 0],
  [5, 9, 1, 0], [8, 12, 1, 3], [0, 4, 7, 12], [5, 9, 0, 11], [13, 0, 1, 7],
  [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 7, 8, 9], [9, 12, 1, 3],
  [0, 0, 0, 0], [0, 1, 9, 12], [0, 2, 1, 3], [0, 0, 0, 0], [0, 0, 0, 0],
  [0, 7, 13, 1], [0, 0, 0, 0], [6, 14, 0, 9], [6, 14, 0, 9], [0, 0, 0, 0],
  [2, 1, 6, 14], [0, 0, 0, 0], [9, 14, 3, 0], [0, 0, 0, 0], [0, 0, 0, 0],
  [0, 2, 1, 3], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0],
  [2, 6, 9, 14], [0, 0, 0, 0], [0, 0, 0, 0], [10, 14, 22, 6], [10, 14, 22, 2],
];

export const GUILD_ITEM_NAMES = [
  "Telescope", "Sextant", "Speculum", "Nymph Amulet", "Sun Amulet", "Angel Amulet", "Shining Amulet",
  "Dagger", "Sword", "Sabre", "Chinese Sword", "Falcon Icon", "Hawk Icon", "Eagle Icon", "Dragon Icon",
  "Coral Ring", "Ivory Box", "Candlestick", "Gold Nugget", "Silver Rosary", "Pearl Bracelet",
  "Coral Bracelet", "Gold Bracelet", "Sapphire", "Ruby", "Opal", "Emerald", "Crown",
  "Jewelled Ladle", "Ring", "Silver Comb",
] as const;

export type GuildShop = {
  index: number;
  name: string;
  items: number[];
  open: boolean;
};

function guildOpen(items: readonly number[]): boolean {
  return items.some((item) => item !== 0);
}

function takeGuildHand(bag: number[]): number[] | null {
  const hand: number[] = [];
  const skipped: number[] = [];
  while (hand.length < 4 && bag.length > 0) {
    const item = bag.shift()!;
    if (hand.includes(item)) skipped.push(item);
    else hand.push(item);
  }
  bag.push(...skipped);
  return hand.length === 4 ? hand : null;
}

/** Same items, same shops that were already open. Nothing is repeated inside one shop. */
export function rollGuildShops(seed: string): GuildShop[] {
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0guild`));
  const openAt = GUILD_VANILLA.map((items, index) => (guildOpen(items) ? index : -1)).filter((index) => index >= 0);
  const pool = openAt.flatMap((index) => [...GUILD_VANILLA[index]!]);
  let hands: number[][] | null = null;
  for (let attempt = 0; attempt < 400 && !hands; attempt++) {
    const bag = shuffleIds(pool, rng);
    const dealt: number[][] = [];
    let ok = true;
    for (let shop = 0; shop < openAt.length; shop++) {
      const hand = takeGuildHand(bag);
      if (!hand) {
        ok = false;
        break;
      }
      dealt.push(hand);
    }
    if (ok && bag.length === 0) hands = dealt;
  }
  if (!hands) throw new Error("Could not deal guild shops without a repeated item");
  return GUILD_VANILLA.map((vanilla, index) => {
    const slot = openAt.indexOf(index);
    const items = slot < 0 ? [0, 0, 0, 0] : hands![slot]!;
    return { index, name: PORT_NAMES[index] ?? "Unknown", items, open: slot >= 0 };
  });
}

export function guildShopHunks(seed: string, headered: boolean): { offset: number; bytes: number[] }[] {
  const base = headered ? GUILD_BASE_HEADERED : GUILD_BASE_HEADERED - HEADER_SIZE;
  const bytes = rollGuildShops(seed).flatMap((shop) => shop.items);
  return [{ offset: base, bytes }];
}

/** Portugal–Spain, Spain–Turkey, Portugal–Turkey, one byte each. Both directions share it. Vanilla is 51, 52, 38. */
export const RELATION_BASE_HEADERED = 0x1033d;

export const RELATION_MODES = [
  {
    id: "peace",
    label: "Peace",
    detail: "Every country starts with 100 friendship with one another.",
  },
  {
    id: "nowar",
    label: "No War",
    detail: "Every country starts with 60 friendship with one another.",
  },
  {
    id: "spainturkey",
    label: "Spanish-Turkish War",
    detail: "Portugal starts with 60 friendship with Spain and with Turkey. Spain and Turkey start at 0 with one another.",
  },
  {
    id: "tense",
    label: "Tense",
    detail: "Every country starts with 30 friendship with one another.",
  },
  {
    id: "war",
    label: "War",
    detail: "Every country starts with 0 friendship with one another.",
  },
  {
    id: "random",
    label: "Random",
    detail: "Each pair of countries has their relations set anywhere from 0 to 100 without weighting.",
  },
] as const;

export type RelationMode = (typeof RELATION_MODES)[number]["id"];

export type CountryRelations = {
  mode: RelationMode;
  portugalSpain: number;
  portugalTurkey: number;
  spainTurkey: number;
};

function relationByte(value: number): number {
  return Math.max(0, Math.min(100, value)) & 0xff;
}

/** Separate stream from the other flags. Fixed modes ignore the seed. */
export function rollCountryRelations(seed: string, mode: RelationMode): CountryRelations {
  if (mode === "peace") return { mode, portugalSpain: 100, portugalTurkey: 100, spainTurkey: 100 };
  if (mode === "nowar") return { mode, portugalSpain: 60, portugalTurkey: 60, spainTurkey: 60 };
  if (mode === "spainturkey") return { mode, portugalSpain: 60, portugalTurkey: 60, spainTurkey: 0 };
  if (mode === "tense") return { mode, portugalSpain: 30, portugalTurkey: 30, spainTurkey: 30 };
  if (mode === "war") return { mode, portugalSpain: 0, portugalTurkey: 0, spainTurkey: 0 };
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0relate`));
  const roll = () => Math.floor(rng() * 101);
  return { mode, portugalSpain: roll(), portugalTurkey: roll(), spainTurkey: roll() };
}

export function relationHunks(roll: CountryRelations, headered: boolean): { offset: number; bytes: number[] }[] {
  const base = headered ? RELATION_BASE_HEADERED : RELATION_BASE_HEADERED - HEADER_SIZE;
  return [{
    offset: base,
    bytes: [relationByte(roll.portugalSpain), relationByte(roll.spainTurkey), relationByte(roll.portugalTurkey)],
  }];
}

/** Ids 0–25, the order of the good-name table. Grapes is 6; Corrections renames that string to Wine. */
export const TRADE_GOOD_NAMES = [
  "Pepper", "Cinnamon", "Nutmeg", "Pimento", "Cloves", "Olive Oil", "Grapes", "Sugar", "Cheese", "Grain",
  "Gold", "Silver", "Quartz", "Coral", "Ivory", "Pearl", "Cotton", "Raw Silk", "Wool", "Cloth",
  "Silk", "Firearms", "Wood", "Porcelain", "Artwork", "Carpet",
] as const;

const NO_SPECIALTY = 0xff;

/** Byte 1 of each market record. Null is 0xFF, no specialty. 36 ports have one. */
const VANILLA_SPECIALTY: readonly (number | null)[] = [
  7, null, 0x18, null, 0x17, 0x18, null, 0x12, null, 9,
  null, 0x12, 0x10, 0x10, null, 0x12, 6, 0x16, 0x12, 7,
  0x0d, null, 9, null, 3, null, 0x16, null, 0x0e, 0x0a,
  0x0a, 0x0e, null, 0x18, 0x0c, 0x18, 3, 0x13, null, 0,
  1, 0, 0, 2, 4, 0, null, 0x0b, null, 0x11,
];

/** Byte 0 of each market record, before Corrections or Randomize trade zones. */
const VANILLA_MARKET_ZONE: readonly number[] = [
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  1, 1, 1, 1, 1, 1,
  4, 4, 4, 4, 4, 4, 4,
  2, 2,
  3, 3, 3,
  5, 5, 5, 5, 5,
  7,
  5,
  7, 7, 7, 7, 7, 7, 7, 7,
  6, 6, 6,
];

export const ZONE_MODES = [
  {
    id: "ports",
    label: "Total Randomization",
    detail:
      "Each port is randomly assigned to one of the eight trade zones with even odds, including its original zone.",
  },
  {
    id: "shuffle",
    label: "Shuffle zones",
    detail: "Each trade zone is shuffled in its entirety, although they can roll in their original zone.",
  },
] as const;

export type ZoneMode = (typeof ZONE_MODES)[number]["id"];

export type PortZone = {
  index: number;
  name: string;
  /** Vanilla zone id. */
  from: number;
  /** Rolled zone id, before Corrections moves Diu. */
  zone: number;
  specialty: number | null;
};

/** Corrections still sends Diu to Southeast Asia after the roll. */
export function applyZoneCorrections(zone: number, portIndex: number, corrections: boolean): number {
  if (corrections && portIndex === PORT_NAMES.indexOf("Diu")) return TRADE_ZONES.indexOf("Southeast Asia");
  return zone;
}

/**
 * Separate stream from goods and the other flags.
 * Shuffle permutes the eight zone ids, so a whole vanilla zone moves together and every zone is still used.
 * By port, each market port is uniform on the eight zones and may land on the one it already had.
 */
export function rollTradeZones(seed: string, mode: ZoneMode): PortZone[] {
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0zones\0${mode}`));
  let assigned: number[];
  if (mode === "shuffle") {
    const perm = shuffleIds(Array.from({ length: TRADE_ZONES.length }, (_, zone) => zone), rng);
    assigned = VANILLA_MARKET_ZONE.map((zone) => perm[zone]!);
  } else {
    assigned = VANILLA_MARKET_ZONE.map(() => Math.floor(rng() * TRADE_ZONES.length));
  }
  return assigned.map((zone, index) => ({
    index,
    name: PORT_NAMES[index] ?? "Unknown",
    from: VANILLA_MARKET_ZONE[index]!,
    zone,
    specialty: VANILLA_SPECIALTY[index] ?? null,
  }));
}

/** Byte 0 of each market record. Skips a port whose zone byte is already claimed. */
export function tradeZoneHunks(
  roll: readonly PortZone[],
  headered: boolean,
  corrections: boolean,
  locked: ReadonlySet<number> = new Set(),
): { offset: number; bytes: number[] }[] {
  const diu = PORT_NAMES.indexOf("Diu");
  return roll
    .filter((port) => !(corrections && port.index === diu) && !locked.has(port.index))
    .map((port) => ({
      offset: tradeZoneOffset(port.index, headered),
      bytes: [port.zone],
    }));
}

/** Goods every port in the zone sells, from the zone price records. Not the specialty. */
const ZONE_STAPLES: readonly (readonly number[])[] = [
  [5, 6, 19, 21],
  [8, 9, 19, 21, 23],
  [10, 16],
  [12, 16, 22],
  [10, 16],
  [5, 9, 16, 18, 25],
  [15, 20, 23, 24],
  [9, 16],
];

/** Live staple rows: good, economy byte, buy. The chart ends that list at the first 0xFF. */
const VANILLA_STAPLE_SLOTS: readonly (readonly (readonly [number, number, number])[])[] = [
  [[5, 1, 42], [6, 2, 38], [19, 2, 60], [21, 7, 100]],
  [[8, 1, 35], [9, 0, 12], [19, 5, 62], [21, 6, 105], [23, 6, 60]],
  [[10, 0, 750], [16, 4, 30]],
  [[12, 2, 180], [16, 0, 25], [22, 0, 28]],
  [[10, 3, 400], [16, 0, 22]],
  [[5, 0, 30], [9, 1, 18], [16, 2, 20], [18, 2, 20], [25, 6, 70]],
  [[15, 3, 170], [20, 6, 45], [23, 0, 25], [24, 6, 140]],
  [[9, 0, 10], [16, 2, 15]],
];

/** What each zone pays for each good. Used to scale a moved staple's buy. The pay words themselves are not rewritten here. */
const ZONE_PAY: readonly (readonly number[])[] = [
  [80, 70, 100, 110, 105, 20, 28, 45, 40, 20, 1000, 120, 320, 280, 300, 220, 80, 120, 65, 40, 140, 75, 60, 105, 400, 320],
  [110, 80, 105, 120, 108, 55, 62, 49, 17, 8, 1000, 120, 325, 275, 350, 220, 110, 130, 55, 40, 150, 70, 58, 40, 400, 340],
  [52, 32, 30, 35, 42, 60, 30, 50, 45, 35, 400, 80, 220, 290, 200, 170, 15, 40, 12, 84, 45, 140, 35, 40, 30, 140],
  [35, 43, 28, 30, 29, 38, 30, 50, 40, 42, 300, 280, 98, 260, 195, 160, 11, 40, 16, 89, 48, 190, 10, 35, 45, 120],
  [64, 40, 32, 25, 30, 58, 25, 48, 50, 40, 250, 100, 230, 270, 220, 175, 10, 50, 21, 80, 50, 170, 18, 45, 300, 115],
  [42, 30, 28, 15, 30, 18, 20, 50, 58, 9, 890, 380, 300, 350, 290, 230, 10, 80, 14, 85, 50, 230, 60, 40, 150, 30],
  [20, 20, 20, 30, 20, 2, 40, 42, 50, 5, 900, 200, 320, 120, 140, 110, 42, 90, 10, 92, 25, 240, 15, 10, 120, 50],
  [2, 3, 3, 4, 4, 10, 15, 45, 62, 6, 1050, 110, 330, 105, 120, 120, 8, 85, 16, 16, 70, 205, 10, 35, 160, 75],
];

/**
 * Basic Trading Info, rounded the way the sheet shows them. Rows are the eight zones.
 * A 1 in PRESET_EXACT is a yellow buy: that pair is not rolled.
 * Sheet order was North Europe, Mediterranean, Americas, West Africa, East Africa, Arabia, Southeast Asia, Far East.
 */
const PRESET_BUY: readonly (readonly number[])[] = [
  [56, 60, 85, 82, 89, 42, 38, 25, 32, 10, 850, 78, 272, 238, 255, 187, 60, 102, 46, 60, 104, 100, 42, 60, 280, 220],
  [94, 68, 89, 102, 92, 45, 38, 31, 35, 12, 850, 102, 276, 234, 298, 187, 94, 110, 47, 62, 116, 105, 30, 60, 350, 270],
  [44, 27, 26, 30, 36, 44, 28, 12, 38, 30, 750, 68, 220, 246, 126, 112, 30, 34, 10, 71, 38, 119, 20, 34, 26, 119],
  [30, 37, 24, 44, 24, 32, 26, 42, 34, 36, 520, 88, 180, 221, 105, 128, 25, 34, 14, 44, 41, 162, 28, 30, 38, 102],
  [54, 34, 27, 38, 26, 36, 21, 15, 42, 5, 400, 42, 196, 98, 187, 120, 22, 42, 18, 68, 42, 144, 44, 38, 255, 98],
  [36, 26, 12, 30, 26, 30, 17, 42, 28, 18, 800, 323, 105, 298, 246, 196, 20, 68, 20, 72, 60, 172, 51, 34, 160, 70],
  [17, 12, 26, 26, 17, 2, 34, 36, 42, 4, 765, 30, 272, 132, 119, 170, 36, 30, 8, 54, 45, 204, 13, 25, 140, 84],
  [4, 6, 6, 35, 12, 40, 30, 10, 53, 10, 892, 94, 280, 105, 160, 144, 15, 42, 12, 30, 60, 174, 8, 30, 136, 64],
];

const PRESET_SELL: readonly (readonly number[])[] = [
  [37, 40, 57, 55, 60, 28, 25, 17, 21, 7, 567, 52, 181, 159, 170, 125, 40, 68, 31, 40, 69, 67, 28, 40, 187, 147],
  [62, 45, 60, 68, 61, 30, 25, 21, 23, 8, 567, 68, 184, 156, 198, 125, 62, 74, 31, 41, 77, 70, 20, 40, 233, 177],
  [29, 18, 17, 20, 24, 29, 19, 8, 26, 20, 500, 45, 147, 164, 84, 75, 20, 23, 7, 48, 26, 79, 13, 23, 17, 79],
  [20, 24, 16, 29, 16, 22, 17, 28, 23, 24, 347, 59, 120, 147, 70, 85, 17, 23, 9, 29, 27, 108, 19, 20, 26, 68],
  [36, 23, 18, 25, 17, 24, 14, 10, 28, 3, 267, 28, 130, 65, 125, 80, 15, 28, 12, 45, 28, 96, 29, 26, 170, 65],
  [24, 17, 8, 20, 17, 20, 11, 28, 19, 12, 533, 215, 70, 198, 164, 130, 13, 45, 13, 48, 40, 115, 34, 23, 107, 47],
  [11, 8, 17, 17, 11, 1, 23, 24, 28, 3, 510, 20, 181, 88, 79, 113, 24, 20, 6, 36, 30, 136, 8, 17, 93, 56],
  [3, 4, 4, 23, 8, 27, 20, 7, 35, 7, 595, 62, 187, 70, 107, 96, 10, 28, 8, 20, 40, 116, 6, 20, 91, 43],
];

const PRESET_EXACT: readonly (readonly number[])[] = [
  [1, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0],
  [0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1],
  [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1],
];

export type PresetPrice = { buy: number; sell: number; exact: boolean };

/** One stream. Yellow cells stay exact. Any other buy and sell share one roll: ×(0.80 + 1d20/100), then rounded up. */
export function rollPresetPrices(seed: string): PresetPrice[][] {
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0preset`));
  const scaled = (price: number, span: number) => Math.floor((price * span + 99) / 100);
  return PRESET_BUY.map((buys, zone) =>
    buys.map((buy, good) => {
      const sell = PRESET_SELL[zone]![good]!;
      if (PRESET_EXACT[zone]![good]) return { buy, sell, exact: true };
      const span = 80 + 1 + Math.floor(rng() * 20);
      return { buy: scaled(buy, span), sell: scaled(sell, span), exact: false };
    }),
  );
}

/** A staple the zone already sells keeps the ROM buy. A new one takes the sheet buy and sell. */
export function applyPresetStaples(roll: readonly ZoneStaples[], table: readonly (readonly PresetPrice[])[]): ZoneStaples[] {
  return roll.map((zone) => ({
    index: zone.index,
    slots: zone.slots.map((slot) => {
      const vanilla = VANILLA_STAPLE_SLOTS[zone.index]!.find((row) => row[0] === slot.good);
      if (vanilla) return { good: slot.good, economy: slot.economy, buy: vanilla[2]! };
      const price = table[zone.index]![slot.good]!;
      return { good: slot.good, economy: slot.economy, buy: price.buy, presetSell: price.sell };
    }),
  }));
}

/** A port that already sells this specialty keeps its own base. Anything new takes the sheet buy for its zone. North Europe Carpet is exact: buy 270. The zone sell is written separately when a North Europe port stocks it. */
export function applyPresetSpecialties(roll: readonly PortGoods[], table: readonly (readonly PresetPrice[])[]): PortGoods[] {
  return roll.map((port) => {
    if (port.good === null) return port;
    const vanillaGood = VANILLA_SPECIALTY[port.index] ?? null;
    if (port.good === vanillaGood) return { ...port, buy: VANILLA_SPECIALTY_BUY[port.index]! };
    return { ...port, buy: table[port.zone]![port.good]!.buy };
  });
}

function stapleBuyRank(slot: StapleSlot, zone: number, nerfGold: boolean): number {
  return appliedStapleBuy(slot.buy, slot.good, zone, nerfGold, slot.presetSell);
}

function economyWithinCap(values: readonly number[]): boolean {
  const counts = Array.from({ length: 8 }, () => 0);
  for (const value of values) counts[value]! += 1;
  return counts.every((count) => count <= 2);
}

/**
 * A zone that kept its original staples keeps their requirements.
 * Otherwise the cheapest buy is 0. Two staples: the other is 1–3. Three: the dearest is 1–5.
 * No requirement is shared by more than two staples. A good the zone already sold keeps its requirement
 * unless that breaks the cheapest rule or the cap.
 */
export function assignStapleEconomies(roll: readonly ZoneStaples[], seed: string, noEconomy: boolean, nerfGold = false): ZoneStaples[] {
  if (noEconomy) {
    return roll.map((zone) => ({ ...zone, slots: zone.slots.map((slot) => ({ ...slot, economy: 0 })) }));
  }
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0staple-eco`));
  return roll.map((zone) => {
    const vanilla = VANILLA_STAPLE_SLOTS[zone.index]!;
    const vanillaEco = new Map(vanilla.map(([good, economy]) => [good, economy]));
    const same = zone.slots.length === vanilla.length && zone.slots.every((slot) => vanillaEco.has(slot.good));
    if (same) {
      return { ...zone, slots: zone.slots.map((slot) => ({ ...slot, economy: vanillaEco.get(slot.good)! })) };
    }
    const ranked = [...zone.slots].sort(
      (a, b) => stapleBuyRank(a, zone.index, nerfGold) - stapleBuyRank(b, zone.index, nerfGold) || a.good - b.good,
    );
    const cheapest = ranked[0]!.good;
    const span = (good: number): [number, number] => {
      const rank = ranked.findIndex((slot) => slot.good === good);
      if (ranked.length === 2 && rank === 1) return [1, 3];
      if (ranked.length === 3 && rank === 2) return [1, 5];
      return [0, 7];
    };
    const locked = new Map<number, number>([[cheapest, 0]]);
    for (const slot of ranked) {
      if (slot.good === cheapest) continue;
      const kept = vanillaEco.get(slot.good);
      if (kept !== undefined) locked.set(slot.good, kept & 7);
    }
    const rollOpen = (fixed: Map<number, number>): Map<number, number> | null => {
      for (let attempt = 0; attempt < 400; attempt++) {
        const next = new Map(fixed);
        for (const slot of ranked) {
          if (next.has(slot.good)) continue;
          const [lo, hi] = span(slot.good);
          next.set(slot.good, lo + Math.floor(rng() * (hi - lo + 1)));
        }
        if (economyWithinCap([...next.values()])) return next;
      }
      return null;
    };
    const assigned =
      rollOpen(locked) ??
      rollOpen(new Map([[cheapest, 0]])) ??
      (() => {
        const next = new Map<number, number>([[cheapest, 0]]);
        const counts = Array.from({ length: 8 }, () => 0);
        counts[0] = 1;
        for (const slot of ranked) {
          if (slot.good === cheapest) continue;
          const [lo, hi] = span(slot.good);
          const options: number[] = [];
          for (let value = lo; value <= hi; value++) if (counts[value]! < 2) options.push(value);
          const value = options[Math.floor(rng() * options.length)] ?? lo;
          next.set(slot.good, value);
          counts[value] = (counts[value] ?? 0) + 1;
        }
        return next;
      })();
    return {
      ...zone,
      slots: zone.slots.map((slot) => ({ ...slot, economy: assigned.get(slot.good) ?? 0 })),
    };
  });
}

/** Never a specialty. These six are the only goods a vanilla specialty list cannot cover. */
const NEVER_SPECIALTY = [5, 8, 15, 20, 21, 25] as const;

const VANILLA_STAPLE_COUNTS = [4, 5, 2, 3, 2, 5, 4, 2] as const;

/** Last word of each 14-byte port record. 0 where the port has no specialty. This is the buy base, not the zone staple price. */
const VANILLA_SPECIALTY_BUY = [
  25, 0, 290, 0, 60, 280, 0, 48, 0, 10,
  0, 46, 60, 58, 0, 48, 38, 30, 40, 28,
  95, 0, 5, 0, 35, 0, 20, 0, 120, 520,
  515, 105, 0, 160, 105, 160, 15, 30, 0, 3,
  7, 5, 4, 6, 12, 3, 0, 30, 0, 30,
] as const;

/** Byte 2 of each market record. The market shows this times 50. 0 where there is no specialty, except one empty port that already holds 1. */
const VANILLA_SPECIALTY_ECONOMY = [
  1, 0, 3, 0, 0, 3, 0, 0, 0, 0,
  0, 2, 3, 4, 0, 2, 2, 7, 7, 2,
  1, 0, 3, 0, 4, 0, 4, 0, 2, 2,
  1, 2, 0, 4, 2, 3, 1, 3, 0, 1,
  1, 1, 1, 1, 1, 1, 0, 1, 1, 3,
] as const;

/** Byte 11 of that record. The opening quote is base × (this + 50) / 100, before the lodge market rate. */
const PORT_PRICE_INDEX = [
  51, 50, 49, 47, 51, 54, 46, 52, 45, 53,
  51, 47, 54, 49, 45, 53, 55, 56, 53, 52,
  45, 48, 50, 46, 55, 44, 48, 45, 52, 55,
  56, 47, 45, 55, 48, 52, 48, 53, 47, 51,
  46, 52, 54, 48, 56, 55, 45, 50, 54, 46,
] as const;

/**
 * Cheapest vanilla specialty base for that good.
 * Olive oil, cheese, pearl, silk, firearms, and carpet are never specialties, so those six use the cheapest staple charge.
 */
const CANONICAL_BUY = [
  3, 7, 6, 15, 12, 30, 38, 25, 35, 5,
  515, 30, 105, 95, 105, 170, 58, 30, 40, 30,
  45, 100, 20, 60, 160, 70,
] as const;

/** What the market shows on a new game, before anyone trades. */
export function specialtyQuote(base: number, portIndex: number): number {
  if (base <= 0) return 0;
  return Math.floor((base * (PORT_PRICE_INDEX[portIndex]! + 50)) / 100);
}

export const STAPLE_MODES = [
  {
    id: "shuffle",
    label: "Shuffle All",
    detail:
      "Staple goods are shuffled across the trade zones in the same ratios present in vanilla. Goods that never appeared as staple goods in vanilla will only appear as specialties here.",
  },
  {
    id: "none",
    label: "No Staple Randomization",
    detail: "Each zone keeps the staples it already sells, with the same economy and buy price.",
  },
  {
    id: "random",
    label: "Randomize All",
    detail: "Every staple good is randomized from the full master trade good list.",
  },
  {
    id: "semi",
    label: "Semi-Randomization",
    detail:
      "Staple goods are randomly drawn from a pre-set list of goods that make some historical sense being available in the area.",
  },
] as const;

export type StapleMode = (typeof STAPLE_MODES)[number]["id"];

export type StapleSlot = { good: number; economy: number; buy: number; presetSell?: number };

export type ZoneStaples = { index: number; slots: StapleSlot[] };

function vanillaZoneStaples(): ZoneStaples[] {
  return VANILLA_STAPLE_SLOTS.map((slots, index) => ({
    index,
    slots: slots.map(([good, economy, buy]) => ({ good, economy, buy })),
  }));
}

function movedBuy(sourceBuy: number, sourcePay: number, destPay: number): number {
  if (sourcePay <= 0) return Math.max(1, sourceBuy);
  let buy = Math.round((sourceBuy * destPay) / sourcePay);
  if (buy < 1) buy = 1;
  if (destPay > 0 && buy <= destPay) buy = destPay + 1;
  return Math.min(0xffff, buy);
}

function freshStapleBuy(good: number, destPay: number): number {
  const scaled = destPay > 0 ? Math.round((destPay * 3) / 2) : CANONICAL_BUY[good]!;
  let buy = Math.max(CANONICAL_BUY[good]!, scaled);
  if (destPay > 0 && buy <= destPay) buy = destPay + 1;
  return Math.min(0xffff, buy);
}

type StapleCard = { good: number; economy: number; buy: number; home: number };

function vanillaStapleCards(): StapleCard[] {
  const cards: StapleCard[] = [];
  VANILLA_STAPLE_SLOTS.forEach((slots, home) => {
    for (const [good, economy, buy] of slots) cards.push({ good, economy, buy, home });
  });
  return cards;
}

function priceCard(card: StapleCard, dest: number): StapleSlot {
  if (dest === card.home) return { good: card.good, economy: card.economy, buy: card.buy };
  return {
    good: card.good,
    economy: card.economy,
    buy: movedBuy(card.buy, ZONE_PAY[card.home]![card.good]!, ZONE_PAY[dest]![card.good]!),
  };
}

function dealStapleCards(cards: readonly StapleCard[], counts: readonly number[], rng: () => number): StapleCard[][] | null {
  const groups = new Map<number, StapleCard[]>();
  for (const card of cards) {
    const list = groups.get(card.good) ?? [];
    list.push(card);
    groups.set(card.good, list);
  }
  const goods = shuffleIds([...groups.keys()], rng).sort((a, b) => groups.get(b)!.length - groups.get(a)!.length);
  const bins: StapleCard[][] = counts.map(() => []);
  const used = counts.map(() => new Set<number>());
  for (const good of goods) {
    const instances = shuffleIds(
      groups.get(good)!.map((_, index) => index),
      rng,
    ).map((index) => groups.get(good)![index]!);
    for (const card of instances) {
      const open: number[] = [];
      for (let zone = 0; zone < counts.length; zone++) {
        if (bins[zone]!.length < counts[zone]! && !used[zone]!.has(good)) open.push(zone);
      }
      if (!open.length) return null;
      const zone = open[Math.floor(rng() * open.length)]!;
      bins[zone]!.push(card);
      used[zone]!.add(good);
    }
  }
  if (bins.some((bin, zone) => bin.length !== counts[zone])) return null;
  return bins;
}

function randomStapleBins(counts: readonly number[], rng: () => number): StapleCard[][] {
  return counts.map((count, dest) => {
    const picked: number[] = [];
    while (picked.length < count) {
      const good = Math.floor(rng() * TRADE_GOOD_NAMES.length);
      if (!picked.includes(good)) picked.push(good);
    }
    return picked.map((good) => stapleCardFor(good, dest, rng));
  });
}

/** Goods a zone may stock as staples. Sheet order was mapped onto the eight game zones. */
const SEMI_STAPLE: readonly (readonly number[])[] = [
  [5, 6, 9, 18, 19, 21, 22],
  [5, 6, 8, 9, 18, 19, 21, 22, 23],
  [5, 6, 7, 10, 14, 15, 16, 22],
  [3, 10, 12, 14, 16, 19, 22],
  [3, 5, 7, 10, 15, 16, 22],
  [3, 5, 8, 9, 16, 18, 25],
  [1, 15, 19, 20, 23, 24, 25],
  [0, 1, 2, 3, 4, 6, 7, 9, 16],
];

/** Specialty marked All: any port in the zone may sell it. */
const SEMI_SPEC_ALL: readonly (readonly number[])[] = [
  [5, 6, 7, 8, 9, 18, 19, 21, 22, 23],
  [5, 6, 7, 8, 9, 18, 19, 21, 22, 23, 24],
  [5, 6, 7, 10, 12, 14, 15, 16, 22],
  [3, 4, 10, 11, 12, 14, 15, 16, 19, 22],
  [3, 5, 7, 9, 10, 11, 13, 15, 16, 22],
  [0, 2, 3, 5, 8, 9, 10, 12, 16, 18, 20, 21, 24, 25],
  [1, 11, 13, 15, 17, 19, 20, 23, 24, 25],
  [0, 1, 2, 3, 4, 6, 7, 9, 16, 18, 19],
];

/** Specialty limited to named ports. Ambonia in the sheet is Amboina in the ROM. Asov is Azov. */
const SEMI_NAMED: readonly (readonly { good: number; ports: readonly number[] }[])[] = [
  [
    { good: 0, ports: [4, 12] },
    { good: 3, ports: [7, 8, 10] },
    { good: 11, ports: [3] },
    { good: 16, ports: [12, 13] },
    { good: 20, ports: [6, 11] },
    { good: 24, ports: [5, 2] },
    { good: 25, ports: [2, 13] },
  ],
  [
    { good: 20, ports: [19] },
    { good: 25, ports: [14] },
  ],
  [],
  [],
  [],
  [],
  [],
  [
    { good: 13, ports: [43, 42, 41, 44] },
    { good: 14, ports: [38, 45, 46] },
    { good: 15, ports: [43, 42, 41, 44] },
    { good: 17, ports: [40, 39] },
    { good: 25, ports: [38, 45, 46] },
  ],
];

function stapleCardFor(good: number, dest: number, rng: () => number): StapleCard {
  const sources = vanillaStapleCards().filter((card) => card.good === good);
  if (!sources.length) return { good, economy: 0, buy: freshStapleBuy(good, ZONE_PAY[dest]![good]!), home: dest };
  return sources[Math.floor(rng() * sources.length)]!;
}

function oneSetInsideOther(a: readonly number[], b: readonly number[]): boolean {
  const bs = new Set(b);
  const as = new Set(a);
  return a.every((good) => bs.has(good)) || b.every((good) => as.has(good));
}

/** Uniform subset per zone, then reject the global caps. */
function semiStapleBins(counts: readonly number[], rng: () => number): StapleCard[][] | null {
  const chosen = counts.map((count, zone) => {
    const pool = SEMI_STAPLE[zone]!;
    if (pool.length < count) return null;
    return shuffleIds([...pool], rng).slice(0, count);
  });
  if (chosen.some((list) => list === null)) return null;
  const lists = chosen as number[][];
  const tally = Array.from({ length: TRADE_GOOD_NAMES.length }, () => 0);
  for (const list of lists) {
    for (const good of list) tally[good]! += 1;
  }
  if (tally.some((count) => count > 5)) return null;
  for (let i = 0; i < lists.length; i++) {
    for (let j = i + 1; j < lists.length; j++) {
      if (oneSetInsideOther(lists[i]!, lists[j]!)) return null;
    }
  }
  return lists.map((goods, dest) => goods.map((good) => stapleCardFor(good, dest, rng)));
}

function coversNeverSpecialties(zones: readonly ZoneStaples[]): boolean {
  const present = new Set(zones.flatMap((zone) => zone.slots.map((slot) => slot.good)));
  return NEVER_SPECIALTY.every((good) => present.has(good));
}

/**
 * Own stream, rolled before specialties. Quantity deals two zones each of 5, 4, 3, and 2.
 * mustCover retries until the six goods that are never specialties show up as staples.
 */
export function rollStapleGoods(seed: string, mode: StapleMode, randomQty: boolean, mustCover: boolean): ZoneStaples[] {
  if (mode === "none") return vanillaZoneStaples();
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0staples\0${mode}\0${randomQty ? 1 : 0}`));
  for (let attempt = 0; attempt < 400; attempt++) {
    const counts = randomQty ? shuffleIds([5, 5, 4, 4, 3, 3, 2, 2], rng) : [...VANILLA_STAPLE_COUNTS];
    let bins: StapleCard[][] | null;
    if (mode === "shuffle") {
      const cards = vanillaStapleCards();
      const slots = counts.reduce((sum, count) => sum + count, 0);
      while (cards.length < slots) {
        const pick = cards[Math.floor(rng() * cards.length)]!;
        cards.push({ ...pick });
      }
      bins = dealStapleCards(cards, counts, rng);
      if (!bins) continue;
    } else if (mode === "semi") {
      bins = semiStapleBins(counts, rng);
      if (!bins) continue;
    } else {
      bins = randomStapleBins(counts, rng);
    }
    const zones = bins.map((bin, index) => ({
      index,
      slots: bin.map((card) => priceCard(card, index)),
    }));
    if (mustCover && !coversNeverSpecialties(zones)) continue;
    return zones;
  }
  return vanillaZoneStaples();
}

const GOODS_ZONE_GROUPS: readonly (readonly number[])[] = [
  [0, 1],
  [2, 3],
  [5, 7],
  [6, 4],
];

export const GOODS_MODES = [
  {
    id: "none",
    label: "No Specialty Randomization",
    detail: "All specialties stay in the port they are originally located in.",
  },
  {
    id: "shuffle",
    label: "Shuffle All",
    detail:
      "Specialty goods are shuffled across all ports. The same amount of each type of specialty good will appear. Goods that never appeared as specialty goods in vanilla will only appear as staple goods here.",
  },
  {
    id: "zones",
    label: "Shuffle Within Similar Zones",
    detail:
      "Specialties will shuffle within whichever of four groups it starts in: North Europe and the Medit, West and East Africa, Arabia and Southeast Asia, and the Far East and the Americas.",
  },
  {
    id: "random",
    label: "Randomize All",
    detail:
      "36 of the 50 ports will be assigned a specialty pulled from the master list at random, with limitations on how frequently they can be selected.",
  },
  {
    id: "semi",
    label: "Semi-Randomization",
    detail:
      "Specialty goods are randomly drawn from a pre-set list of goods that make some historical sense being available in the area. Some ports have a specific chance to get a higher-value specialty good not normally seen in the area.",
  },
] as const;

export type GoodsMode = (typeof GOODS_MODES)[number]["id"];

export type PortGoods = {
  index: number;
  name: string;
  zone: number;
  good: number | null;
  /** 0–7 in the ROM. The market shows this times 50. */
  economy: number;
  /** Specialty buy base written at the end of the port record. 0 if the port has none. */
  buy: number;
  staple: boolean;
};

export function tradeGoodLabel(good: number | null, corrections: boolean): string {
  if (good === null) return "—";
  if (corrections && good === 6) return "Wine";
  return TRADE_GOOD_NAMES[good] ?? "Unknown";
}

function marketZone(index: number, zoneRoll: readonly number[] | null, corrections: boolean): number {
  const zone = zoneRoll ? zoneRoll[index]! : VANILLA_MARKET_ZONE[index]!;
  return applyZoneCorrections(zone, index, corrections);
}

function overlapsStaple(good: number | null, zone: number, lists: readonly (readonly number[])[] = ZONE_STAPLES): boolean {
  return good !== null && lists[zone]!.includes(good);
}

export function isZoneStaple(good: number | null, zone: number, lists?: readonly (readonly number[])[]): boolean {
  return overlapsStaple(good, zone, lists ?? ZONE_STAPLES);
}

function decodeSpecialty(id: number): number | null {
  return id === NO_SPECIALTY ? null : id;
}

/** Rejection first. A tight group (one legal port) still resolves; the fallback is only if 800 shuffles miss. */
function placeGroup(
  bag: number[],
  buys: number[],
  zones: number[],
  rng: () => number,
  lists: readonly (readonly number[])[],
): { good: number | null; buy: number }[] {
  for (let attempt = 0; attempt < 800; attempt++) {
    const perm = shuffleIds(bag.map((_, index) => index), rng);
    const shuffled = perm.map((index) => decodeSpecialty(bag[index]!));
    if (shuffled.every((good, index) => !overlapsStaple(good, zones[index]!, lists))) {
      return perm.map((index, slot) => ({ good: shuffled[slot]!, buy: shuffled[slot] === null ? 0 : buys[index]! }));
    }
  }
  const items = bag.map(decodeSpecialty);
  const order = shuffleIds(items.map((_, index) => index), rng).sort((a, b) => {
    const legal = (good: number | null) => zones.filter((zone) => !overlapsStaple(good, zone, lists)).length;
    return legal(items[a]!) - legal(items[b]!);
  });
  const used = new Set<number>();
  const placed: (number | null)[] = Array.from({ length: items.length }, () => null);
  const placedBuy = Array.from({ length: items.length }, () => 0);
  for (const item of order) {
    const open = zones.map((_, index) => index).filter((index) => !used.has(index) && !overlapsStaple(items[item]!, zones[index]!, lists));
    const slot = (open.length ? open : zones.map((_, index) => index).filter((index) => !used.has(index)))[Math.floor(rng() * (open.length || zones.length - used.size))]!;
    placed[slot] = items[item]!;
    placedBuy[slot] = items[item] === null ? 0 : buys[item]!;
    used.add(slot);
  }
  return placed.map((good, index) => ({ good, buy: placedBuy[index]! }));
}

/** Goods missing from every staple list, and not already chosen as a specialty, take an empty port first. */
function forceMissingSpecialties(goods: (number | null)[], buys: number[], lists: readonly (readonly number[])[], rng: () => number) {
  const missing: number[] = [];
  for (let good = 0; good < TRADE_GOOD_NAMES.length; good++) {
    if (lists.some((zone) => zone.includes(good))) continue;
    if (goods.includes(good)) continue;
    missing.push(good);
  }
  if (!missing.length) return;
  const order = shuffleIds(goods.map((_, index) => index), rng);
  const copies = (good: number | null) => goods.filter((item) => item === good).length;
  const empty = order.filter((index) => goods[index] === null);
  const filled = order.filter((index) => goods[index] !== null).sort((a, b) => copies(goods[b]!) - copies(goods[a]!));
  const pool = [...empty, ...filled];
  missing.forEach((good, index) => {
    const port = pool[index];
    if (port === undefined) return;
    goods[port] = good;
    buys[port] = CANONICAL_BUY[good]!;
  });
}

function semiSpecialtyAllowed(good: number, zone: number, port: number): boolean {
  if (SEMI_SPEC_ALL[zone]!.includes(good)) return true;
  return SEMI_NAMED[zone]!.some((entry) => entry.good === good && entry.ports.includes(port));
}

function semiCanTake(good: number, zone: number, lists: readonly (readonly number[])[], counts: readonly number[], europe: readonly number[]): boolean {
  if (counts[good]! >= 5) return false;
  if ((zone === 0 || zone === 1) && europe[good]! >= 3) return false;
  return !lists[zone]!.includes(good);
}

/** Named goods take a 25% band each. The rest of the roll is an even draw from that zone’s All list. */
function semiSpecialtyFill(
  zones: readonly number[],
  lists: readonly (readonly number[])[],
  rng: () => number,
  mustAppear: boolean,
): { goods: (number | null)[]; buys: number[] } | null {
  for (let attempt = 0; attempt < 80; attempt++) {
    const counts = Array.from({ length: TRADE_GOOD_NAMES.length }, () => 0);
    const europe = Array.from({ length: TRADE_GOOD_NAMES.length }, () => 0);
    const goods: (number | null)[] = Array.from({ length: INN_PORT_COUNT }, () => null);
    const buys = Array.from({ length: INN_PORT_COUNT }, () => 0);
    const chosen = shuffleIds(Array.from({ length: INN_PORT_COUNT }, (_, index) => index), rng).slice(0, 36);
    let failed = false;
    for (const index of shuffleIds([...chosen], rng)) {
      const zone = zones[index]!;
      const named = SEMI_NAMED[zone]!.filter((entry) => entry.ports.includes(index));
      const roll = rng();
      let picked: number | null = null;
      for (let n = 0; n < named.length; n++) {
        if (roll < (n + 1) * 0.25) {
          const good = named[n]!.good;
          if (semiCanTake(good, zone, lists, counts, europe)) picked = good;
          break;
        }
      }
      if (picked === null) {
        const pool = SEMI_SPEC_ALL[zone]!.filter((good) => semiCanTake(good, zone, lists, counts, europe));
        if (!pool.length) {
          failed = true;
          break;
        }
        picked = pool[Math.floor(rng() * pool.length)]!;
      }
      goods[index] = picked;
      buys[index] = CANONICAL_BUY[picked]!;
      counts[picked]! += 1;
      if (zone === 0 || zone === 1) europe[picked]! += 1;
    }
    if (failed) continue;
    if (mustAppear && !repairSemiMissing(goods, buys, counts, europe, zones, lists, chosen, rng)) continue;
    return { goods, buys };
  }
  return null;
}

function repairSemiMissing(
  goods: (number | null)[],
  buys: number[],
  counts: number[],
  europe: number[],
  zones: readonly number[],
  lists: readonly (readonly number[])[],
  chosen: readonly number[],
  rng: () => number,
): boolean {
  const missing: number[] = [];
  for (let good = 0; good < TRADE_GOOD_NAMES.length; good++) {
    if (lists.some((zone) => zone.includes(good))) continue;
    if (goods.includes(good)) continue;
    missing.push(good);
  }
  const copies = (good: number | null) => goods.filter((item) => item === good).length;
  for (const good of shuffleIds(missing, rng)) {
    const ports = shuffleIds(
      chosen.filter((index) => {
        const zone = zones[index]!;
        const current = goods[index];
        if (current === null || !semiSpecialtyAllowed(good, zone, index) || lists[zone]!.includes(good)) return false;
        counts[current]! -= 1;
        const euro = zone === 0 || zone === 1;
        if (euro) europe[current]! -= 1;
        const ok = counts[good]! < 5 && (!euro || europe[good]! < 3);
        counts[current]! += 1;
        if (euro) europe[current]! += 1;
        return ok;
      }),
      rng,
    ).sort((a, b) => copies(goods[b]!) - copies(goods[a]!));
    const port = ports[0];
    if (port === undefined) return false;
    const zone = zones[port]!;
    const current = goods[port]!;
    counts[current]! -= 1;
    if (zone === 0 || zone === 1) europe[current]! -= 1;
    goods[port] = good;
    buys[port] = CANONICAL_BUY[good]!;
    counts[good]! += 1;
    if (zone === 0 || zone === 1) europe[good]! += 1;
  }
  return true;
}

/**
 * Separate stream from the other flags. Economy rolls come after the goods are placed,
 * and they are skipped when requirements are eliminated, so that checkbox does not move specialties.
 * The buy base travels with a shuffled specialty. Randomize All uses the cheapest existing base for that good.
 * Sell prices stay in the zone charts.
 */
export function rollTradeGoods(
  seed: string,
  mode: GoodsMode,
  eliminate: boolean,
  corrections: boolean,
  zoneRoll: readonly number[] | null,
  stapleLists: readonly (readonly number[])[] | null = null,
  mustAppear = false,
): PortGoods[] {
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0goods\0${mode}`));
  const lists = stapleLists ?? ZONE_STAPLES;
  const zones = Array.from({ length: INN_PORT_COUNT }, (_, index) => marketZone(index, zoneRoll, corrections));
  const goods: (number | null)[] = Array.from({ length: INN_PORT_COUNT }, () => null);
  const buys = Array.from({ length: INN_PORT_COUNT }, () => 0);

  if (mode === "none") {
    for (let index = 0; index < INN_PORT_COUNT; index++) {
      const good = VANILLA_SPECIALTY[index] ?? null;
      goods[index] = good;
      buys[index] = good === null ? 0 : VANILLA_SPECIALTY_BUY[index]!;
    }
  } else if (mode === "shuffle") {
    shuffleIds(Array.from({ length: INN_PORT_COUNT }, (_, index) => index), rng).forEach((from, index) => {
      goods[index] = VANILLA_SPECIALTY[from] ?? null;
      buys[index] = goods[index] === null ? 0 : VANILLA_SPECIALTY_BUY[from]!;
    });
  } else if (mode === "zones") {
    for (const group of GOODS_ZONE_GROUPS) {
      const ports = zones.map((zone, index) => (group.includes(zone) ? index : -1)).filter((index) => index >= 0);
      const placed = placeGroup(
        ports.map((index) => VANILLA_SPECIALTY[index] ?? NO_SPECIALTY),
        ports.map((index) => VANILLA_SPECIALTY_BUY[index]!),
        ports.map((index) => zones[index]!),
        rng,
        lists,
      );
      ports.forEach((index, slot) => {
        goods[index] = placed[slot]!.good;
        buys[index] = placed[slot]!.buy;
      });
    }
  } else if (mode === "semi") {
    const placed = semiSpecialtyFill(zones, lists, rng, mustAppear);
    if (placed) {
      placed.goods.forEach((good, index) => {
        goods[index] = good;
        buys[index] = placed.buys[index]!;
      });
    }
  } else {
    const counts = Array.from({ length: TRADE_GOOD_NAMES.length }, () => 0);
    const chosen = shuffleIds(Array.from({ length: INN_PORT_COUNT }, (_, index) => index), rng).slice(0, 36);
    const forced = new Set<number>();
    if (mustAppear) {
      const missing: number[] = [];
      for (let good = 0; good < TRADE_GOOD_NAMES.length; good++) {
        if (!lists.some((zone) => zone.includes(good))) missing.push(good);
      }
      missing.forEach((good, slot) => {
        const index = chosen[slot];
        if (index === undefined) return;
        goods[index] = good;
        buys[index] = CANONICAL_BUY[good]!;
        counts[good] = (counts[good] ?? 0) + 1;
        forced.add(index);
      });
    }
    for (const index of chosen) {
      if (forced.has(index)) continue;
      const zone = zones[index]!;
      let picked: number | null = null;
      for (let attempt = 0; attempt < 1000 && picked === null; attempt++) {
        const good = Math.floor(rng() * TRADE_GOOD_NAMES.length);
        if (counts[good]! >= 5 || lists[zone]!.includes(good)) continue;
        picked = good;
      }
      if (picked === null) {
        picked = counts.findIndex((count, good) => count < 5 && !lists[zone]!.includes(good));
      }
      counts[picked]! += 1;
      goods[index] = picked;
      buys[index] = CANONICAL_BUY[picked]!;
    }
  }

  if (mustAppear && mode !== "none" && mode !== "random" && mode !== "semi") forceMissingSpecialties(goods, buys, lists, rng);

  const sharedEconomy = new Map<string, number>();
  const specialtyEconomy = goods.map((good, index) => {
    if (eliminate || good === null) return 0;
    if (mode === "none") return VANILLA_SPECIALTY_ECONOMY[index]!;
    const key = `${zones[index]}:${good}`;
    const existing = sharedEconomy.get(key);
    if (existing !== undefined) return existing;
    const vanillaGood = VANILLA_SPECIALTY[index] ?? null;
    const matches = good === vanillaGood && zones[index] === VANILLA_MARKET_ZONE[index];
    const value = matches ? VANILLA_SPECIALTY_ECONOMY[index]! & 7 : Math.floor(rng() * 8);
    sharedEconomy.set(key, value);
    return value;
  });

  return goods.map((good, index) => ({
    index,
    name: PORT_NAMES[index] ?? "Unknown",
    zone: zones[index]!,
    good,
    economy: specialtyEconomy[index]!,
    buy: good === null ? 0 : buys[index]!,
    staple: overlapsStaple(good, zones[index]!, lists),
  }));
}

/** Economy bytes only, on the vanilla staple chart. Good ids and prices stay put. */
export function clearStapleEconomyHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  const hunks: { offset: number; bytes: number[] }[] = [];
  VANILLA_STAPLE_SLOTS.forEach((slots, zone) => {
    slots.forEach(([, economy], index) => {
      if (economy === 0) return;
      hunks.push({ offset: zoneChartOffset(zone, headered) + index, bytes: [0] });
    });
  });
  return hunks;
}

/** Economy byte only, and only where a specialty’s requirement was not already 0. Good ids and buy bases stay vanilla. */
export function clearSpecialtyEconomyHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  const hunks: { offset: number; bytes: number[] }[] = [];
  for (let index = 0; index < VANILLA_SPECIALTY.length; index++) {
    if (VANILLA_SPECIALTY[index] == null || VANILLA_SPECIALTY_ECONOMY[index] === 0) continue;
    hunks.push({ offset: tradeZoneOffset(index, headered) + 2, bytes: [0] });
  }
  return hunks;
}

/**
 * Figureheads are an economy gate, not an industry gate. The shop menu shows
 * economy / 170 + 1 names, so 850 is Swan through Neptune and anything under
 * that drops the later ones. Venus is a separate offer, only once economy is
 * past 850, and still only on its old 1-in-100 roll. Prices are 1000 shifted
 * by the choice and stay put.
 *
 * Headered 0x4B160 is the divide-and-add. Six is the whole menu. Headered
 * 0x4B0E8 is the Venus compare, 850. Minus one passes for every economy.
 */
export function clearFigureheadGateHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  const hunks = [
    { offset: 0x4b160, bytes: [0x46, 0x70, 0x70, 0x70, 0x70] },
    { offset: 0x4b0e8, bytes: [0xff, 0xff] },
  ];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

/**
 * Ships are an industry gate. Below 100 the yard says it builds nothing and
 * turns you away. Past that, a new hull is (industry − 100) / 160 and a used
 * hull is (industry − 100) / 180. Four is the Galleon, the last one you can
 * order. Five is the Heavy Galleon, the last one you can buy. Prices stay.
 *
 * Headered 0x4BA14 is the 100 on the door. 0x4CC1C is the build divide.
 * 0x4D7D0 is the buy divide. Opcode 0x70 is a no-op.
 */
export function clearIndustryGateHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  const hunks = [
    { offset: 0x4ba14, bytes: [0x00] },
    { offset: 0x4cc1c, bytes: [0x44, 0x70, 0x70, 0x70, 0x70, 0x70] },
    { offset: 0x4d7d0, bytes: [0x45, 0x70, 0x70, 0x70, 0x70, 0x70] },
  ];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

/**
 * NPC market jobs add 3 to the specialty buy base, then store it back under the 600 cap.
 * Headered 0x28427 is that add. Opcode 0x70 adds 0, so the base is written unchanged.
 */
export function specialtyPriceLockHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  const hunks = [{ offset: 0x28427, bytes: [0x70] }];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

/**
 * New-game clock in the initial fleet image. Headered 0x10339.
 * Day is stored one behind the number on screen, month is 0 for January,
 * and the year byte is years after 1500. Vanilla Feb 21, 1502 is 14 01 02.
 * January 1 is 00 00, and the year byte stays 02.
 */
const EARLIER_START_FILE = 0x10339;

export function earlierStartHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  const hunks = [{ offset: EARLIER_START_FILE, bytes: [0x00, 0x00] }];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

/** Market bytes 1–2, then the specialty buy base (the last word of the 14-byte port record). */
export function tradeGoodHunks(roll: PortGoods[], headered: boolean, nerfGold = false): { offset: number; bytes: number[] }[] {
  return roll.flatMap((port) => {
    const buy = appliedSpecialtyBuy(port.buy, port.good, nerfGold);
    return [
      {
        offset: tradeZoneOffset(port.index, headered) + 1,
        bytes: [port.good === null ? NO_SPECIALTY : port.good, port.economy & 7],
      },
      {
        offset: portDevOffset(port.index, headered) + 12,
        bytes: [buy & 0xff, (buy >> 8) & 0xff],
      },
    ];
  });
}

/** Gold is good id 10. Half of an odd price drops the remainder. */
const GOLD_GOOD = 10;

/** What each zone pays for gold. Every zone has one, whether or not it stocks gold. */
const GOLD_SELL = [1000, 1000, 400, 300, 250, 890, 900, 1050] as const;

/** Staple buy for gold. Null where that zone does not sell it. West Africa 750, Americas 400. */
const GOLD_STAPLE_BUY: readonly (number | null)[] = [null, null, 750, null, 400, null, null, null];

/** Index of gold inside that zone’s 9 buy slots. */
const GOLD_BUY_SLOT: readonly (number | null)[] = [null, null, 0, null, 0, null, null, null];

/** Zone price chart. 9 economy bytes, 9 good ids, 9 buy words, 26 pay words. Not the port market record. */
const ZONE_CHART_BASE_HEADERED = 0x1229a;
const ZONE_CHART_STRIDE = 0x58;
const ZONE_CHART_BUY = 18;
const ZONE_CHART_PAY = 36;

export type GoldZonePrice = {
  zone: string;
  buy: number | null;
  sell: number;
};

export type GoldSpecialtyPrice = {
  index: number;
  name: string;
  buy: number;
};

export function goldZonePrices(): GoldZonePrice[] {
  return TRADE_ZONES.map((zone, index) => ({
    zone,
    buy: GOLD_STAPLE_BUY[index] ?? null,
    sell: GOLD_SELL[index]!,
  }));
}

/** Vanilla gold specialties, or wherever gold landed once trade goods are rolled. The buy is the base before the cut. */
export function goldSpecialtyPrices(
  roll: readonly { index: number; name: string; good: number | null; buy: number }[] | null,
): GoldSpecialtyPrice[] {
  if (roll) {
    return roll
      .filter((port) => port.good === GOLD_GOOD)
      .map((port) => ({ index: port.index, name: port.name, buy: port.buy }));
  }
  return VANILLA_SPECIALTY.flatMap((good, index) =>
    good === GOLD_GOOD ? [{ index, name: PORT_NAMES[index] ?? "Unknown", buy: VANILLA_SPECIALTY_BUY[index]! }] : [],
  );
}

export function appliedSpecialtyBuy(buy: number, good: number | null, nerfGold: boolean): number {
  return nerfGold && good === GOLD_GOOD ? Math.floor(buy / 2) : buy;
}

export function zoneSell(zone: number, good: number): number {
  return ZONE_PAY[zone]![good]!;
}

export function appliedZoneSell(sell: number, good: number, nerfGold: boolean): number {
  return nerfGold && good === GOLD_GOOD ? Math.floor(sell / 2) : sell;
}

/** Chart buy after Nerf gold. A halved gold price is kept above what that zone pays. Pass the preset sell when this buy came from the sheet. */
export function appliedStapleBuy(buy: number, good: number, zone: number, nerfGold: boolean, pay?: number): number {
  if (!(nerfGold && good === GOLD_GOOD)) return buy;
  let next = Math.floor(buy / 2);
  const base = pay ?? ZONE_PAY[zone]![good]!;
  const halvedPay = Math.floor(base / 2);
  if (halvedPay > 0 && next <= halvedPay) next = halvedPay + 1;
  return next;
}

function zoneChartOffset(zone: number, headered: boolean): number {
  const base = headered ? ZONE_CHART_BASE_HEADERED : ZONE_CHART_BASE_HEADERED - HEADER_SIZE;
  return base + zone * ZONE_CHART_STRIDE;
}

/** Nine economy bytes, nine good ids, nine buy words. Empty slots stay 0 / 0xFF / 255. Pay words stay put. */
export function stapleHunks(roll: readonly ZoneStaples[], headered: boolean, nerfGold: boolean): { offset: number; bytes: number[] }[] {
  return roll.map((zone) => {
    const economy = Array.from({ length: 9 }, () => 0);
    const ids = Array.from({ length: 9 }, () => 0xff);
    const buys = Array.from({ length: 9 }, () => 0x00ff);
    zone.slots.forEach((slot, index) => {
      economy[index] = slot.economy & 7;
      ids[index] = slot.good;
      buys[index] = appliedStapleBuy(slot.buy, slot.good, zone.index, nerfGold, slot.presetSell);
    });
    const bytes = [...economy, ...ids];
    for (const buy of buys) bytes.push(buy & 0xff, (buy >> 8) & 0xff);
    return { offset: zoneChartOffset(zone.index, headered), bytes };
  });
}

/**
 * North Europe Carpet sells for 177 when any port there stocks it as a specialty.
 * A staple that already writes that pay word uses the same sheet sell, so this stays quiet.
 */
const CARPET_GOOD = TRADE_GOOD_NAMES.indexOf("Carpet");
const NORTH_EUROPE = TRADE_ZONES.indexOf("North Europe");
const NORTH_EUROPE_CARPET_SELL = 177;

export function northEuropeCarpetSellHunks(
  staples: readonly ZoneStaples[],
  specialties: readonly PortGoods[],
  headered: boolean,
): { offset: number; bytes: number[] }[] {
  const stocked = specialties.some((port) => port.zone === NORTH_EUROPE && port.good === CARPET_GOOD);
  if (!stocked) return [];
  const covered = staples.some(
    (zone) => zone.index === NORTH_EUROPE && zone.slots.some((slot) => slot.good === CARPET_GOOD && slot.presetSell !== undefined),
  );
  if (covered) return [];
  return [{
    offset: zoneChartOffset(NORTH_EUROPE, headered) + ZONE_CHART_PAY + CARPET_GOOD * 2,
    bytes: [NORTH_EUROPE_CARPET_SELL & 0xff, (NORTH_EUROPE_CARPET_SELL >> 8) & 0xff],
  }];
}

/** Sell words for staples that were not already in the zone. */
export function presetSellHunks(roll: readonly ZoneStaples[], headered: boolean, nerfGold: boolean): { offset: number; bytes: number[] }[] {
  const hunks: { offset: number; bytes: number[] }[] = [];
  for (const zone of roll) {
    for (const slot of zone.slots) {
      if (slot.presetSell === undefined) continue;
      const sell = nerfGold && slot.good === GOLD_GOOD ? Math.floor(slot.presetSell / 2) : slot.presetSell;
      hunks.push({
        offset: zoneChartOffset(zone.index, headered) + ZONE_CHART_PAY + slot.good * 2,
        bytes: [sell & 0xff, (sell >> 8) & 0xff],
      });
    }
  }
  return hunks;
}

/** Buy bases for specialties whose price the preset changed. Leaves every other port byte alone. */
export function presetSpecialtyBuyHunks(roll: readonly PortGoods[], headered: boolean, nerfGold: boolean): { offset: number; bytes: number[] }[] {
  const hunks: { offset: number; bytes: number[] }[] = [];
  for (const port of roll) {
    if (port.good === null) continue;
    const vanillaGood = VANILLA_SPECIALTY[port.index] ?? null;
    const vanillaBuy = vanillaGood === null ? 0 : VANILLA_SPECIALTY_BUY[port.index]!;
    if (port.good === vanillaGood && port.buy === vanillaBuy) continue;
    const buy = appliedSpecialtyBuy(port.buy, port.good, nerfGold);
    hunks.push({
      offset: portDevOffset(port.index, headered) + 12,
      bytes: [buy & 0xff, (buy >> 8) & 0xff],
    });
  }
  return hunks;
}

/** Zones whose gold sell the preset already writes, and ports whose gold specialty buy it already writes. */
export function presetGoldSkips(
  staples: readonly ZoneStaples[],
  specialties: readonly PortGoods[] | null,
): { payZones: Set<number>; specialtyPorts: Set<number> } {
  const payZones = new Set<number>();
  for (const zone of staples) {
    for (const slot of zone.slots) {
      if (slot.good === GOLD_GOOD && slot.presetSell !== undefined) payZones.add(zone.index);
    }
  }
  const specialtyPorts = new Set<number>();
  if (specialties) {
    for (const port of specialties) {
      if (port.good !== GOLD_GOOD) continue;
      const vanillaGood = VANILLA_SPECIALTY[port.index] ?? null;
      const vanillaBuy = vanillaGood === null ? 0 : VANILLA_SPECIALTY_BUY[port.index]!;
      if (port.good !== vanillaGood || port.buy !== vanillaBuy) specialtyPorts.add(port.index);
    }
  }
  return { payZones, specialtyPorts };
}

/**
 * Halves gold’s pay word in all eight zone charts, the staple buy where a zone stocks it,
 * and, when specialties is set, the vanilla specialty bases. Skip a region when another
 * flag already writes those bytes.
 */
export function nerfGoldHunks(
  headered: boolean,
  specialties: boolean,
  stapleBuys = true,
  skip: { payZones?: ReadonlySet<number>; specialtyPorts?: ReadonlySet<number> } = {},
): { offset: number; bytes: number[] }[] {
  const hunks: { offset: number; bytes: number[] }[] = [];
  for (let zone = 0; zone < TRADE_ZONES.length; zone++) {
    const rec = zoneChartOffset(zone, headered);
    if (!skip.payZones?.has(zone)) {
      const sell = Math.floor(GOLD_SELL[zone]! / 2);
      hunks.push({
        offset: rec + ZONE_CHART_PAY + GOLD_GOOD * 2,
        bytes: [sell & 0xff, (sell >> 8) & 0xff],
      });
    }
    const buy = GOLD_STAPLE_BUY[zone];
    const slot = GOLD_BUY_SLOT[zone];
    if (stapleBuys && buy !== null && slot !== null) {
      const next = Math.floor(buy / 2);
      hunks.push({
        offset: rec + ZONE_CHART_BUY + slot * 2,
        bytes: [next & 0xff, (next >> 8) & 0xff],
      });
    }
  }
  if (specialties) {
    for (const port of goldSpecialtyPrices(null)) {
      if (skip.specialtyPorts?.has(port.index)) continue;
      const next = Math.floor(port.buy / 2);
      hunks.push({
        offset: portDevOffset(port.index, headered) + 12,
        bytes: [next & 0xff, (next >> 8) & 0xff],
      });
    }
  }
  return hunks;
}

export function matePortOffset(mateIndex: number, headered: boolean): number {
  const base = headered ? MATE_PORT_BASE_HEADERED : MATE_PORT_BASE_HEADERED - HEADER_SIZE;
  return base + mateIndex * MATE_PORT_STRIDE;
}

export type MatePort = {
  index: number;
  name: string;
  port: number;
  portName: string;
  zone: string;
  stays: boolean;
};

/** Separate stream from portraits and stats. Ports are unique. At least four mates who never move start in open Europe. */
export function rollMatePorts(seed: string): MatePort[] {
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0ports`));
  const mates = MATE_SLOTS.slice(1);
  const deck = Array.from({ length: INN_PORT_COUNT }, (_, index) => index);
  let chosen: number[] | null = null;
  for (let attempt = 0; attempt < 500; attempt++) {
    const pick = shuffleIds(deck, rng).slice(0, mates.length);
    let open = 0;
    for (let i = 0; i < mates.length; i++) {
      if (STATIONARY_MATES.has(mates[i]!.name) && countsAsEurope(pick[i]!)) open++;
    }
    if (open >= 4) {
      chosen = pick;
      break;
    }
  }
  if (!chosen) throw new Error("Could not place four stationary mates in open European ports.");
  return mates.map((slot, position) => {
    const port = chosen![position]!;
    return {
      index: position + 1,
      name: slot.name,
      port,
      portName: PORT_NAMES[port] ?? "Unknown",
      zone: PORT_ZONES[port] ?? "Supply",
      stays: STATIONARY_MATES.has(slot.name),
    };
  });
}

/** Port 0 is Lisbon, and it stays the main character's capital when that city is moved. */
export function capitalMatePorts(): MatePort[] {
  return MATE_SLOTS.slice(1).map((slot, position) => ({
    index: position + 1,
    name: slot.name,
    port: 0,
    portName: PORT_NAMES[0]!,
    zone: PORT_ZONES[0] ?? "Mediterranean",
    stays: STATIONARY_MATES.has(slot.name),
  }));
}

export function matePortHunks(seed: string, headered: boolean, inCapital = false): { offset: number; bytes: number[] }[] {
  const mates = inCapital ? capitalMatePorts() : rollMatePorts(seed);
  return mates.map((mate) => ({
    offset: matePortOffset(mate.index, headered),
    bytes: [mate.port & 0xff, (mate.port >> 8) & 0xff],
  }));
}

const MATE_INDEX_BY_ID = new Map<number, number>(MATE_SLOTS.map((slot, index) => [slot.id, index]));

function nameFields(slotId: number, toId: number, options: ShuffleOptions): Pick<Assignment, "givenName" | "nameOffset"> {
  const mateIndex = MATE_INDEX_BY_ID.get(slotId);
  if (options.matePool === null || mateIndex === undefined || mateIndex === 0) {
    return { givenName: null, nameOffset: null };
  }
  return {
    givenName: portraitGivenName(toId),
    nameOffset: nameOffset(mateIndex, options.headered),
  };
}

function applyHeroPortrait(chosen: number[], heroPortrait: ShuffleOptions["heroPortrait"]): number[] {
  const forced = heroPortrait === "random" ? null : heroPortrait === "vanilla" ? 0x00 : heroPortrait;
  if (forced === null || chosen[0] === forced) return chosen;
  const next = chosen.slice();
  const rolledForHero = next[0]!;
  const owner = next.findIndex((id, index) => index > 0 && id === forced);
  next[0] = forced;
  if (owner > 0) next[owner] = rolledForHero;
  return next;
}

const PRINCESS_ID = 0x0c;

function poolIds(pool: MatePool): number[] {
  if (pool === "males") return PORTRAITS.filter((portrait) => portrait.sex === "m").map((portrait) => portrait.id);
  if (pool === "females") {
    return PORTRAITS.filter((portrait) => portrait.group === "Princess & waitresses" && portrait.id !== PRINCESS_ID).map(
      (portrait) => portrait.id,
    );
  }
  return PORTRAITS.map((portrait) => portrait.id);
}

export function assignPortraits(options: ShuffleOptions): Assignment[] {
  const rng = mulberry32(hashSeed(options.seed.trim() || "lisbon"));
  const mateCount = MATE_SLOTS.length - 1;
  let dealt: number[];

  if (options.matePool === null) {
    dealt = applyHeroPortrait(
      MATE_SLOTS.map((slot) => slot.id),
      options.heroPortrait,
    );
  } else if (options.matePool === "females") {
    const waitresses = poolIds("females");
    if (waitresses.length !== mateCount) throw new Error(`Expected ${mateCount} waitresses and found ${waitresses.length}.`);
    const faces = shuffleIds(waitresses, rng);
    const forced = options.heroPortrait === "random" ? null : options.heroPortrait === "vanilla" ? 0x00 : options.heroPortrait;
    const hero = forced === null ? faces[Math.floor(rng() * faces.length)]! : forced;
    dealt = [hero, ...faces];
  } else {
    const ids = poolIds(options.matePool);
    if (ids.length < MATE_SLOTS.length) throw new Error("Not enough portraits for the twenty mates.");
    dealt = applyHeroPortrait(shuffleIds(ids, rng).slice(0, MATE_SLOTS.length), options.heroPortrait);
  }

  return MATE_SLOTS.map((slot, index) => ({
    name: slot.name,
    fromId: slot.id,
    toId: dealt[index]!,
    offsets: [slotOffset(index, options.headered)],
    ...nameFields(slot.id, dealt[index]!, options),
  }));
}

export function buildIps(assignments: Assignment[], extra: { offset: number; bytes: number[] }[] = []): Uint8Array {
  const hunks: { offset: number; bytes: number[] }[] = [...extra];
  for (const assignment of assignments) {
    if (assignment.fromId !== assignment.toId) {
      for (const offset of assignment.offsets) hunks.push({ offset, bytes: [assignment.toId & 0xff] });
    }
    if (
      assignment.nameOffset !== null &&
      assignment.givenName !== null &&
      assignment.givenName !== portraitGivenName(assignment.fromId)
    ) {
      hunks.push({ offset: assignment.nameOffset, bytes: encodeName(assignment.givenName) });
    }
  }
  hunks.sort((a, b) => a.offset - b.offset);
  for (let i = 1; i < hunks.length; i++) {
    const prev = hunks[i - 1]!;
    const curr = hunks[i]!;
    if (prev.offset + prev.bytes.length > curr.offset) {
      throw new Error(`Overlapping patch records at ${prev.offset} and ${curr.offset}`);
    }
  }

  const bytes: number[] = [];
  for (const ch of "PATCH") bytes.push(ch.charCodeAt(0));
  for (const hunk of hunks) {
    if (hunk.offset < 0 || hunk.offset > 0xfffffe || hunk.bytes.length < 1 || hunk.bytes.length > 0xffff) {
      throw new Error(`Offset out of range: ${hunk.offset}`);
    }
    bytes.push((hunk.offset >> 16) & 0xff, (hunk.offset >> 8) & 0xff, hunk.offset & 0xff);
    bytes.push((hunk.bytes.length >> 8) & 0xff, hunk.bytes.length & 0xff);
    bytes.push(...hunk.bytes);
  }
  for (const ch of "EOF") bytes.push(ch.charCodeAt(0));
  return Uint8Array.from(bytes);
}

export type RomCheck = {
  headered: boolean | null;
  titleOk: boolean;
  portraitsOk: boolean;
  detail: string;
};

const TITLE = "UNCHARTED WATERS";

function readNameField(data: Uint8Array, offset: number): string {
  let text = "";
  for (let i = 0; i < NAME_FIELD && offset + i < data.length; i++) {
    const byte = data[offset + i] ?? 0;
    if (byte === 0) break;
    text += String.fromCharCode(byte);
  }
  return text;
}

function namesLookVanilla(data: Uint8Array, headered: boolean): boolean {
  return readNameField(data, nameOffset(0, headered)) === "Leon Franco" && readNameField(data, nameOffset(1, headered)) === "Fernando";
}

function readTitle(data: Uint8Array, offset: number): string {
  if (offset + TITLE.length > data.length) return "";
  let text = "";
  for (let i = 0; i < 21; i++) text += String.fromCharCode(data[offset + i] ?? 0);
  return text;
}

export function inspectRom(data: Uint8Array): RomCheck {
  const titleHeadered = readTitle(data, 0x81c0);
  const titleHeaderless = readTitle(data, 0x7fc0);
  const headered = titleHeadered.startsWith(TITLE)
    ? true
    : titleHeaderless.startsWith(TITLE)
      ? false
      : null;

  if (headered === null) {
    return {
      headered: null,
      titleOk: false,
      portraitsOk: false,
      detail: "This file does not look like the US Super Nintendo ROM (internal title missing).",
    };
  }

  const mismatches: string[] = [];
  MATE_SLOTS.forEach((slot, index) => {
    const offset = slotOffset(index, headered);
    const value = data[offset];
    if (value !== slot.id) mismatches.push(slot.name);
  });
  const rosterMismatches: string[] = [];
  PORTRAITS.forEach((portrait) => {
    const offset = rosterOffset(portrait.id, headered);
    if (data[offset] !== portrait.id || data[offset + 1] !== 0) rosterMismatches.push(portrait.name);
  });

  if (mismatches.length) {
    const nameNote = namesLookVanilla(data, headered) ? "" : " The party name list already differs.";
    return {
      headered,
      titleOk: true,
      portraitsOk: false,
      detail: `Title matches, but ${mismatches.length} mate portrait byte${mismatches.length === 1 ? "" : "s"} already differ. The patch still overwrites those bytes.${nameNote}`,
    };
  }

  const nameNote = namesLookVanilla(data, headered) ? " Party names are the original ones." : " The party name list already differs; renaming still overwrites the twenty mates.";
  const fernandoBattle = data[slotOffset(1, headered) - 2];
  const marcoBattle = data[slotOffset(20, headered) - 2];
  const marcoAge = data[ageOffset(20, headered)];
  const statNote = fernandoBattle === 6 && marcoBattle === 1 && marcoAge === 14
    ? " Mate levels look like the originals."
    : " Mate levels already differ; the level option still overwrites sailing and battle.";
  const portsVanilla = MATE_SLOTS.slice(1).every((_, index) => {
    const offset = matePortOffset(index + 1, headered);
    const port = (data[offset] ?? 0) | ((data[offset + 1] ?? 0) << 8);
    const vanilla = [0, 1, 20, 6, 26, 2, 3, 30, 2, 1, 6, 31, 12, 4, 19, 36, 8, 45, 3, 0][index];
    return port === vanilla;
  });
  const portNote = portsVanilla ? " Starting ports look original." : " Starting ports already differ; the port option still overwrites the twenty mates.";
  const mapNote = rosterMismatches.length
    ? " The graphics-id table already differs. This patch does not write it. If a coastline is missing, patch a clean ROM."
    : "";
  return {
    headered,
    titleOk: true,
    portraitsOk: true,
    detail: headered
      ? `Matches the US ROM with the 512-byte header. Mate portraits are untouched.${nameNote}${statNote}${portNote}${mapNote}`
      : `Matches the US ROM with no copier header. Offsets were shifted back by 512 bytes.${nameNote}${statNote}${portNote}${mapNote}`,
  };
}

/**
 * Swan through Dragon take Neptune’s disaster protection. The id byte is left
 * alone, so the name and the resale price stay. No bow stays 0. Venus stays 7.
 *
 * Two script reads do the work. Each ship is hit when rng % (id + 1) == 0
 * (Neptune is 6, so 1 in 7). The fleet total of those ids is what makes a
 * disaster come up less often. Ids 1–5 are read as 6 at both places.
 *
 * The replacement code sits in two shortened lines, after each line’s NUL,
 * which is also the lookup for “no figurehead.”
 */
export function neptuneFigureheadHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  const root = hostedCave(
    "Some left?",
    0x9473,
    30,
    [0xcd, 0x0b],
    0x7e6e,
  );
  const sea = hostedCave(
    "Ships vanish around here.",
    0xb3c3,
    45,
    [0xd0, 0xb3],
    0xa888,
  );
  const hunks = [
    { offset: 0xe06b, bytes: [0xd6, root.codePc & 0xff, (root.codePc >> 8) & 0xff] },
    { offset: 0xf673, bytes: root.bytes },
    { offset: 0x314bf, bytes: [0xd6, sea.codePc & 0xff, (sea.codePc >> 8) & 0xff] },
    { offset: 0x31ffd, bytes: sea.bytes },
  ];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

/**
 * King quests for a race. The mission for each rank is chosen while the patch
 * is built. Rank 7 (25,600, the quest after Count) is the first gate that can
 * be Save the Princess, so that rank and the two after it are always the
 * princess. Goods and letters are taken from the same tables the court uses. A
 * fleet mission and the princess rescue still use the game's own search, which
 * does not roll dice. A treasure hunt is the same kind of mission every time,
 * but the game still picks the site.
 *
 * The morning roll that decides whether the court even looks at your fame is
 * kingSummonHunks, not this patch.
 *
 * Nothing here is written over the figurehead lines.
 */
const KING_GOOD_VARIANTS = [0x17, 0x12, 0x09, 0x0d, 0x0e, 0x0c, 0x03, 0x00, 0x01, 0x02, 0x04, 0x11] as const;

const KING_LEGAL_TYPES: readonly (readonly number[])[] = [
  [0],
  [0, 1],
  [0, 1],
  [1, 2],
  [1, 2],
  [2, 3],
  [2, 3],
  [4],
  [4],
  [4],
];

export const KING_RANK_LABELS = [
  { title: "Page", fame: "400" },
  { title: "Squire", fame: "1,600" },
  { title: "Knight", fame: "3,600" },
  { title: "Baronet", fame: "6,400" },
  { title: "Baron", fame: "10,000" },
  { title: "Viscount", fame: "14,400" },
  { title: "Count", fame: "19,600" },
  { title: "Marquis", fame: "25,600" },
  { title: "Duke", fame: "32,400" },
  { title: "Final", fame: "40,000" },
] as const;

export type KingQuestRoll = { types: number[]; params: number[] };

export function rollKingQuests(seed: string): KingQuestRoll {
  const rng = mulberry32(hashSeed(`${(seed.trim() || "lisbon")}\0king`));
  const types = KING_LEGAL_TYPES.map((options) => options[Math.floor(rng() * options.length)]!);
  const params = types.map((type, rank) => {
    if (type === 0) {
      const swing = Math.floor(rng() * 3);
      return KING_GOOD_VARIANTS[rank + swing]!;
    }
    if (type === 1) return 1 + Math.floor(rng() * 2);
    return Math.floor(rng() * 4);
  });
  return { types, params };
}

/**
 * Fame gate where Save the Princess starts. Plain Q is Baron, the old Short Game.
 * A lowercase letter after Q picks another gate. Index 0 is 400 fame.
 */
export const FINAL_QUEST_RANKS = [
  { id: "page", index: 0, label: "Page (400 Fame)" },
  { id: "squire", index: 1, label: "Squire (1600 Fame)" },
  { id: "knight", index: 2, label: "Knight (3600 Fame)" },
  { id: "baronet", index: 3, label: "Baronet (6400 Fame)" },
  { id: "baron", index: 4, label: "Baron (10000 Fame)" },
  { id: "viscount", index: 5, label: "Viscount (14400 Fame)" },
  { id: "count", index: 6, label: "Count (19600 Fame)" },
  { id: "marquis", index: 7, label: "Marquis (25600 Fame)" },
  { id: "duke", index: 8, label: "Duke (32400 Fame)" },
  { id: "final", index: 9, label: "Final (40000 Fame)" },
] as const;

export type FinalQuestRank = (typeof FINAL_QUEST_RANKS)[number]["id"];

const FINAL_QUEST_FLAG: Record<string, FinalQuestRank> = {
  p: "page",
  s: "squire",
  k: "knight",
  e: "baronet",
  v: "viscount",
  c: "count",
  m: "marquis",
  d: "duke",
  f: "final",
};

/**
 * Preset quest types. princessFrom forces Save the Princess from that gate up.
 * Ranks the preset would have made princess below the new gate become a fleet
 * or a treasure, so the rescue does not start early.
 */
export function resolveKingQuests(seed: string, princessFrom: number | null): KingQuestRoll {
  const rolled = rollKingQuests(seed);
  if (princessFrom === null) return rolled;
  return {
    types: rolled.types.map((type, rank) => {
      if (rank >= princessFrom) return 4;
      if (type !== 4) return type;
      return 2 + ((rolled.params[rank] ?? 0) & 1);
    }),
    params: rolled.params,
  };
}

export function kingQuestLabel(type: number, param: number): string {
  if (type === 0) return `Bring ${TRADE_GOOD_NAMES[param] ?? "goods"}`;
  if (type === 1) return param === 1 ? "Deliver a letter (1)" : "Deliver a letter (2)";
  if (type === 2) return "Defeat a fleet";
  if (type === 3) return "Find a treasure";
  if (type === 4) return "Save the princess";
  return `Quest ${type}`;
}

const KING_TYPE0_FILE = 0x26b97;
const KING_TYPE0_PC = 0x983f;
const KING_PARAM_PC = KING_TYPE0_PC + 20;
const KING_TAIL_PC = KING_TYPE0_PC + 15;
const KING_SELECTOR_FILE = 0x27051;
const KING_SELECTOR_PC = 0x9cf9;

function kingLo(n: number): number[] {
  return [n & 0xff, (n >> 8) & 0xff];
}

function kingTypeBody(type: number): number[] {
  return [0x40 + type, 0xa9, 0x56, 0xef, 0xa5, 0x76, 0xee, 0x8c, ...kingLo(KING_PARAM_PC), 0xbb, 0xd3, 0xa9, 0x57, 0xef, 0x41, 0xa9, 0x61, 0xef, 0xcf];
}

export function kingQuestHunks(
  seed: string,
  headered: boolean,
  princessFrom: number | null = null,
): { offset: number; bytes: number[] }[] {
  const rolled = resolveKingQuests(seed, princessFrom);
  const types = rolled.types;
  const params = rolled.params;
  const type0 = [...kingTypeBody(0).slice(0, 15), 0x41, 0xa9, 0x61, 0xef, 0xcf, ...params];
  if (type0.length !== 30) throw new Error(`Type 0 quest stub is ${type0.length} bytes.`);
  const type1 = [0x41, 0xa9, 0x56, 0xef, 0xa5, 0x76, 0xee, 0x8c, ...kingLo(KING_PARAM_PC), 0xbb, 0xd3, 0xa9, 0x57, 0xef, 0xd6, ...kingLo(KING_TAIL_PC)];
  if (type1.length > 24) throw new Error(`Type 1 quest stub is ${type1.length} bytes.`);
  const selector = [0xa5, 0x76, 0xee, 0x8c, ...kingLo(KING_SELECTOR_PC + 12), 0xbb, 0xd3, 0x2a, 0xd6, 0x1c, 0x9d, ...types];
  if (selector.length !== 22) throw new Error(`Quest selector is ${selector.length} bytes.`);
  const hunks = [
    { offset: KING_TYPE0_FILE, bytes: type0 },
    { offset: 0x26bba, bytes: type1 },
    { offset: KING_SELECTOR_FILE, bytes: selector },
    // Below the fame gate, do not take the 50% random summons.
    { offset: 0x270fb, bytes: [0xd8, 0xcd, 0x9d] },
    // A goods, letter, or princess mission already on the books is not re-rolled.
    { offset: 0x26fe3, bytes: [0xd8, 0x2a, 0x9d] },
  ];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

/**
 * Each morning the day-tick rolls 1 in 20, and only a zero loads the court,
 * which is what looks at your fame. These three NOPs skip that roll, so the
 * court checks fame every morning and offers the mission the day after the
 * gate is crossed.
 */
const KING_SUMMON_FILE = 0xe234;

export function kingSummonHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  const hunks = [{ offset: KING_SUMMON_FILE, bytes: [0x70, 0x70, 0x70] }];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

/**
 * Vanilla stores the rolled quest type, then forces type 4 (Save the Princess)
 * only when the rank index equals 9. That index is the 40,000 fame gate.
 * The gate fame is (index + 1)^2 * 400, so index 4 is the 10,000 fame Baron quest.
 * Opcode $5N compares the rank to N. The next byte $C0 is equality and $C9 is
 * greater-or-equal, so $54 $C9 is "index >= 4" and $50 $C9 is every quest.
 *
 * Fixed King Quests jumps over this compare and uses its own type table, so
 * that path forces the same ranks in kingQuestHunks instead.
 * Headered file 0x2706D.
 */
const KING_RANK_COMPARE_FILE = 0x2706d;

export function finalQuestHunks(rank: number, headered: boolean): { offset: number; bytes: number[] }[] {
  if (rank < 0 || rank > 9) throw new Error(`Final quest rank ${rank} is outside 0..9.`);
  const hunks = [{ offset: KING_RANK_COMPARE_FILE, bytes: [0x50 + rank, 0xc9] }];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

/**
 * New games return from the opening story into the first port. Loading a save
 * skips that return. Rank $EE76 is the title: 0 is untitled, 1 is Page, and 7
 * is Count. The next king's quest is the following rank. Fame at $EE74 stays 0.
 *
 * The seven bytes before that return move into an unreferenced procedure,
 * the rank is stored, and that code returns as the story would have.
 * $04 $4N stores N. Count is $47.
 */
const INTRO_RETURN_FILE = 0x239b0;
const COUNT_CAVE_FILE = 0x23dc9;

export const START_RANKS = [
  { id: "page", value: 1, label: "Page" },
  { id: "squire", value: 2, label: "Squire" },
  { id: "knight", value: 3, label: "Knight" },
  { id: "baronet", value: 4, label: "Baronet" },
  { id: "baron", value: 5, label: "Baron" },
  { id: "viscount", value: 6, label: "Viscount" },
  { id: "count", value: 7, label: "Count" },
  { id: "marquis", value: 8, label: "Marquis" },
  { id: "duke", value: 9, label: "Duke" },
] as const;

export type StartRank = (typeof START_RANKS)[number]["id"];

const START_RANK_FLAG: Record<string, StartRank> = {
  p: "page",
  s: "squire",
  k: "knight",
  e: "baronet",
  b: "baron",
  v: "viscount",
  m: "marquis",
  d: "duke",
};

export function startAsCountHunks(rank: StartRank, headered: boolean): { offset: number; bytes: number[] }[] {
  const value = START_RANKS.find((item) => item.id === rank)?.value;
  if (value == null || value < 1 || value > 9) throw new Error(`Starting rank ${rank} is outside Page..Duke.`);
  const hunks = [
    { offset: INTRO_RETURN_FILE, bytes: [0xd6, 0xd5, 0xa8, 0x70, 0x70, 0x70, 0x70] },
    {
      offset: COUNT_CAVE_FILE,
      bytes: [0x61, 0x60, 0xe9, 0x7e, 0x3e, 0x04, 0x40 + value, 0xa9, 0x76, 0xee, 0xcf],
    },
  ];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

/**
 * New games copy this word from sgdata into Leon's purse at $E56D.
 * Vanilla is 1000 (E8 03). A loaded save brings its own gold and skips the copy.
 * Headered file 0xFE1B. 2000 is D0 07, 10000 is 10 27, 60000 is 60 EA.
 */
const START_GOLD_FILE = 0xfe1b;
const START_GOLD_BYTES: Record<StartGold, number[]> = {
  "2000": [0xd0, 0x07],
  "10000": [0x10, 0x27],
  "60000": [0x60, 0xea],
};

export type StartGold = "2000" | "10000" | "60000";

export function startGoldHunks(amount: StartGold, headered: boolean): { offset: number; bytes: number[] }[] {
  const hunks = [{ offset: START_GOLD_FILE, bytes: START_GOLD_BYTES[amount] }];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

/**
 * Leon's owned items are a bitfield in the same initial fleet record as his gold,
 * two bytes later. Bit 0 is the Telescope, bit 1 the Sextant, bit 2 the Speculum.
 * Vanilla is 00 00, so a new game holds nothing. Commands test this word at $E56F.
 * Headered file 0xFE1D.
 */
const START_ITEMS_FILE = 0xfe1d;

export function startingTelescopeHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  const hunks = [{ offset: START_ITEMS_FILE, bytes: [0x01] }];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

function hostedCave(message: string, stringPc: number, slot: number, tail: number[], returnPc: number) {
  const tablePc = stringPc + message.length;
  const code = [
    0xd3, 0xcd, 0x8a, tablePc & 0xff, (tablePc >> 8) & 0xff, 0xbb, 0xd3,
    ...tail,
    0xd6, returnPc & 0xff, (returnPc >> 8) & 0xff,
  ];
  const bytes = [
    ...Array.from(message, (ch) => ch.charCodeAt(0)),
    0x00, 0x06, 0x06, 0x06, 0x06, 0x06, 0x06, 0x07,
    ...code,
  ];
  if (bytes.length !== slot) throw new Error(`Figurehead cave is ${bytes.length} bytes, slot is ${slot}.`);
  return { bytes, codePc: stringPc + message.length + 8 };
}

/**
 * The script engine waits out pauses in $94EC: one television blank per count.
 * This waits a quarter of those blanks (never zero when the old wait was not),
 * so text, windows, sailing steps, and battle pauses finish about four times
 * sooner. The music handshake is a different routine and stays at one blank.
 * The new routine sits in the bank 0 padding just before the ROM header.
 */
const SPEED_WAIT_HOOK_HEADERED = 0x16ec;
const SPEED_WAIT_CAVE_HEADERED = 0x8180;
const SPEED_WAIT_CAVE = [
  0xc2, 0x10, // rep #$10
  0xe2, 0x20, // sep #$20
  0xa6, 0x54, // ldx $54
  0xf0, 0x1b, // beq done
  0xe8, // inx          original blanks = count + 1
  0xc2, 0x20, // rep #$20
  0x8a, // txa
  0x4a, // lsr
  0x4a, // lsr          quarter
  0xd0, 0x03, // bne have
  0xa9, 0x01, 0x00, // lda #1
  0xaa, // tax          have
  0xe2, 0x20, // sep #$20
  0xa9, 0x01, // lda #1   loop
  0x8d, 0x55, 0x0b, // sta $0B55
  0xad, 0x55, 0x0b, // lda $0B55  spin
  0xd0, 0xfb, // bne spin
  0xca, // dex
  0xd0, 0xf3, // bne loop
  0x60, // rts          done
];

export function speedHunks(headered: boolean): { offset: number; bytes: number[] }[] {
  const hunks = [
    { offset: SPEED_WAIT_HOOK_HEADERED, bytes: [0x4c, 0x80, 0xff] },
    { offset: SPEED_WAIT_CAVE_HEADERED, bytes: [...SPEED_WAIT_CAVE] },
  ];
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

export type FlagState = {
  changeHero: boolean;
  heroPortrait: "vanilla" | "random" | number;
  shuffleMates: boolean;
  matePool: MatePool;
  randomStats: boolean;
  /** Sailing and battle start at 1. Independent of the attribute roll. */
  matesLevel1: boolean;
  plantPorts: boolean;
  /** Subordinate to plantPorts. Every mate starts at port 0, the main capital. */
  matesInCapital: boolean;
  startPort: boolean;
  shipOn: boolean;
  shipMode: ShipMode;
  fleetsOn: boolean;
  /** Spain and Turkey start with 40000 gold, and in-port pay uses min(40000, gold + economy × 15). */
  richerNpcs: boolean;
  portLoc: boolean;
  portLocMode: PortLocMode;
  portRename: boolean;
  /** Subordinate to portRename. Rewrites Portugal, Spain, and Turkey from the capital screens. */
  portCountries: boolean;
  /** "random", or a capital-list city. Random is the default and is omitted from the flag. */
  portCapital: string;
  randomDev: boolean;
  flatDev: boolean;
  relationsOn: boolean;
  relationMode: RelationMode;
  supportOn: boolean;
  supportMode: SupportMode;
  zonesOn: boolean;
  zoneMode: ZoneMode;
  goodsOn: boolean;
  stapleMode: StapleMode;
  randomStapleQty: boolean;
  goodsMode: GoodsMode;
  noEconomy: boolean;
  noIndustry: boolean;
  /** NPC market jobs add 0 to the specialty buy base instead of 3. */
  specialtyPriceLock: boolean;
  nerfGold: boolean;
  guildShops: boolean;
  neptuneBows: boolean;
  kingQuests: boolean;
  kingSummon: boolean;
  finalQuest: boolean;
  finalQuestRank: FinalQuestRank;
  speedHacks: boolean;
  startAsCount: boolean;
  /** Plain O is Count, the original flag. A lowercase letter picks another title. */
  startRank: StartRank;
  startGoldOn: boolean;
  startGold: StartGold;
  telescope: boolean;
  /** One /25 bracket, and the support step is always the support-50 case. */
  efficientInvestment: boolean;
  corrections: boolean;
  /** New game begins January 1, 1502 instead of February 21. */
  earlierStart: boolean;
  /** When on, the page shows the rolled results, and every roll uses a different seed stream. */
  spoilerLog: boolean;
  headered: boolean;
};

const MATE_FLAG: Record<string, MatePool> = { a: "all", m: "males", f: "females" };
const SHIP_FLAG: Record<string, ShipMode> = {
  b: "bergantin",
  n: "nao",
  c: "carrack",
  g: "galleon",
};
const RELATION_FLAG: Record<string, RelationMode> = {
  p: "peace",
  n: "nowar",
  s: "spainturkey",
  t: "tense",
  w: "war",
  r: "random",
};
const SUPPORT_FLAG: Record<string, SupportMode> = {
  v: "vanilla",
  c: "capitals-only",
  z: "zero",
  b: "balanced",
  p: "portuguese",
  s: "stronger",
  m: "mighty",
  t: "total",
};
const ZONE_FLAG: Record<string, ZoneMode> = { p: "ports", s: "shuffle" };
const STAPLE_FLAG: Record<string, StapleMode> = { n: "none", s: "shuffle", r: "random", m: "semi" };
const GOODS_FLAG: Record<string, GoodsMode> = {
  n: "none",
  s: "shuffle",
  z: "zones",
  r: "random",
  m: "semi",
};
const START_GOLD_FLAG: Record<string, StartGold> = { a: "2000", b: "10000", c: "60000" };

function flagMode<T extends string>(code: Record<string, T>, value: T, fallback: T): string {
  for (const [letter, mode] of Object.entries(code)) {
    if (mode === value && value !== fallback) return letter;
  }
  return "";
}

function readMode<T extends string>(text: string, index: number, modes: Record<string, T>): [T | null, number] {
  const ch = text[index];
  if (!ch || !/[a-z]/.test(ch)) return [null, index];
  const mode = modes[ch];
  return mode ? [mode, index + 1] : [null, index];
}

/** Short codes for the filename and the Flags field. Uppercase is the option. A lowercase letter is its dropdown. */
export function encodeFlags(state: FlagState): string {
  let out = "";
  if (state.changeHero) {
    out +=
      state.heroPortrait === "vanilla" || state.heroPortrait === "random"
        ? "L"
        : `L${state.heroPortrait.toString(16).padStart(2, "0")}`;
  }
  if (state.portLoc) {
    out += `4${flagMode(PORT_LOC_FLAG, state.portLocMode, "local")}`;
    if (state.portRename) {
      out += "n";
      if (state.portCountries) out += "c";
    }
    if (state.portCapital !== "random") {
      const index = CAPITAL_CITIES.indexOf(state.portCapital as (typeof CAPITAL_CITIES)[number]);
      if (index >= 0) out += `k${(index + 1).toString(16).padStart(2, "0")}`;
    }
  }
  if (state.shuffleMates) out += `M${flagMode(MATE_FLAG, state.matePool, "all")}`;
  if (state.randomStats) out += "S";
  if (state.matesLevel1) out += "7";
  if (state.plantPorts) {
    out += "P";
    if (state.matesInCapital) out += "c";
  }
  if (state.startPort) out += "T";
  if (state.shipOn) out += `J${flagMode(SHIP_FLAG, state.shipMode, "random")}`;
  if (state.fleetsOn) out += "V";
  if (state.richerNpcs) out += "6";
  if (state.randomDev) out += "D";
  if (state.flatDev) out += "U";
  if (state.relationsOn) out += `R${flagMode(RELATION_FLAG, state.relationMode, "peace")}`;
  if (state.supportOn) out += `A${flagMode(SUPPORT_FLAG, state.supportMode, "vanilla")}`;
  if (state.zonesOn) out += `Z${flagMode(ZONE_FLAG, state.zoneMode, "ports")}`;
  if (state.goodsOn) {
    out += `G${flagMode(STAPLE_FLAG, state.stapleMode, "none")}`;
    if (state.goodsMode !== "shuffle") out += `I${GOODS_FLAG_CODE(state.goodsMode)}`;
    if (state.randomStapleQty) out += "Y";
  }
  if (state.noEconomy) out += "E";
  if (state.noIndustry) out += "3";
  if (state.specialtyPriceLock) out += "9";
  if (state.nerfGold) out += "N";
  if (state.guildShops) out += "H";
  if (state.neptuneBows) out += "F";
  if (state.kingQuests) out += "K";
  if (state.kingSummon) out += "2";
  if (state.finalQuest) out += `Q${flagMode(FINAL_QUEST_FLAG, state.finalQuestRank, "baron")}`;
  if (state.speedHacks) out += "W";
  if (state.startAsCount) out += `O${flagMode(START_RANK_FLAG, state.startRank, "count")}`;
  if (state.startGoldOn) out += `B${flagMode(START_GOLD_FLAG, state.startGold, "2000")}`;
  if (state.telescope) out += "1";
  if (state.efficientInvestment) out += "8";
  if (state.corrections) out += "C";
  if (state.earlierStart) out += "0";
  if (state.spoilerLog) out += "5";
  if (!state.headered) out += "X";
  return out;
}

function GOODS_FLAG_CODE(mode: GoodsMode): string {
  return flagMode(GOODS_FLAG, mode, "shuffle");
}

export function decodeFlags(text: string): FlagState {
  const state: FlagState = {
    changeHero: false,
    heroPortrait: "vanilla",
    shuffleMates: false,
    matePool: "all",
    randomStats: false,
    matesLevel1: false,
    plantPorts: false,
    matesInCapital: false,
    startPort: false,
    shipOn: false,
    shipMode: "random",
    fleetsOn: false,
    richerNpcs: false,
    portLoc: false,
    portLocMode: "local",
    portRename: false,
    portCountries: false,
    portCapital: "random",
    randomDev: false,
    flatDev: false,
    relationsOn: false,
    relationMode: "peace",
    supportOn: false,
    supportMode: "vanilla",
    zonesOn: false,
    zoneMode: "ports",
    goodsOn: false,
    stapleMode: "none",
    randomStapleQty: false,
    goodsMode: "shuffle",
    noEconomy: false,
    noIndustry: false,
    specialtyPriceLock: false,
    nerfGold: false,
    guildShops: false,
    neptuneBows: false,
    kingQuests: false,
    kingSummon: false,
    finalQuest: false,
    finalQuestRank: "baron",
    speedHacks: false,
    startAsCount: false,
    startRank: "count",
    startGoldOn: false,
    startGold: "2000",
    telescope: false,
    efficientInvestment: false,
    corrections: false,
    earlierStart: false,
    spoilerLog: false,
    headered: true,
  };
  let i = 0;
  while (i < text.length) {
    const ch = text[i]!;
    if (/[\s-]/.test(ch)) {
      i += 1;
      continue;
    }
    const flag = ch.toUpperCase();
    if (flag !== ch && ch === ch.toLowerCase() && /[a-z]/.test(ch)) {
      i += 1;
      continue;
    }
    i += 1;
    if (flag === "L") {
      state.changeHero = true;
      state.heroPortrait = "random";
      const raw = text.slice(i, i + 2);
      if (/^[0-9a-fA-F]{2}$/.test(raw)) {
        const id = Number.parseInt(raw, 16);
        if (PORTRAITS.some((portrait) => portrait.id === id)) {
          state.heroPortrait = id;
          i += 2;
        }
      }
    } else if (flag === "M") {
      state.shuffleMates = true;
      const [mode, next] = readMode(text, i, MATE_FLAG);
      if (mode) {
        state.matePool = mode;
        i = next;
      }
    } else if (flag === "S") state.randomStats = true;
    else if (flag === "7") state.matesLevel1 = true;
    else if (flag === "P") {
      state.plantPorts = true;
      if (text[i] === "c") {
        state.matesInCapital = true;
        i += 1;
      }
    }
    else if (flag === "T") state.startPort = true;
    else if (flag === "J") {
      state.shipOn = true;
      const [mode, next] = readMode(text, i, SHIP_FLAG);
      if (mode) {
        state.shipMode = mode;
        i = next;
      }
    } else if (flag === "V") state.fleetsOn = true;
    else if (flag === "6") state.richerNpcs = true;
    else if (flag === "4") {
      state.portLoc = true;
      const [mode, next] = readMode(text, i, PORT_LOC_FLAG);
      if (mode) {
        state.portLocMode = mode;
        i = next;
      }
      if (text[i] === "e") i += 1;
      if (text[i] === "n") {
        state.portRename = true;
        i += 1;
        if (text[i] === "c") {
          state.portCountries = true;
          i += 1;
        }
      }
      if (text[i] === "k") {
        const raw = text.slice(i + 1, i + 3);
        if (/^[0-9a-fA-F]{2}$/.test(raw)) {
          const id = Number.parseInt(raw, 16);
          if (id === 0) state.portCapital = "random";
          else if (id >= 1 && id <= CAPITAL_CITIES.length) state.portCapital = CAPITAL_CITIES[id - 1]!;
          i += 3;
        }
      }
    }
    else if (flag === "D") state.randomDev = true;
    else if (flag === "U") state.flatDev = true;
    else if (flag === "R") {
      state.relationsOn = true;
      const [mode, next] = readMode(text, i, RELATION_FLAG);
      if (mode) {
        state.relationMode = mode;
        i = next;
      }
    } else if (flag === "A") {
      state.supportOn = true;
      const [mode, next] = readMode(text, i, SUPPORT_FLAG);
      if (mode) {
        state.supportMode = mode;
        i = next;
      }
    } else if (flag === "Z") {
      state.zonesOn = true;
      const [mode, next] = readMode(text, i, ZONE_FLAG);
      if (mode) {
        state.zoneMode = mode;
        i = next;
      }
    } else if (flag === "G") {
      state.goodsOn = true;
      const [mode, next] = readMode(text, i, STAPLE_FLAG);
      if (mode) {
        state.stapleMode = mode;
        i = next;
      }
    } else if (flag === "I") {
      state.goodsOn = true;
      const [mode, next] = readMode(text, i, GOODS_FLAG);
      state.goodsMode = mode ?? "shuffle";
      if (mode) i = next;
    } else if (flag === "Y") {
      state.goodsOn = true;
      state.randomStapleQty = true;
    } else if (flag === "E") state.noEconomy = true;
    else if (flag === "3") state.noIndustry = true;
    else if (flag === "9") state.specialtyPriceLock = true;
    else if (flag === "N") state.nerfGold = true;
    else if (flag === "H") state.guildShops = true;
    else if (flag === "F") state.neptuneBows = true;
    else if (flag === "K") state.kingQuests = true;
    else if (flag === "2") state.kingSummon = true;
    else if (flag === "Q") {
      state.finalQuest = true;
      const [mode, next] = readMode(text, i, FINAL_QUEST_FLAG);
      if (mode) {
        state.finalQuestRank = mode;
        i = next;
      }
    } else if (flag === "W") state.speedHacks = true;
    else if (flag === "O") {
      state.startAsCount = true;
      const [mode, next] = readMode(text, i, START_RANK_FLAG);
      if (mode) {
        state.startRank = mode;
        i = next;
      }
    } else if (flag === "B") {
      state.startGoldOn = true;
      const [mode, next] = readMode(text, i, START_GOLD_FLAG);
      if (mode) {
        state.startGold = mode;
        i = next;
      }
    } else if (flag === "1") state.telescope = true;
    else if (flag === "8") state.efficientInvestment = true;
    else if (flag === "C") state.corrections = true;
    else if (flag === "0") state.earlierStart = true;
    else if (flag === "5") state.spoilerLog = true;
    else if (flag === "X") state.headered = false;
  }
  return state;
}

/**
 * Race code for the gameplay patch. Portraits, mate names, and the copier
 * header are left out. The line that shows the code is added after the hash,
 * so the code is not part of itself.
 *
 * " Which one?" on the New Adventure / Saved Game screen becomes
 * "c-sum:" and 8 hex digits. "OK" stays the next word, so later
 * "Is this OK?" prompts do not repeat the code. The script text after
 * that slides 3 bytes into the padding following "Loading game", and
 * every pointer into that text slides with it.
 */
const CHECKSUM_TEXT_HEADERED = 0x24309;
const FILE_SELECT_SHIFT = 3;
/** Vanilla bytes from headered 0x24318 through 0x2443A, with the five stat-name pointers already advanced by 3. */
const FILE_SELECT_TAIL =
  "31ae3aae41ae47ae4fae4368617269736d6100576973646f6d00496e74656c00436f757261676500537472656e67746800456e746572206e616d65206f66206865726f0043616e6e6f74207573652074686174206e616d651b57004973207468697320004c656f6e204672616e636f0025730025336400426f6e75732020202025336400497320746869732000506c656173652061737369676e00626f6e757320706f696e747300253364002533640025336400253364002533640025336400497320746869732000456e746572206e616d65206f6620666c6167736869700025730049732074686973200025336400536869703a202573004973207468697320004e6f2073617665642067616d651b571b57004c6f6164696e672067616d651b5700";
/** Headered offset of the low byte, then the vanilla pointer. Each pointer gains 3. */
const FILE_SELECT_POINTERS = [
  0x22d40, 0xae15, 0x22d5b, 0xae21, 0x22d8c, 0xae55, 0x22dda, 0xae68, 0x22e2a, 0xae7f, 0x22e41, 0xae88, 0x22eb5, 0xae24,
  0x22ebb, 0xae94, 0x22ed9, 0xae97, 0x22f27, 0xae9b, 0x22f2e, 0xaea8, 0x22f6c, 0xaeb1, 0x22f7b, 0xaebf, 0x22fbb, 0xaecc,
  0x22fe1, 0xaed0, 0x2307e, 0xaee4, 0x230de, 0xaed4, 0x230f5, 0xaed8, 0x23157, 0xaedc, 0x2316e, 0xaee0, 0x231bd, 0xaeed,
  0x231e4, 0xaf04, 0x231eb, 0xaf07, 0x2324c, 0xae24, 0x23269, 0xaf10, 0x23290, 0xaf14, 0x23297, 0xaf1d, 0x232fc, 0xaf26,
  0x23329, 0xaf38, 0x396fa, 0xaefa, 0x39732, 0xaf04, 0x39743, 0xaf08, 0x397b1, 0xaf0c, 0x39850, 0xaf0f,
];
/** The blank that lived in the padding. Not a plain +3 slide.
 * The repair menu's last slot (headered 0x29DCB, vanilla $99A2) is not in
 * this text. It is the shore rudder routine, and sliding it crashes that repair.
 */
const FILE_SELECT_FIXED: readonly (readonly [number, number])[] = [[0x23396, 0xaf49]];

function hexToBytes(hex: string): number[] {
  const out: number[] = [];
  for (let i = 0; i < hex.length; i += 2) out.push(Number.parseInt(hex.slice(i, i + 2), 16));
  return out;
}

function crc32(data: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    crc ^= data[i]!;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

/** Eight uppercase hex digits. Same gameplay bytes match, whether or not the ROM has a copier header. */
export function raceChecksum(hunks: { offset: number; bytes: number[] }[], headered: boolean): string {
  const norm = hunks.map((hunk) => ({
    offset: headered ? hunk.offset - HEADER_SIZE : hunk.offset,
    bytes: hunk.bytes,
  }));
  norm.sort((a, b) => {
    if (a.offset !== b.offset) return a.offset - b.offset;
    if (a.bytes.length !== b.bytes.length) return a.bytes.length - b.bytes.length;
    for (let i = 0; i < a.bytes.length; i++) {
      if (a.bytes[i] !== b.bytes[i]) return a.bytes[i]! - b.bytes[i]!;
    }
    return 0;
  });
  let size = 0;
  for (const hunk of norm) size += 5 + hunk.bytes.length;
  const data = new Uint8Array(size);
  let at = 0;
  for (const hunk of norm) {
    data[at++] = (hunk.offset >> 16) & 0xff;
    data[at++] = (hunk.offset >> 8) & 0xff;
    data[at++] = hunk.offset & 0xff;
    data[at++] = (hunk.bytes.length >> 8) & 0xff;
    data[at++] = hunk.bytes.length & 0xff;
    data.set(hunk.bytes, at);
    at += hunk.bytes.length;
  }
  return crc32(data).toString(16).toUpperCase().padStart(8, "0");
}

/** Prints `c-sum:` and the code on the file-select screen. Not included in {@link raceChecksum}. */
export function checksumHunks(code: string, headered: boolean): { offset: number; bytes: number[] }[] {
  const text = Array.from(`c-sum:${code}`, (ch) => ch.charCodeAt(0));
  text.push(0x00, 0x4f, 0x4b, 0x00);
  if (text.length !== 18) throw new Error("Race checksum text must be 18 bytes.");
  const hunks: { offset: number; bytes: number[] }[] = [
    { offset: CHECKSUM_TEXT_HEADERED, bytes: text.concat(hexToBytes(FILE_SELECT_TAIL)) },
  ];
  for (let i = 0; i < FILE_SELECT_POINTERS.length; i += 2) {
    const value = (FILE_SELECT_POINTERS[i + 1]! + FILE_SELECT_SHIFT) & 0xffff;
    hunks.push({
      offset: FILE_SELECT_POINTERS[i]!,
      bytes: [value & 0xff, (value >> 8) & 0xff],
    });
  }
  for (const [offset, value] of FILE_SELECT_FIXED) {
    hunks.push({ offset, bytes: [value & 0xff, (value >> 8) & 0xff] });
  }
  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER_SIZE, bytes: hunk.bytes }));
}

export function patchFileName(seed: string, flags: FlagState): string {
  const slug = (seed.trim() || "lisbon").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "lisbon";
  const code = encodeFlags(flags);
  return `uwr-${slug}${code ? `-${code}` : ""}.ips`;
}
