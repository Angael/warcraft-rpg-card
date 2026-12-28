/**
 * Why: turn an ability's verbatim stat lines (`fields.Koszt`, `Zasięg`, `Czas rzucania`, `Odnowienie`)
 * and its "Można użyć raz na N tury" sentence into numbers an engine can compute with (#35 decision 3:
 * cost, cooldown and target are data, not text).
 * Use in: scripts/fill-mechanics.ts (writes `mechanics` into data) and scripts/validate.ts (checks the
 * stored `mechanics` still match the source fields). Pure, no I/O.
 * Keep out: anything that guesses. A value the patterns below don't fully cover stays unparsed, so
 * the field is omitted and `fields`/`text` stay the only source.
 */
import { stripLinks } from "./links.ts";
import { CHARACTERISTICS } from "./types.ts";
import type {
  AbilityMechanics,
  CastTime,
  Characteristic,
  Cooldown,
  CuratedMechanics,
  ResourceCost,
  ResourceId,
  TimeUnit,
} from "./types.ts";

const num = (s: string): number => Number(s.replace(",", "."));
const clean = (s: string): string =>
  stripLinks(s).trim().replace(/\.$/, "").replace(/\s+/g, " ").toLowerCase();

/** Resource names as printed in `Koszt` (lowercased, any inflection seen in the data). */
const RESOURCES: [RegExp, ResourceId][] = [
  [/^energi[ia]$/, "energy"],
  [/^gniewu$/, "rage"],
  [/^kondycji$/, "stamina"],
  [/^życia$/, "health"],
  [/^punkt(y|ów)? przygotowania$/, "preparation"],
  [/^triumfu$/, "triumph"],
  [/^mocy runicznej$/, "runicPower"],
  [/^mocy pomsty$/, "vengeance"],
  [/^złomu?$/, "scrap"],
  [/^fragment(y|ów)? duszy?$/, "soulShard"],
  [/^sp$/, "patronFavor"],
  [/^km$/, "cosmicPower"],
  [/^ładunki „napięcia”$/, "voltage"],
  [/^ładunki zwinności$/, "agilityCharge"],
  [/^ładunki zabójczej kombinacji$/, "comboPoints"],
];

const FREE = /^(brak|darmowe|darmowa|darmowy)$/;

/** `Koszt` → resources, or undefined when any part is not a plain "N <resource>". */
export function parseCost(raw: string): ResourceCost[] | undefined {
  const s = clean(raw);
  if (FREE.test(s)) return [];
  const out: ResourceCost[] = [];
  for (const part of s.split(/\s*[,+]\s+|\s+\+\s*|\s+i\s+/)) {
    const m = /^(\d+(?:,\d+)?) (.+)$/.exec(part);
    if (!m) return undefined;
    const name = m[2].replace(/^punkt(y|ów)? (?!przygotowania)/, "");
    const hit = RESOURCES.find(([re]) => re.test(name));
    if (!hit) return undefined;
    out.push({ resource: hit[1], amount: num(m[1]) });
  }
  return out.length ? out : undefined;
}

const CHAR_ALT = CHARACTERISTICS.join("|");
const SCALED_RANGE = new RegExp(
  `^(\\d+(?:,\\d+)?) ?\\+ ?(\\d+(?:,\\d+)?)\\/(\\d+) (${CHAR_ALT})( j\\.?)?$`,
);

/**
 * `Zasięg` → units (1 j. = 1 m). "5+1/10 PER" = 5 + 1 per full 10 PER.
 * Undefined for anything else (weapon range, area notes, km...).
 */
export function parseRange(raw: string): AbilityMechanics["range"] {
  const s = stripLinks(raw).trim().replace(/\.$/, "").replace(/\s+/g, " ");
  const flat = /^(\d+(?:,\d+)?) ?(j\.?)?$/.exec(s);
  if (flat) return { base: num(flat[1]) };
  const scaled = SCALED_RANGE.exec(s);
  if (scaled)
    return {
      base: num(scaled[1]),
      scale: {
        characteristic: scaled[4] as Characteristic,
        add: num(scaled[2]),
        per: Number(scaled[3]),
      },
    };
  return undefined;
}

/** `Czas rzucania` → free action, turns or minutes. */
export function parseCastTime(raw: string): CastTime | undefined {
  const s = clean(raw);
  if (FREE.test(s)) return { free: true };
  const m = /^(\d+(?:,\d+)?) (tura|tury|tur|minuta|minuty|minut)$/.exec(s);
  if (!m) return undefined;
  return m[2].startsWith("tur") ? { turns: num(m[1]) } : { minutes: num(m[1]) };
}

