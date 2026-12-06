import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_FURIA = {
  id: ABILITY_SCHOOL_ID.furia,
  name: "Furia",
  abilities: {
    furia_gniew: {
      id: "school:furia:furia_gniew",
      name: "Gniew",
      description:
        "Energia wojownika zamienia się w Gniew. Poza walką Gniew zawsze wynosi 0. Maksymalna ilość Energii to maksymalna ilość Gniewu. Wojownik generuje 1 punkt Gniewu za każdym razem, gdy zadaje obrażenia w walce wręcz przy użyciu ataków podstawowych, a także na początku każdej tury walki.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    furia_walka_oburacz: {
      id: "school:furia:furia_walka_oburacz",
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    kulturystyka: {
      id: "school:furia:kulturystyka",
      name: "Kulturystyka",
      description: `Wojownik jest niezrównanym siłaczem. Otrzymuje dodatkowe bonusy zależne od wartości swojej Siły (STR).
30 STR: Kiedy wykonujesz rzut na atletykę, możesz wybrać by rzucić 2 razy i skorzystać z lepszego rzutu. Efekt może wystąpić maksymalnie raz na godzinę.
35 STR: Możesz zużyć dodatkowo 2 punkty Kondycji, by twoja akcja „Szarża” zadała podwójne obrażenia przeszkodom, takim jak drzwi czy ściany.
40 STR: Zwiększa Maksymalne Obciążenie Wojownika o 4 j.
45 STR: Możesz używać 2 rzutów i wybierać korzystniejszy, przy każdym rzucie na sukces „Atletyki”, a nie tylko raz na godzinę.`,
      requirements: ["umiejętność podstawowa Atletyka (3)"],
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    rozplatanie: {
      id: "school:furia:rozplatanie",
      name: "Rozpłatanie",
      description: `Po trafieniu wroga atakiem podstawowym z 4 stopniami sukcesu możesz zużyć 4 Gniewu (broń dwuręczna)/2 Gniewu (broń jednoręczna), by wykonać darmowy atak podstawowy w jednego wroga graniczącego zarówno z tobą, jak i celem ataku. Dodatkowy atak z tego efektu może aktywować się wyłącznie raz na turę, oraz jego szansa na trafienie oraz szansa na trafienie krytyczne są przepołowione.

Typ: pasywna`,
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    demoralizujacy_okrzyk: {
      id: "school:furia:demoralizujacy_okrzyk",
      name: "Demoralizujący Okrzyk",
      description: `Zmniejsza szansę na sukces kolejnej akcji wrogów w zasięgu o 10.

Typ: natychmiastowe, okrzyk, klątwa
Czas rzucania: darmowe
Koszt: 1 Triumfu
Zasięg: 3+1/20 CHA
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    podwojna_satysfakcja: {
      id: "school:furia:podwojna_satysfakcja",
      name: "Podwójna satysfakcja",
      description:
        "Trafienie pojedynczego wroga przy pomocy ataku podstawowego dwa razy w przeciągu tury (wykonane zostały rzuty na obrażenia), powoduje generację dodatkowo 1 punktu Gniewu.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    stan_berserkera: {
      id: "school:furia:stan_berserkera",
      name: "Stan Berserkera",
      description: `Za każdym razem, gdy otrzymujesz obrażenia, generujesz 1 punkt Gniewu. Na raz może być aktywny 1 stan.

Typ: stan
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wielocios: {
      id: "school:furia:wielocios",
      name: "Wielocios",
      description: `Twój kolejny atak podstawowy przy użyciu broni trafia dodatkowe cele będące w zwarciu (1 + 1 dodatkowy cel za każdy poziom sukcesu w rzucie na atak). Maksymalnie można trafić 4 cele. Można nałożyć na 2 bronie naraz (za podwójny koszt Gniewu).

Typ: wzmocnienie ataku
Czas rzucania: 0,5 tury
Koszt: 5 Gniewu (broń dwuręczna)/ 3 Gniewu (broń jednoręczna)
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    krwawy_szal: {
      id: "school:furia:krwawy_szal",
      name: "Krwawy Szał",
      description: `Zadajesz sobie prawdziwe obrażenia. Generujesz 1d4 + 1/20 STR punktów Gniewu. Można użyć raz na turę.

Typ: natychmiastowe, prawdziwe
Czas rzucania: darmowe
Koszt: 4 punkty Życia
Szansa: 75% (porażka zabiera cały koszt Życia)`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    pragnienie_juchy: {
      id: "school:furia:pragnienie_juchy",
      name: "Pragnienie Juchy",
      description:
        "Na początku walki wybierasz cel swojej niepohamowanej Furii (pojedynczego wroga). Kiedy zadajesz mu obrażenia lub otrzymujesz je od niego, zyskujesz ładunek „Juchy”. Mając 7 ładunków, możesz je zużyć, generując w ten sposób 2 punkty Gniewu i przywracając sobie 5 punktów Życia. Kiedy cel padnie nieprzytomny lub zginie, możesz przenieść efekt na innego wroga.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    pragnienie_zmiazdzenia: {
      id: "school:furia:pragnienie_zmiazdzenia",
      name: "Pragnienie Zmiażdżenia",
      description: `Kiedy skupiasz swoją furię na celu, nie liczy się czy jest to lekko opancerzony mag czy też olbrzymi smok. Kiedy zużywasz ładunki „Juchy” możesz wybrać, by zamiast otrzymać punkty Gniewu móc z większą łatwością przebijać się przez ciężko uzbrojone cele – dla 4 twoich kolejnych akcji ofensywnych, które zadadzą celowi obrażenia (wykonano rzut na obrażenia), wartość Pancerza celu będzie liczyła się jako 4 (chyba, że wartość Pancerza celu jest mniejsza).`,
      requirements: ["poziom 15; „Pragnienie Juchy”"],
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    ulepszony_stan_berserkera: {
      id: "school:furia:ulepszony_stan_berserkera",
      name: "Ulepszony Stan Berserkera",
      description:
        "Zwiększa zasięg ruchów o +1/+1/+2 i Szybkość o +3. Kiedy jesteś w Stanie Berserkera i masz 6 Gniewu lub więcej, twoje ataki podstawowe zadają +1 obrażeń, a na koniec tury regenerujesz 2 punkty Życia.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    grad_ciosow: {
      id: "school:furia:grad_ciosow",
      name: "Grad Ciosów",
      description: `W tej turze możesz wykonać 3 darmowe ataki podstawowe przy użyciu broni (trzymanej w jednej ręce, do walki w zwarciu). Szansa na trafienie każdego z tych ataków jest mniejsza o 30. Można użyć raz na 4 tury.

Typ: wzmocnienie
Czas rzucania: 0,5 tury
Koszt: 1 punkt Przygotowania, 2 Gniewu
Szansa: pewne`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    uscisk_giganta: {
      id: "school:furia:uscisk_giganta",
      name: "Uścisk Giganta",
      description:
        "Wojownik może używać dwóch broni dwuręcznych, jednak ich przelicznik obrażeń z Siły pozostaje taki, jak przy korzystaniu z broni jednoręcznej (bazowo +1/20 STR). Dla interakcji z innymi efektami i zdolnościami, bronie te liczą się jako jednoręczne (m.in. przy ustalaniu kosztów gniewu niektórych zdolności).",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    gniewne_uderzenia: {
      id: "school:furia:gniewne_uderzenia",
      name: "Gniewne Uderzenia",
      description: `Uderzasz wroga w zwarciu. Jeśli zostanie on trafiony przez tę zdolność (niezależnie czy zniweczy atak czy nie), Wojownik generuje 4 punkty Gniewu. Można użyć raz na 4 tury. Można użyć w turze obok ataku podstawowego.

Typ: uderzenie
Obrażenia: 1d8+1/20 STR
Czas rzucania: 0,5 tury
Koszt: brak
Szansa: WS+MBB`,
      requirements: ["poziom 15"],
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    szal_zemsty: {
      id: "school:furia:szal_zemsty",
      name: "Szał Zemsty",
      description:
        "Kiedy ktoś zada ci obrażenia w zwarciu, możesz wykonać w ten cel darmowy atak podstawowy w swojej najbliższej turze. Atak ten zadaje dodatkowo +1/5 poziomu obrażeń, jednak szansa na jego sukces jest mniejsza o 25. Może się aktywować 1 raz na kolejkę inicjatywy.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    masywne_ciecie: {
      id: "school:furia:masywne_ciecie",
      name: "Masywne Cięcie",
      description: `Usuwa karę do szansy na trafienie oraz trafienie krytyczne „Rozpłatania”, oraz zmniejsza koszt użycia dla broni dwuręcznej do 3 Gniewu.`,
      requirements: ["poziom 15, zdolność „Rozpłatanie”"],
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
