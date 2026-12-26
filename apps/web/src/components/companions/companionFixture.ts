/** Dalinar with a ridden horse, a hidden one and two summoned creatures. Stories only. */
import { gearFromText } from "@/domain/character/gear";
import { loadDalinar } from "@/storybook/CharacterFixture";
import type { Companion } from "@/types/companions";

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
    modifications: {
      changes: { courage: "+10", armor: "+1", run: "15" },
    },
  }),
  companion("bones", "mount", {
    creatureId: "creature:kosciany_wierzchowiec",
    baseCreatureId: "creature:wierzchowiec_elitarny_lekki_sredni",
    active: false,
  }),
  companion("pet", "summon", {
    creatureId: "creature:ofensywny_przywolany",
    name: "Zgryz",
    modifications: {
      changes: {
        attackChance: "+5",
        attackDamage: "+1d4",
        health: "40",
        STR: "+10",
        dodge: "-10",
      },
      abilities: [
        { name: "Od Wiedźmy", text: "+1 Odporności na Magię." },
        { name: "Wściekłość", text: "Po trafieniu zyskuje +5 do ataku." },
      ],
    },
  }),
  companion("air", "summon", {
    creatureId: "creature:zywiolak_powietrza_przywolany",
    health: 4,
  }),
  companion("air2", "summon", {
    creatureId: "creature:zywiolak_powietrza_przywolany",
  }),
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
    },
  };
};
