import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

// TODO(sourcebook): Ekscytacja is a Szybkostrzelny-only combat resource. The
// current character model has no path-local resource pool, so its costs and
// generation are preserved in ability text only.
export const PATH_SZYBKOSTRZELNY_ABILITIES = {
  podwojny_ostrzal: {
    id: "path:lotr:szybkostrzelny:podwojny_ostrzal",
    name: "Podwójny ostrzał",
    description:
      "Jeśli korzystasz z 2 broni zasięgowych jednoręcznych, po wykonaniu strzału podstawowego możesz natychmiast wykonać darmowy strzał drugą bronią. Jeśli znajdujesz się więcej niż 2+1/20 PER j. od przeciwnika, szansa na trafienie drugiego strzału jest zmniejszona o 30. Dodatkowy strzał może wystąpić 1 raz na turę.",
    isPassive: true,
    puCost: 0,
  },
  pasy_z_amunicja: {
    id: "path:lotr:szybkostrzelny:pasy_z_amunicja",
    name: "Pasy z amunicją",
    description: "Amunicja w ekwipunku zajmuje 50% mniej obciążenia.",
    isPassive: true,
    puCost: 0,
  },
  zwinny_krok: {
    id: "path:lotr:szybkostrzelny:zwinny_krok",
    name: "Zwinny Krok",
    description:
      "Jeżeli oba strzały „Podwójnego Ostrzału” trafiły w cel [wykonano rzut na obrażenia], możesz do końca tury wykonać darmową akcję „Ruch”.",
    isPassive: true,
    puCost: 0,
  },
  motywacja: {
    id: "path:lotr:szybkostrzelny:motywacja",
    name: "Motywacja",
    description:
      "Jeżeli oba strzały „Podwójnego ostrzału” trafiły cel [wykonano rzut na obrażenia], regenerujesz 1/20 SPT Energii.",
    isPassive: true,
    puCost: 0,
  },
  przeslizg: {
    id: "path:lotr:szybkostrzelny:przeslizg",
    name: "Prześlizg",
    description:
      "Po udanym „Uniku” akcji „Szarża” wroga (której celem byłeś), możesz wykonać ślizg oddalając się do 3 j. Możesz wtedy wykonać jako darmową reakcję wycelowany w istotę, której „Szarży” uniknąłeś, niemożliwy do zniweczenia strzał podstawowy, z szansą na trafienie zmniejszoną o -20. Użycie kosztuje 1 Kondycji.",
    isPassive: true,
    puCost: 0,
  },
  msciwy_strzal: {
    id: "path:lotr:szybkostrzelny:msciwy_strzal",
    name: "Mściwy strzał",
    description:
      "Po udanym „Uniku”, twoja szansa na trafienie źródła akcji ofensywnej rośnie o +15 do końca twojej najbliższej tury. Efekt nie kumuluje się.",
    isPassive: true,
    puCost: 0,
  },
  strzelecka_satysfakcja: {
    id: "path:lotr:szybkostrzelny:strzelecka_satysfakcja",
    name: "Strzelecka satysfakcja",
    description:
      "Twój każdy oddany strzał podstawowy generuje ładunek Ekscytacji. Możesz mieć maksymalnie 5+1/5 PER ładunków na raz. Umiejętności zużywające Ekscytacje nie generują jej ładunków.",
    isPassive: true,
    puCost: 0,
  },
  wzmocnione_kolby: {
    id: "path:lotr:szybkostrzelny:wzmocnione_kolby",
    name: "Wzmocnione kolby",
    description: "Znosi karę za „Paradę” przy użyciu broni zasięgowej.",
    isPassive: true,
    puCost: 0,
  },
  rozstrzelanie: {
    id: "path:lotr:szybkostrzelny:rozstrzelanie",
    name: "Rozstrzelanie",
    description:
      "Wykonujesz ślizg na 4j. w prostej linii, nie generując ataków okazji. Na końcu ruchu możesz oddać 3 darmowe strzały podstawowe o maksymalnym zasięgu równym 2+1/20 PER i szansie na trafienie zmniejszonej o 30. [Typ: strzał, translokacja; Czas rzucania: 0,5 tury; Szansa: 91%; Koszt: 4 Energii, 6 Ekscytacji (broń jednoręczna) | 6 Energii, 9 Ekscytacji (broń dwuręczna)]",
    isPassive: false,
    puCost: 0,
  },
  ostrzal_na_oslep: {
    id: "path:lotr:szybkostrzelny:ostrzal_na_oslep",
    name: "Ostrzał na oślep",
    description:
      "Zaczynasz chaotycznie strzelać przed siebie, trafiając wszystkie cele w stożku. Po sukcesie zdolności, można ją podtrzymać do 2 razy za pół kosztu Ekscytacji oraz Energii. [Typ: strzał, stożek, grad (3), podtrzymywane (2); Obrażenia: 1d8+1/20 PER; Czas rzucania: 1 tura; Szansa: BS+MBS+10; Koszt: 4 Energii, 6 Ekscytacji]",
    isPassive: false,
    puCost: 0,
  },
  ciagly_ostrzal: {
    id: "path:lotr:szybkostrzelny:ciagly_ostrzal",
    name: "Ciągły ostrzał",
    description:
      "Jeśli oba strzały „Podwójnego strzału” trafiły w cel, możesz wykonać kolejny darmowy strzał podstawowy w ten sam cel, z szansą na trafienie zmniejszoną o 30.",
    isPassive: true,
    puCost: 0,
  },
  dobry_omen: {
    id: "path:lotr:szybkostrzelny:dobry_omen",
    name: "Dobry omen",
    description:
      "Jeżeli twój pierwszy strzał podstawowy w turze zadał obrażenia, szansa na trafienie krytyczne twoich pozostałych strzałów podstawowych w tej turze zwiększa się o +6%.",
    isPassive: true,
    puCost: 0,
  },
  taniec_smierci: {
    id: "path:lotr:szybkostrzelny:taniec_smierci",
    name: "Taniec śmierci",
    description:
      "Obracasz się oddając strzały podstawowe w każdego przeciwnika w zasięgu 4+1/20 PER. Jeżeli zadałeś obrażenia co najmniej 4 celom, możesz wykonać darmową akcję „Ruch” oraz podtrzymać umiejętność za pół kosztu Ekscytacji i Energii. [Typ: Strzał, podtrzymywane (2); Czas rzucania: 1 tura; Szansa: 91%; Koszt: 6 Energii, 9 Ekscytacji (broń jednoręczna) | 9 Energii, 12 Ekscytacji (broń dwuręczna)]",
    isPassive: false,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;
