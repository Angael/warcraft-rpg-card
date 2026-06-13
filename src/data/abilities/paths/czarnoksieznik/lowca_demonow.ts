import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

export const PATH_LOWCA_DEMONOW_ABILITIES = {
  sciezka_illidari: {
    id: "path:czarnoksieznik:lowca_demonow:sciezka_illidari",
    name: "Ścieżka Illidari",
    description:
      "Łowca Demonów traci dostęp do zdolności z księgi Demonologii, ale zyskuje dostęp do Księgi Magii Chaosu. Rozpoczyna ze zdolnością „Wypalone Oczy” z tejże księgi. Otrzymuje dostęp do pancerzy skórzanych.",
    isPassive: true,
    puCost: 0,
  },
  zwinny_mysliwy: {
    id: "path:czarnoksieznik:lowca_demonow:zwinny_mysliwy",
    name: "Zwinny Myśliwy",
    description:
      "Zwiększa zasięg ruchów o +0/+1/+2. Przy wykonaniu akcji „Bieg”, postać otrzymuje do początku swojej następnej tury Ochronę (10).",
    isPassive: true,
    puCost: 0,
  },
  zwierzyna: {
    id: "path:czarnoksieznik:lowca_demonow:zwierzyna",
    name: "Zwierzyna",
    description:
      "Zwiększa szansę na sukces akcji ofensywnych wymierzonych przeciw Demonom o 5, oraz wszystkie zadawane im obrażenia o 1.",
    isPassive: true,
    puCost: 0,
  },
  gola_doskonalosc: {
    id: "path:czarnoksieznik:lowca_demonow:gola_doskonalosc",
    name: "Goła Doskonałość",
    description:
      "Jeśli nie nosisz elementu ekwipunku na tułowiu, otrzymujesz +0.5 Pancerza oraz 2+1/5 Poziomu do wszystkich Cech.",
    isPassive: true,
    puCost: 0,
  },
  lowca_czarnoksieznikow: {
    id: "path:czarnoksieznik:lowca_demonow:lowca_czarnoksieznikow",
    name: "Łowca Czarnoksiężników",
    description:
      "Zwiększa Odporność na Magię o 2. Twoje ataki podstawowe niszczą 1 punkt Energii trafionego celu.",
    isPassive: true,
    puCost: 0,
  },
  kopyta: {
    id: "path:czarnoksieznik:lowca_demonow:kopyta",
    name: "Kopyta",
    description:
      "Twoje stopy zmieniają się w demoniczne kopyta. Zwiększa zasięg ruchów o +0/+1/+1. Możesz wzmocnić akcję „Szarża” kosztem 1 dodatkowego punktu Kondycji, by zadała ona obrażenia zwiększone o +1d4 [fizyczne].",
    isPassive: true,
    puCost: 0,
  },
  wyrzeczenia: {
    id: "path:czarnoksieznik:lowca_demonow:wyrzeczenia",
    name: "Wyrzeczenia",
    description: "Możesz wybrać 1 dodatkowy talent poziomu 5.",
    isPassive: true,
    puCost: 0,
  },
  rogi: {
    id: "path:czarnoksieznik:lowca_demonow:rogi",
    name: "Rogi",
    description:
      "Na twojej głowie rośnie para rogów. Twoja szansa na „Zastraszanie & Przesłuchiwanie” rośnie o +10, a pierwszy przerzut tej umiejętności podczas dnia nie wymaga użycia Punktu Przeznaczenia.",
    isPassive: true,
    puCost: 0,
  },
  cienisty_calun: {
    id: "path:czarnoksieznik:lowca_demonow:cienisty_calun",
    name: "Cienisty całun",
    description:
      "Otrzymujesz szansę na „Blok” równą 5 + 1/10 STA + 1/10 AGY. Zniweczenie obrażeń za pomocą „bloku” przywraca 1d4 punktów Życia. Jeśli postać nie jest ranna, może zyskać zamiast tego osłonę o tej samej wartości lub +1 do obrażeń następnego ataku podstawowego; oba efekty utrzymują się maksymalnie 2 tury.",
    isPassive: true,
    puCost: 0,
  },
  wladza_nad_swoim_przeznaczeniem: {
    id: "path:czarnoksieznik:lowca_demonow:wladza_nad_swoim_przeznaczeniem",
    name: "Władza nad swoim przeznaczeniem",
    description:
      "Kiedy postać chce użyć akcji trybu Heroicznego, wykonuje rzut d100, którego nie można przerzucić. Przy wartościach nieparzystych, Punkt Przeznaczenia nie jest niszczony, ale nie możesz ponownie go wykorzystać do końca sesji. Jeśli wszystkie twoje Punkty Przeznaczenia są zniszczone, na początku kolejnej sesji regenerujesz 1 z nich.",
    isPassive: true,
    puCost: 0,
  },
  skrzydla: {
    id: "path:czarnoksieznik:lowca_demonow:skrzydla",
    name: "Skrzydła",
    description:
      "Na plecach rosną Ci skrzydła, które pozwalają szybować. Jeśli jesteś w trakcie nieplanowanego upadku musisz zdać test na Koncentrację. Gdy używasz „Szarży” i „Biegu”, istoty duże lub mniejsze nie blokują twojego ruchu, jednak możesz wciąż otrzymać ataki okazji. Jeśli masz wykupioną „Akrobatykę (4)”, zwiększa zasięg skoku w dal o +3, skoku wzwyż o +2, a obrażenia „Szarży” rosną o 1/20 PER.",
    isPassive: true,
    puCost: 0,
  },
  forma_demona: {
    id: "path:czarnoksieznik:lowca_demonow:forma_demona",
    name: "Forma Demona",
    description:
      "Na 10 tur uwalniasz pełnię mocy swojego Demona. Twój Pancerz rośnie o 1, a koszt Energii twoich zdolności zmniejsza się o 1. Wejście w stan przywraca Ci 1+1/10 STA Życia. Zdolności można użyć raz na dzień. Możesz przebywać w tym stanie maksymalnie 1 minutę. [Typ: stan; Czas rzucania: darmowe; Koszt: 2 Kondycji, 2 Energii; Szansa: pewne]",
    isPassive: false,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;
