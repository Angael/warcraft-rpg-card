/**
 * Why: a believable created character for stories (sheet tabs, tiles, cards) without the wizard.
 * Use in: Storybook only, via `seedMockCharacter()` before rendering store-connected components.
 */
import { schoolAbilities } from "@/domain/abilities/handbookAbilities";
import { setZandalariLoa } from "@/domain/character/zandalariLoa";
import { fillDerivedFields } from "@/domain/save/saveV2";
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
  return fillDerivedFields({
    ...c,
    name: "Grommash Krwawy Kieł",
    raceId: "race:orkowie",
    classId: "class:wojownik",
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
      abilities: abilityIds.map((abilityId) => ({ abilityId, bought: true })),
    },
    isCreated: true,
  });
}

/** A Zandalari druid whose Loa (Torga) gives 3 PU for active abilities only, 2 of them spent. */
export function createAbilityPoolCharacter(): Character {
  const c = createMockCharacter();
  return fillDerivedFields(
    setZandalariLoa(
      {
        ...c,
        name: "Zen'jala",
        raceId: "race:trolle_zandalari",
        classId: "class:druid",
        abilities: {
          ...c.abilities,
          abilities: [
            { abilityId: "ability:dzikosc:forma_morsa", bought: true },
            ...schoolAbilities("abilitySchool:odnowienie")
              .filter((ability) => !ability.isPassive && ability.puCost === 1)
              .slice(0, 1)
              .map((ability) => ({ abilityId: ability.id, bought: true })),
          ],
        },
      },
      "torga",
    ),
  );
}

export function seedMockCharacter() {
  useCharacterStore.setState({ character: createMockCharacter() });
}
