import type { ClassTalentAbilityDefinition } from "./types";

export const LOTR_TALENT_ABILITIES = {
  treningi_sprawnosciowe: {
    id: "class:talent:lotr:treningi_sprawnosciowe",
    name: "Treningi Sprawnosciowe",
    description:
      "Zwieksza maksymalne Zycie i Kondycje oraz podnosi rangi Atletyki i Akrobatyki.",
    isPassive: true,
    puCost: 0,
  },
  czesty_konsument: {
    id: "class:talent:lotr:czesty_konsument",
    name: "Czesty Konsument",
    description:
      "Runtime talent zadaniowy: mikstury przywracaja wiecej Zycia i Energii po spelnieniu warunku.",
    isPassive: true,
    puCost: 0,
  },
  dziedzictwo_zlodzieja: {
    id: "class:talent:lotr:dziedzictwo_zlodzieja",
    name: "Dziedzictwo Zlodzieja",
    description:
      "Bonus do Spostrzegawczosci i dodatkowe PU podstawowe (z ograniczeniem tematycznym z podrecznika).",
    isPassive: true,
    puCost: 0,
  },
  patroszacy_strzal: {
    id: "class:talent:lotr:patroszacy_strzal",
    name: "Patroszacy Strzal",
    description:
      "Aktywna zdolnosc strzalu. Runtime: obrazenia, koszt i limit uzyc zgodnie z talentem.",
    isPassive: false,
    puCost: 0,
  },
  cichy_ale_zabojczy: {
    id: "class:talent:lotr:cichy_ale_zabojczy",
    name: "Cichy, ale Zabojczy",
    description:
      "Odblokowuje Krag III Zabojstwa. Runtime: bonus szansy +5 do zdolnosci Zabojstwa.",
    isPassive: true,
    puCost: 0,
  },
  zabojca_cieni: {
    id: "class:talent:lotr:zabojca_cieni",
    name: "Zabojca Cieni",
    description:
      "Odblokowuje Krag III Mistrzostwa Cieni. Runtime: bonus szansy +5 do zdolnosci tej szkoly.",
    isPassive: true,
    puCost: 0,
  },
  najwiekszy_szermierz: {
    id: "class:talent:lotr:najwiekszy_szermierz",
    name: "Najwiekszy Szermierz na calym Azeroth",
    description:
      "Odblokowuje Krag III Walki. Runtime: bonus szansy +5 do zdolnosci Walki.",
    isPassive: true,
    puCost: 0,
  },
  mistrz_zasadzki: {
    id: "class:talent:lotr:mistrz_zasadzki",
    name: "Mistrz Zasadzki",
    description: "Runtime: auto-Ukrycie na poczatku walki i bonus do Ukrycia.",
    isPassive: true,
    puCost: 0,
  },
  szybka_trutka: {
    id: "class:talent:lotr:szybka_trutka",
    name: "Szybka Trutka",
    description:
      "Runtime: zatrucie broni jako darmowa akcja (z limitem) oraz dodatkowy Punkt Przygotowania.",
    isPassive: true,
    puCost: 0,
  },
  popychadlo: {
    id: "class:talent:lotr:popychadlo",
    name: "Popychadlo",
    description:
      "Aktywna zdolnosc. Runtime: odrzut celu i dodatkowe obrazenia prawdziwe przy kolizji.",
    isPassive: false,
    puCost: 0,
  },
  grupowe_ukrycie: {
    id: "class:talent:lotr:grupowe_ukrycie",
    name: "Grupowe Ukrycie",
    description:
      "Runtime: Ukrycie moze objac sojusznikow w zasiegu, z karami do wykrycia grupowego.",
    isPassive: true,
    puCost: 0,
  },
  nadbieg: {
    id: "class:talent:lotr:nadbieg",
    name: "Nadbieg",
    description:
      "Aktywna zdolnosc. Runtime: dodatkowe 0.5 tury, koszt Kondycji i limit raz na ture.",
    isPassive: false,
    puCost: 0,
  },
  przewaga: {
    id: "class:talent:lotr:przewaga",
    name: "Przewaga",
    description:
      "Runtime: zwiekszony zasieg Szarzy i modyfikator do Gwiazd Cieni podczas Szarzy.",
    isPassive: true,
    puCost: 0,
  },
  pewny_krok_i_reka_na_spluwie: {
    id: "class:talent:lotr:pewny_krok_i_reka_na_spluwie",
    name: "Pewny krok i reka na spluwie",
    description:
      "Runtime: po akcji Ruch dodatkowy strzal podstawowy na koniec tury.",
    isPassive: true,
    puCost: 0,
  },
  skupienie_cieni: {
    id: "class:talent:lotr:skupienie_cieni",
    name: "Skupienie Cieni",
    description:
      "Runtime: po wejsciu w Ukrycie kolejna zdolnosc kosztuje polowe, a Znikniecie jest darmowe z innym kosztem.",
    isPassive: true,
    puCost: 0,
  },
  brudne_sztuczki: {
    id: "class:talent:lotr:brudne_sztuczki",
    name: "Brudne Sztuczki",
    description:
      "Runtime: usuwa koszt Energii Garoty i Ciosu ponizej pasa oraz zmienia je na obrazenia prawdziwe.",
    isPassive: true,
    puCost: 0,
  },
  mistrz_uderzenia: {
    id: "class:talent:lotr:mistrz_uderzenia",
    name: "Mistrz Uderzenia",
    description:
      "Runtime: bonus do krytyka przeciw celom, ktore jeszcze nie wykonaly akcji w tej turze.",
    isPassive: true,
    puCost: 0,
  },
  komfort_przede_wszystkim: {
    id: "class:talent:lotr:komfort_przede_wszystkim",
    name: "Komfort przede wszystkim",
    description:
      "Runtime: dodatkowe ladunki Kombinacji poza bezposrednim zagrozeniem, z warunkami i zanikiem.",
    isPassive: true,
    puCost: 0,
  },
} satisfies Record<string, ClassTalentAbilityDefinition>;
