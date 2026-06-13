import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

export const PATH_POGROMCA_ABILITIES = {
  harpun: {
    id: "path:wojownik:pogromca:harpun",
    name: "Harpun",
    description:
      "Rozpoczynasz grę ze Szczęśliwym Harpunem, który możesz trzymać w drugiej dłoni. Harpun zwiększa szansę na Paradę o 3+1/5 poziomu, jest jednoręczną bronią do walki w zwarciu, zadaje 1d6+1/20 STR obrażeń i zapewnia dodatkowo STR oraz STA o wartości 1+1/5 poziomu.",
    isPassive: true,
    puCost: 0,
  },
  wilk_morski: {
    id: "path:wojownik:pogromca:wilk_morski",
    name: "Wilk Morski",
    description:
      "Zyskujesz Pływanie (1) oraz Żeglugę & Nawigację (1). Tracisz dostęp do pancerzy lekkich i płytowych, ale w zamian zyskujesz 1 dodatkową reakcję na turę.",
    isPassive: true,
    puCost: 0,
  },
  pogromca_krakenow: {
    id: "path:wojownik:pogromca:pogromca_krakenow",
    name: "Pogromca Krakenów",
    description:
      "Szansa na akcje ofensywne przeciwko celom dużym lub większym jest zwiększona o 5. Zadajesz dodatkowe 2 obrażeń celom bardzo dużym lub większym.",
    isPassive: true,
    puCost: 0,
  },
  upor_pogromcy: {
    id: "path:wojownik:pogromca:upor_pogromcy",
    name: "Upór Pogromcy",
    description:
      "[Specjalizacja: Protekcja] Zwiększa Odporność na Magię o 2 i Kondycję o 3.",
    isPassive: true,
    puCost: 0,
  },
  furia_mysliwego: {
    id: "path:wojownik:pogromca:furia_mysliwego",
    name: "Furia Myśliwego",
    description:
      "[Specjalizacja: Furia] Zwiększa obrażenia Harpuna do 1d10+1/15 STR. Kiedy zadajesz ostateczny cios wrogowi, zyskujesz 1 akcję reakcji do początku kolejnej tury. Efekt może wystąpić raz za danego wroga na dzień.",
    isPassive: true,
    puCost: 0,
  },
  orez_pogromcy: {
    id: "path:wojownik:pogromca:orez_pogromcy",
    name: "Oręż Pogromcy",
    description:
      "[Specjalizacja: Oręż] Harpun może być trzymany jako broń dwuręczna, zadaje 1d12+1/8 STR obrażeń i zapewnia 2+1/5 poziomu PER oraz AGY, a także 1 STR i STA.",
    isPassive: true,
    puCost: 0,
  },
  okrzyk_pogromcy: {
    id: "path:wojownik:pogromca:okrzyk_pogromcy",
    name: "Okrzyk Pogromcy",
    description:
      "Kiedy zadajesz ostateczny cios wrogowi, regenerujesz 1 punkt Triumfu. Postać otrzymuje +5 CHA.",
    isPassive: true,
    puCost: 0,
  },
  cel_gniewu: {
    id: "path:wojownik:pogromca:cel_gniewu",
    name: "Cel Gniewu",
    description:
      "Jeśli na początku tury Pogromcy w zasięgu do 5 j. znajduje się istota duża, generujesz 1 punkt Gniewu. Bonus rośnie do 2 punktów Gniewu, jeśli jest to istota bardzo duża lub większa.",
    isPassive: true,
    puCost: 0,
  },
  bez_litosci: {
    id: "path:wojownik:pogromca:bez_litosci",
    name: "Bez litości!",
    description:
      "Jeśli posiadasz przy sobie jednoręczną broń zasięgową, po próbie ataku podstawowego o wyniku 11, 22, 33, 44, 55, 66, 77, 88 lub 99 możesz jako akcję darmową podjąć ją, wykonać 1 darmowy strzał podstawowy, a następnie odłożyć.",
    isPassive: true,
    puCost: 0,
  },
  zatwardzialy_mysliwy: {
    id: "path:wojownik:pogromca:zatwardzialy_mysliwy",
    name: "Zatwardziały Myśliwy",
    description:
      "Po wykonaniu ataku podstawowego z sukcesem, niezależnie od reakcji celu, szansa na sukces twojej Wytrzymałości rośnie o 7 do początku twojej kolejnej tury. Efekt nie kumuluje się.",
    isPassive: true,
    puCost: 0,
  },
  harpun_przeznaczenia: {
    id: "path:wojownik:pogromca:harpun_przeznaczenia",
    name: "Harpun Przeznaczenia",
    description:
      "Możesz użyć Punktu Przeznaczenia, by wzmocnić się do końca walki, maksymalnie do 3 minut. Szansa na sukces ataku podstawowego Szczęśliwym Harpunem wzrasta o 5, Inicjatywa w tej walce rośnie o 4, a szansa na trafienie krytyczne rośnie o 3% bez tarczy lub szansa na blok rośnie o 3% z tarczą. Decyzja jest podejmowana na początku walki.",
    isPassive: false,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;
