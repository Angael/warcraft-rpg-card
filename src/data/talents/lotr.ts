import { LOTR_TALENT_ABILITIES } from "@/data/abilities/classes/talents";
import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { TalentDecisionDefinition } from "@/types/talentProgression";

export const LOTR_TALENT_DECISIONS: readonly TalentDecisionDefinition[] = [
  {
    tier: 5,
    chooseCount: 1,
    prompt: "Poziom 5: Wybierz 1 z ponizszych talentow",
    options: [
      {
        optionId: "treningi_sprawnosciowe",
        title: "Treningi Sprawnosciowe",
        description:
          "Zwieksza maksymalne Zycie i Kondycje oraz podnosi Atletyke i Akrobatyke o 1 range.",
        isPassive: true,
        grants: {
          resourceMaxBonuses: { health: 2, stamina: 1 },
          skillRanks: [
            { name: "Atletyka", rank: 1 },
            { name: "Akrobatyka", rank: 1 },
          ],
          abilities: [LOTR_TALENT_ABILITIES.treningi_sprawnosciowe],
        },
      },
      {
        optionId: "czesty_konsument",
        title: "Czesty Konsument",
        description:
          "Talent zadaniowy. Runtime: po spelnieniu warunku mikstury przywracaja o 50% wiecej Zycia i Energii.",
        isPassive: true,
        grants: { abilities: [LOTR_TALENT_ABILITIES.czesty_konsument] },
      },
      {
        optionId: "dziedzictwo_zlodzieja",
        title: "Dziedzictwo Zlodzieja",
        description:
          "Spostrzegawczosc +5 oraz +4 PU podstawowe (z ograniczeniem tematycznym z podrecznika).",
        isPassive: true,
        grants: {
          skillChanceBonuses: [{ skillKey: "spostrzegawczosc", amount: 5 }],
          pointsBonuses: { freeBasicPu: 4 },
          abilities: [LOTR_TALENT_ABILITIES.dziedzictwo_zlodzieja],
        },
      },
      {
        optionId: "patroszacy_strzal",
        title: "Patroszacy Strzal",
        description: "Aktywna zdolnosc strzalu o parametrach z talentu.",
        isPassive: false,
        grants: { abilities: [LOTR_TALENT_ABILITIES.patroszacy_strzal] },
      },
    ],
  },
  {
    tier: 10,
    chooseCount: 1,
    prompt: "Poziom 10: Wybierz 1 specjalizacje",
    options: [
      {
        optionId: "cichy_ale_zabojczy",
        title: "Cichy, ale Zabojczy",
        description: "Odblokowuje Krag III Zabojstwa (+5 szansy runtime).",
        isPassive: true,
        grants: {
          abilities: [LOTR_TALENT_ABILITIES.cichy_ale_zabojczy],
          abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.zabojstwo],
          abilitySchoolCircleUnlocks: [
            { schoolId: ABILITY_SCHOOL_ID.zabojstwo, circle: 3 },
          ],
        },
      },
      {
        optionId: "zabojca_cieni",
        title: "Zabojca Cieni",
        description:
          "Odblokowuje Krag III Mistrzostwa Cieni (+5 szansy runtime).",
        isPassive: true,
        grants: {
          abilities: [LOTR_TALENT_ABILITIES.zabojca_cieni],
          abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.mistrzostwo_cieni],
          abilitySchoolCircleUnlocks: [
            { schoolId: ABILITY_SCHOOL_ID.mistrzostwo_cieni, circle: 3 },
          ],
        },
      },
      {
        optionId: "najwiekszy_szermierz",
        title: "Najwiekszy Szermierz na calym Azeroth",
        description: "Odblokowuje Krag III Walki (+5 szansy runtime).",
        isPassive: true,
        grants: {
          abilities: [LOTR_TALENT_ABILITIES.najwiekszy_szermierz],
          abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.walka],
          abilitySchoolCircleUnlocks: [
            { schoolId: ABILITY_SCHOOL_ID.walka, circle: 3 },
          ],
        },
      },
    ],
  },
  {
    tier: 15,
    chooseCount: 1,
    prompt: "Poziom 15: Wybierz 1 z ponizszych talentow",
    options: [
      {
        optionId: "mistrz_zasadzki",
        title: "Mistrz Zasadzki",
        description:
          "Na poczatku walki automatyczne Ukrycie i bonus +5 do szansy Ukrycia.",
        isPassive: true,
        grants: {
          skillChanceBonuses: [{ skillKey: "ukrycie", amount: 5 }],
          abilities: [LOTR_TALENT_ABILITIES.mistrz_zasadzki],
        },
      },
      {
        optionId: "szybka_trutka",
        title: "Szybka Trutka",
        description:
          "Runtime: zatrucie broni jako darmowa akcja (z limitem) i +1 Punkt Przygotowania.",
        isPassive: true,
        grants: {
          pointsBonuses: { preparationPoints: 1 },
          abilities: [LOTR_TALENT_ABILITIES.szybka_trutka],
        },
      },
      {
        optionId: "popychadlo",
        title: "Popychadlo",
        description:
          "Aktywna zdolnosc odrzucenia celu z dodatkowymi efektami runtime.",
        isPassive: false,
        grants: { abilities: [LOTR_TALENT_ABILITIES.popychadlo] },
      },
      {
        optionId: "grupowe_ukrycie",
        title: "Grupowe Ukrycie",
        description: "Runtime: Ukrycie obejmuje sojusznikow w poblizu.",
        isPassive: true,
        grants: { abilities: [LOTR_TALENT_ABILITIES.grupowe_ukrycie] },
      },
    ],
  },
  {
    tier: 20,
    chooseCount: 1,
    prompt: "Poziom 20: Wybierz 1 z ponizszych talentow",
    options: [
      {
        optionId: "nadbieg",
        title: "Nadbieg",
        description: "Aktywna zdolnosc dajaca dodatkowe 0.5 tury.",
        isPassive: false,
        grants: { abilities: [LOTR_TALENT_ABILITIES.nadbieg] },
      },
      {
        optionId: "przewaga",
        title: "Przewaga",
        description:
          "Runtime: zwiekszony zasieg Szarzy i interakcja z Gwiazdami Cieni.",
        isPassive: true,
        grants: { abilities: [LOTR_TALENT_ABILITIES.przewaga] },
      },
      {
        optionId: "pewny_krok_i_reka_na_spluwie",
        title: "Pewny krok i reka na spluwie",
        description: "Runtime: dodatkowy strzal po ruchu.",
        isPassive: true,
        grants: {
          abilities: [LOTR_TALENT_ABILITIES.pewny_krok_i_reka_na_spluwie],
        },
      },
    ],
  },
  {
    tier: 25,
    chooseCount: 1,
    prompt: "Poziom 25: Wybierz 1 z ponizszych talentow",
    options: [
      {
        optionId: "skupienie_cieni",
        title: "Skupienie Cieni",
        description:
          "Runtime: modyfikuje koszty zdolnosci po wejsciu w Ukrycie.",
        isPassive: true,
        grants: { abilities: [LOTR_TALENT_ABILITIES.skupienie_cieni] },
      },
      {
        optionId: "brudne_sztuczki",
        title: "Brudne Sztuczki",
        description: "Runtime: modyfikuje Garote i Cios ponizej pasa.",
        isPassive: true,
        grants: { abilities: [LOTR_TALENT_ABILITIES.brudne_sztuczki] },
      },
      {
        optionId: "mistrz_uderzenia",
        title: "Mistrz Uderzenia",
        description:
          "Runtime: zwieksza szanse trafien krytycznych przeciw nieaktywnym jeszcze celom.",
        isPassive: true,
        grants: { abilities: [LOTR_TALENT_ABILITIES.mistrz_uderzenia] },
      },
      {
        optionId: "komfort_przede_wszystkim",
        title: "Komfort przede wszystkim",
        description:
          "Runtime: zarzadzanie ladunkami Kombinacji poza bezposrednia walka.",
        isPassive: true,
        grants: { abilities: [LOTR_TALENT_ABILITIES.komfort_przede_wszystkim] },
      },
    ],
  },
];
