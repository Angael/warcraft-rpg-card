import { PATH_PLUGAWICIEL_KRWI_ABILITIES } from "@/data/abilities/paths/czarnoksieznik/plugawiciel_krwi";
import type { ClassPathDefinition } from "@/data/paths/types";
import { ABILITY_SCHOOL_ID, CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

// TODO(sourcebook): Obłąkana Magia Krwi grants +10 Szaleństwa and Skaziciel
// grants leather armor access. The character model has no Szaleństwo pool or
// armor proficiency ledger, so those mechanics are preserved in ability text
// instead of rollback-aware effects.
export const PATH_CZARNOKSIEZNIK_PLUGAWICIEL_KRWI: ClassPathDefinition = {
  classId: CLASS_ID.czarnoksieznik,
  pathId: CLASS_PATH_ID.czarnoksieznik_plugawiciel_krwi,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz:",
      options: [
        {
          optionId: "plugawiciel-krwi-podstawy",
          title: "Obłąkana Magia Krwi, Zasilenie Życiem, -4 SPT, -2 STA",
          grants: {
            statBonuses: { SPT: -4, STA: -2 },
            abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.ksiega_krwi],
            abilities: [
              PATH_PLUGAWICIEL_KRWI_ABILITIES.oblakana_magia_krwi,
              PATH_PLUGAWICIEL_KRWI_ABILITIES.zasilenie_zyciem,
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
          optionId: "plugawiciel-wyssanie-krwi",
          title: "Wyssanie Krwi",
          grants: {
            abilities: [PATH_PLUGAWICIEL_KRWI_ABILITIES.wyssanie_krwi],
          },
        },
        {
          optionId: "plugawiciel-demony-z-krwi",
          title: "Demony z krwi",
          grants: {
            abilities: [PATH_PLUGAWICIEL_KRWI_ABILITIES.demony_z_krwi],
          },
        },
      ],
    },
    {
      level: 9,
      chooseCount: 1,
      prompt: "Poziom 9: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "plugawiciel-rozbryzg",
          title: "Rozbryzg",
          grants: {
            abilities: [PATH_PLUGAWICIEL_KRWI_ABILITIES.rozbryzg],
          },
        },
        {
          optionId: "plugawiciel-skaziciel",
          title: "Skaziciel",
          grants: {
            abilities: [PATH_PLUGAWICIEL_KRWI_ABILITIES.skaziciel],
          },
        },
      ],
    },
    {
      level: 12,
      chooseCount: 1,
      prompt: "Poziom 12: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "plugawiciel-kula-krwi",
          title: "Kula Krwi",
          grants: {
            abilities: [PATH_PLUGAWICIEL_KRWI_ABILITIES.kula_krwi],
          },
        },
        {
          optionId: "plugawiciel-demoniczna-krew",
          title: "Demoniczna Krew",
          grants: {
            abilities: [PATH_PLUGAWICIEL_KRWI_ABILITIES.demoniczna_krew],
          },
        },
      ],
    },
    {
      level: 17,
      chooseCount: 1,
      prompt: "Poziom 17: Otrzymujesz:",
      options: [
        {
          optionId: "plugawiciel-wypalenie-krwi",
          title: "Wypalenie krwi",
          grants: {
            abilities: [PATH_PLUGAWICIEL_KRWI_ABILITIES.wypalenie_krwi],
          },
        },
      ],
    },
    {
      level: 23,
      chooseCount: 1,
      prompt: "Poziom 23: Otrzymujesz:",
      options: [
        {
          optionId: "plugawiciel-fel-w-zylach",
          title: "Fel w żyłach",
          grants: {
            abilities: [PATH_PLUGAWICIEL_KRWI_ABILITIES.fel_w_zylach],
          },
        },
      ],
    },
  ],
};
