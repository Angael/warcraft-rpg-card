import { resolveAbility } from "@/lib/abilityCatalog";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
import { applyGrantBundle } from "@/lib/grants/engine";
import {
  clampSkillRank,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import type { GrantManifest } from "@/types/grants";
import type { UnifiedGrantEffects } from "@/types/grants/unified";

// Why this file still exists:
// character creation currently emits legacy GrantManifest shape. This adapter
// keeps that contract while routing real mutations through unified grant paths.

const normalizeManifestToUnifiedEffects = (
  character: Character,
  manifest: GrantManifest,
): UnifiedGrantEffects => ({
  statBonuses: manifest.statBonuses,
  skillRanks: manifest.skills
    .map((entry) => {
      const reference = getSkillReferenceByName(entry.name);
      if (!reference) return null;
      const rank = clampSkillRank(reference, entry.rank);
      const previousRank = character.skills[reference.key]?.rank ?? 0;
      if (rank <= previousRank) return null;
      return { skillKey: reference.key, rank, previousRank };
    })
    .filter(
      (
        entry,
      ): entry is { skillKey: string; rank: number; previousRank: number } =>
        Boolean(entry?.skillKey),
    ),
  abilities: manifest.abilities
    .map((entry) => entry.abilityId)
    .filter((abilityId): abilityId is string => Boolean(abilityId))
    .map((abilityId) => ({ abilityId })),
});

const applyCustomNoIdAbilities = (
  character: Character,
  manifest: GrantManifest,
  grantSourceId?: string,
): Character => {
  const customAbilities = manifest.abilities.filter(
    (entry) => !entry.abilityId,
  );
  if (customAbilities.length === 0) return character;

  const abilities = {
    ...character.abilities,
    abilities: [...character.abilities.abilities],
  };
  for (const entry of customAbilities) {
    const lower = entry.name.toLocaleLowerCase("pl-PL");
    const alreadyOwned = abilities.abilities.some(
      (ability) =>
        resolveAbility(ability).name.toLocaleLowerCase("pl-PL") === lower,
    );
    if (alreadyOwned) continue;
    abilities.abilities.push({
      name: entry.name,
      description: entry.description,
      isPassive: entry.isPassive,
      bought: false,
      grantedBySourceIds: grantSourceId ? [grantSourceId] : [],
    });
  }

  return { ...character, abilities };
};

export function applyGrants(
  character: Character,
  manifest: GrantManifest,
  grantSourceId?: string,
): Character {
  const sourceId = grantSourceId ?? manifest.source;
  const effects = normalizeManifestToUnifiedEffects(character, manifest);

  // Canonical effect application for stats/skills/ID-based abilities.
  let result = applyUnifiedGrantEffectsToCharacter(
    character,
    effects,
    sourceId,
  );
  if (sourceId) {
    result = {
      ...result,
      grantLedger: applyGrantBundle(result.grantLedger, { sourceId, effects }),
    };
  }

  // Legacy fallback for custom abilities without IDs.
  return applyCustomNoIdAbilities(result, manifest, sourceId);
}
