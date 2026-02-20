import type { ClassTalentAbilityDefinition } from "./types";

export const DRUID_TALENT_ABILITIES = {
  wieksze_orzezwienie: {
    id: "class:talent:druid:wieksze_orzezwienie",
    name: "Wieksze Orzezwienie",
    description:
      "Runtime: Orzezwienie ma krotszy cooldown i przywraca dodatkowa Energie celowi.",
    isPassive: true,
    puCost: 0,
  },
  symbioza: {
    id: "class:talent:druid:symbioza",
    name: "Symbioza",
    description:
      "Runtime: Orzezwienie zwraca Energie sojusznikowi i Druidowi oraz usuwa koszt Energii.",
    isPassive: true,
    puCost: 0,
  },
  naturalna_korelacja: {
    id: "class:talent:druid:naturalna_korelacja",
    name: "Naturalna Korelacja",
    description:
      "Runtime: Orzezwienie w formie zwierzecej i premia do kolejnego ataku podstawowego.",
    isPassive: true,
    puCost: 0,
  },
  oczyszczajace_wody: {
    id: "class:talent:druid:oczyszczajace_wody",
    name: "Oczyszczajace Wody",
    description: "Runtime: Orzezwienie dodatkowo oczyszcza i leczy cel.",
    isPassive: true,
    puCost: 0,
  },
  straznik_rownowagi: {
    id: "class:talent:druid:straznik_rownowagi",
    name: "Straznik Rownowagi",
    description:
      "Odblokowuje Krag III Rownowagi. Runtime: bonus szansy +5 do zdolnosci Rownowagi.",
    isPassive: true,
    puCost: 0,
  },
  druid_pazura: {
    id: "class:talent:druid:druid_pazura",
    name: "Druid Pazura",
    description:
      "Odblokowuje Krag III Dzikosci. Runtime: bonus szansy +5 do zdolnosci Dzikosci.",
    isPassive: true,
    puCost: 0,
  },
  wielki_uzdrowiciel: {
    id: "class:talent:druid:wielki_uzdrowiciel",
    name: "Wielki Uzdrowiciel",
    description:
      "Odblokowuje Krag III Odnowienia. Runtime: bonus szansy +5 do zdolnosci Odnowienia.",
    isPassive: true,
    puCost: 0,
  },
  kompost: {
    id: "class:talent:druid:kompost",
    name: "Kompost",
    description:
      "Runtime: po zadaniu obrazen wzmacnia kolejna zdolnosc leczaca (single i obszarowe).",
    isPassive: true,
    puCost: 0,
  },
  oczy_ziemi: {
    id: "class:talent:druid:oczy_ziemi",
    name: "Oczy Ziemi",
    description:
      "Runtime warunkowy: przy Ksiezycu bonus do krytyka, przy Sloncu bonus do maksymalnego Zycia.",
    isPassive: true,
    puCost: 0,
  },
  drzewiec: {
    id: "class:talent:druid:drzewiec",
    name: "Drzewiec",
    description:
      "Aktywna zdolnosc przywolania Drzewca. Runtime: czas trwania, koszt i rzut zgodnie z talentem.",
    isPassive: false,
    puCost: 0,
  },
  niebieskie_dziecko: {
    id: "class:talent:druid:niebieskie_dziecko",
    name: "Niebieskie Dziecko",
    description: "Runtime: Ksiezycowy Ogien przywraca rzucajacemu Zycie.",
    isPassive: true,
    puCost: 0,
  },
  zwierzeca_dusza: {
    id: "class:talent:druid:zwierzeca_dusza",
    name: "Zwierzeca Dusza",
    description:
      "Runtime: czesc transformacji mozna aktywowac jako akcje darmowa (z limitem).",
    isPassive: true,
    puCost: 0,
  },
  oslona_dziczy: {
    id: "class:talent:druid:oslona_dziczy",
    name: "Oslona Dziczy",
    description:
      "Runtime: przy niskim zyciu daje Oslone i warunkowa regeneracje; limit raz na godzine.",
    isPassive: true,
    puCost: 0,
  },
  odnowienie: {
    id: "class:talent:druid:odnowienie",
    name: "Odnowienie",
    description:
      "Aktywna zdolnosc regeneracji Energii/Zycia (w formie zwierzecej) jako darmowa akcja z limitem.",
    isPassive: false,
    puCost: 0,
  },
  potega_znakow: {
    id: "class:talent:druid:potega_znakow",
    name: "Potega Znakow",
    description: "Runtime: Znak moze objac dwoch sojusznikow.",
    isPassive: true,
    puCost: 0,
  },
  bardzo_gwaltowny_wzrost: {
    id: "class:talent:druid:bardzo_gwaltowny_wzrost",
    name: "Bardzo Gwaltowny Wzrost",
    description:
      "Runtime: alternatywny wariant Gwaltownego Wzrostu z dodatkowym leczeniem, kosztem i cooldownem.",
    isPassive: true,
    puCost: 0,
  },
  konstelacja: {
    id: "class:talent:druid:konstelacja",
    name: "Konstelacja",
    description:
      "Runtime: przy wysokiej Energii zdolnosci ofensywne zadaja dodatkowe obrazenia.",
    isPassive: true,
    puCost: 0,
  },
  dzikie_odnowienie: {
    id: "class:talent:druid:dzikie_odnowienie",
    name: "Dzikie Odnowienie",
    description:
      "Runtime: Dzika Regeneracja staje sie stanem i traci koszt Energii.",
    isPassive: true,
    puCost: 0,
  },
} satisfies Record<string, ClassTalentAbilityDefinition>;
