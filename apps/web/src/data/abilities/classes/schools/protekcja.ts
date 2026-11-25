import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_PROTEKCJA = {
  id: ABILITY_SCHOOL_ID.protekcja,
  name: "Protekcja",
  abilities: {
    protekcja_podstawy_obrony: {
      id: "school:protekcja:protekcja_podstawy_obrony",
      name: "Podstawy obrony",
      description: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    plomienna_obrona: {
      id: "school:protekcja:plomienna_obrona",
      name: "Płomienna obrona",
      description:
        "Zniweczenie ataku wroga przy użyciu „Bloku” lub umiejętności „Parada” generuje 1 Punkt Gniewu.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    grzmotniecie_tarcza: {
      id: "school:protekcja:grzmotniecie_tarcza",
      name: "Grzmotnięcie tarczą",
      description: `Uderzasz przeciwnika swoją tarczą, zadając mu druzgocące obrażenia. Można wyprowadzić w jednej turze wraz z atakiem podstawowym. Można użyć tylko gdy trzymasz tarczę. Można użyć raz na dwie tury.

Typ: uderzenie
Obrażenia: 1d8+1/20 STA
Koszt: 2 Gniewu
Czas rzucania: 0,5 tury
Szansa: WS + MBB + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    okrzyk_obronny: {
      id: "school:protekcja:okrzyk_obronny",
      name: "Okrzyk obronny",
      description: `Zwiększasz szansę na sukces kolejnej reakcji twojej i twoich sojuszników o 15. Bonus utrzymuje się 2 tury (licząc od kolejnej tury Wojownika, do końca ostatniej tury).

Typ: natychmiastowe, okrzyk
Czas rzucania: darmowe
Koszt: 1 Triumfu
Zasięg: 3+1/20 CHA
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    prowokujacy_okrzyk: {
      id: "school:protekcja:prowokujacy_okrzyk",
      name: "Prowokujący Okrzyk",
      description: `Wszyscy wrogowie w zasięgu zostają sprowokowani.

Typ: natychmiastowe, okrzyk, prowokacja (2)
Czas rzucania: darmowe
Koszt: 1 Triumfu
Zasięg: 3+1/20 CHA
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    walniecie: {
      id: "school:protekcja:walniecie",
      name: "Walnięcie",
      description: `Twój kolejny atak podstawowy przy uderzeniu w cel spowoduje przerwanie jego efektów podtrzymywanych oraz rzucanie potężnych zdolności. Cel zostaje wyciszony na 1 turę. Można użyć nie częściej niż raz na 3 tury.

Typ: wzmocnienie ataku, wyciszenie (1)
Koszt: 3 Gniewu
Czas rzucania: darmowe
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    wiara_w_miesnie: {
      id: "school:protekcja:wiara_w_miesnie",
      name: "Wiara w mięśnie",
      description:
        "Wojownik może zastąpić swoją Żywotnością (STA) wartość Ducha (SPT) we wzorze na Odwagę. Zwiększa szansę na zdanie testów na Odwagę o +5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    uderzenie_grzmotu: {
      id: "school:protekcja:uderzenie_grzmotu",
      name: "Uderzenie Grzmotu",
      description: `Wojownik uderza w ziemię, wyzwalając czystą siłę, co zadaje obrażenia wszystkim istotom dookoła siebie. Generujesz 1 Gniew za każdy trafiony cel.

Typ: natychmiastowe, rozbłysk
Obrażenia: 1d6+1+1/10 STA [Błyskawica]
Czas rzucania: 0,5 tury
Koszt: 4 Gniewu
Szansa: WS + MBB`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    ostatni_bastion: {
      id: "school:protekcja:ostatni_bastion",
      name: "Ostatni Bastion",
      description: `Gniew przepełniający Wojownika przezwycięża obrażenia i ból. Do końca następnej tury Wojownika, nie traci on przytomności, kiedy wartość jego życia spada do zera lub wartości ujemnych. Efekt ten nie wpływa na wartość obrażeń, jaka wywołuje śmierć postaci.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 4 Gniewu
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    stan_obronny: {
      id: "school:protekcja:stan_obronny",
      name: "Stan Obronny",
      description: `Otrzymujesz dodatkową akcję reakcji na turę.

Typ: stan
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    blok_tarcza: {
      id: "school:protekcja:blok_tarcza",
      name: "Blok tarczą",
      description: `Zwiększa szansę na „blok” o 10 do początku następnej tury. Wymaga korzystania z tarczy. Można użyć maksymalnie raz na turę.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 2 Gniewu
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    potega_pancerza: {
      id: "school:protekcja:potega_pancerza",
      name: "Potęga Pancerza",
      description:
        "Obrażenia zadawane przez zdolność „Grzmotnięcie tarczą” są zwiększone o wartość pancerza.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    ciezki_metal: {
      id: "school:protekcja:ciezki_metal",
      name: "Ciężki Metal",
      description:
        "Wydłuża czas działania zdolności „Blok tarczą” o 1 turę. Użycie zdolności „Grzmotnięcie Tarczą” wydłuża czas działania aktywnego „Bloku tarczą” o 1 turę.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    pancerna_szarza: {
      id: "school:protekcja:pancerna_szarza",
      name: "Pancerna Szarża",
      description: "Akcja „Szarża” zadaje dodatkowo 1/20 STA obrażeń.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    ignorowanie_bolu: {
      id: "school:protekcja:ignorowanie_bolu",
      name: "Ignorowanie Bólu",
      description: `Używasz wszystkich sił, by oprzeć się otrzymywanym obrażeniom. Ignorujesz 50% otrzymywanych obrażeń po redukcji przez pancerz lub odporność na magię do początku następnej tury. Można użyć raz na turę.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 4 Gniewu
Szansa: 30+1/2 STA`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    dewastacja: {
      id: "school:protekcja:dewastacja",
      name: "Dewastacja",
      description: `Nadajesz atakowi dodatkowy impet. Zada on zwiększone obrażenia i zmniejszy szansę na sukces kolejnej akcji trafionego celu o 10. Niepowodzenie w rzuceniu zdolności pobiera cały koszt Kondycji. Można użyć raz na turę.

Typ: wzmocnienie ataku, klątwa
Obrażenia: +1d4
Czas rzucania: darmowe
Koszt: 1 Kondycji
Szansa: WS + MBB + 10`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    ulepszony_stan_defensywny: {
      id: "school:protekcja:ulepszony_stan_defensywny",
      name: "Ulepszony Stan Defensywny",
      description:
        "Zwiększa Maksymalne Życie o 10. Kiedy jesteś w stanie defensywnym, obrażenia twoich ataków podstawowych rosną o 1, jak również zyskujesz +1 Pancerza.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    nawalnica_grzmotu: {
      id: "school:protekcja:nawalnica_grzmotu",
      name: "Nawałnica Grzmotu",
      description:
        "Zwiększa obrażenia „Uderzenia Grzmotu” o +1/5 poziomu. W momencie sukcesu rzutu na sukces zdolności (jednak przed rzutem na obrażenia) możesz dopłacić 1 punkt Gniewu i 1 Kondycji, by zdolność zadała obrażenia przebijające.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
