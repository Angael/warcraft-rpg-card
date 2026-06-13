import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

export const PATH_BERSERKER_ABILITIES = {
  zmniejszony_wspolczynnik_doswiadczenia: {
    id: "path:wojownik:berserker:zmniejszony_wspolczynnik_doswiadczenia",
    name: "Zmniejszony współczynnik doświadczenia",
    description: "Zmniejsza współczynnik doświadczenia o 10%.",
    isPassive: true,
    puCost: 0,
  },
  prawdziwy_berserker: {
    id: "path:wojownik:berserker:prawdziwy_berserker",
    name: "Prawdziwy Berserker",
    description:
      "Bycie w „Stanie Berserkera” sprawia, że kiedy otrzymujesz obrażenia, twoja szansa na sukces kolejnego ataku podstawowego rośnie o 5, a jego obrażenia o 1 [nie kumuluje się].",
    isPassive: true,
    puCost: 0,
  },
  ramiona_ponad_bronie: {
    id: "path:wojownik:berserker:ramiona_ponad_bronie",
    name: "Ramiona ponad bronie",
    description:
      "Twoje ręce liczą się jako bronie jednoręczne do walki w zwarciu. Obrażenia tych broni to 1d8+1/20 STR. Jeśli nie korzystasz z innych broni, otrzymujesz 1+1/5 poziomu do wszystkich cech. Jeśli posiadasz przynajmniej 40 Siły (STR), możesz powtarzać w przeciągu tury wielokrotnie ten sam typ akcji.",
    isPassive: true,
    puCost: 0,
  },
  rzez: {
    id: "path:wojownik:berserker:rzez",
    name: "Rzeź",
    description:
      "Jeśli korzystasz z 1 broni, jej obrażenia wzrastają do 1d12+1/10 STR (dwuręcznej) lub d8+1/20 STR (jednoręcznej). Ilekroć w promieniu 5 j. od Ciebie umiera lub przytomność traci wróg, któremu zadałeś obrażenia w ciągu ostatnich 3 tur, generujesz 2 punkty Gniewu.",
    isPassive: true,
    puCost: 0,
  },
  adrenalina: {
    id: "path:wojownik:berserker:adrenalina",
    name: "Adrenalina",
    description:
      "Kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, obrażenia twoich ataków podstawowych rosną o 1.",
    isPassive: true,
    puCost: 0,
  },
  emocje: {
    id: "path:wojownik:berserker:emocje",
    name: "Emocje",
    description:
      "Kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, otrzymujesz bonus do prędkości ruchu o wartości +1/+1/+2.",
    isPassive: true,
    puCost: 0,
  },
  wola_przetrwania: {
    id: "path:wojownik:berserker:wola_przetrwania",
    name: "Wola Przetrwania",
    description:
      "Kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, otrzymujesz dodatkowo 1 punkt Pancerza.",
    isPassive: true,
    puCost: 0,
  },
  ujscie_szalu: {
    id: "path:wojownik:berserker:ujscie_szalu",
    name: "Ujście Szału",
    description:
      "Kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, zasięg twoich Okrzyków jest podwojony.",
    isPassive: true,
    puCost: 0,
  },
  zaprzeczenie: {
    id: "path:wojownik:berserker:zaprzeczenie",
    name: "Zaprzeczenie",
    description:
      "Kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, twoja Odporność na Magię rośnie o 2.",
    isPassive: true,
    puCost: 0,
  },
  desperacja: {
    id: "path:wojownik:berserker:desperacja",
    name: "Desperacja",
    description:
      "Kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, twoja szansa na trafienie krytyczne rośnie o 4%.",
    isPassive: true,
    puCost: 0,
  },
  krew_na_rekach: {
    id: "path:wojownik:berserker:krew_na_rekach",
    name: "Krew na rękach",
    description:
      "Trafiony we wroga atak podstawowy [rzut na obrażenia] zmniejsza koszt Życia kolejnego „Krwawego Szału” o 1. Efekt może się kumulować maksymalnie 2 razy.",
    isPassive: true,
    puCost: 0,
  },
  demoralizujace_jeki: {
    id: "path:wojownik:berserker:demoralizujace_jeki",
    name: "Demoralizujące Jęki",
    description:
      "Zwiększa karę na sukces nakładaną przez „Demoralizujący Okrzyk” o 5. Kiedy istota objęta tym okrzykiem otrzyma obrażenia, kara ta urośnie dodatkowo o 2.",
    isPassive: true,
    puCost: 0,
  },
  bastion_gniewu: {
    id: "path:wojownik:berserker:bastion_gniewu",
    name: "Bastion Gniewu",
    description:
      "Na końcu każdej tury, w której „Ostatni Bastion” jest aktywny, otrzymujesz 1 Pancerza. Efekt ten może się kumulować maksymalnie 2 razy. Bonus kończy się na początku tury, jeśli nie jesteś objęty tą zdolnością.",
    isPassive: true,
    puCost: 0,
  },
  niezniszczalny_taran: {
    id: "path:wojownik:berserker:niezniszczalny_taran",
    name: "Niezniszczalny Taran",
    description:
      "Możesz zwiększyć koszt swojej szarży o 1 Kondycji, by zadała ona dodatkowo 1d6 obrażeń. Jeśli korzystasz z Tarczy, twoje ataki podstawowe zadają obrażenia o modyfikatorze 1/15 STR.",
    isPassive: true,
    puCost: 0,
  },
  niepohamowany_szal: {
    id: "path:wojownik:berserker:niepohamowany_szal",
    name: "Niepohamowany szał",
    description:
      "Kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, możesz wejść w szał, trwający 2 tury. W trakcie szału generacja Gniewu jest podwojona, a twoja szansa na trafienie krytyczne rośnie o 10%. Podczas szału nie możesz wykonywać akcji reakcji. Wejście w szał jest darmową akcją o pewnym sukcesie. Efekt może aktywować się raz na godzinę.",
    isPassive: false,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;
