/**
 * Why: define the canonical skill reference catalog and related lookup helpers.
 * Use in: skill tables, chance calculations, and creation/progression logic.
 * Keep out: UI state and persisted character mutations.
 */
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import type { Characteristic } from "@/types/enums";
import type { SkillKey } from "@/types/grants/unified";
import type { SkillsByKey } from "@/types/schemas/skills";

export type SkillCategory = "battle" | "basic" | "advanced";

export interface SkillReference {
  id: SkillKey;
  name: string;
  characteristics: Characteristic[];
  category: SkillCategory;
  description: string;
  // Index = skill rank. Example: [0, 10, 20, 30] => rank 0..3 bonuses.
  bonusByRank: number[];
  // Index = skill rank - 1. Stores level-specific effect text for a given rank.
  effectByRank?: string[];
}

const BASIC_BONUS_BY_RANK = [0, 10, 20, 30, 35, 40] as const;

export const SKILL_REFERENCES: SkillReference[] = [
  {
    id: "skill:spostrzegawczosc",
    name: "Spostrzegawczość",
    characteristics: ["PER"],
    category: "battle",
    description: GAME_TOOLTIPS["skill:spostrzegawczosc"],
    bonusByRank: [0, 10, 20, 20],
  },
  {
    id: "skill:wyczucie_aury",
    name: "Wyczucie Aury",
    characteristics: ["SPT"],
    category: "battle",
    description: GAME_TOOLTIPS["skill:wyczucie_aury"],
    bonusByRank: [0, 10, 20, 25],
  },
  {
    id: "skill:parada",
    name: "Parada",
    characteristics: ["WS"],
    category: "battle",
    description: GAME_TOOLTIPS["skill:parada"],
    bonusByRank: [0, 10, 20, 20],
  },
  {
    id: "skill:unik",
    name: "Unik",
    characteristics: ["AGY"],
    category: "battle",
    description: GAME_TOOLTIPS["skill:unik"],
    bonusByRank: [0, 10, 15, 15],
  },
  {
    id: "skill:wytrzymalosc",
    name: "Wytrzymałość",
    characteristics: ["STA"],
    category: "battle",
    description: GAME_TOOLTIPS["skill:wytrzymalosc"],
    bonusByRank: [0, 10, 20, 20],
  },
  {
    id: "skill:koncentracja",
    name: "Koncentracja",
    characteristics: ["SPT"],
    category: "battle",
    description: GAME_TOOLTIPS["skill:koncentracja"],
    bonusByRank: [0, 10, 20, 20],
  },
  {
    id: "skill:ukrycie",
    name: "Ukrycie",
    characteristics: ["AGY"],
    category: "battle",
    description: GAME_TOOLTIPS["skill:ukrycie"],
    bonusByRank: [0, 10, 20, 20],
  },
  {
    id: "skill:sztuki_walki",
    name: "Sztuki Walki",
    characteristics: ["WS"],
    category: "battle",
    description: GAME_TOOLTIPS["skill:sztuki_walki"],
    bonusByRank: [0, 10, 20, 30],
  },
  {
    id: "skill:akrobatyka",
    name: "Akrobatyka",
    characteristics: ["AGY"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:akrobatyka"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Niezachwiana równowaga (pasywna) - przy teście utrzymania równowagi rzucasz 2 razy i wybierasz lepszy wynik.",
      "Poziom 4: Niezachwiana równowaga (pasywna) - przy teście utrzymania równowagi rzucasz 2 razy i wybierasz lepszy wynik.\nPoziom 5: Zawsze na cztery łapy (pasywna) - upadki liczysz jak z wysokości mniejszej o 1/10 AGY.",
    ],
  },
  {
    id: "skill:atletyka",
    name: "Atletyka",
    characteristics: ["STR"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:atletyka"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: +1 maksymalnego obciążenia, +1 zasięgu rzutu.",
      "Poziom 4: +1 maksymalnego obciążenia, +1 zasięgu rzutu.\nPoziom 5: +2 maksymalnego obciążenia, +1 kondycji, Szarża zmienia przelicznik bonusu obrażeń na +1/10 AGY.",
    ],
  },
  {
    id: "skill:blefowanie",
    name: "Blefowanie",
    characteristics: ["CHA"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:blefowanie"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Szczęście Oszusta (pasywna) - 1 raz dziennie możesz przerzucić Blefowanie bez Punktu Przeznaczenia.",
      "Poziom 4: Szczęście Oszusta (pasywna) - 1 raz dziennie możesz przerzucić Blefowanie bez Punktu Przeznaczenia.\nPoziom 5: Blef w Walce (aktywna) - darmowa akcja typu Inne, utrudnia reakcję wroga przeciw twojej kolejnej akcji ofensywnej (kara = 5 x stopnie sukcesu Blefowania), 1 raz na godzinę.",
    ],
  },
  {
    id: "skill:jezdziectwo",
    name: "Jeździectwo",
    characteristics: ["AGY"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:jezdziectwo"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "Poziom 1: Pozwala powozić i jeździć wierzchem.",
      "Poziom 2: Pozwala walczyć na wierzchowcu, ale z karą -15 do sukcesu wszystkich akcji.",
      "Poziom 3: Znosi karę -15 podczas walki na wierzchowcu.",
      "Poziom 4: Jeździec (pasywna) - dostęp do Księgi Manewrów Jeździeckich i Swobody w siodle (lub 2 PU do tej księgi, jeśli dostęp już masz).",
      "Poziom 5: Pozwala korzystać z wierzchowców latających.",
    ],
  },
  {
    id: "skill:kuglarstwo",
    name: "Kuglarstwo",
    characteristics: ["AGY"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:kuglarstwo"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Szybkie dobywanie (pasywna) - 1 raz na turę Dobranie/Zmiana Broni jako akcja darmowa.",
      "Poziom 4: Szybkie dobywanie (pasywna) - 1 raz na turę Dobranie/Zmiana Broni jako akcja darmowa.\nPoziom 5: Niewykrywalny (pasywna) - przy kradzieży lub skrytym użyciu zdolności rzucasz d100 dwa razy i wybierasz lepszy wynik; nawet po porażce wróg testuje Spostrzegawczość z karą -20.",
    ],
  },
  {
    id: "skill:majsterkowanie",
    name: "Majsterkowanie",
    // p.183 "Majsterkowanie [AGY]" (wiki skill:majsterkowanie): AGY only.
    characteristics: ["AGY"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:majsterkowanie"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Początkujący Inżynier (pasywna) - dostęp do Księgi Technologii i pasywki Majster (lub 2 PU do tej księgi, jeśli dostęp już masz).",
      "Poziom 4: Początkujący Inżynier (pasywna) - dostęp do Księgi Technologii i pasywki Majster (lub 2 PU do tej księgi, jeśli dostęp już masz).\nPoziom 5: +3 PU do wykorzystania na zawartość Księgi Technologii.",
    ],
  },
  {
    id: "skill:mistycyzm",
    name: "Mistycyzm",
    characteristics: ["INT"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:mistycyzm"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "Poziom 1: Pozwala identyfikować przedmioty magiczne.",
      "",
      "Poziom 3: Pozwala identyfikować artefakty.",
      "Poziom 4: Zaklinacz (pasywna) - dostęp do Księgi Zaklinania i Odczarowania (lub 2 PU do tej księgi, jeśli dostęp już masz).",
      "Poziom 5: Pozwala identyfikować relikty.",
    ],
  },
  {
    id: "skill:odgrywanie_wystepy",
    name: "Odgrywanie & Występy",
    characteristics: ["CHA"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:odgrywanie_wystepy"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Doskonały aktor (pasywna) - 1 raz dziennie możesz przerzucić Odgrywanie & Występy bez Punktu Przeznaczenia.",
      "Poziom 4: Doskonały aktor (pasywna) - 1 raz dziennie możesz przerzucić Odgrywanie & Występy bez Punktu Przeznaczenia.\nPoziom 5: Sława (pasywna) - spotkane postacie mogą rozpoznawać twoje osiągnięcia artystyczne po teście Wiedzy o Świecie.",
    ],
  },
  {
    id: "skill:otwieranie_zamkow",
    name: "Otwieranie zamków",
    characteristics: ["PER"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:otwieranie_zamkow"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Wszystko się otworzy! (pasywna) - próg sukcesu przy otwieraniu sejfów jest niższy o 2 stopnie sukcesu.",
      "Poziom 4: Wszystko się otworzy! (pasywna) - próg sukcesu przy otwieraniu sejfów jest niższy o 2 stopnie sukcesu.\nPoziom 5: Mistrz Włamania (pasywna) - za 1 Punkt Przygotowania możesz spróbować otworzyć dowolny zamek w 1 turę.",
    ],
  },
  {
    id: "skill:pierwsza_pomoc_medycyna",
    name: "Pierwsza pomoc & Medycyna",
    characteristics: ["INT"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:pierwsza_pomoc_medycyna"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Chirurg polowy (pasywna) - Zabezpieczenie Rany leczy dodatkowo +1/10 INT, a przy 4+ stopniach sukcesu jeszcze +1d4.",
      "Poziom 4: Chirurg polowy (pasywna) - Zabezpieczenie Rany leczy dodatkowo +1/10 INT, a przy 4+ stopniach sukcesu jeszcze +1d4.\nPoziom 5: Cudowny Lekarz (pasywna) - przy wiedzy medycznej rzucasz 2x i wybierasz lepszy wynik; Leczenie Ran daje +2d4 przy sukcesie lub +1d4 przy porażce.",
    ],
  },
  {
    id: "skill:plywanie",
    name: "Pływanie",
    characteristics: ["STA"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:plywanie"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "Poziom 2: Sprawny Pływak (pasywna) - na początku tury test Pływania może przywrócić standardowy zasięg Ruchu do końca tej tury.",
      "",
      "Poziom 4: Pełna skuteczność w poruszaniu się w wodzie (pasywna) - znosi kary do akcji podczas pływania, pozwala na Szarżę/Bieg i przywraca standardowy Ruch bez darmowych testów.",
      "Poziom 5: +3 Kondycji oraz Lepsza Termoregulacja (aktywna) - za 4 Kondycji jako darmowa, pewna akcja leczysz 2d4 Życia (max 1 raz na turę).",
    ],
  },
  {
    id: "skill:rekodzielnictwo",
    name: "Rękodzielnictwo",
    characteristics: ["INT"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:rekodzielnictwo"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Jak to jest być skrybą? (pasywna) - dostęp do Księgi Inskrypcji i Odczarowania (lub 2 PU do tej księgi, jeśli dostęp już masz).",
      "Poziom 4: Jak to jest być skrybą? (pasywna) - dostęp do Księgi Inskrypcji i Odczarowania (lub 2 PU do tej księgi, jeśli dostęp już masz).\nPoziom 5: Kreatywny umysł (pasywna) - przed bronią improwizowaną lub umiejętnością bez rangi możesz rzucić na Rękodzielnictwo; sukces daje +10 do pierwotnego rzutu (3 razy dziennie).",
    ],
  },
  {
    id: "skill:przekonywanie_dyplomacja",
    name: "Przekonywanie & Dyplomacja",
    characteristics: ["INT", "CHA"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:przekonywanie_dyplomacja"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Wygadanemu ujdzie płazem (pasywna) - po porażce możesz potraktować wynik jako 1 stopień porażki (1 raz na godzinę).",
      "Poziom 4: Wygadanemu ujdzie płazem (pasywna) - po porażce możesz potraktować wynik jako 1 stopień porażki (1 raz na godzinę).\nPoziom 5: Mistrz Pierwszego Wrażenia (aktywna) - po krótkiej rozmowie z nową istotą wykonujesz rzut na pierwsze wrażenie, który może poprawić jej stosunek do bohatera.",
    ],
  },
  {
    id: "skill:przeszukiwanie",
    name: "Przeszukiwanie",
    characteristics: ["PER"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:przeszukiwanie"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Oko do szczegółów (pasywna) - wybierasz +1% szansy na trafienie krytyczne albo +1 maksymalnej Energii; po sukcesie Przeszukiwania możesz dodać 1d4-1 stopni sukcesu (1 raz dziennie).",
      "Poziom 4: Oko do szczegółów (pasywna) - wybierasz +1% szansy na trafienie krytyczne albo +1 maksymalnej Energii; po sukcesie Przeszukiwania możesz dodać 1d4-1 stopni sukcesu (1 raz dziennie).\nPoziom 5: Sokole Oko (pasywna) - po niezdanym teście na Spostrzegawczość lub Przeszukiwanie możesz przerzucić i wybrać lepszy wynik (1 raz dziennie).",
    ],
  },
  {
    id: "skill:sztuka_przetrwania",
    name: "Sztuka Przetrwania",
    characteristics: ["STA"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:sztuka_przetrwania"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Zawodowy Tropiciel (aktywna) - po namierzeniu celu wyznaczasz Cel Łowów: +30 do tropienia przez 1 godzinę, a porażkę możesz ograniczyć do 1 stopnia. Dodatkowo otrzymujesz dostęp do Księgi Kucharskiej, a jeśli już ją posiadasz – 1 PU do wydania na jej przepisy.",
      "Poziom 4: Zawodowy Tropiciel (aktywna) - po namierzeniu celu wyznaczasz Cel Łowów: +30 do tropienia przez 1 godzinę, a porażkę możesz ograniczyć do 1 stopnia. Dodatkowo otrzymujesz dostęp do Księgi Kucharskiej, a jeśli już ją posiadasz – 1 PU do wydania na jej przepisy.\nPoziom 5: Mistrz Przetrwania we wszelkim terenie (aktywna) - do końca tury ignorujesz spowolnienia i kary trudnego terenu (darmowa akcja, 1 raz na godzinę).",
    ],
  },
  {
    id: "skill:targowanie",
    name: "Targowanie",
    characteristics: ["CHA"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:targowanie"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Ochrona Pieniądza (pasywna) - 1 raz dziennie możesz użyć szansy Targowania przy rzucie na Koncentrację.",
      "Poziom 4: Ochrona Pieniądza (pasywna) - 1 raz dziennie możesz użyć szansy Targowania przy rzucie na Koncentrację.\nPoziom 5: Awatar Banku Światowego (aktywna) - darmowo (1 raz dziennie) regenerujesz 1d(1/10 CHA)+1 Energii i możesz podmienić szansę kolejnej umiejętności podstawowej na szansę Targowania, jeśli jest wyższa.",
    ],
  },
  {
    id: "skill:wiedza_o_swiecie",
    name: "Wiedza o Świecie",
    characteristics: ["INT"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:wiedza_o_swiecie"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: A to ciekawostka! (pasywna) - 1 raz dziennie przy teście Wiedzy o Świecie możesz rzucić 2 razy i wybrać lepszy wynik.",
      "Poziom 4: A to ciekawostka! (pasywna) - 1 raz dziennie przy teście Wiedzy o Świecie możesz rzucić 2 razy i wybrać lepszy wynik.\nPoziom 5: Przydatny Fakt (aktywna) - po 3 turach doradzania sojusznikowi możesz podnieść jego test umiejętności podstawowej o +5 (lub +10 przy 4+ stopniach sukcesu), z 10-minutowym czasem odnowienia.",
    ],
  },
  {
    id: "skill:zastraszanie_przesluchiwanie",
    name: "Zastraszanie & Przesłuchiwanie",
    characteristics: ["CHA", "STR"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:zastraszanie_przesluchiwanie"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Zastraszanie Bojowe (pasywna) - na inicjatywie lub jako pierwsza akcja walki wybierasz cel do 20 j.; niezdany test Odwagi daje karę -10 do ofensywy na liczbę tur równą stopniom porażki.",
      "Poziom 4: Zastraszanie Bojowe (pasywna) - na inicjatywie lub jako pierwsza akcja walki wybierasz cel do 20 j.; niezdany test Odwagi daje karę -10 do ofensywy na liczbę tur równą stopniom porażki.\nPoziom 5: Moc Strachu (pasywna) - cel Zastraszania Bojowego ma dodatkową karę -10 do testu Odwagi, a przy 3+ stopniach porażki dostaje spowolnienie (2,1).",
    ],
  },
  {
    id: "skill:zbieranie_informacji",
    name: "Zbieranie Informacji",
    characteristics: ["CHA", "INT"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:zbieranie_informacji"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Szybkie poszukiwania (pasywna) - skraca czas Zbierania Informacji o 25%.",
      "Poziom 4: Szybkie poszukiwania (pasywna) - skraca czas Zbierania Informacji o 25%.\nPoziom 5: Informacja z tyłu głowy (pasywna) - po niezdanym teście Wiedzy o Świecie możesz wykonać test Zbierania Informacji z karą -15; przy sukcesie uznajesz, że kojarzysz potrzebny fakt (1 raz na godzinę).",
    ],
  },
  {
    id: "skill:zegluga_nawigacja",
    name: "Żegluga & Nawigacja",
    characteristics: ["PER"],
    category: "basic",
    description: GAME_TOOLTIPS["skill:zegluga_nawigacja"],
    bonusByRank: [...BASIC_BONUS_BY_RANK],
    effectByRank: [
      "",
      "",
      "",
      "Poziom 4: Dusza Żeglarza (pasywna) - +1 Punkt Przeznaczenia do użycia wyłącznie podczas żeglugi (nie na Tryb Heroiczny).",
      "Poziom 4: Dusza Żeglarza (pasywna) - +1 Punkt Przeznaczenia do użycia wyłącznie podczas żeglugi (nie na Tryb Heroiczny).\nPoziom 5: Refleks Wilka Morskiego (pasywna) - na wodzie możesz dostać dodatkową reakcję na Unik/Paradę po wyczerpaniu reakcji (3 razy dziennie).",
    ],
  },
  {
    id: "skill:mistrzostwo_broni_bialej",
    name: "Mistrzostwo Broni Białej (MBB)",
    characteristics: [],
    category: "advanced",
    description: GAME_TOOLTIPS["skill:mistrzostwo_broni_bialej"],
    bonusByRank: [0, 10, 20, 30],
  },
  {
    id: "skill:mistrzostwo_broni_strzeleckiej",
    name: "Mistrzostwo Broni Strzeleckiej (MBS)",
    characteristics: [],
    category: "advanced",
    description: GAME_TOOLTIPS["skill:mistrzostwo_broni_strzeleckiej"],
    bonusByRank: [0, 10, 20, 30],
  },
  {
    id: "skill:sztuka_magiczna",
    name: "Sztuka Magiczna (SM)",
    characteristics: [],
    category: "advanced",
    description: GAME_TOOLTIPS["skill:sztuka_magiczna"],
    bonusByRank: [0, 10, 20, 30],
  },
];

