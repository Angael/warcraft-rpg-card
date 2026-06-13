import { SCHOOL_KSIEGA_MOCY_TAJEMNYCH } from "@/data/abilities/classes/schools/ksiega_mocy_tajemnych";
import { PATH_KAPLAN_TYTANOW_ABILITIES } from "@/data/abilities/paths/kaplan/kaplan_tytanow";
import type { ClassPathDefinition } from "@/data/paths/types";
import { ABILITY_SCHOOL_ID, CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

// TODO(sourcebook): Ścieżka Porządku removes Księga Cienia access and refunds
// its spent PU. The grant model can add ownership/unlocks but cannot yet revoke
// a default class school or issue targeted school refunds, so this is preserved
// in the path ability text only.
export const PATH_KAPLAN_KAPLAN_TYTANOW: ClassPathDefinition = {
  classId: CLASS_ID.kaplan,
  pathId: CLASS_PATH_ID.kaplan_kaplan_tytanow,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz:",
      options: [
        {
          optionId: "kaplan-tytanow-sciezka-porzadku",
          title: "Ścieżka Porządku",
          grants: {
            statBonuses: { INT: 4 },
            abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.ksiega_mocy_tajemnych],
            abilitySchoolCircleUnlocks: [
              { schoolId: ABILITY_SCHOOL_ID.ksiega_mocy_tajemnych, circle: 2 },
            ],
            abilities: [
              PATH_KAPLAN_TYTANOW_ABILITIES.sciezka_porzadku,
              PATH_KAPLAN_TYTANOW_ABILITIES.dar_stworcow,
              SCHOOL_KSIEGA_MOCY_TAJEMNYCH.abilities.tajemny_wybuch,
              SCHOOL_KSIEGA_MOCY_TAJEMNYCH.abilities.blysk,
              SCHOOL_KSIEGA_MOCY_TAJEMNYCH.abilities.tajemne_pociski,
              SCHOOL_KSIEGA_MOCY_TAJEMNYCH.abilities.tajemna_eksplozja,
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
          optionId: "kaplan-tytanow-wybuch-i-przeplyw",
          title: "Wybuch Tajemnego Światła i Przepływ Mocy",
          grants: {
            statBonuses: { INT: 2, SPT: 2 },
            abilities: [
              PATH_KAPLAN_TYTANOW_ABILITIES.wybuch_tajemnego_swiatla,
              PATH_KAPLAN_TYTANOW_ABILITIES.przeplyw_mocy,
            ],
          },
        },
      ],
    },
    {
      level: 7,
      chooseCount: 1,
      prompt: "Poziom 7: Otrzymujesz:",
      options: [
        {
          optionId: "kaplan-tytanow-talent-maga",
          title: "Talent Maga",
          grants: {
            abilities: [PATH_KAPLAN_TYTANOW_ABILITIES.talent_maga],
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
          optionId: "kaplan-tytanow-nova-swiatla",
          title: "Nova Światła",
          grants: {
            abilities: [PATH_KAPLAN_TYTANOW_ABILITIES.nova_swiatla],
          },
        },
        {
          optionId: "kaplan-tytanow-sprzezenie-tajemne",
          title: "Sprzężenie Tajemne",
          grants: {
            abilities: [PATH_KAPLAN_TYTANOW_ABILITIES.sprzezenie_tajemne],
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
          optionId: "kaplan-tytanow-zywiolak-swiata",
          title: "Żywiołak Świata",
          grants: {
            abilities: [PATH_KAPLAN_TYTANOW_ABILITIES.zywiolak_swiata],
          },
        },
        {
          optionId: "kaplan-tytanow-zywiolak-tajemny",
          title: "Żywiołak Tajemny",
          grants: {
            abilities: [PATH_KAPLAN_TYTANOW_ABILITIES.zywiolak_tajemny],
          },
        },
      ],
    },
    {
      level: 23,
      chooseCount: 1,
      prompt: "Poziom 23: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "kaplan-tytanow-blogoslawienstwo-panteonu",
          title: "Błogosławieństwo Panteonu",
          grants: {
            abilities: [
              PATH_KAPLAN_TYTANOW_ABILITIES.blogoslawienstwo_panteonu,
            ],
          },
        },
        {
          optionId: "kaplan-tytanow-moc-opiekunow",
          title: "Moc Opiekunów",
          grants: {
            abilities: [PATH_KAPLAN_TYTANOW_ABILITIES.moc_opiekunow],
          },
        },
      ],
    },
  ],
};
