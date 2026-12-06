import { schoolAbilities } from "@/domain/abilities/handbookAbilities";
/**
 * Why: a believable created character for stories (sheet tabs, tiles, cards) without the wizard.
 * Use in: Storybook only, via `seedMockCharacter()` before rendering store-connected components.
 */
import { applyDerivedFields } from "@/domain/character/persistence";
import { useCharacterStore } from "@/store/characterStore";
import { type Character, createDefaultCharacter } from "@/types/character";

const BASES: Record<string, number> = {
  WS: 42,
  BS: 31,
  STR: 38,
  AGY: 35,
  STA: 40,
  INT: 25,
  SPT: 28,
  PER: 33,
  CHA: 22,
};

export function createMockCharacter(): Character {
  const c = createDefaultCharacter();
  for (const [k, v] of Object.entries(BASES)) {
    const ch = c.characteristics[k as keyof typeof c.characteristics];
    if (ch) ch.base = v;
  }
  const abilityIds = schoolAbilities("abilitySchool:orez")
    .map((ability) => ability.id)
    .slice(0, 5);
  return applyDerivedFields({
    ...c,
    name: "Grommash Krwawy Kieł",
    raceId: "orkowie" as Character["raceId"],
    classId: "wojownik",
    experience: { level: 5, currentXP: 340, sessionRawXP: 0 },
    profession: "Najemnik",
    affiliation: "Horda",
    background:
      "Weteran wojen z Przymierzem, szuka honoru na dawnych polach bitew.",
    weapons: [
      {
        name: "Topór bojowy",
        type: "melee",
        damage: "2k6+3",
        hitModifier: 5,
        count: 1,
        weight: 4,
        notes: "Dwuręczny",
      },
      {
        name: "Kusza",
        type: "ranged",
        damage: "1k10+2",
        hitModifier: 0,
        count: 1,
        weight: 3,
        notes: "Zasięg 30 m",
      },
    ],
    abilities: {
      ...c.abilities,
      abilities: abilityIds.map((abilityId) => ({ abilityId })),
    },
    isCreated: true,
  });
}

export function seedMockCharacter() {
  useCharacterStore.setState({ character: createMockCharacter() });
}
