import type { Characteristic } from "@/types/enums";

export type SkillCategory = "battle" | "basic" | "advanced";

export interface SkillReference {
  key: string;
  name: string;
  characteristics: Characteristic[];
  category: SkillCategory;
  description: string;
  // Index = skill rank. Example: [0, 10, 20, 30] => rank 0..3 bonuses.
  bonusByRank: number[];
}

const BASIC_BONUS_BY_RANK = [0, 10, 20, 30, 35, 40] as const;

export const SKILL_REFERENCES: SkillReference[] = [
  {
    key: "spostrzegawczosc",
    name: "Spostrzegawczość",
    characteristics: ["PER"],
    category: "battle",
    description:
      "Wykrywanie zagrożeń, pułapek i ukrytych szczegółów otoczenia.",
    bonusByRank: [0, 10, 20, 20],
  },
  {
    key: "wyczucie-aury",
    name: "Wyczucie Aury",
    characteristics: ["SPT"],
    category: "battle",
    description:
      "Pozwala wyczuwać źródła energii magicznej i aurę potężnych istot.",
    bonusByRank: [0, 10, 20, 25],
  },
  {
    key: "parada",
    name: "Parada",
    characteristics: ["WS"],
    category: "battle",
    description: "Reakcyjna obrona w zwarciu przeciw atakom i szarżom.",
    bonusByRank: [0, 10, 20, 20],
  },
  {
    key: "unik",
    name: "Unik",
    characteristics: ["AGY"],
    category: "battle",
    description:
      "Reakcyjne unikanie ataków wymagających przemieszczenia na sąsiednie pole.",
    bonusByRank: [0, 10, 15, 15],
  },
  {
    key: "wytrzymalosc",
    name: "Wytrzymałość",
    characteristics: ["STA"],
    category: "battle",
    description: "Przeciwstawianie się efektom fizycznym działającym na ciało.",
    bonusByRank: [0, 10, 20, 20],
  },
  {
    key: "koncentracja",
    name: "Koncentracja",
    characteristics: ["SPT"],
    category: "battle",
    description: "Odporność umysłu i utrzymanie rzucania zdolności pod presją.",
    bonusByRank: [0, 10, 20, 20],
  },
  {
    key: "ukrycie",
    name: "Ukrycie",
    characteristics: ["AGY"],
    category: "battle",
    description: "Skryte poruszanie i znikanie z pola widzenia przeciwników.",
    bonusByRank: [0, 10, 20, 20],
  },
  {
    key: "sztuki-walki",
    name: "Sztuki Walki",
    characteristics: ["WS"],
    category: "battle",
    description: "Chwyty i techniki walki wręcz wykonywane bez użycia broni.",
    bonusByRank: [0, 10, 20, 30],
  },
  {
    key: "akrobatyka",
    name: "Akrobatyka",
    characteristics: ["AGY"],
    category: "basic",
    description:
      "Koordynacja i zwinność: akrobacje, balans, przeciskanie przez ciasne przejścia.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "atletyka",
    name: "Atletyka",
    characteristics: ["STR"],
    category: "basic",
    description: "Sprawność fizyczna: dźwiganie, skoki, wspinaczka i wysiłek.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "blefowanie",
    name: "Blefowanie",
    characteristics: ["CHA"],
    category: "basic",
    description:
      "Wprowadzanie innych w błąd i kontrolowanie odbioru własnych działań.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "jezdziectwo",
    name: "Jeździectwo",
    characteristics: ["AGY"],
    category: "basic",
    description: "Prowadzenie i dosiadanie wierzchowców, także podczas walki.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "kuglarstwo",
    name: "Kuglarstwo",
    characteristics: ["AGY"],
    category: "basic",
    description:
      "Precyzja dłoni: kradzież kieszonkowa, ukryte ruchy, sztuczki manualne.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "majsterkowanie",
    name: "Majsterkowanie",
    characteristics: ["AGY", "INT"],
    category: "basic",
    description: "Naprawa i budowa urządzeń oraz obsługa prostych mechanizmów.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "mistycyzm",
    name: "Mistycyzm",
    characteristics: ["INT"],
    category: "basic",
    description:
      "Wiedza o magii i religii, identyfikacja właściwości magicznych przedmiotów.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "odgrywanie",
    name: "Odgrywanie & Występy",
    characteristics: ["CHA"],
    category: "basic",
    description:
      "Sztuka występu i ekspresji: muzyka, aktorstwo i praca z publicznością.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "otwieranie-zamkow",
    name: "Otwieranie zamków",
    characteristics: ["PER"],
    category: "basic",
    description: "Pokonywanie zamków i zabezpieczeń bez użycia klucza.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "pierwsza-pomoc",
    name: "Pierwsza pomoc & Medycyna",
    characteristics: ["INT"],
    category: "basic",
    description:
      "Opatrywanie ran, leczenie oraz wiedza medyczna o chorobach i lekarstwach.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "plywanie",
    name: "Pływanie",
    characteristics: ["STA"],
    category: "basic",
    description:
      "Poruszanie się w wodzie i przeciwdziałanie zagrożeniom podczas pływania.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "rekodzielnictwo",
    name: "Rękodzielnictwo",
    characteristics: ["INT"],
    category: "basic",
    description:
      "Tworzenie i naprawa przedmiotów użytkowych oraz prace rzemieślnicze.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "przekonywanie",
    name: "Przekonywanie & Dyplomacja",
    characteristics: ["INT", "CHA"],
    category: "basic",
    description:
      "Negocjacje, mediacje i wpływanie na decyzje rozmówców argumentacją lub charyzmą.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "przeszukiwanie",
    name: "Przeszukiwanie",
    characteristics: ["PER"],
    category: "basic",
    description:
      "Wyszukiwanie śladów, ukrytych obiektów i cennych zasobów w otoczeniu.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "sztuka-przetrwania",
    name: "Sztuka Przetrwania",
    characteristics: ["STA"],
    category: "basic",
    description:
      "Przetrwanie w terenie: orientacja, pozyskiwanie zasobów i radzenie sobie w naturze.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "targowanie",
    name: "Targowanie",
    characteristics: ["CHA"],
    category: "basic",
    description: "Negocjowanie cen, warunków handlu i opłacalnych umów.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "wiedza-o-swiecie",
    name: "Wiedza o Świecie",
    characteristics: ["INT"],
    category: "basic",
    description:
      "Znajomość historii, geografii i realiów świata przydatna w eksploracji i interakcjach.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "zastraszanie",
    name: "Zastraszanie & Przesłuchiwanie",
    characteristics: ["CHA", "STR"],
    category: "basic",
    description:
      "Wywieranie presji psychicznej i wymuszanie informacji lub posłuszeństwa.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "zbieranie-informacji",
    name: "Zbieranie Informacji",
    characteristics: ["CHA", "INT"],
    category: "basic",
    description:
      "Pozyskiwanie użytecznych informacji z rozmów, kontaktów i obserwacji.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "zegluga",
    name: "Żegluga & Nawigacja",
    characteristics: ["PER"],
    category: "basic",
    description:
      "Prowadzenie jednostek pływających i wyznaczanie kursu na akwenach.",
    bonusByRank: [...BASIC_BONUS_BY_RANK],
  },
  {
    key: "mbb",
    name: "Mistrzostwo Broni Białej (MBB)",
    characteristics: [],
    category: "advanced",
    description: "Premia do działań opartych o walkę wręcz i broń białą.",
    bonusByRank: [0, 10, 20, 30],
  },
  {
    key: "mbs",
    name: "Mistrzostwo Broni Strzeleckiej (MBS)",
    characteristics: [],
    category: "advanced",
    description: "Premia do działań opartych o broń strzelecką i dystansową.",
    bonusByRank: [0, 10, 20, 30],
  },
  {
    key: "sm",
    name: "Sztuka Magiczna (SM)",
    characteristics: [],
    category: "advanced",
    description:
      "Premia do umiejętności magicznych i skuteczniejszego władania magią.",
    bonusByRank: [0, 10, 20, 30],
  },
];

export const SKILL_REFERENCE_BY_NAME = new Map(
  SKILL_REFERENCES.map((skill) => [skill.name, skill]),
);

export const getSkillReferenceByName = (name: string): SkillReference | null =>
  SKILL_REFERENCE_BY_NAME.get(name) ?? null;

export const clampSkillRank = (
  reference: SkillReference,
  rank: number,
): number => {
  const maxRank = Math.max(0, reference.bonusByRank.length - 1);
  return Math.min(maxRank, Math.max(0, Math.floor(rank)));
};

export const getSkillBonusForRank = (
  reference: SkillReference,
  rank: number,
): number => {
  const normalizedRank = clampSkillRank(reference, rank);
  return reference.bonusByRank[normalizedRank] ?? 0;
};
