import { SCHOOL_FURIA } from "@/data/abilities/classes/schools/furia";
import { SCHOOL_OREZ } from "@/data/abilities/classes/schools/orez";
import { SCHOOL_PROTEKCJA } from "@/data/abilities/classes/schools/protekcja";
import { WOJOWNIK_TALENT_ABILITIES } from "@/data/abilities/classes/talents";
import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { TalentDecisionDefinition } from "@/types/talentProgression";

export const WOJOWNIK_TALENT_DECISIONS: readonly TalentDecisionDefinition[] = [
  {
    tier: 5,
    chooseCount: 1,
    prompt: "Poziom 5: Wybierz 1 z ponizszych talentow",
    options: [
      {
        optionId: "straszliwy_okrzyk",
        title: "Straszliwy Okrzyk",
        description: "Wojownik wywołuje test na Strach u wybranego celu",
        isPassive: false,
        grants: {
          abilities: [WOJOWNIK_TALENT_ABILITIES.straszliwy_okrzyk],
        },
      },
      {
        optionId: "tratujaca_szarza",
        title: "Tratujaca Szarza",
        description:
          "Szarza moze tratowac jednostki na linii. Obrazenia skaluja sie na wyzszych poziomach.",
        isPassive: true,
        grants: {
          abilities: [WOJOWNIK_TALENT_ABILITIES.tratujaca_szarza],
        },
      },
      {
        optionId: "krzykacz",
        title: "Krzykacz",
        description:
          "Nadaje 4 okrzyki bojowe i zwieksza bazowa wartosc Triumfu o 1.",
        isPassive: true,
        grants: {
          pointsBonuses: { triumfBaseline: 1 },
          abilities: [
            WOJOWNIK_TALENT_ABILITIES.krzykacz,
            SCHOOL_OREZ.abilities.okrzyk_bitewny,
            SCHOOL_FURIA.abilities.demoralizujacy_okrzyk,
            SCHOOL_PROTEKCJA.abilities.prowokujacy_okrzyk,
            SCHOOL_PROTEKCJA.abilities.okrzyk_obronny,
          ],
        },
      },
      {
        optionId: "bohaterski_wizerunek",
        title: "Bohaterski Wizerunek",
        description: WOJOWNIK_TALENT_ABILITIES.bohaterski_wizerunek.description,
        isPassive: true,
        grants: {
          abilities: [WOJOWNIK_TALENT_ABILITIES.bohaterski_wizerunek],
        },
      },
    ],
  },
  {
    tier: 10,
    chooseCount: 1,
    prompt: "Poziom 10: Wybierz 1 specjalizacje",
    options: [
      {
        optionId: "specjalizacja_furia",
        title: "Specjalizacja: Furia",
        description: WOJOWNIK_TALENT_ABILITIES.specjalizacja_furia.description,
        isPassive: true,
        grants: {
          abilities: [WOJOWNIK_TALENT_ABILITIES.specjalizacja_furia],
          abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.furia],
          abilitySchoolCircleUnlocks: [
            { schoolId: ABILITY_SCHOOL_ID.furia, circle: 3 },
          ],
        },
      },
      {
        optionId: "specjalizacja_orez",
        title: "Specjalizacja: Orez",
        description: WOJOWNIK_TALENT_ABILITIES.specjalizacja_orez.description,
        isPassive: true,
        grants: {
          abilities: [WOJOWNIK_TALENT_ABILITIES.specjalizacja_orez],
          abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.orez],
          abilitySchoolCircleUnlocks: [
            { schoolId: ABILITY_SCHOOL_ID.orez, circle: 3 },
          ],
        },
      },
      {
        optionId: "specjalizacja_protekcja",
        title: "Specjalizacja: Protekcja",
        description:
          WOJOWNIK_TALENT_ABILITIES.specjalizacja_protekcja.description,
        isPassive: true,
        grants: {
          abilities: [WOJOWNIK_TALENT_ABILITIES.specjalizacja_protekcja],
          abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.protekcja],
          abilitySchoolCircleUnlocks: [
            { schoolId: ABILITY_SCHOOL_ID.protekcja, circle: 3 },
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
        optionId: "zapas_gniewu",
        title: "Zapas Gniewu",
        description: WOJOWNIK_TALENT_ABILITIES.zapas_gniewu.description,
        isPassive: true,
        grants: { abilities: [WOJOWNIK_TALENT_ABILITIES.zapas_gniewu] },
      },
      {
        optionId: "utrzymanie_pozycji",
        title: "Utrzymanie Pozycji",
        description: WOJOWNIK_TALENT_ABILITIES.utrzymanie_pozycji.description,
        isPassive: true,
        grants: { abilities: [WOJOWNIK_TALENT_ABILITIES.utrzymanie_pozycji] },
      },
      {
        optionId: "smiala_szarza",
        title: "Smiala Szarza",
        description: WOJOWNIK_TALENT_ABILITIES.smiala_szarza.description,
        isPassive: true,
        grants: { abilities: [WOJOWNIK_TALENT_ABILITIES.smiala_szarza] },
      },
      {
        optionId: "smoczy_ryk",
        title: "Smoczy Ryk",
        description: WOJOWNIK_TALENT_ABILITIES.smoczy_ryk.description,
        isPassive: true,
        grants: { abilities: [WOJOWNIK_TALENT_ABILITIES.smoczy_ryk] },
      },
    ],
  },
  {
    tier: 20,
    chooseCount: 1,
    prompt: "Poziom 20: Wybierz 1 z ponizszych talentow",
    options: [
      {
        optionId: "empatyczny_gniew",
        title: "Empatyczny Gniew",
        description: WOJOWNIK_TALENT_ABILITIES.empatyczny_gniew.description,
        isPassive: true,
        grants: { abilities: [WOJOWNIK_TALENT_ABILITIES.empatyczny_gniew] },
      },
      {
        optionId: "heroiczna_szarza",
        title: "Heroiczna Szarza",
        description: WOJOWNIK_TALENT_ABILITIES.heroiczna_szarza.description,
        isPassive: true,
        grants: { abilities: [WOJOWNIK_TALENT_ABILITIES.heroiczna_szarza] },
      },
      {
        optionId: "rozbicie_czaszki",
        title: "Rozbicie Czaszki",
        description: WOJOWNIK_TALENT_ABILITIES.rozbicie_czaszki.description,
        isPassive: false,
        grants: { abilities: [WOJOWNIK_TALENT_ABILITIES.rozbicie_czaszki] },
      },
      {
        optionId: "triumfalny_okrzyk",
        title: "Triumfalny Okrzyk",
        description: WOJOWNIK_TALENT_ABILITIES.triumfalny_okrzyk.description,
        isPassive: false,
        grants: { abilities: [WOJOWNIK_TALENT_ABILITIES.triumfalny_okrzyk] },
      },
    ],
  },
  {
    tier: 25,
    chooseCount: 1,
    prompt: "Poziom 25: Wybierz 1 z ponizszych talentow",
    options: [
      {
        optionId: "drugi_oddech",
        title: "Drugi Oddech",
        description: WOJOWNIK_TALENT_ABILITIES.drugi_oddech.description,
        isPassive: true,
        grants: { abilities: [WOJOWNIK_TALENT_ABILITIES.drugi_oddech] },
      },
      {
        optionId: "smiertelnie_spokojny",
        title: "Smiertelnie Spokojny",
        description: WOJOWNIK_TALENT_ABILITIES.smiertelnie_spokojny.description,
        isPassive: true,
        grants: { abilities: [WOJOWNIK_TALENT_ABILITIES.smiertelnie_spokojny] },
      },
      {
        optionId: "prawdziwy_berserker",
        title: "Prawdziwy Berserker",
        description: WOJOWNIK_TALENT_ABILITIES.prawdziwy_berserker.description,
        isPassive: true,
        grants: { abilities: [WOJOWNIK_TALENT_ABILITIES.prawdziwy_berserker] },
      },
      {
        optionId: "szarze_za_szarzami",
        title: "Szarze za Szarzami",
        description: WOJOWNIK_TALENT_ABILITIES.szarze_za_szarzami.description,
        isPassive: false,
        grants: { abilities: [WOJOWNIK_TALENT_ABILITIES.szarze_za_szarzami] },
      },
    ],
  },
];
