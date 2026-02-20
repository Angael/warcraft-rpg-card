import { DRUID_TALENT_ABILITIES } from "@/data/abilities/classes/talents";
import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { TalentDecisionDefinition } from "@/types/talentProgression";

export const DRUID_TALENT_DECISIONS: readonly TalentDecisionDefinition[] = [
  {
    tier: 5,
    chooseCount: 1,
    prompt: "Poziom 5: Wybierz 1 z ponizszych talentow",
    options: [
      {
        optionId: "wieksze_orzezwienie",
        title: "Wieksze Orzezwienie",
        description:
          "Runtime: Orzezwienie ma krotszy cooldown i przywraca dodatkowa Energie celowi.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.wieksze_orzezwienie] },
      },
      {
        optionId: "symbioza",
        title: "Symbioza",
        description:
          "Runtime: Orzezwienie przywraca Energie sojusznikowi i Druidowi oraz usuwa koszt Energii.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.symbioza] },
      },
      {
        optionId: "naturalna_korelacja",
        title: "Naturalna Korelacja",
        description:
          "Runtime: Orzezwienie moze dzialac w formie zwierzecej i wzmacnia kolejny atak podstawowy.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.naturalna_korelacja] },
      },
      {
        optionId: "oczyszczajace_wody",
        title: "Oczyszczajace Wody",
        description:
          "Runtime: Orzezwienie dodatkowo oczyszcza i przywraca Zycie celowi.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.oczyszczajace_wody] },
      },
    ],
  },
  {
    tier: 10,
    chooseCount: 1,
    prompt: "Poziom 10: Wybierz 1 specjalizacje",
    options: [
      {
        optionId: "straznik_rownowagi",
        title: "Straznik Rownowagi",
        description: "Odblokowuje Krag III Rownowagi (+5 szansy runtime).",
        isPassive: true,
        grants: {
          abilities: [DRUID_TALENT_ABILITIES.straznik_rownowagi],
          abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.rownowaga],
          abilitySchoolCircleUnlocks: [
            { schoolId: ABILITY_SCHOOL_ID.rownowaga, circle: 3 },
          ],
        },
      },
      {
        optionId: "druid_pazura",
        title: "Druid Pazura",
        description: "Odblokowuje Krag III Dzikosci (+5 szansy runtime).",
        isPassive: true,
        grants: {
          abilities: [DRUID_TALENT_ABILITIES.druid_pazura],
          abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.dzikosc],
          abilitySchoolCircleUnlocks: [
            { schoolId: ABILITY_SCHOOL_ID.dzikosc, circle: 3 },
          ],
        },
      },
      {
        optionId: "wielki_uzdrowiciel",
        title: "Wielki Uzdrowiciel",
        description: "Odblokowuje Krag III Odnowienia (+5 szansy runtime).",
        isPassive: true,
        grants: {
          abilities: [DRUID_TALENT_ABILITIES.wielki_uzdrowiciel],
          abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.odnowienie],
          abilitySchoolCircleUnlocks: [
            { schoolId: ABILITY_SCHOOL_ID.odnowienie, circle: 3 },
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
        optionId: "kompost",
        title: "Kompost",
        description:
          "Runtime: zadanie obrazen wzmacnia kolejna zdolnosc leczaca.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.kompost] },
      },
      {
        optionId: "oczy_ziemi",
        title: "Oczy Ziemi",
        description:
          "Runtime warunkowy: przy Ksiezycu bonus do krytyka, przy Sloncu bonus do maksymalnego Zycia.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.oczy_ziemi] },
      },
      {
        optionId: "drzewiec",
        title: "Drzewiec",
        description: "Aktywna zdolnosc przywolania Drzewca.",
        isPassive: false,
        grants: { abilities: [DRUID_TALENT_ABILITIES.drzewiec] },
      },
    ],
  },
  {
    tier: 20,
    chooseCount: 1,
    prompt: "Poziom 20: Wybierz 1 z ponizszych talentow",
    options: [
      {
        optionId: "niebieskie_dziecko",
        title: "Niebieskie Dziecko",
        description: "Runtime: Ksiezycowy Ogien leczy rzucajacego.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.niebieskie_dziecko] },
      },
      {
        optionId: "zwierzeca_dusza",
        title: "Zwierzeca Dusza",
        description:
          "Runtime: transformacje moga byc aktywowane jako akcja darmowa (z limitem).",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.zwierzeca_dusza] },
      },
      {
        optionId: "oslona_dziczy",
        title: "Oslona Dziczy",
        description:
          "Runtime: przy niskim zyciu daje Oslone i warunkowa regeneracje.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.oslona_dziczy] },
      },
      {
        optionId: "odnowienie",
        title: "Odnowienie",
        description: "Aktywna zdolnosc regeneracji Energii/Zycia.",
        isPassive: false,
        grants: { abilities: [DRUID_TALENT_ABILITIES.odnowienie] },
      },
    ],
  },
  {
    tier: 25,
    chooseCount: 1,
    prompt: "Poziom 25: Wybierz 1 z ponizszych talentow",
    options: [
      {
        optionId: "potega_znakow",
        title: "Potega Znakow",
        description: "Runtime: Znak moze objac 2 sojusznikow.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.potega_znakow] },
      },
      {
        optionId: "bardzo_gwaltowny_wzrost",
        title: "Bardzo Gwaltowny Wzrost",
        description:
          "Runtime: wariant Gwaltownego Wzrostu z dodatkowym leczeniem, kosztem i cooldownem.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.bardzo_gwaltowny_wzrost] },
      },
      {
        optionId: "konstelacja",
        title: "Konstelacja",
        description:
          "Runtime: przy wysokiej Energii zdolnosci ofensywne zadaja dodatkowe obrazenia.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.konstelacja] },
      },
      {
        optionId: "dzikie_odnowienie",
        title: "Dzikie Odnowienie",
        description:
          "Runtime: Dzika Regeneracja staje sie stanem i traci koszt Energii.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.dzikie_odnowienie] },
      },
    ],
  },
];
