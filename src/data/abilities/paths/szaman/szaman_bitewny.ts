import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

export const PATH_SZAMAN_BITEWNY_ABILITIES = {
  bitewny_rytm: {
    id: "path:szaman:szaman_bitewny:bitewny_rytm",
    name: "Bitewny Rytm",
    description:
      "Użycie zdolności zwiększa szansę na sukces ataku podstawowego lub szarży o 5 do końca tury. Atak podstawowy [wyprowadzony, niezależnie od wyniku rzutu lub reakcji wroga] zmniejsza koszt użycia kolejnej zdolności do końca tury o 1 Energii. Efekty mogą się kumulować.",
    isPassive: true,
    puCost: 0,
  },
  furia_przodkow: {
    id: "path:szaman:szaman_bitewny:furia_przodkow",
    name: "Furia Przodków",
    description:
      "Szaman zyskuje dodatkowy zasób - Furia. Maksymalna wartość tego zasobu to 6. Generujesz 1 punkt Furii za każdy trafiony atak podstawowy [wykonany był rzut na obrażenia]. Tracisz zasoby Furii po 10 minutach bez walki. Furię można wykorzystać na poniższe sposoby: Przelanie - regenerujesz 4 punkty Energii [akcja darmowa, koszt: 4 Furii]; Przyspieszenie - zyskujesz dodatkowe 0,5 tury [akcja darmowa, koszt: 4 Furii]; Naładowanie - do końca twojej tury, ataki podstawowe zadają dodatkowo 1d4 obrażeń [akcja darmowa, koszt: 6 Furii].",
    isPassive: true,
    puCost: 0,
  },
  kontratak: {
    id: "path:szaman:szaman_bitewny:kontratak",
    name: "Kontratak",
    description:
      "Kiedy z sukcesem użyjesz „Parady”, możesz wyprowadzić w atakujący Cię cel 1 atak podstawowy. Atak ten ma szansę na sukces zmniejszoną o 20, oraz nie może zadawać obrażeń krytycznych, ale jest niemożliwy do zniweczenia „blokiem” czy reakcją.",
    isPassive: true,
    puCost: 0,
  },
  wyladowanie: {
    id: "path:szaman:szaman_bitewny:wyladowanie",
    name: "Wyładowanie",
    description:
      "Po udanym „Bloku” lub „Paradzie”, możesz posłać w cel Cię atakujący „Pocisk Błyskawic” jako darmową akcję. Pocisk ma szansę na sukces zmniejszoną o 20, ale nie da się go „Uniknąć” lub zablokować przy użyciu „Bloku”. Efekt może aktywować się raz na turę.",
    isPassive: true,
    puCost: 0,
  },
  specjalizacja_bronie_dwureczne: {
    id: "path:szaman:szaman_bitewny:specjalizacja_bronie_dwureczne",
    name: "Specjalizacja w broniach dwuręcznych",
    description:
      "Kiedy używasz broni dwuręcznej, zyskujesz 1 dodatkową reakcję typu „Parada” na turę. Kiedy na kostce obrażeń broni wyrzucisz 1 lub 2, wartości te liczą się jako 3.",
    isPassive: true,
    puCost: 0,
  },
  specjalizacja_bronie_jednoreczne: {
    id: "path:szaman:szaman_bitewny:specjalizacja_bronie_jednoreczne",
    name: "Specjalizacja w broniach jednoręcznych",
    description:
      "Kiedy używasz broni jednoręcznych, zyskujesz 1 dodatkową reakcję typu „Unik” na turę. Zwiększa obrażenia ataków bronią jednoręczną o +1.",
    isPassive: true,
    puCost: 0,
  },
  specjalizacja_tarcze: {
    id: "path:szaman:szaman_bitewny:specjalizacja_tarcze",
    name: "Specjalizacja w tarczach",
    description:
      "Kiedy korzystasz z tarczy, możesz użyć swojej reakcji, by zmniejszyć obrażenia od ataku, strzału lub pocisku wobec celu znajdującego się na przyległym polu o 1d6+2. Zwiększa szansę na „blok” tarczy o 1/15 SPT.",
    isPassive: true,
    puCost: 0,
  },
  reinkarnacja: {
    id: "path:szaman:szaman_bitewny:reinkarnacja",
    name: "Reinkarnacja",
    description:
      "Kiedy tracisz przytomność, możesz użyć 1 Punktu Przeznaczenia by móc powrócić z 1d8+1/10 STA Życia. Jest to akcja darmowa.",
    isPassive: true,
    puCost: 0,
  },
  przeladowana_ofensywa: {
    id: "path:szaman:szaman_bitewny:przeladowana_ofensywa",
    name: "Przeładowana ofensywa",
    description:
      "Pierwsza zdolność ofensywna lub atak podstawowy, który zada obrażenia w turze, zada dodatkowo 1d4 obrażeń prawdziwych celowi [nie mnoży się w przypadku trafień krytycznych]. Jeśli zdolność zadała obrażenia więcej niż 1 celowi, Szaman wybiera, który cel otrzyma obrażenia.",
    isPassive: true,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;