export const SKILL_REFERENCE_BY_NAME = new Map(
  SKILL_REFERENCES.map((skill) => [skill.name, skill]),
);
export const SKILL_REFERENCE_BY_KEY = new Map<string, SkillReference>(
  SKILL_REFERENCES.map((skill) => [skill.id, skill]),
);

export const getSkillReferenceByName = (name: string): SkillReference | null =>
  SKILL_REFERENCE_BY_NAME.get(name) ?? null;
export const getSkillReferenceByKey = (key: string): SkillReference | null =>
  SKILL_REFERENCE_BY_KEY.get(key) ?? null;
export const getSkillNameByKey = (key: string): string =>
  getSkillReferenceByKey(key)?.name ?? key;

export const createDefaultSkillsByKey = (): SkillsByKey =>
  Object.fromEntries(SKILL_REFERENCES.map((skill) => [skill.id, { rank: 0 }]));

export const getSkillRankByKey = (skills: SkillsByKey, key: string): number =>
  Math.max(0, Math.floor(skills[key]?.rank ?? 0));

export const getSkillRankByName = (
  skills: SkillsByKey,
  name: string,
): number => {
  const reference = getSkillReferenceByName(name);
  if (!reference) return 0;
  return getSkillRankByKey(skills, reference.id);
};

