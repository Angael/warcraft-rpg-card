import type { GrantLedger } from "@/types/grants/unified";

/** Highest skill rank the v1 grant ledger gives a skill (v1 reads and the migrator only). */
export const getMinGrantedSkillRank = (
  ledger: GrantLedger,
  skillKey: string,
): number => {
  const grantsBySource = ledger.skillRankGrantsByKey[skillKey] ?? {};
  return Object.values(grantsBySource).reduce(
    (max, value) => Math.max(max, Math.max(0, Math.floor(value))),
    0,
  );
};
