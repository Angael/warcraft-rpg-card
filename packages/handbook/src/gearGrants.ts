/** The three Goła Doskonałość path entries share the same scaling, with different armour amounts. */
import { GRANT_CHARACTERISTICS, type Grant } from "./grants.ts";

export function bareChestGrants(armor: number): Grant[] {
  const when = { gear: "bareChest" } as const;
  return [
    { kind: "armor", amount: armor, when },
    ...GRANT_CHARACTERISTICS.map(
      (stat): Grant => ({
        kind: "characteristic",
        stat,
        amount: 2,
        when,
        per: { of: "level", every: 5 },
      }),
    ),
  ];
}