export const clampSkillRank = (
  reference: SkillReference,
  rank: number,
): number => {
  const maxRank = Math.max(0, reference.bonusByRank.length - 1);
  return Math.min(maxRank, Math.max(0, Math.floor(rank)));
};

/**
 * Returns the max rank a character can reach at the given level.
 * - Battle: 3 ranks max. Rank 3 requires level 8.
 * - Basic: 5 ranks max. Rank 3 requires level 8, rank 4 requires level 12, rank 5 requires level 16.
 * - Advanced: 3 ranks max. Rank 3 requires level 5.
 */
export const getMaxRankForLevel = (
  category: SkillCategory,
  level: number,
): number => {
  if (category === "battle") {
    // Ranks 1-2 always available, rank 3 at level 8
    return level >= 8 ? 3 : 2;
  }

  if (category === "basic") {
    // Ranks 1-2 always, rank 3 at lvl 8, rank 4 at lvl 12, rank 5 at lvl 16
    if (level >= 16) return 5;
    if (level >= 12) return 4;
    if (level >= 8) return 3;
    return 2;
  }

  // Ranks 1-2 always, rank 3 at level 5
  return level >= 5 ? 3 : 2;
};

export const getSkillBonusForRank = (
  reference: SkillReference,
  rank: number,
): number => {
  const normalizedRank = clampSkillRank(reference, rank);
  return reference.bonusByRank[normalizedRank] ?? 0;
};

