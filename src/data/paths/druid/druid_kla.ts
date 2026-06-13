import { SCHOOL_POWIETRZE } from "@/data/abilities/classes/schools/powietrze";
import { PATH_DRUID_KLA_ABILITIES } from "@/data/abilities/paths/druid/druid_kla";
import type { ClassPathDefinition } from "@/data/paths/types";
import { ABILITY_SCHOOL_ID, CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

export const PATH_DRUID_DRUID_KLA: ClassPathDefinition = {
  classId: CLASS_ID.druid,
  pathId: CLASS_PATH_ID.druid_druid_kla,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz:",
      options: [
        {
          optionId: "druid-kla-formy-i-moc",
          title: "Wężowe Formy i Moc Natury",
          grants: {
            statBonuses: { INT: 5, AGY: 2, SPT: -2 },
            abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.powietrze],
            abilitySchoolCircleUnlocks: [
              { schoolId: ABILITY_SCHOOL_ID.powietrze, circle: 2 },
            ],
            abilities: [
              PATH_DRUID_KLA_ABILITIES.wezowe_formy,
              PATH_DRUID_KLA_ABILITIES.moc_natury,
              SCHOOL_POWIETRZE.abilities.pocisk_blyskawic,
            ],
          },
        },
      ],
    },
    {
      level: 4,
      chooseCount: 1,
      prompt: "Poziom 4: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "druid-kla-placzace-weze",
          title: "Plączące węże",
          grants: {
            abilities: [PATH_DRUID_KLA_ABILITIES.placzace_weze],
          },
        },
        {
          optionId: "druid-kla-grom-z-jasnego-nieba",
          title: "Grom z jasnego nieba",
          grants: {
            abilities: [PATH_DRUID_KLA_ABILITIES.grom_z_jasnego_nieba],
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
          optionId: "druid-kla-druidyczny-sen",
          title: "Druidyczny Sen",
          grants: {
            abilities: [PATH_DRUID_KLA_ABILITIES.druidyczny_sen],
          },
        },
        {
          optionId: "druid-kla-dusiciel",
          title: "Dusiciel",
          grants: {
            abilities: [PATH_DRUID_KLA_ABILITIES.dusiciel],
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
          optionId: "druid-kla-weze-to-musza-byc-weze",
          title: "Węże, to muszą być węże",
          grants: {
            abilities: [PATH_DRUID_KLA_ABILITIES.weze_to_musza_byc_weze],
          },
        },
        {
          optionId: "druid-kla-zwinne-wicie",
          title: "Zwinne wicie",
          grants: {
            abilities: [PATH_DRUID_KLA_ABILITIES.zwinne_wicie],
          },
        },
      ],
    },
    {
      level: 17,
      chooseCount: 1,
      prompt: "Poziom 17: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "druid-kla-paraliz",
          title: "Paraliż",
          grants: {
            abilities: [PATH_DRUID_KLA_ABILITIES.paraliz],
          },
        },
        {
          optionId: "druid-kla-gruczoly-jadowe",
          title: "Gruczoły Jadowe",
          grants: {
            abilities: [PATH_DRUID_KLA_ABILITIES.gruczoly_jadowe],
          },
        },
      ],
    },
    {
      level: 22,
      chooseCount: 1,
      prompt: "Poziom 22: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "druid-kla-objecia-koszmaru",
          title: "Objęcia Koszmaru",
          grants: {
            abilities: [PATH_DRUID_KLA_ABILITIES.objecia_koszmaru],
          },
        },
        {
          optionId: "druid-kla-oczyszczony-druid-kla",
          title: "Oczyszczony Druid Kła",
          grants: {
            abilities: [PATH_DRUID_KLA_ABILITIES.oczyszczony_druid_kla],
          },
        },
      ],
    },
  ],
};
