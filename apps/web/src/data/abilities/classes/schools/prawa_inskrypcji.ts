import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_PRAWA_INSKRYPCJI = {
  id: ABILITY_SCHOOL_ID.prawa_inskrypcji,
  name: "Prawa Inskrypcji",
  abilities: {
    prawa_inskrypcji_odczarowanie: {
      id: "school:prawa_inskrypcji:prawa_inskrypcji_odczarowanie",
      name: "Odczarowanie",
      description:
        "Umożliwia niszczenie przedmiotów przenikniętych Energią magiczną. W wyniku odczarowania powstaje: z Przedmiotu magicznego – 1d3 Magicznego Pyłu; z Artefaktu – 1d3 Magicznych Kryształów; z Relikwii – 1 Serce Magii, 1d3 Magicznych Kryształów. Odczarowanie 1 przedmiotu zajmuje pół godziny.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    zwoj_zapisania_pomniejszego_zaklecia: {
      id: "school:prawa_inskrypcji:zwoj_zapisania_pomniejszego_zaklecia",
      name: "Zwój zapisania pomniejszego zaklęcia",
      description:
        'Składniki: Arkusz, 1 pył magiczny Umożliwia zapisanie na zwoju zdolności Kręgu 1 (typu Pocisk, Natychmiastowe, Translokacja). Z jego użyciem, każdy może użyć zdolności za połowę jej kosztu Energii. Sukces zdolności determinuje się za pomocą Umiejętności Magicznych osoby używającej zwoju. Rzucenie zaklęcia ze zwoju zajmuje ilość tur równą czasowi rzucania zaklęcia oraz liczy się jako typ akcji "użycie przedmiotu".',
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zwoj_zakletej_energii_magicznej: {
      id: "school:prawa_inskrypcji:zwoj_zakletej_energii_magicznej",
      name: "Zwój zaklętej energii magicznej",
      description:
        "Składniki: Arkusz, 1 pył magiczny Użycie zwoju wyzwala energię magiczną. Osoba używająca zwoju zaczyna regenerować dodatkowo 2 energii na turę, przez 3 kolejne tury. Użycie zwoju jest akcją pewną zajmującą 0,5 tury. Jedna osoba może być objęta efektem maksymalnie 1 raz na godzinę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zwoj_magicznego_swiatla: {
      id: "school:prawa_inskrypcji:zwoj_magicznego_swiatla",
      name: "Zwój magicznego światła",
      description:
        "Składniki: Arkusz, 1 pył magiczny Użycie zwoju sprawia, że zaczyna on świecić światłem jaśniejszym od pochodni na 2 godziny. Arkusz można użyć do 4 razy przed wyczerpaniem jego Energii. Użycie zwoju jest akcją pewną zajmującą 0,5 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zwoj_zapisania_wiekszego_zaklecia: {
      id: "school:prawa_inskrypcji:zwoj_zapisania_wiekszego_zaklecia",
      name: "Zwój zapisania większego zaklęcia",
      description:
        'Składniki: arkusz, 3x pył magiczny. Umożliwia zapisanie na zwoju zdolności Kręgu II (typu Pocisk, Natychmiastowe, Translokacja). Każdy może użyć zdolności za połowę jej kosztu energii. Sukces zdolności równy jest (Umiejętności Magicznych osoby używającej zwoju -10). Rzucenie zaklęcia ze zwoju zajmuje 0,5 tury + czas rzucania zaklęcia oraz liczy się jako typ akcji "użycie przedmiotu".',
      requirements: ["zdolność „Zwój zapisania pomniejszego zaklęcia”"],
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    zwoj_zapisania_ulepszenia: {
      id: "school:prawa_inskrypcji:zwoj_zapisania_ulepszenia",
      name: "Zwój zapisania ulepszenia",
      description:
        "Składniki: arkusz, 2 pyłu magicznego Umożliwia naniesienie ulepszenia z Zaklinania na zwój. Jeśli ulepszenie powoduje wygenerowanie losowych statystyk, odkryją się one na zwoju. Przeniesienie ulepszenia ze zwoju na fragment ekwipunku zajmuje 30 minut i jest akcją pewną. Ulepszenie można przenieść jedynie na przedmiot zwykły lub magiczny.",
      isPassive: false,
      puCost: 1,
      krag: 2,
    },
    zwoj_oslony_magicznej: {
      id: "school:prawa_inskrypcji:zwoj_oslony_magicznej",
      name: "Zwój osłony magicznej",
      description: `Składniki: Arkusz, 2x pył magiczny Po użyciu zwój zaczyna unosić się w pobliżu posiadacza, tworząc Osłonę. Zwój działa przez 10 tur lub do wyczerpania wartości osłony. Każdą osobę może chronić jednocześnie tylko 1 zwój osłony magicznej.

Typ: Użycie Przedmiotu
Wartość osłony: 2d6+3
Czas rzucania: 1 tura`,
      isPassive: false,
      puCost: 1,
      krag: 2,
    },
    zwoj_zapisania_najwyzszego_zaklecia: {
      id: "school:prawa_inskrypcji:zwoj_zapisania_najwyzszego_zaklecia",
      name: "Zwój zapisania najwyższego zaklęcia",
      description:
        'Składniki: arkusz, kryształ magiczny, 1 pył magiczny Umożliwia zapisanie na zwoju zdolności Kręgu III (typu Pocisk, Natychmiastowe, Translokacja). Każdy może użyć zdolności za połowę jej kosztu energii (nie mniej niż 1). Sukces zdolności równy jest (Umiejętności Magicznych osoby używającej zwoju – 20). Rzucenie zaklęcia ze zwoju zajmuje 1 turę + czas rzucania zaklęcia oraz liczy się jako typ akcji "użycie przedmiotu".',
      requirements: ["zdolność „Zwój zapisania większego zaklęcia”"],
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    zwoj_ochrony_lokacji: {
      id: "school:prawa_inskrypcji:zwoj_ochrony_lokacji",
      name: "Zwój ochrony lokacji",
      description:
        'Składniki: Arkusz, 1x kryształ magiczny, 2x pył magiczny Zwój można zakląć dowolnym zaklęciem pierwszego kręgu, typu natychmiastowe lub pocisk. Zaklęty zwój ochrony lokacji można przyłożyć do płaskiej powierzchni i aktywować. Jest to pewna akcja typu "inne" zajmująca 2 tury. Po aktywacji zwój zamienia się w Aktywny zaklęty zwój.',
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    zwoj_teleportacji: {
      id: "school:prawa_inskrypcji:zwoj_teleportacji",
      name: "Zwój teleportacji",
      description:
        "Składniki: Arkusz, 3x pył magiczny Sporządzony zwój pozwala przeprowadzić uproszczoną wersję umiejętności otwierania portalu, poprawne aktywowanie zwoju wymaga Sztuki magicznej (1). Użycie trwa 60 sekund po których aktywuje się umiejętność „Portal” z Księgi Mocy Tajemnych maga. Aby aktywować portal drugiego lub wyższego stopnia, zwój musi zostać dodatkowo doładowany materiałami magicznymi, zgodnymi z opisem zaklęcia. Otwarty portal zawsze posiada 20 energii.",
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    tajemnica_dalaranu: {
      id: "school:prawa_inskrypcji:tajemnica_dalaranu",
      name: "Tajemnica Dalaranu (Zadanie)",
      description:
        "Zadanie (!): Stwórz 10 Zwojów Teleportacji o zasięgu globalnym. Nagroda (?): Możesz tworzyć zwoje teleportacji na zasadach zdolności „Wrota Międzywymiarowe” z Księgi Mocy Tajemnych maga. Portale otwarte za pomocą twoich zwojów teleportacji posiadają od teraz 30 energii.",
      requirements: ["zdolność „Zwój teleportacji”, poziom >=20"],
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
