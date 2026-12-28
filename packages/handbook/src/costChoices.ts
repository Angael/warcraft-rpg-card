/**
 * Keep a choice of prices distinct from a single price with several resources,
 * or a later upkeep. Used by the sheet and the catalog audit. Unknown clauses
 * stay in full on the card, never interpreted as a free or partial payment.
 */
import { parseCost } from "./mechanics.ts";
import type { ResourceCost } from "./types.ts";

/**
 * A cost paid again while the ability lasts: "6 Energii + 3 Energii za każdą turę podtrzymania",
 * "5 Energii (aktywacja)/ 2 Energii (podtrzymywanie)". A second cost without such words is another
 * way to pay, or simply one more resource.
 */
const REPEATED_COST =
  /^(.+?)\s*(?:\+|\/|\soraz\s)\s*(\d+\s+(?:Punkt\p{L}*\s+)?\p{L}+(?:\s+\p{Lu}\p{L}+)?\s+\(?(?:za każd|na początku|w początku|podtrzym).*)$/u;

/** The first cost and the repeated one ("6 Energii", "3 Energii za każdą turę…"). */
export const splitRepeatedCost = (
  value: string,
): { first: string; again: string } | undefined => {
  const match = REPEATED_COST.exec(value.trim());
  if (!match) return undefined;
  return {
    first: match[1]!.replace(/\s*\((?:aktywacja|otwarcie)\)/gu, "").trim(),
    again: match[2]!,
  };
};

export interface CostChoice {
  id:
    | "oneHanded"
    | "twoHanded"
    | "energy"
    | "rage"
    | "stamina"
    | "penance"
    | "smite"
    | "warrior"
    | "otherClass";
  label: string;
  cost: ResourceCost[];
}

const variants: ReadonlyMap<string, CostChoice["id"]> = new Map([
  ["broń jednoręczna", "oneHanded"],
  ["broń dwuręczna", "twoHanded"],
  ["Pokuta", "penance"],
  ["Porażenie", "smite"],
  ["Wojownik", "warrior"],
  ["inna klasa", "otherClass"],
]);

/** Require both branches. A shared suffix (combo points) is owed whichever weapon is used. */
export function costChoices(raw: string): CostChoice[] | undefined {
  const s = raw.trim();
  const either = /^(\d+) Energii\s*\/\s*Gniewu$/.exec(s);
  if (either)
    return (["energy", "rage"] as const).map((id) => ({
      id,
      label: id === "energy" ? "Energia" : "Gniew",
      cost: [{ resource: id, amount: Number(either[1]) }],
    }));
  const alternative = /^(\d+) Energii lub (\d+) Kondycji$/.exec(s);
  if (alternative)
    return [
      {
        id: "energy",
        label: "Energia",
        cost: [{ resource: "energy", amount: Number(alternative[1]) }],
      },
      {
        id: "stamina",
        label: "Kondycja",
        cost: [{ resource: "stamina", amount: Number(alternative[2]) }],
      },
    ];
  const pair =
    /^(\d+) (Energii|Gniewu) [([]([^()[\]]+)[)\]]\s*[/|,]\s*(\d+)(?: (Energii|Gniewu))? [([]([^()[\]]+)[)\]](?:, (.+))?$/.exec(
      s,
    );
  if (!pair) return undefined;
  const [, first, unit, a, second, unit2, b, shared] = pair;
  const left = variants.get(a);
  const right = variants.get(b);
  const additional = shared ? parseCost(shared) : [];
  if (!left || !right || left === right || !additional) return undefined;
  const x = parseCost(`${first} ${unit}`);
  const y = parseCost(`${second} ${unit2 ?? unit}`);
  if (!x || !y) return undefined;
  return [
    { id: left, label: a, cost: [...x, ...additional] },
    { id: right, label: b, cost: [...y, ...additional] },
  ];
}
