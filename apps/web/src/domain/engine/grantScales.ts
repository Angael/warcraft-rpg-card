/**
 * Why: bonuses that grow with another number of the sheet ("rośnie o 1+1/15 SPT", "+3 CHA za każdy poziom
 * „Ukrycia”"): turns each one into the plain amount this character gets now, so the rest of the engine only adds.
 * Use in: derive.ts. What a bonus grows with is handbook data (`GrantScale`, packages/handbook › grants.ts).
 * Keep out: where the numbers come from and the order they are ready in (derive.ts).
 */
import type {
  AbilityFilter,
  AbilityMechanicsOp,
  Grant,
  GrantScale,
  GrantScaleSource,
} from "@wrpg/handbook";
import type { WalkResult } from "./handbookGrants";

/** The number a bonus grows with; undefined while it is not known yet. */
export type ScaleValues = (
  source: GrantScaleSource,
  abilities?: AbilityFilter,
) => number | undefined;

export const scaledPart = (
  { every, times = 1, max }: GrantScale,
  value: number,
): number =>
  Math.min(
    max ?? Number.POSITIVE_INFINITY,
    Math.max(0, Math.floor(value / every + 1e-9)) * times,
  );

/** "1/20 STA obrażeń" of a charge is one more term of its formula, which is rounded down once as a whole. */
const isTerm = (grant: Grant): boolean =>
  grant.kind === "derivedStat" && grant.stat === "chargeDamage";

const growingOps = (grant: Grant): boolean =>
  "ops" in grant &&
  (grant.ops ?? []).some((op) => op.op === "addRange" && op.per);

/** Whether any bonus grows with something (most characters have none, and need one pass only). */
export const hasScales = ({ grants }: WalkResult): boolean =>
  grants.some(
    ({ grant }) => ("per" in grant && grant.per) || growingOps(grant),
  );

/** "zwiększa zasięg … o 1/10 PER": the range this character gets. */
const resolveOp = (
  op: AbilityMechanicsOp,
  values: ScaleValues,
): AbilityMechanicsOp[] => {
  if (op.op !== "addRange" || !op.per) return [op];
  const value = values(op.per.of, op.per.abilities);
  if (value === undefined) return [];
  return [{ op: "addRange", amount: op.amount + scaledPart(op.per, value) }];
};

/** The walk with every growing bonus as a plain amount. One that waits for a number not known yet is left out. */
export const resolveScales = (
  walked: WalkResult,
  values: ScaleValues,
): WalkResult => ({
  ...walked,
  grants: walked.grants.flatMap((reached) => {
    const { grant } = reached;
    if (
      (grant.kind === "modifyAbility" || grant.kind === "modifySchool") &&
      growingOps(grant)
    )
      return [
        {
          ...reached,
          grant: {
            ...grant,
            ops: grant.ops?.flatMap((op) => resolveOp(op, values)),
          },
        },
      ];
    if (!("per" in grant) || !grant.per || isTerm(grant)) return [reached];
    const value = values(
      grant.per.of,
      "abilities" in grant.per ? grant.per.abilities : undefined,
    );
    if (value === undefined) return [];
    const { per, ...plain } = grant;
    return [
      {
        ...reached,
        grant: { ...plain, amount: grant.amount + scaledPart(per, value) },
      },
    ];
  }),
});
