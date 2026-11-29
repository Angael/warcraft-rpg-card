import { SCHOOL_PRAWA_MIKSTUR } from "@/data/abilities/classes/schools/prawa_mikstur";
import { SCHOOL_ZABOJSTWO } from "@/data/abilities/classes/schools/zabojstwo";
import { LOTR_TALENT_ABILITIES } from "@/data/abilities/classes/talents/lotr";
import { PATH_TRUCICIEL_ABILITIES } from "@/data/abilities/paths/lotr/truciciel";
import type { ClassPathDefinition } from "@/data/paths/types";
import { ABILITY_SCHOOL_ID, CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

export const PATH_LOTR_TRUCICIEL: ClassPathDefinition = {
  classId: CLASS_ID.lotr,
  pathId: CLASS_PATH_ID.lotr_truciciel,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz:",
      options: [
        {
          optionId: "truciciel-podstawy",
          title: "Podstawy Truciciela",
          grants: {
            statBonuses: { AGY: 3, INT: 4 },
            abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.prawa_mikstur],
            alchemyFreeRecipeSlots: [{ circle: 1, count: 2 }],
            abilities: [
              SCHOOL_PRAWA_MIKSTUR.abilities.herbalizm,
              SCHOOL_ZABOJSTWO.abilities.trucizny_na_bronie,
              SCHOOL_PRAWA_MIKSTUR.abilities.specyficzne_wywary,
              SCHOOL_PRAWA_MIKSTUR.abilities.doswiadczenie_polowe,
              PATH_TRUCICIEL_ABILITIES.trwale_trucizny,
            ],
          },
        },
      ],
    },
    {
      level: 4,
      chooseCount: 1,
      prompt: "Poziom 4: Otrzymujesz:",
      options: [
        {
          optionId: "truciciel-zestaw-malego-alchemika",
          title: "Zestaw Małego Alchemika",
          grants: {
            alchemyFreeRecipeSlots: [{ circle: 1, count: 2 }],
            abilities: [
              PATH_TRUCICIEL_ABILITIES.zestaw_malego_alchemika,
              PATH_TRUCICIEL_ABILITIES.dodatkowe_mikstury_1,
            ],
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
          optionId: "truciciel-dlugotrwale-trucizny",
          title: "Wytrzymałe Trucizny",
          grants: {
            abilities: [PATH_TRUCICIEL_ABILITIES.dlugotrwale_trucizny],
          },
        },
        {
          optionId: "truciciel-wytrwaly-zielarz",
          title: "Wytrwały Zielarz",
          grants: {
            statBonuses: { INT: 3 },
            alchemyFreeRecipeSlots: [
              { circle: 1, count: 1 },
              { circle: 2, count: 1 },
            ],
            abilities: [PATH_TRUCICIEL_ABILITIES.wytrwaly_zielarz],
          },
        },
      ],
    },
    {
      level: 13,
      chooseCount: 1,
      prompt: "Poziom 13: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "truciciel-lepsze-trucizny",
          title: "Lepsze Trucizny",
          grants: {
            abilities: [PATH_TRUCICIEL_ABILITIES.lepsze_trucizny],
          },
        },
        {
          optionId: "truciciel-prawdziwy-alchemik",
          title: "Prawdziwy Alchemik",
          grants: {
            // PDF p.91: Circle III of the Alchemy book + 3 PU for its content.
            abilitySchoolCircleUnlocks: [
              { schoolId: ABILITY_SCHOOL_ID.prawa_mikstur, circle: 3 },
            ],
            pointsBonuses: { alchemyRecipePu: 3 },
            abilities: [PATH_TRUCICIEL_ABILITIES.prawdziwy_alchemik],
          },
        },
      ],
    },
    {
      level: 16,
      chooseCount: 1,
      prompt: "Poziom 16: Otrzymujesz:",
      options: [
        {
          optionId: "truciciel-zatruta-precyzja-i-premie",
          title: "Zatruta Precyzja i premie alchemiczne",
          parameters: [
            {
              parameterId: "selectedCharacteristicA",
              label: "Wybierz cechę (+2, wybór 1/3)",
              kind: "characteristic",
            },
            {
              parameterId: "selectedCharacteristicB",
              label: "Wybierz cechę (+2, wybór 2/3)",
              kind: "characteristic",
            },
            {
              parameterId: "selectedCharacteristicC",
              label: "Wybierz cechę (+2, wybór 3/3)",
              kind: "characteristic",
            },
          ],
          grants: {
            selectedCharacteristicBonuses: [
              { parameterId: "selectedCharacteristicA", amount: 2 },
              { parameterId: "selectedCharacteristicB", amount: 2 },
              { parameterId: "selectedCharacteristicC", amount: 2 },
            ],
            alchemyFreeRecipeSlots: [
              { circle: 2, count: 2 },
              { circle: 3, count: 1 },
            ],
            abilities: [
              PATH_TRUCICIEL_ABILITIES.zatruta_precyzja,
              PATH_TRUCICIEL_ABILITIES.dodatkowe_mikstury_2_3,
            ],
          },
        },
      ],
    },
    {
      level: 21,
      chooseCount: 1,
      prompt: "Poziom 21: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "truciciel-przygotowany-truciciel",
          title: "Przygotowany Truciciel",
          grants: {
            abilities: [PATH_TRUCICIEL_ABILITIES.przygotowany_truciciel],
          },
        },
        {
          optionId: "truciciel-niesamowity-konsument",
          title: "Niesamowity Konsument",
          grants: {
            abilities: [PATH_TRUCICIEL_ABILITIES.niesamowity_konsument],
            abilityOrDuplicatePu: {
              ability: LOTR_TALENT_ABILITIES.czesty_konsument,
              generalPu: 2,
            },
          },
        },
      ],
    },
  ],
};
