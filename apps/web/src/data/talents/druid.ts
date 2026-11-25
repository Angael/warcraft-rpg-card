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
          "Orzeźwienia można teraz użyć raz na 3 tury. Przywraca dodatkowo 2 punkt Energii celowi.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.wieksze_orzezwienie] },
      },
      {
        optionId: "symbioza",
        title: "Symbioza",
        description:
          "Orzeźwienia można teraz użyć raz na 5 tur, ale przywraca Energię zarówno sojusznikowi, jak i rzucającemu Druidowi. Usuwa koszt Energii tej zdolności.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.symbioza] },
      },
      {
        optionId: "naturalna_korelacja",
        title: "Naturalna Korelacja",
        description:
          "Orzeźwienia można użyć w formie zwierzęcej. Po rzuceniu Orzeźwienia szansa na sukces kolejnego ataku podstawowego jest zwiększona o +10, a jego obrażenia o +1/20 SPT.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.naturalna_korelacja] },
      },
      {
        optionId: "oczyszczajace_wody",
        title: "Oczyszczajace Wody",
        description:
          "Orzeźwienie powoduje na celu efekt oczyszczenie i przywrócenie mu 1d4 punktów Życia.",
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
        description:
          "Pozwala na wykupienie zdolności Kręgu III typu Równowagi. Zwiększa szansę na sukces wszystkich zdolności typu Równowagi o 5.",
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
        description:
          "Pozwala na wykupienie zdolności Kręgu III typu Dzikość. Zwiększa szansę na sukces wszystkich zdolności typu Dzikość o 5.",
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
        description:
          "Pozwala na wykupienie zdolności Kręgu III typu Odnowienie. Zwiększa szansę na sukces wszystkich zdolności typu Odnowienie o 5.",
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
          "Zadanie obrażeń wrogowi zwiększa skuteczność kolejnej zdolności leczącej o +3 lub +1 w przypadku efektów: obszarowe, pierścień, stożek, rozbłysk (efekt nie kumuluje się).",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.kompost] },
      },
      {
        optionId: "oczy_ziemi",
        title: "Oczy Ziemi",
        description:
          "Kiedy na niebie świeci Księżyc, twoja szansa na obrażenia krytyczne rośnie o 4%, a kiedy świeci Słońce, twoje maksymalne Życie rośnie o 4.",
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
        description:
          "Księżycowy Ogień przywraca rzucającemu 1d4+1/20 SPT punkty Życia.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.niebieskie_dziecko] },
      },
      {
        optionId: "zwierzeca_dusza",
        title: "Zwierzeca Dusza",
        description:
          "Kiedy używasz zdolności typu transformacja, możesz użyć jej jako akcji darmowej – efekt ten może aktywować się nie częściej niż raz na 2 tury.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.zwierzeca_dusza] },
      },
      {
        optionId: "oslona_dziczy",
        title: "Oslona Dziczy",
        description:
          "Kiedy życie Druida spada poniżej 1/3 maksymalnej wartości, otrzymuje 4d4+4 punktów Osłony. Na początku twojej kolejnej tury, jeśli nie zostanie ona zniszczona, Druid regeneruje punkty Życia o jej pozostałej wartości. Może aktywować się raz na godzinę.",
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
        title: "Potęga Znaków",
        description: "Działaniem Znaku można teraz objąć 2 sojuszników.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.potega_znakow] },
      },
      {
        optionId: "bardzo_gwaltowny_wzrost",
        title: "Bardzo Gwaltowny Wzrost",
        description:
          "Możesz sprawić, by twój następny „Gwałtowny Wzrost” przywrócił dodatkowo 2d8+4 punktów Życia, ale posiadał koszt zwiększony o 3 Energii. Po użyciu „Gwałtownego Wzrostu” w taki sposób, nie możesz użyć go ponownie przez 3 tury.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.bardzo_gwaltowny_wzrost] },
      },
      {
        optionId: "konstelacja",
        title: "Konstelacja",
        description:
          "Kiedy masz więcej niż 2/3 maksymalnych zasobów Energii, twoje zdolności zadające obrażenia zadają dodatkowo 2+1/20 SPT obrażeń.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.konstelacja] },
      },
      {
        optionId: "dzikie_odnowienie",
        title: "Dzikie Odnowienie",
        description:
          "„Dzika Regeneracja” staje się typem „stan”, trwającym do momentu utraty przytomności lub wyjścia z formy zwierzęcej. Usuwa koszt Energii zdolności.",
        isPassive: true,
        grants: { abilities: [DRUID_TALENT_ABILITIES.dzikie_odnowienie] },
      },
    ],
  },
];
