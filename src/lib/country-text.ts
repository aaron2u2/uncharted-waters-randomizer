import { COUNTRY_BLOCKS, LOOSE_LINES, TEXT_CAVES } from "./country-blocks";
import { PLACE_NATIONS } from "./place-nations";

const HEADER = 512;

const VANILLA_NATIONS = [
  { country: "Portugal", adjective: "Portuguese", short: null },
  { country: "Spain", adjective: "Spanish", short: null },
  { country: "Turkey", adjective: "Turkish", short: "Turk" },
] as const;

export type NationName = { country: string; adjective: string };

export type CapitalSeat = { index: number; place: string | null };

/** Portugal, Spain, then Turkey, from the screen each capital is sitting on. */
export function nationsFromMoves(moves: readonly CapitalSeat[] | null): NationName[] {
  return VANILLA_NATIONS.map((vanilla, index) => {
    const place = moves?.[index]?.place;
    const nation = place ? PLACE_NATIONS[place] : undefined;
    return nation ? { country: nation.country, adjective: nation.adjective } : { country: vanilla.country, adjective: vanilla.adjective };
  });
}

function replacementPairs(nations: readonly NationName[]): [string, string][] {
  const pairs: [string, string][] = [];
  nations.forEach((nation, index) => {
    const vanilla = VANILLA_NATIONS[index]!;
    if (nation.adjective !== vanilla.adjective) pairs.push([vanilla.adjective, nation.adjective]);
    if (nation.country !== vanilla.country) {
      pairs.push([vanilla.country, nation.country]);
      if (vanilla.short) pairs.push([vanilla.short, nation.country]);
    }
  });
  pairs.sort((a, b) => b[0].length - a[0].length);
  return pairs;
}

function hexToBytes(hex: string): number[] {
  const out: number[] = [];
  for (let i = 0; i < hex.length; i += 2) out.push(Number.parseInt(hex.slice(i, i + 2), 16));
  return out;
}

function replaceBody(body: number[], pairs: readonly [string, string][]): number[] {
  if (pairs.length === 0 || body.length === 0) return body.slice();
  const map = new Map(pairs);
  const pattern = pairs.map(([from]) => from).join("|");
  const text = String.fromCharCode(...body).replace(
    new RegExp(`(?<![A-Za-z])(?:${pattern})(?![A-Za-z])`, "g"),
    (match) => map.get(match) ?? match,
  );
  return [...text].map((ch) => ch.charCodeAt(0));
}

function u16(value: number): number[] {
  return [value & 0xff, (value >> 8) & 0xff];
}

function bankOf(offset: number): number {
  return Math.floor((offset - HEADER) / 0x8000);
}

function rangesOverlap(a: number, aLen: number, b: number, bLen: number): boolean {
  return a < b + bLen && b < a + aLen;
}

type Hunk = { offset: number; bytes: number[] };

/** Rewrites Portugal/Spain/Turkey and Portuguese/Spanish/Turkish to the capitals' new countries. */
export function countryRenameHunks(moves: readonly CapitalSeat[], headered: boolean): Hunk[] {
  const pairs = replacementPairs(nationsFromMoves(moves));
  if (pairs.length === 0) return [];

  const forbidden: { at: number; len: number }[] = [];
  for (const block of COUNTRY_BLOCKS) {
    const textLen = block.strings.reduce((sum, hex) => sum + hex.length / 2 + 1, 0);
    forbidden.push({ at: block.tableAt, len: block.strings.length * 2 });
    forbidden.push({ at: block.textAt, len: textLen });
  }
  for (const line of LOOSE_LINES) {
    forbidden.push({ at: line.at, len: line.body.length / 2 + 1 });
  }

  const caves = TEXT_CAVES.map(([at, len]) => ({ at, cursor: at, left: len }))
    .filter((cave) => !forbidden.some((range) => rangesOverlap(cave.at, cave.left, range.at, range.len)))
    .sort((a, b) => a.left - b.left || a.at - b.at);

  function claimCave(bank: number, size: number, textAt: number, firstPtr: number, starts: readonly number[]): number | null {
    for (const cave of caves) {
      if (bankOf(cave.at) !== bank || cave.left < size) continue;
      const base = cave.cursor;
      const pointers = starts.map((start) => firstPtr + (base + start - textAt));
      if (pointers.some((pointer) => pointer < 0 || pointer > 0xffff)) continue;
      if (forbidden.some((range) => rangesOverlap(base, size, range.at, range.len))) continue;
      cave.cursor += size;
      cave.left -= size;
      forbidden.push({ at: base, len: size });
      return base;
    }
    return null;
  }

  const hunks: Hunk[] = [];
  for (const block of COUNTRY_BLOCKS) {
    const bodies = block.strings.map(hexToBytes);
    const next = bodies.map((body) => replaceBody(body, pairs));
    const unchanged = next.every((body, index) => body.length === bodies[index]!.length && body.every((byte, i) => byte === bodies[index]![i]));
    if (unchanged) continue;

    const pack = (strings: number[][]) => {
      const bytes: number[] = [];
      const starts: number[] = [];
      for (const string of strings) {
        starts.push(bytes.length);
        bytes.push(...string, 0);
      }
      return { bytes, starts };
    };

    const oldSize = bodies.reduce((sum, body) => sum + body.length + 1, 0);
    const packed = pack(next);
    if (packed.bytes.length <= oldSize) {
      const bytes = packed.bytes.slice();
      while (bytes.length < oldSize) bytes.push(0);
      hunks.push({ offset: block.tableAt, bytes: packed.starts.flatMap((start) => u16(block.firstPtr + start)) });
      hunks.push({ offset: block.textAt, bytes });
      continue;
    }

    const caveAt = claimCave(bankOf(block.textAt), packed.bytes.length, block.textAt, block.firstPtr, packed.starts);
    if (caveAt !== null) {
      hunks.push({
        offset: block.tableAt,
        bytes: packed.starts.flatMap((start) => u16(block.firstPtr + (caveAt + start - block.textAt))),
      });
      hunks.push({ offset: caveAt, bytes: packed.bytes });
      continue;
    }

    let cursor = block.textAt;
    next.forEach((body, index) => {
      const old = bodies[index]!;
      const same = body.length === old.length && body.every((byte, i) => byte === old[i]);
      if (!same && body.length <= old.length) {
        const bytes = body.slice();
        while (bytes.length < old.length) bytes.push(0x20);
        bytes.push(0);
        hunks.push({ offset: cursor, bytes });
      } else if (!same) {
        const at = claimCave(bankOf(block.textAt), body.length + 1, block.textAt, block.firstPtr, [0]);
        if (at !== null) {
          hunks.push({ offset: block.tableAt + index * 2, bytes: u16(block.firstPtr + (at - block.textAt)) });
          hunks.push({ offset: at, bytes: [...body, 0] });
        }
      }
      cursor += old.length + 1;
    });
  }

  for (const line of LOOSE_LINES) {
    const old = hexToBytes(line.body);
    const next = replaceBody(old, pairs);
    if (next.length > old.length) continue;
    if (next.length === old.length && next.every((byte, index) => byte === old[index])) continue;
    const bytes = next.slice();
    while (bytes.length < old.length) bytes.push(0x20);
    bytes.push(0);
    hunks.push({ offset: line.at, bytes });
  }

  return headered ? hunks : hunks.map((hunk) => ({ offset: hunk.offset - HEADER, bytes: hunk.bytes }));
}
