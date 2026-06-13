import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

export const PATH_PIESNIARZ_BITEWNY_ABILITIES = {
  wojenna_piesn: {
    id: "path:wojownik:piesniarz_bitewny:wojenna_piesn",
    name: "Wojenna Pieśń",
    description:
      "Podczas użycia zdolności typu Okrzyk możesz wywołać dodatkowy efekt: przywrócić 1 celowi 1d4+1 Życia, przywrócić 1 celowi 1 Energii/Gniewu albo zadać 1 celowi 1d4 obrażeń przebijających. Nie możesz być celem tych efektów. Zasięg efektu jest równy okrzykowi. Jeśli efekt wywołany jest czymś innym niż okrzyk, zasięg wynosi 6 j.",
    isPassive: true,
    puCost: 0,
  },
  bitewny_rytm: {
    id: "path:wojownik:piesniarz_bitewny:bitewny_rytm",
    name: "Bitewny Rytm",
    description:
      "Możesz użyć akcji Skupienie, obejmując jednocześnie sojusznicze istoty w zasięgu 1/10 CHA j. Jest to akcja typu inne, zajmuje 0,5 tury i ma szansę równą Odgrywanie i Występy + 10.",
    isPassive: false,
    puCost: 0,
  },
  ciezka_muzyka_nie_pancerz: {
    id: "path:wojownik:piesniarz_bitewny:ciezka_muzyka_nie_pancerz",
    name: "Ciężka muzyka, nie pancerz",
    description:
      "Tracisz dostęp do pancerzy płytowych. Otrzymujesz 2 Maksymalnego Triumfu i Odgrywanie i Występy na rangach 1 i 2.",
    isPassive: true,
    puCost: 0,
  },
  chorysta: {
    id: "path:wojownik:piesniarz_bitewny:chorysta",
    name: "Chórzysta",
    description:
      "Jeśli nie korzystasz z instrumentu podczas walki, zasięg twoich Okrzyków zwiększa się o 4 j. Gdy aktywujesz Wojenną Pieśń, możesz dopłacić 2 Gniewu, by objąć 2 dodatkowe istoty.",
    isPassive: true,
    puCost: 0,
  },
  instrumentalista: {
    id: "path:wojownik:piesniarz_bitewny:instrumentalista",
    name: "Instrumentalista",
    description:
      "Możesz korzystać z instrumentów jako broni; instrumentów powyżej 70 cm można używać jako broni dwuręcznej. Jeśli korzystasz z instrumentu, na początku walki rzuć na Odgrywanie i Występy. Za każde 2 stopnie sukcesu otrzymujesz 0,5 tury do wykorzystania w walce, raz na turę. Efekty Wojennej Pieśni zwiększają się o 1/20 CHA.",
    isPassive: true,
    puCost: 0,
  },
  mocny_akord: {
    id: "path:wojownik:piesniarz_bitewny:mocny_akord",
    name: "Mocny Akord",
    description:
      "Kosztem 1 Triumfu możesz zmniejszyć koszt kolejnego wzmocnienia ataku o 3 Gniewu i zwiększyć obrażenia tego ataku o 1.",
    isPassive: false,
    puCost: 0,
  },
  ogluszajace_nuty: {
    id: "path:wojownik:piesniarz_bitewny:ogluszajace_nuty",
    name: "Ogłuszające nuty",
    description:
      "Wywołujesz Ogłuszenie (10) u wybranego celu. Można użyć raz na 3 tury. Typ: okrzyk, czas rzucania: darmowe, koszt: 2 Triumfu, szansa: Odgrywanie i Występy + 10.",
    isPassive: false,
    puCost: 0,
  },
  bardowska_inspiracja: {
    id: "path:wojownik:piesniarz_bitewny:bardowska_inspiracja",
    name: "Bardowska Inspiracja",
    description:
      "Za 1 Punkt Przygotowania i 1 godzinę czasu możesz zainspirować sojuszników. Rzuć na Odgrywanie i Występy. Za każdy stopień sukcesu sojusznicy otrzymują 1 bonus +10 do szans na dowolny test na 24 godziny. Można użyć 1 bonusu na akcję, po rzucie.",
    isPassive: false,
    puCost: 0,
  },
  triumfalny_zryw: {
    id: "path:wojownik:piesniarz_bitewny:triumfalny_zryw",
    name: "Triumfalny zryw",
    description:
      "Utrata przytomności wroga regeneruje 1 Triumfu i aktywuje Wojenną Pieśń. Może aktywować się raz na turę.",
    isPassive: true,
    puCost: 0,
  },
  godna_prezencja: {
    id: "path:wojownik:piesniarz_bitewny:godna_prezencja",
    name: "Godna Prezencja",
    description:
      "Jeśli nie korzystasz z żadnego elementu pancerza lekkiego, otrzymujesz +10 CHA.",
    isPassive: true,
    puCost: 0,
  },
  piesn_potegi: {
    id: "path:wojownik:piesniarz_bitewny:piesn_potegi",
    name: "Pieśń Potęgi",
    description:
      "Otrzymujesz dodatkowe użycie Wojennej Pieśni: zwiększasz trafienie krytyczne celu o 3 do końca jego następnej tury.",
    isPassive: true,
    puCost: 0,
  },
  wzmacniajaca_piesn: {
    id: "path:wojownik:piesniarz_bitewny:wzmacniajaca_piesn",
    name: "Wzmacniająca Pieśń",
    description:
      "Otrzymujesz dodatkowe użycie Wojennej Pieśni: zwiększasz kolejne obrażenia zadane przez cel o 1.",
    isPassive: true,
    puCost: 0,
  },
  wirtuoz: {
    id: "path:wojownik:piesniarz_bitewny:wirtuoz",
    name: "Wirtuoz",
    description:
      "Rzut w zakresie trafienia krytycznego na Odgrywanie i Występy aktywuje Wojenną Pieśń. Podwaja zarobki z twoich występów.",
    isPassive: true,
    puCost: 0,
  },
  dzwieczna_tarcza: {
    id: "path:wojownik:piesniarz_bitewny:dzwieczna_tarcza",
    name: "Dźwięczna tarcza",
    description:
      "Blok aktywuje Wojenną Pieśń. Szansa na blok zwiększa się o 1 + 1/20 CHA.",
    isPassive: true,
    puCost: 0,
  },
  oniemiajace_solo: {
    id: "path:wojownik:piesniarz_bitewny:oniemiajace_solo",
    name: "Oniemiające Solo",
    description:
      "Wszyscy wrogowie wykonują rzut na Koncentrację. Jeśli nie zdadzą, w najbliższej turze będą zbliżać się do pieśniarza, nie wykonując żadnych akcji ofensywnych. Wszyscy sojusznicy w zasięgu zostają objęci jednym wybranym efektem Wojennej Pieśni. Można użyć raz na godzinę. Typ: okrzyk, czas rzucania: 1 tura, koszt: 4 Triumfu, zasięg: 3 + 1/10 CHA, szansa: Odgrywanie i Występy.",
    isPassive: false,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;
