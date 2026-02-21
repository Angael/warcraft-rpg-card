import { resolveAbility } from "@/lib/abilityCatalog";
import { applyGrantBundle } from "@/lib/grants/engine";
import {
  clampSkillRank,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import type { Characteristic } from "@/types/enums";
import type { GrantManifest } from "@/types/grants";
import type { UnifiedGrantEffects } from "@/types/grants/unified";

/**
 * Applies a GrantManifest to a character, returning a new character with
 * stat bonuses, skills, and abilities applied. Pure function — no side effects.
 * Why it still exists: character-creation currently uses GrantManifest data,
 * and this adapter keeps that flow compatible while also feeding the new
 * source-keyed ledger used by path/talent systems.
 */
export function applyGrants(
  character: Character,
  manifest: GrantManifest,
  grantSourceId?: string,
): Character {
  let result = { ...character };

  // 1. Apply stat bonuses to characteristic bonus sub-field
  if (Object.keys(manifest.statBonuses).length > 0) {
    const chars = { ...result.characteristics };
    for (const [stat, bonus] of Object.entries(manifest.statBonuses)) {
      const key = stat as Characteristic;
      if (chars[key]) {
        chars[key] = {
          ...chars[key],
          bonus: chars[key].bonus + bonus,
        };
      }
    }
    result = { ...result, characteristics: chars };
  }

  // 2. Apply skills — add new or upgrade rank
  if (manifest.skills.length > 0) {
    const skills = { ...result.skills };
    for (const sg of manifest.skills) {
      const ref = getSkillReferenceByName(sg.name);
      if (!ref) continue;
      const normalizedRank = clampSkillRank(ref, sg.rank);
      const existingRank = skills[ref.key]?.rank ?? 0;
      if (normalizedRank > existingRank) {
        skills[ref.key] = { rank: normalizedRank };
      }
    }
    result = { ...result, skills };
  }

  // 3. Apply abilities — add if not already owned
  if (manifest.abilities.length > 0) {
    const abilities = {
      ...result.abilities,
      abilities: [...result.abilities.abilities],
    };
    for (const ag of manifest.abilities) {
      const lower = ag.name.toLocaleLowerCase("pl-PL");
      const alreadyOwned = ag.abilityId
        ? abilities.abilities.some((a) => a.abilityId === ag.abilityId)
        : abilities.abilities.some(
            (a) => resolveAbility(a).name.toLocaleLowerCase("pl-PL") === lower,
          );
      if (!alreadyOwned) {
        abilities.abilities.push({
          abilityId: ag.abilityId,
          name: ag.abilityId ? undefined : ag.name,
          description: ag.abilityId ? undefined : ag.description,
          isPassive: ag.abilityId ? undefined : ag.isPassive,
          puCost: undefined,
          bought: false,
          grantedBySourceIds: grantSourceId ? [grantSourceId] : [],
          hasHelperNote: undefined,
          helperNote: undefined,
        });
      }
    }
    result = { ...result, abilities };
  }

  if (grantSourceId) {
    const effects: UnifiedGrantEffects = {
      // Why: creation-time grants must enter the same source ledger as later
      // decisions, otherwise ownership/refund math is incomplete.
      statBonuses: manifest.statBonuses,
      skillRanks: manifest.skills
        .map((entry) => {
          const reference = getSkillReferenceByName(entry.name);
          if (!reference) return null;
          return { skillKey: reference.key, rank: entry.rank };
        })
        .filter((entry): entry is { skillKey: string; rank: number } =>
          Boolean(entry?.skillKey),
        ),
      abilities: manifest.abilities
        .map((entry) => resolveAbility(entry).abilityId)
        .filter((abilityId): abilityId is string => Boolean(abilityId))
        .map((abilityId) => ({ abilityId })),
    };
    result = {
      ...result,
      grantLedger: applyGrantBundle(result.grantLedger, {
        sourceId: grantSourceId,
        effects,
      }),
    };
  }

  return result;
}
