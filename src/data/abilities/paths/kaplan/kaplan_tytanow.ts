import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

export const PATH_KAPLAN_TYTANOW_ABILITIES = {
  sciezka_porzadku: {
    id: "path:kaplan:kaplan_tytanow:sciezka_porzadku",
    name: "Ścieżka Porządku",
    description:
      "Kapłan traci dostęp do zdolności z Księgi Cienia. Zamiast tego zyskuje dostęp do 1. i 2. Kręgu zdolności z Księgi Mocy Tajemnych Maga. Na poziomie 10 może wybrać talent „Specjalizacja w Magii Tajemnej” z drzewka talentów Maga.",
    isPassive: true,
    puCost: 0,
  },
  dar_stworcow: {
    id: "path:kaplan:kaplan_tytanow:dar_stworcow",
    name: "Dar Stwórców",
    description: "Zwiększa UM Kapłana o 1/3 INT.",
    isPassive: true,
    puCost: 0,
  },
  wybuch_tajemnego_swiatla: {
    id: "path:kaplan:kaplan_tytanow:wybuch_tajemnego_swiatla",
    name: "Wybuch Tajemnego Światła",
    description:
      "Łączysz Moce Tajemne i Światło. Zadaje obrażenia pojedynczemu celowi i wytwarza obok niego Anomalię. Kiedy ty lub sojusznik wejdziecie w nią, przywraca 1d4 Życia i Energii wbiegającemu i znika. [Typ: natychmiastowe; Obrażenia: 1d8+1/20 INT+1/20 SPT; Koszt: 2 Energii; Czas rzucania: 0,5 tury; Zasięg: 8+1/20 PER; Szansa: UM+10]. Można użyć raz na 4 tury.",
    isPassive: false,
    puCost: 0,
  },
  przeplyw_mocy: {
    id: "path:kaplan:kaplan_tytanow:przeplyw_mocy",
    name: "Przepływ Mocy",
    description:
      "Rzucenie z sukcesem zdolności z Księgi Światła lub Dyscypliny zmniejsza koszt kolejnej zdolności z Księgi Mocy Tajemnych o 1 Energii. Efekt kumuluje się do 4 razy, a wszystkie ładunki są tracone w ciągu 10 minut bez walki.",
    isPassive: true,
    puCost: 0,
  },
  talent_maga: {
    id: "path:kaplan:kaplan_tytanow:talent_maga",
    name: "Talent Maga",
    description:
      "Wybierz jeden z talentów Maga: „Tajemny Intelekt”, „Mobilność” albo „Niewidzialność”.",
    isPassive: true,
    puCost: 0,
  },
  nova_swiatla: {
    id: "path:kaplan:kaplan_tytanow:nova_swiatla",
    name: "Nova Światła",
    description:
      "Błysk może przywrócić 1d4 punktów Życia celom obok pierwotnej lokalizacji Kapłana i punktu końcowego. Wartości leczenia z punktu wyjściowego i końcowego nie kumulują się.",
    isPassive: true,
    puCost: 0,
  },
  sprzezenie_tajemne: {
    id: "path:kaplan:kaplan_tytanow:sprzezenie_tajemne",
    name: "Sprzężenie Tajemne",
    description:
      "Rzucenie z sukcesem zdolności z Księgi Mocy Tajemnych zwiększa wartość uzdrowienia kolejnej zdolności leczącej z Księgi Światła o 1. Efekt kumuluje się do 5 razy, a wszystkie ładunki są tracone w ciągu 10 minut bez walki.",
    isPassive: true,
    puCost: 0,
  },
  zywiolak_swiata: {
    id: "path:kaplan:kaplan_tytanow:zywiolak_swiata",
    name: "Żywiołak Świata",
    description:
      "Zyskujesz możliwość przywołania Żywiołaka Świata. Jest to akcja typu „Inne” o czasie rzucania 1 tury, pewna, o koszcie 7 Energii i zasięgu 5 j. Możesz użyć raz na godzinę. Żywiołak utrzymuje się 1d4+1+1/20 INT tur.",
    isPassive: false,
    puCost: 0,
  },
  zywiolak_tajemny: {
    id: "path:kaplan:kaplan_tytanow:zywiolak_tajemny",
    name: "Żywiołak Tajemny",
    description:
      "Zyskujesz możliwość przywołania Żywiołaka Tajemnego. Jest to akcja typu „Inne” o czasie rzucania 1 tury, pewna, o koszcie 7 Energii i zasięgu 5 j. Możesz użyć raz na godzinę. Żywiołak utrzymuje się 1d4+1+1/20 INT tur.",
    isPassive: false,
    puCost: 0,
  },
  blogoslawienstwo_panteonu: {
    id: "path:kaplan:kaplan_tytanow:blogoslawienstwo_panteonu",
    name: "Błogosławieństwo Panteonu",
    description:
      "Jeśli przy rzucie na sukces zdolności Kapłana wyrzucisz cyfrę w wartościach trafienia krytycznego, możesz rzucić „Tajemny Wybuch” lub „Tajemną Eksplozję” jako darmową akcję i bez kosztu Energii. Zwiększa szansę na trafienie krytyczne Kapłana o 3%.",
    isPassive: true,
    puCost: 0,
  },
  moc_opiekunow: {
    id: "path:kaplan:kaplan_tytanow:moc_opiekunow",
    name: "Moc Opiekunów",
    description:
      "Raz na dzień możesz darmową akcją wezwać najbliższą placówkę Tytanów. Rzuć 1d3: 1. Wsparcie Konstruktów; 2. Płomień Mistrzów zadający 3d8+1/5 SPT obrażeń [Magia Tajemna] na obszarze (9); 3. Portal Ewakuacyjny w promieniu 4 j. utrzymujący się 5 tur.",
    isPassive: false,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;
