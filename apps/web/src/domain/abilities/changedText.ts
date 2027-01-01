/**
 * Why: a card must not print what another entry of the character has made untrue: the dice of Jad Węża, whom „Sadzonki”
 * call, the maximum of Triumf with „Krzykacz”. A card's stat rows are changed by the engine; this is for the words.
 * Use in: ability cards (components/abilities/abilityText.ts), path option cards, a stance's tooltip, uses.ts.
 * Keep out: the changes themselves (`words` and `summons` of a `modifyAbility` grant, packages/handbook › FORMAT.md)
 * and React.
 */
import type {
  DerivedAbility,
  DerivedCharacter,
  DerivedPool,
} from "@/domain/engine/derive";
import type { AbilitySummon, WordChange } from "@wrpg/handbook";

/** A maximum the app can add to: "6", "1/5 CHA - 2 + 1/10 poziomu"; not "tyle, ile Energii". */
const COUNTABLE = /^(?:\d+|[A-Z]{2,3}|poziomu|[+\-/\s])+$/;

/** The printed maximum of a pool with what the character's other entries add to it, as on its bar. */
const poolWords = ({ formula, bonus }: DerivedPool): WordChange[] => {
  if (!formula || !COUNTABLE.test(formula) || !bonus.total) return [];
  const { total } = bonus;
  const decimal = (value: number) => String(value).replace(".", ",");
  return [
    {
      was: formula,
      now: /^\d+$/.test(formula)
        ? decimal(Math.max(0, Math.floor(Number(formula) + total)))
        : `${formula} ${total < 0 ? "-" : "+"} ${decimal(Math.abs(total))}`,
    },
  ];
};

/** What the text of this entry says differently for this character. */
export const changedWords = (
  { abilities, resources }: Pick<DerivedCharacter, "abilities" | "resources">,
  abilityId: string,
): WordChange[] => {
  const { energy, rage, triumph, runicPower } = resources;
  return [
    ...(abilities[abilityId]?.modifications ?? []).flatMap(
      ({ words }) => words ?? [],
    ),
    ...[energy, rage, triumph, runicPower].flatMap((pool) =>
      pool?.entryId === abilityId ? poolWords(pool) : [],
    ),
  ];
};

const escaped = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The text with the changes; a number is found only whole ("6", not the one of "16"). */
export const reword = (
  text: string,
  changes: readonly WordChange[] = [],
): string =>
  changes.reduce(
    (now, change) =>
      now.replace(
        new RegExp(`(?<![\\d/,])${escaped(change.was)}(?![\\d/]|,\\d)`, "g"),
        () => change.now,
      ),
    text,
  );

/** Whom the ability calls in place of its printed creatures; undefined when nobody changed it. */
export const changedSummons = (
  ability: DerivedAbility | undefined,
): readonly AbilitySummon[] | undefined =>
  ability?.modifications
    .flatMap(({ summons }) => (summons ? [summons] : []))
    .at(-1);