const WORD_NUM: Record<string, number> = {
  dwie: 2,
  trzy: 3,
  cztery: 4,
  pięć: 5,
};

const unitOf = (u: string): TimeUnit | undefined =>
  /^tur/.test(u)
    ? "turn"
    : /^minut/.test(u)
      ? "minute"
      : /^godzin/.test(u)
        ? "hour"
        : /^dzień|^dni/.test(u)
          ? "day"
          : undefined;

/** "4 tury" / "turę" / "raz na dwie tury" / "godzinę" → { every, unit }. */
export function parsePeriod(raw: string): Cooldown | undefined {
  const s = clean(raw);
  const m =
    /^(?:raz na )?(?:(\d+|dwie|trzy|cztery|pięć) )?(turę|tury|tur|minutę|minuty|minut|godzinę|godziny|dzień|dni)$/.exec(
      s,
    );
  if (!m) return undefined;
  const unit = unitOf(m[2]);
  if (!unit) return undefined;
  const every = m[1] ? (WORD_NUM[m[1]] ?? Number(m[1])) : 1;
  return { every, unit };
}

/** Any frequency clause ("raz na 4 tury", "dwa razy na turę", "raz na turę na cel"). */
const ANY_LIMIT =
  /\b(?:raz|razy) na (?:(?:\d+|dwie|trzy|cztery|pięć) )?(?:turę|tury|tur|minutę|minuty|minut|godzinę|godziny|dzień|dni|walkę|odpoczynek)/gi;

/**
 * The entry's own use limit: a sentence that is exactly "Można (jej/go) użyć raz na X." at a sentence
 * start ("maksymalnie raz", "nie częściej niż raz" and "1 raz" say the same). Undefined when the text has any other frequency clause (conditional or second limit, e.g.
 * "raz na turę, jeśli…"), when the clause continues with a scope ("raz na turę na cel"), or when the
 * sentence is about another ability ("„Gniew” … których można użyć raz na turę" is a modification,
 * rule data for `grants`, not this entry's cooldown).
 */
const OWN_LIMIT =
  /(?:^|[.!?:]\s+|\n)(?:Można|(?:Zdolności|Tej zdolności|Efektu) można) (?:jej |go |tej zdolności )?użyć (?:maksymalnie |nie częściej niż )?(?:1 )?raz na ((?:\d+|dwie|trzy|cztery|pięć) )?(turę|tury|tur|minutę|minut|godzinę|dzień)\s*(?:\.|$)/g;

export function textCooldown(text: string): Cooldown | undefined {
  const plain = stripLinks(text);
  if ([...plain.matchAll(ANY_LIMIT)].length !== 1) return undefined;
  const hits = [...plain.matchAll(OWN_LIMIT)];
  if (hits.length !== 1) return undefined;
  return parsePeriod(`${hits[0][1] ?? ""}${hits[0][2]}`);
}

/** Everything parseable for one entry; undefined when nothing is. */
export function deriveMechanics(e: {
  fields?: Record<string, string>;
  text: string;
}): AbilityMechanics | undefined {
  const f = e.fields ?? {};
  const out: AbilityMechanics = {};
  if (f.Koszt !== undefined) {
    const cost = parseCost(f.Koszt);
    if (cost) out.cost = cost;
  }
  if (f.Zasięg !== undefined) {
    const range = parseRange(f.Zasięg);
    if (range) out.range = range;
  }
  if (f["Czas rzucania"] !== undefined) {
    const cast = parseCastTime(f["Czas rzucania"]);
    if (cast) out.castTime = cast;
  }
  const cooldown =
    f.Odnowienie !== undefined
      ? parsePeriod(f.Odnowienie)
      : textCooldown(e.text);
  if (cooldown) out.cooldown = cooldown;
  return Object.keys(out).length ? out : undefined;
}

/** Generated values overlaid with curated ones, key by key. What the engine should read. */
export function effectiveMechanics(e: {
  mechanics?: AbilityMechanics;
  mechanicsCurated?: CuratedMechanics;
}): AbilityMechanics | undefined {
  if (!e.mechanics && !e.mechanicsCurated) return undefined;
  const merged: Record<string, unknown> = {
    ...e.mechanics,
    ...e.mechanicsCurated,
  };
  for (const key of Object.keys(merged))
    if (merged[key] === null) delete merged[key];
  return Object.keys(merged).length ? (merged as AbilityMechanics) : undefined;
}
