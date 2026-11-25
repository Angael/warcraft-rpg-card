import type { ClassTalentAbilityDefinition } from "./types";

export const DRUID_TALENT_ABILITIES = {
  wieksze_orzezwienie: {
    id: "class:talent:druid:wieksze_orzezwienie",
    name: "Wieksze Orzezwienie",
    description:
      "Orzeźwienia można teraz użyć raz na 3 tury. Przywraca dodatkowo 2 punkt Energii celowi.",
    isPassive: true,
    puCost: 0,
  },
  symbioza: {
    id: "class:talent:druid:symbioza",
    name: "Symbioza",
    description:
      "Orzeźwienia można teraz użyć raz na 5 tur, ale przywraca Energię zarówno sojusznikowi, jak i rzucającemu Druidowi. Usuwa koszt Energii tej zdolności.",
    isPassive: true,
    puCost: 0,
  },
  naturalna_korelacja: {
    id: "class:talent:druid:naturalna_korelacja",
    name: "Naturalna Korelacja",
    description:
      "Orzeźwienia można użyć w formie zwierzęcej. Po rzuceniu Orzeźwienia szansa na sukces kolejnego ataku podstawowego jest zwiększona o +10, a jego obrażenia o +1/20 SPT.",
    isPassive: true,
    puCost: 0,
  },
  oczyszczajace_wody: {
    id: "class:talent:druid:oczyszczajace_wody",
    name: "Oczyszczajace Wody",
    description:
      "Orzeźwienie powoduje na celu efekt oczyszczenie i przywrócenie mu 1d4 punktów Życia.",
    isPassive: true,
    puCost: 0,
  },
  straznik_rownowagi: {
    id: "class:talent:druid:straznik_rownowagi",
    name: "Straznik Rownowagi",
    description:
      "Pozwala na wykupienie zdolności Kręgu III typu Równowagi. Zwiększa szansę na sukces wszystkich zdolności typu Równowagi o 5.",
    isPassive: true,
    puCost: 0,
  },
  druid_pazura: {
    id: "class:talent:druid:druid_pazura",
    name: "Druid Pazura",
    description:
      "Pozwala na wykupienie zdolności Kręgu III typu Dzikość. Zwiększa szansę na sukces wszystkich zdolności typu Dzikość o 5.",
    isPassive: true,
    puCost: 0,
  },
  wielki_uzdrowiciel: {
    id: "class:talent:druid:wielki_uzdrowiciel",
    name: "Wielki Uzdrowiciel",
    description:
      "Pozwala na wykupienie zdolności Kręgu III typu Odnowienie. Zwiększa szansę na sukces wszystkich zdolności typu Odnowienie o 5.",
    isPassive: true,
    puCost: 0,
  },
  kompost: {
    id: "class:talent:druid:kompost",
    name: "Kompost",
    description:
      "Zadanie obrażeń wrogowi zwiększa skuteczność kolejnej zdolności leczącej o +3 lub +1 w przypadku efektów: obszarowe, pierścień, stożek, rozbłysk (efekt nie kumuluje się).",
    isPassive: true,
    puCost: 0,
  },
  oczy_ziemi: {
    id: "class:talent:druid:oczy_ziemi",
    name: "Oczy Ziemi",
    description:
      "Kiedy na niebie świeci Księżyc, twoja szansa na obrażenia krytyczne rośnie o 4%, a kiedy świeci Słońce, twoje maksymalne Życie rośnie o 4.",
    isPassive: true,
    puCost: 0,
  },
  drzewiec: {
    id: "class:talent:druid:drzewiec",
    name: "Drzewiec",
    description: `Na okres 4+1/20 SPT tur powołujesz do życia pobliskie drzewo. Staje ono do walki po twojej stronie jako Drzewiec.

Czas rzucania: 1 tura
Koszt: 4 Energii
Zasięg: 10
Szansa: UM`,
    isPassive: false,
    puCost: 0,
  },
  niebieskie_dziecko: {
    id: "class:talent:druid:niebieskie_dziecko",
    name: "Niebieskie Dziecko",
    description:
      "Księżycowy Ogień przywraca rzucającemu 1d4+1/20 SPT punkty Życia.",
    isPassive: true,
    puCost: 0,
  },
  zwierzeca_dusza: {
    id: "class:talent:druid:zwierzeca_dusza",
    name: "Zwierzeca Dusza",
    description:
      "Kiedy używasz zdolności typu transformacja, możesz użyć jej jako akcji darmowej – efekt ten może aktywować się nie częściej niż raz na 2 tury.",
    isPassive: true,
    puCost: 0,
  },
  oslona_dziczy: {
    id: "class:talent:druid:oslona_dziczy",
    name: "Oslona Dziczy",
    description:
      "Kiedy życie Druida spada poniżej 1/3 maksymalnej wartości, otrzymuje 4d4+4 punktów Osłony. Na początku twojej kolejnej tury, jeśli nie zostanie ona zniszczona, Druid regeneruje punkty Życia o jej pozostałej wartości. Może aktywować się raz na godzinę.",
    isPassive: true,
    puCost: 0,
  },
  odnowienie: {
    id: "class:talent:druid:odnowienie",
    name: "Odnowienie",
    description:
      "Przywracasz sobie 1d8+1/10 STA Energii. Jest to akcja darmowa, której można użyć raz na minutę. Sukces tej akcji jest pewny. Użyte w formie Zwierzęcej przywraca zamiast tego 1d8+1/10 SPT punktów Życia.",
    isPassive: false,
    puCost: 0,
  },
  potega_znakow: {
    id: "class:talent:druid:potega_znakow",
    name: "Potęga Znaków",
    description: "Działaniem Znaku można teraz objąć 2 sojuszników.",
    isPassive: true,
    puCost: 0,
  },
  bardzo_gwaltowny_wzrost: {
    id: "class:talent:druid:bardzo_gwaltowny_wzrost",
    name: "Bardzo Gwaltowny Wzrost",
    description:
      "Możesz sprawić, by twój następny „Gwałtowny Wzrost” przywrócił dodatkowo 2d8+4 punktów Życia, ale posiadał koszt zwiększony o 3 Energii. Po użyciu „Gwałtownego Wzrostu” w taki sposób, nie możesz użyć go ponownie przez 3 tury.",
    isPassive: true,
    puCost: 0,
  },
  konstelacja: {
    id: "class:talent:druid:konstelacja",
    name: "Konstelacja",
    description:
      "Kiedy masz więcej niż 2/3 maksymalnych zasobów Energii, twoje zdolności zadające obrażenia zadają dodatkowo 2+1/20 SPT obrażeń.",
    isPassive: true,
    puCost: 0,
  },
  dzikie_odnowienie: {
    id: "class:talent:druid:dzikie_odnowienie",
    name: "Dzikie Odnowienie",
    description:
      "„Dzika Regeneracja” staje się typem „stan”, trwającym do momentu utraty przytomności lub wyjścia z formy zwierzęcej. Usuwa koszt Energii zdolności.",
    isPassive: true,
    puCost: 0,
  },
} satisfies Record<string, ClassTalentAbilityDefinition>;