export const getSkillEffectForRank = (
  reference: SkillReference,
  rank: number,
): string => {
  const normalizedRank = clampSkillRank(reference, rank);
  if (normalizedRank <= 0) {
    return "";
  }

  const effects: string[] = [];
  for (
    let currentLevel = 1;
    currentLevel <= normalizedRank;
    currentLevel += 1
  ) {
    const levelEffect = getSkillEffectAtRank(reference, currentLevel);
    if (levelEffect) {
      effects.push(`Poziom ${currentLevel}: ${levelEffect}`);
    }
  }
  return effects.join("\n");
};

export const getSkillEffectAtRank = (
  reference: SkillReference,
  rank: number,
): string => {
  const normalizedRank = clampSkillRank(reference, rank);
  if (normalizedRank <= 0) {
    return "";
  }

  const rawEffect = reference.effectByRank?.[normalizedRank - 1] ?? "";
  if (!rawEffect) {
    return "";
  }

  const levelSectionMatch = rawEffect.match(
    new RegExp(
      `(?:^|\\n)Poziom\\s+${normalizedRank}:\\s*([\\s\\S]*?)(?=\\nPoziom\\s+\\d+:|$)`,
      "i",
    ),
  );
  if (levelSectionMatch?.[1]) {
    return levelSectionMatch[1].trim();
  }

  return rawEffect.replace(/^Poziom\s+\d+:\s*/i, "").trim();
};
