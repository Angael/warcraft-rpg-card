/** Dalinar with a ridden horse, a stabled one and two summoned creatures. Stories only. */
import { gearFromText } from "@/domain/character/gear";
import { loadDalinar } from "@/storybook/CharacterFixture";
import type { Companion, CompanionBonus } from "@/types/companions";

const companion = (
  id: string,
  kind: Companion["kind"],
  change: Partial<Companion>,
): Companion => ({
  id,
  kind,
  name: "",
  health: null,
  active: true,
  note: "",
  ...change,
});

export const STORY_COMPANIONS: Companion[] = [
  companion("horse", "mount", {
    creatureId: "creature:wierzchowiec_bojowy_duzy",
    name: "Gallant",
    health: 9,
    armorId: "item:zbroja_lekka",
    note: "Boi się ognia.",
  }),
  companion("bones", "mount", {
    creatureId: "creature:kosciany_wierzchowiec",
    baseCreatureId: "creature:wierzchowiec_elitarny_lekki_sredni",
    active: false,
  }),
  companion("pet", "summon", {
    creatureId: "creature:ofensywny_przywolany",
    name: "Zgryz",
  }),
  companion("air", "summon", {
    creatureId: "creature:zywiolak_powietrza_przywolany",
    health: 4,
  }),
];

export const STORY_BONUSES: CompanionBonus[] = [
  {
    id: "witch",
    name: "Wiedźma",
    active: true,
    scope: { kind: "summon" },
    changes: { attackChance: "+5", attackDamage: "+1" },
    text: "+1 Odporności na Magię",
  },
  {
    id: "rage",
    name: "Dziki szał",
    active: true,
    scope: { companionId: "pet" },
    changes: { health: "+4", STR: "+10", dodge: "-10", attackDamage: "+1d4" },
    text: "",
  },
  {
    id: "tailwind",
    name: "Pomyślny wiatr",
    active: false,
    scope: { companionId: "air" },
    changes: { move: "+1", charge: "+1", run: "+1" },
    text: "",
  },
  {
    id: "training",
    name: "Tresura",
    active: true,
    scope: { companionId: "horse" },
    changes: { courage: "+10", armor: "+1", run: "+2" },
    text: "",
  },
];

export const loadRider = async () => {
  const { character } = await loadDalinar();
  return {
    character: {
      ...character,
      gear: [
        ...character.gear,
        ...[
          "Namiot 3 j",
          "7x Racja żywnościowa 2,1 j",
          "Hełm zapasowy 1 j",
        ].map((line) => ({ ...gearFromText(line), carriedBy: "horse" })),
      ],
      companions: STORY_COMPANIONS,
      riddenCompanionId: "horse",
      companionBonuses: STORY_BONUSES,
    },
  };
};
