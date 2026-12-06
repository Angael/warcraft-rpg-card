import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

export const PATH_GLADIATOR_ABILITIES = {
  specjalizacja_miecze: {
    id: "path:wojownik:gladiator:specjalizacja_miecze",
    name: "Specjalizacja: Miecze",
    description:
      "Kiedy korzystasz z samych mieczy, twoje szanse na Paradę i Unik rosną o 4+1/20 WS.",
    isPassive: true,
    puCost: 0,
  },
  specjalizacja_mloty: {
    id: "path:wojownik:gladiator:specjalizacja_mloty",
    name: "Specjalizacja: Młoty",
    description:
      "Kiedy wykonujesz atak podstawowy młotem, jego obrażenia penetrują dodatkowo 1 punkt Pancerza.",
    isPassive: true,
    puCost: 0,
  },
  specjalizacja_topory: {
    id: "path:wojownik:gladiator:specjalizacja_topory",
    name: "Specjalizacja: Topory",
    description:
      "Atak podstawowy przy użyciu topora, który trafił w zakresie 01-08, będzie zadawał 200% obrażeń.",
    isPassive: true,
    puCost: 0,
  },
  specjalizacja_bron_drzewcowa: {
    id: "path:wojownik:gladiator:specjalizacja_bron_drzewcowa",
    name: "Specjalizacja: Broń Drzewcowa",
    description:
      "Twoje ataki podstawowe wyprowadzone przy pomocy broni drzewcowej mogą być wyprowadzane w cele w zasięgu 2,5 jednostki, o ile pomiędzy tobą a celem nie znajduje się żadna przeszkoda lub istota.",
    isPassive: true,
    puCost: 0,
  },
  specjalizacja_tarcze: {
    id: "path:wojownik:gladiator:specjalizacja_tarcze",
    name: "Specjalizacja: Tarcze",
    description:
      "Jeśli korzystasz z tarczy, jej szansa na blok rośnie o 5, a twój Pancerz o 1.",
    isPassive: true,
    puCost: 0,
  },
  specjalizacja_blizniacze_ostrza: {
    id: "path:wojownik:gladiator:specjalizacja_blizniacze_ostrza",
    name: "Specjalizacja: Bliźniacze Ostrza",
    description:
      "Jeśli oba twoje ataki podstawowe w twojej turze trafiły cel (wykonywałeś rzuty na obrażenia), możesz wyprowadzić kolejny atak podstawowy, jednak jego szansa na trafienie jest zmniejszona o 20.",
    isPassive: true,
    puCost: 0,
  },
  specjalizacja_wielkie_ostrze: {
    id: "path:wojownik:gladiator:specjalizacja_wielkie_ostrze",
    name: "Specjalizacja: Wielkie Ostrze",
    description:
      "Jeśli korzystasz z jednej broni dwuręcznej, obrażenia „Heroicznego Ciosu” rosną do 1d10+1/10 STR.",
    isPassive: true,
    puCost: 0,
  },
  ulubieniec_tlumu: {
    id: "path:wojownik:gladiator:ulubieniec_tlumu",
    name: "Ulubieniec Tłumu",
    description:
      "Użycie okrzyku bojowego zwiększa obrażenia twojego kolejnego trafionego ataku podstawowego lub szarży o 1/10 CHA.",
    isPassive: true,
    puCost: 0,
  },
  dodatkowy_gniew_na_start: {
    id: "path:wojownik:gladiator:dodatkowy_gniew_na_start",
    name: "Dodatkowy punkt Gniewu na start walki",
    description: "Zaczynasz każdą walkę z 1 dodatkowym punktem Gniewu.",
    isPassive: true,
    puCost: 0,
  },
  mistrz_areny: {
    id: "path:wojownik:gladiator:mistrz_areny",
    name: "Mistrz Areny",
    description:
      "Jeśli w promieniu 8-1/10 CHA (min. 2,5 j.) jest tylko jeden wróg, twoja szansa na wszystkie akcje wymierzone przeciw niemu rośnie o 6, a także generujesz dodatkowo 1 punkt Gniewu na koniec tury.",
    isPassive: true,
    puCost: 0,
  },
  ostrze_gniewu: {
    id: "path:wojownik:gladiator:ostrze_gniewu",
    name: "Ostrze Gniewu",
    description:
      "Jeśli korzystasz z 1 broni, twoje ataki podstawowe generują dodatkowo 1 Punkt Gniewu. Zmniejsza szansę na zablokowanie twoich ataków przy użyciu „Parady” o 10.",
    isPassive: true,
    puCost: 0,
  },
  rozdzierajace_uderzenia: {
    id: "path:wojownik:gladiator:rozdzierajace_uderzenia",
    name: "Rozdzierające Uderzenia",
    description:
      "Zadanie obrażeń atakiem podstawowym sprawia, że twoje kolejne ataki podstawowe zignorują 1 punkt Pancerza celu. Efekt może kumulować się maksymalnie 3 razy. Niepowodzenie w rzucie na atak podstawowy lub jego zniweczenie reakcją spowoduje zresetowanie tego bonusu.",
    isPassive: true,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;
