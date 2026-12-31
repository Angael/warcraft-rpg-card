/**
 * Why: no silent gaps. An entry whose text changes a number the sheet shows (Pancerz, Odporność na Magię, a
 * characteristic…) has to be counted by a grant, or tell the player to count it, or stand in notCounted.ts with the
 * reason. And every active ability has a "use" button, or a reason why not.
 * Use in: `pnpm test:abilities`.
 */
import { MANUAL_ENTRIES } from "@/components/abilities/manualEntries";
import { usesOf } from "@/domain/abilities/use/uses";
import {
  ABILITY_TEXT_INDEX,
  HANDBOOK_GRANTS,
  stripLinks,
} from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { NOT_COUNTED } from "./notCounted";
import { ENTRY_IDS, loaded, nameOf, ownerOf } from "./owner";

const STATS = "WS|BS|STR|AGY|STA|INT|SPT|CHA|PER";
/** Words for the numbers on the sheet. */
const NUMBERS = [
  /Pancerz(?!\p{L}* (?:cel|wrog|przeciwn))/u,
  /Odporno\p{L}+ na [Mm]agi/u,
  /Szybko[śs]\p{L}+/u,
  /zasięg\p{L}* (?:\p{L}+ )?ruch|\bRuch\p{L}*\b/u,
  /Odwag/u,
  /krytyczn/u,
  /\bblok/iu,
  /[Mm]aksymaln\p{L}* (?:\p{L}+ )?(?:Życi|Energi|Kondycj)|(?:Życi|Energi)\p{L}* maks/u,
  /\d \p{L}* ?Punkt\p{L}* Przygotowania/u,
  new RegExp(`\\b(?:${STATS}|UM)\\b`),
  /Obciążeni/u,
];
const CHANGE =
  /zwiększ|rośni|rosn|wzrast|podnos|otrzymuj|zysk|dodatkow|zmniejsz|spad|\+\d|bonus|premi/iu;
/** "1/20 STR" and "30 INT" inside a formula are no change of STR. */
const FORMULA = new RegExp(
  `\\d+\\s*/\\s*\\d+ (?:${STATS})|\\d+\\+?(?:${STATS})`,
  "g",
);

const changesNumber = (id: string) => {
  const entry = ABILITY_TEXT_INDEX.abilities[id];
  const text = `${entry?.text}${entry?.kind === "ability" ? "" : `\n${entry?.name}`}`;
  return stripLinks(text)
    .split(/(?<=[.;!?])\s+|\n+/)
    .some(
      (sentence) =>
        CHANGE.test(sentence) &&
        /\d/.test(sentence) &&
        NUMBERS.some((number) => number.test(sentence.replace(FORMULA, ""))),
    );
};

const EXPLAINED = new Set<string>(Object.values(NOT_COUNTED).flat());
const isCounted = (id: string) => Boolean(HANDBOOK_GRANTS.grants[id]?.length);

describe("no silent gaps", () => {
  it("every entry that changes a number is counted, marked or explained", () => {
    const silent = ENTRY_IDS.filter(
      (id) =>
        changesNumber(id) &&
        !isCounted(id) &&
        !MANUAL_ENTRIES[id] &&
        !EXPLAINED.has(id),
    );
    expect(silent.map(nameOf)).toEqual([]);
  });

  it("nothing explained is counted after all", () => {
    const stale = [...EXPLAINED].filter(
      (id) => isCounted(id) || MANUAL_ENTRIES[id] || !changesNumber(id),
    );
    expect(stale).toEqual([]);
  });
});

/** Active abilities with no button: nothing on the sheet is paid, limited or lasting. */
const NO_BUTTON: Record<string, string> = {
  "pathOption:kaplan:kaplan_tytanow:7:niewidzialnosc_aktywna": "sam tytuł",
  "talent:lotr:15:popychadlo": "dodatek do innego ataku",
  "ability:wladza_nad_zwierzetami:trik": "nic nie kosztuje",
  "ability:wladza_nad_zwierzetami:wylizanie_ran": "poza walką, bez ceny",
  "ability:zniszczenie:adept_magii_upadku": "nic nie kosztuje",
  "ability:magia_uniwersalna:kontrola_plomieni": "nic nie kosztuje",
  "ability:magia_uniwersalna:wyczarowanie_napoju": "poza walką, bez ceny",
  "ability:ksiega_inskrypcji:zwoj_zapisania_ulepszenia": "rzemiosło",
  "ability:ksiega_kucharska:konserwacja": "rzemiosło",
  "ability:ksiega_manewrow_jezdzieckich:klus": "nic nie kosztuje",
};

describe("every active ability can be used", () => {
  it.each(
    ENTRY_IDS.filter(
      (id) =>
        ABILITY_TEXT_INDEX.abilities[id]?.activation === "aktywna" &&
        !(id in NO_BUTTON),
    ).map((id) => [nameOf(id), id] as const),
  )("%s", (_name, id) => {
    expect(usesOf(loaded(ownerOf(id)), id).length).toBeGreaterThan(0);
  });
});
