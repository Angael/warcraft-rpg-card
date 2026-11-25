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
            { skillKey: "atletyka", rank: 1 },
            { skillKey: "akrobatyka", rank: 1 },
          ],
          abilities: [LOTR_TALENT_ABILITIES.treningi_sprawnosciowe],
        },
      },
      {
        optionId: "czesty_konsument",
        title: "Czesty Konsument",
        description:
          "Talent zadaniowy: wypij 10 mikstur wytworzonych na drodze Alchemii. Nagroda: wypicie mikstury przywraca o 50% więcej Życia i Energii.",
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
        description:
          "Umożliwia wykupienie zdolności Kręgu 3 typu „Zabójstwo”. Daje +5 bonusu szansy na sukces umiejętności typu „Zabójstwo”.",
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
          "Umożliwia wykupienie zdolności Kręgu 3 typu „Mistrzostwo Cieni”. Daje +5 bonusu szansy na sukces umiejętności typu „Mistrzostwo Cieni”.",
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
        description:
          "Umożliwia wykupienie zdolności Kręgu 3 typu „Walka”. Daje +5 bonusu szansy na sukces umiejętności typu „Walka”.",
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
          "Możesz użyć zatrucia broni zapewnianego przez „Trucizny na Bronie” jako akcji darmowej. Efektu tego możesz użyć nie częściej niż 3 razy na minutę. Zyskujesz dodatkowo 1 Punkt Przygotowania.",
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
          "Jeśli atak podstawowy wzmocniony pchnięciem trafi wroga [dużego lub mniejszego], odrzuca go o 1d3 jednostki w tył. Może wywołać to u Ciebie i twoich sojuszników atak okazji. Jeśli wróg trafi w inną istotę lub przeszkodę, otrzyma dodatkowo d4 prawdziwych obrażeń.",
        isPassive: false,
        grants: { abilities: [LOTR_TALENT_ABILITIES.popychadlo] },
      },
      {
        optionId: "grupowe_ukrycie",
        title: "Grupowe Ukrycie",
        description:
          "Ukrycie Łotra może zadziałać też na wszystkich jego sojuszników w zasięgu 3 jednostek. Grupę łatwiej jest wykryć za każdego dodatkowego członka [o 5].",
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
          "Zwiększa zasięg akcji „Szarża” o 1. W czasie wykonywania Szarży można rzucić we wroga zdolność „Gwiazdy Cieni”, jednak z modyfikatorem szansy na sukces -10.",
        isPassive: true,
        grants: { abilities: [LOTR_TALENT_ABILITIES.przewaga] },
      },
      {
        optionId: "pewny_krok_i_reka_na_spluwie",
        title: "Pewny krok i reka na spluwie",
        description:
          "Jeśli w przeciągu tury wykonałeś przynajmniej 1 akcję „Ruch”, na jej koniec możesz wyprowadzić pojedynczy strzał podstawowy we wroga w zasięgu.",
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
          "Wejście w „Ukrycie” zmniejsza koszt następnego użycia dowolnej Zdolności o połowę. Zniknięcie staje się akcją darmową, ale jego koszt rośnie do 4 Energii.",
        isPassive: true,
        grants: { abilities: [LOTR_TALENT_ABILITIES.skupienie_cieni] },
      },
      {
        optionId: "brudne_sztuczki",
        title: "Brudne Sztuczki",
        description:
          "Usuwa koszt Energii „Garoty” i „Ciosu poniżej pasa”. Od teraz te zdolności zadają obrażenia prawdziwe.",
        isPassive: true,
        grants: { abilities: [LOTR_TALENT_ABILITIES.brudne_sztuczki] },
      },
      {
        optionId: "mistrz_uderzenia",
        title: "Mistrz Uderzenia",
        description:
          "Kiedy wyprowadzasz akcje ofensywne przeciwko celowi, który nie wykonał jeszcze żadnych akcji w tej turze, szansa na trafienie krytyczne tych akcji jest większa o 7%.",
        isPassive: true,
        grants: { abilities: [LOTR_TALENT_ABILITIES.mistrz_uderzenia] },
      },
      {
        optionId: "komfort_przede_wszystkim",
        title: "Komfort przede wszystkim",
        description:
          "Jeśli w promieniu 8 jednostek nie znajduje się żaden przeciwnik, na koniec tury otrzymujesz dodatkowy ładunek „Kombinacji”. Ładunki nie generują się, jeżeli w ciągu ostatnich 6 tur nie zadałeś żadnych obrażeń. Ładunki zanikają w tempie 1 na minutę poza walką.",
        isPassive: true,
        grants: { abilities: [LOTR_TALENT_ABILITIES.komfort_przede_wszystkim] },
      },
    ],
  },
];
