import { PATH_MAG_DALARANU_ABILITIES } from "@/data/abilities/paths/mag/mag_dalaranu";
import type { ClassPathDefinition } from "@/data/paths/types";
import { CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

// TODO(sourcebook): Mag Dalaranu changes XP coefficients, maximum character
// level, and grants a spellbook with floating saved spell slots. The current
// grant model has no fields for those mechanics, so they are preserved in
// ability text instead of being modeled as rollback-aware effects.
export const PATH_MAG_MAG_DALARANU: ClassPathDefinition = {
  classId: CLASS_ID.mag,
  pathId: CLASS_PATH_ID.mag_mag_dalaranu,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz:",
      options: [
        {
          optionId: "mag-dalaranu-autorytet-i-ksiega",
          title: "Autorytet Kirin Tor i Księga Zaklęć",
          grants: {
            resourceMaxBonuses: { energy: 1 },
            abilities: [
              PATH_MAG_DALARANU_ABILITIES.autorytet_kirin_tor,
              PATH_MAG_DALARANU_ABILITIES.ksiega_zaklec,
            ],
          },
        },
      ],
    },
    {
      level: 3,
      chooseCount: 1,
      prompt: "Poziom 3: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "mag-dalaranu-nauczyciel",
          title: "Nauczyciel",
          grants: {
            statBonuses: { STA: 3 },
            skillRanks: [{ skillKey: "wiedza-o-swiecie", rank: 1 }],
            abilities: [PATH_MAG_DALARANU_ABILITIES.nauczyciel],
          },
        },
        {
          optionId: "mag-dalaranu-pycha-magow",
          title: "Pycha Magów",
          grants: {
            statBonuses: { CHA: 3 },
            skillRanks: [{ skillKey: "zastraszanie", rank: 1 }],
            abilities: [PATH_MAG_DALARANU_ABILITIES.pycha_magow],
          },
        },
      ],
    },
    {
      level: 8,
      chooseCount: 1,
      prompt: "Poziom 8: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "mag-dalaranu-mistrzostwo-pociskow",
          title: "Mistrzostwo Pocisków",
          grants: {
            abilities: [PATH_MAG_DALARANU_ABILITIES.mistrzostwo_pociskow],
          },
        },
        {
          optionId: "mag-dalaranu-przewaga",
          title: "Przewaga",
          grants: {
            abilities: [PATH_MAG_DALARANU_ABILITIES.przewaga],
          },
        },
        {
          optionId: "mag-dalaranu-ksiega-wiekszej-magii",
          title: "Księga Większej Magii",
          grants: {
            abilities: [PATH_MAG_DALARANU_ABILITIES.ksiega_wiekszej_magii],
          },
        },
      ],
    },
    {
      level: 11,
      chooseCount: 1,
      prompt: "Poziom 11: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "mag-dalaranu-dekonstrukcja",
          title: "Dekonstrukcja",
          grants: {
            abilities: [PATH_MAG_DALARANU_ABILITIES.dekonstrukcja],
          },
        },
        {
          optionId: "mag-dalaranu-wirtuoz-magii",
          title: "Wirtuoz Magii",
          grants: {
            abilities: [PATH_MAG_DALARANU_ABILITIES.wirtuoz_magii],
          },
        },
      ],
    },
    {
      level: 16,
      chooseCount: 1,
      prompt: "Poziom 16: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "mag-dalaranu-aura-wiedzy",
          title: "Aura Wiedzy",
          grants: {
            abilities: [PATH_MAG_DALARANU_ABILITIES.aura_wiedzy],
          },
        },
        {
          optionId: "mag-dalaranu-magister-cytadeli",
          title: "Magister Cytadeli",
          grants: {
            abilities: [PATH_MAG_DALARANU_ABILITIES.magister_cytadeli],
          },
        },
      ],
    },
    {
      level: 21,
      chooseCount: 1,
      prompt: "Poziom 21: Otrzymujesz:",
      options: [
        {
          optionId: "mag-dalaranu-arcymag",
          title: "Arcymag",
          grants: {
            abilities: [PATH_MAG_DALARANU_ABILITIES.arcymag],
          },
        },
      ],
    },
  ],
};
