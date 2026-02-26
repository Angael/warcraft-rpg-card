import type { AlchemyIngredientDefinition } from "@/types/alchemy";

export const ALCHEMY_INGREDIENTS = {
  korzen_ziemny: {
    id: "ingredient:korzen_ziemny",
    name: "Korzeń Ziemny",
    imageSrc: "/ingredients/korzen_ziemny.webp",
    commonness: 60,
    whereToFind: ["Tereny górskie i wyżyny (+30)"],
    sourceExcerpt:
      "Pospolite zioło rosnące na terenach górskich i wyżynnych, przez wielu uważane za zwykły chwast.",
  },
  ziolo_pokoju: {
    id: "ingredient:ziolo_pokoju",
    name: "Zioło Pokoju",
    imageSrc: "/ingredients/ziolo_pokoju.webp",
    commonness: 60,
    whereToFind: ["Tereny łąk i polan (+30)"],
    sourceExcerpt:
      "Zioło znajdowane na rozległych łąkach z dala od cywilizacji.",
  },
  korzen_zyciodajny: {
    id: "ingredient:korzen_zyciodajny",
    name: "Korzeń Życiodajny",
    imageSrc: "/ingredients/korzen_zyciodajny.webp",
    commonness: 50,
    whereToFind: ["Okolice zbiorników wodnych (+40)"],
    sourceExcerpt:
      "Pospolite zioło lecznicze rosnące przy rzekach i jeziorach.",
  },
  dusichwast: {
    id: "ingredient:dusichwast",
    name: "Dusichwast",
    imageSrc: "/ingredients/dusichwast.webp",
    commonness: 50,
    whereToFind: ["Okolice zbiorników wodnych (+30)"],
    sourceExcerpt:
      "Popularny wodorost rosnący wewnątrz i na obrzeżach zbiorników wodnych.",
  },
  rog_wrzosca: {
    id: "ingredient:rog_wrzosca",
    name: "Róg Wrzośca",
    imageSrc: "/ingredients/rog_wrzosca.webp",
    commonness: 50,
    whereToFind: ["Okolice lasów lub wiosek Kolcobestii (+30)"],
    sourceExcerpt:
      "Korzeń rośliny rosnącej przy drzewach na większości świata.",
  },
  sine_ziele: {
    id: "ingredient:sine_ziele",
    name: "Sine Ziele",
    imageSrc: "/ingredients/sine_ziele.webp",
    commonness: 45,
    whereToFind: ["Kiedy szuka istota mała lub mniejsza (+15)"],
    sourceExcerpt:
      "Zioło o nieprzyjemnym zapachu, trudniejsze do spostrzeżenia dla wysokich osób.",
  },
  krolewski_mago_kwiat: {
    id: "ingredient:krolewski_mago_kwiat",
    name: "Królewski Mago-kwiat",
    imageSrc: "/ingredients/krolewski_mago_kwiat.webp",
    commonness: 40,
    whereToFind: ["Brak dodatkowych modyfikatorów"],
    sourceExcerpt: "Stosunkowo rzadki kwiat zawierający Energię Tajemną.",
  },
  dziki_zelaznokwiat: {
    id: "ingredient:dziki_zelaznokwiat",
    name: "Dziki Żelaznokwiat",
    imageSrc: "/ingredients/dziki_zelaznokwiat.webp",
    commonness: 40,
    whereToFind: ["Zbocza gór i pagórków"],
    sourceExcerpt: "Pnącze spotykane najczęściej na zboczach gór i pagórków.",
    harvestChecks: ["Zerwanie wymaga testu: Atletyka"],
  },
  platki_marzen: {
    id: "ingredient:platki_marzen",
    name: "Płatki Marzeń",
    imageSrc: "/ingredients/platki_marzen.webp",
    commonness: 40,
    whereToFind: ["Spokojne lasy i legowiska dzikich zwierząt (+25)"],
    sourceExcerpt:
      "Składnik wielu potężnych mikstur, przesiąknięty dziką mocą.",
  },
  felwzrost: {
    id: "ingredient:felwzrost",
    name: "Felwzrost",
    imageSrc: "/ingredients/felwzrost.webp",
    commonness: 30,
    whereToFind: ["Tereny dawnych wojen z demonami (+30)"],
    sourceExcerpt: "Rzadka roślina rosnąca na terenach skażonych energią Fel.",
  },
  krew_krolow: {
    id: "ingredient:krew_krolow",
    name: "Krew Królów",
    imageSrc: "/ingredients/krew_krolow.webp",
    commonness: 25,
    whereToFind: ["Zielone tereny oddalone od miast (+15)"],
    sourceExcerpt: "Rzadka roślina rosnąca daleko od cywilizacji.",
  },
  sloneczna_trawa: {
    id: "ingredient:sloneczna_trawa",
    name: "Słoneczna Trawa",
    imageSrc: "/ingredients/sloneczna_trawa.webp",
    commonness: 25,
    whereToFind: ["Otwarte przestrzenie i okolice żył magii"],
    sourceExcerpt:
      "Silnie nasycona roślina trudna do odróżnienia od zwykłej trawy.",
    harvestChecks: ["Zerwanie wymaga testu: Wyczucie aury"],
  },
  lisi_kwiat: {
    id: "ingredient:lisi_kwiat",
    name: "Lisi Kwiat",
    imageSrc: "/ingredients/lisi_kwiat.webp",
    commonness: 25,
    whereToFind: ["Ciepłe wyspy oraz okolice portów (+25)"],
    sourceExcerpt: "Niepozorna roślina przepełniona energią natury.",
  },
  zloty_kolec: {
    id: "ingredient:zloty_kolec",
    name: "Złoty Kolec",
    imageSrc: "/ingredients/zloty_kolec.webp",
    commonness: 20,
    whereToFind: ["Tępiona przez większość cywilizacji"],
    sourceExcerpt:
      "Kolczasta roślina o złocistym kolorze i jadowitych kolcach.",
    harvestChecks: ["Zerwanie wymaga testu: Rękodzielnictwo"],
  },
  czarny_lotos: {
    id: "ingredient:czarny_lotos",
    name: "Czarny Lotos",
    imageSrc: "/ingredients/czarny_lotos.webp",
    commonness: 1,
    whereToFind: ["Brak modyfikatorów"],
    sourceExcerpt:
      "Jedna z najrzadszych roślin na Azeroth. Przy znalezieniu pozwala dobrać drugi gatunek tym samym rzutem.",
  },
  czubek_lodowy: {
    id: "ingredient:czubek_lodowy",
    name: "Czubek Lodowy",
    imageSrc: "/ingredients/czubek_lodowy.webp",
    commonness: 40,
    whereToFind: ["Wymagania: teren permanentnie zaśnieżony"],
    sourceExcerpt:
      "Roślina rosnąca w śniegu, tam gdzie nie roztapia się przez cały rok.",
  },
  ognik_kwiecisty: {
    id: "ingredient:ognik_kwiecisty",
    name: "Ognik Kwiecisty",
    imageSrc: "/ingredients/ognik_kwiecisty.webp",
    commonness: 40,
    whereToFind: ["Wymagania: teren pustynny"],
    sourceExcerpt:
      "Roślina rosnąca wyłącznie na pustyniach, łatwa do znalezienia nocą.",
  },
  fioletowy_lotos: {
    id: "ingredient:fioletowy_lotos",
    name: "Fioletowy Lotos",
    imageSrc: "/ingredients/fioletowy_lotos.webp",
    commonness: 40,
    whereToFind: ["Wymagania: Felwood lub miejsce nasycone energią Fel"],
    sourceExcerpt: "Bardzo rzadka, silnie magiczna roślina.",
  },
  duchowy_grzyb: {
    id: "ingredient:duchowy_grzyb",
    name: "Duchowy Grzyb",
    imageSrc: "/ingredients/duchowy_grzyb.webp",
    commonness: 40,
    whereToFind: ["Wymagania: jaskinie"],
    sourceExcerpt:
      "Grzyb rosnący wyłącznie pod ziemią i świecący własnym światłem.",
  },
} satisfies Record<string, AlchemyIngredientDefinition>;

export const ALCHEMY_INGREDIENTS_BY_ID = Object.fromEntries(
  Object.values(ALCHEMY_INGREDIENTS).map((ingredient) => [
    ingredient.id,
    ingredient,
  ]),
) as Record<string, AlchemyIngredientDefinition>;
