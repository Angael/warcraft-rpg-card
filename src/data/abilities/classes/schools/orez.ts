import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_OREZ = {
  id: ABILITY_SCHOOL_ID.orez,
  name: "Oręż",
  abilities: {
    heroiczny_cios: {
      id: "school:orez:heroiczny_cios",
      name: "Heroiczny cios",
      description: `Wyprowadza potężny cios. Akcję możesz powtarzać dowolną ilość razy w turze, dopóki masz wymagany zapas Gniewu, ale niepowodzenie tej akcji pochłania taką samą ilość Gniewu co sukces.

Typ: uderzenie
Obrażenia: 1d8+1/20 STR
Czas rzucania: darmowe
Koszt: 3 Gniewu
Szansa: WS + MBB + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    triumf: {
      id: "school:orez:triumf",
      name: "Triumf",
      description:
        "Wojownik zyskuje dostęp do specjalnego zasobu – Triumfu. Jego wartość to 1/5 CHA - 2 + 1/10 poziomu. Generujesz 1 punkt „Triumfu” za każde 30 minut poza walką. Triumf jest wykorzystywany do rzucania okrzyków bojowych. Okrzyki wojownika są akcjami darmowymi, ale możliwym jest użycie maksymalnie 1 okrzyku na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    okrzyk_bitewny: {
      id: "school:orez:okrzyk_bitewny",
      name: "Okrzyk bitewny",
      description: `Zwiększasz szansę na sukces pierwszej akcji twojej [w obecnej turze] i twoich sojuszników [w ich kolejnej turze] o 10.

Typ: natychmiastowe, okrzyk
Czas rzucania: darmowe
Koszt: 1 Triumfu
Zasięg: 3+1/20 CHA
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    heroiczny_skok: {
      id: "school:orez:heroiczny_skok",
      name: "Heroiczny Skok",
      description: `Postać skacze wysoko, po czym spada na ziemię w innym miejscu, zadając wszystkim celom na sąsiednich polach obrażenia (można uniknąć).

Typ: translokacja
Obrażenia: 1d6+1/20 STR
Zasięg: 5+1/10 STR
Czas rzucania: 1 tura
Koszt: 2 Gniewu
Szansa: umiejętność „Atletyka" + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    prawdziwa_szarza: {
      id: "school:orez:prawdziwa_szarza",
      name: "Prawdziwa Szarża",
      description:
        "Szarża zadaje obrażenia zwiększone o 1. Udany atak z szarży generuje dodatkowo 1 punkt Gniewu.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    heroiczny_rzut: {
      id: "school:orez:heroiczny_rzut",
      name: "Heroiczny rzut",
      description: `Wykonujesz rzut przy użyciu jednej z broni z ekwipunku. Musisz być w stanie używać tej broni w jednej ręce. Podniesienie rzuconej broni zajmuje 0,5 tury. Możesz wykonać maksymalnie 1 rzut na turę.

Typ: strzał
Obrażenia: obrażenia broni [bazowe] + 1/20 STR +1/20 PER
Czas rzucania: darmowe
Koszt: 1 Punkt Przygotowania
Zasięg: 6+1/10 STR
Szansa: 60+poziom %`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    orez_lamacz_mieczy: {
      id: "school:orez:orez_lamacz_mieczy",
      name: "Łamacz Mieczy",
      description:
        "Zwiększa szansę na sukces akcji „Rozbrojenie” o 10. Od teraz zajmuje 0,5 tury zamiast całej tury.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    zwycieski_zryw: {
      id: "school:orez:zwycieski_zryw",
      name: "Zwycięski Zryw",
      description:
        "Po pokonaniu przeciwnika, twój kolejny atak podstawowy przywraca Ci 1d4 punktów Życia (jeśli wykonany był rzut na jego obrażenia). Jeśli atak ten chybi, efekt jest tracony.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    orez_kontratak: {
      id: "school:orez:orez_kontratak",
      name: "Kontratak",
      description:
        "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    stan_bitewny: {
      id: "school:orez:stan_bitewny",
      name: "Stan bitewny",
      description: `Zwiększa szansę na sukces akcji reakcji o 5. Zwiększa szanse na sukces ataku podstawowego oraz zdolności typu „uderzenie” o 5.

Typ: stan
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    pokonanie: {
      id: "school:orez:pokonanie",
      name: "Pokonanie",
      description: `Wojownik skupia się na wyszukiwaniu słabiej chronionych punktów w obronie przeciwników, które mógłby obrać za cel w razie niweczenia jego ataków na witalne pozycje. W razie zniweczenia przez wroga twoich ataków podstawowych i uderzeń, zadają one i tak 50% standardowych obrażeń. Efekt utrzymuje się 2 tury (licząc od kolejnej tury Wojownika, do końca ostatniej tury).

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 4 Gniewu
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wykorzystanie_slabosci: {
      id: "school:orez:wykorzystanie_slabosci",
      name: "Wykorzystanie Słabości",
      description:
        "Zadajesz obrażenia zwiększone o 1/20 WS (1+1/20 WS w przypadku używania jednej broni dwuręcznej) przeciwko rannym celom.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    egzekucja: {
      id: "school:orez:egzekucja",
      name: "Egzekucja",
      description: `Podstępny cios, który wykorzystuje słabość wroga. Zadaje 200% obrażeń wobec wrogów poniżej 1/3 maksymalnej wartości swojego Życia. Można użyć raz na turę. Można użyć tylko przy pomocy broni dwuręcznej do walki w zwarciu.

Typ: uderzenie
Obrażenia: 1d6+1/20 STR
Czas rzucania: darmowe
Koszt: 4 Gniewu
Szansa: WS + MBB + 15`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    nagla_smierc: {
      id: "school:orez:nagla_smierc",
      name: "Nagła Śmierć",
      description:
        "Trafienie krytyczne twojego ataku podstawowego sprawia, że możesz wykonać w ten sam cel zdolność „Egzekucja” bez kosztu Gniewu. Egzekucja ta zada 200% obrażeń niezależnie od zdrowia celu (efekt może aktywować się maksymalnie raz na turę).",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    ulepszony_stan_bitewny: {
      id: "school:orez:ulepszony_stan_bitewny",
      name: "Ulepszony Stan Bitewny",
      description:
        "Zwiększa obrażenia ataku podstawowego bronią trzymaną dwuręcznie o 1d4-1. Kiedy jesteś w stanie bitewnym, trafienie krytyczne działa na „Heroiczny Cios”, a ataki podstawowe i „Heroiczne Ciosy” w zakresie równym lub mniejszym niż połowa wartości trafienia krytycznego (zaokrąglone w dół) zadają 200% obrażeń (zamiast 150%).",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    zabojczy_cios: {
      id: "school:orez:zabojczy_cios",
      name: "Zabójczy Cios",
      description: `Ostateczny cios, który jest w stanie się przebić przez nawet najtwardszy pancerz. Twój kolejny atak podstawowy całkowicie pominie pancerz przeciwnika oraz zada podwójne obrażenia osłonom. Zadanie przeciwnikowi obrażeń za pomocą zdolności „Heroiczny Cios” zmniejsza koszt użycia następnego „Zabójczego Ciosu” o 1 punkt Gniewu.

Typ: wzmocnienie ataku
Czas rzucania: 0,5 tury
Koszt: 8 Gniewu
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    mistrz_pojedynkow: {
      id: "school:orez:mistrz_pojedynkow",
      name: "Mistrz pojedynków",
      description:
        "Jeśli korzystasz z broni dwuręcznej, szansa na obrażenia krytyczne twoich ataków rośnie o 4. Kiedy walczysz z jednym przeciwnikiem [brak dodatkowych wrogów w promieniu do 5 j.], twoja szansa na sukces zdolności z ksiąg wojownika oraz ataku podstawowego wzrasta o 10.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    wir_ostrzy: {
      id: "school:orez:wir_ostrzy",
      name: "Wir Ostrzy",
      description: `Postać obraca się wraz ze swoją bronią, stając się śmiercionośnym wirem. Wir Ostrzy generuje 1 punkt Gniewu za każdego trafionego wroga (maksymalnie 3 na turę). Na początku każdej tury wykonujesz rzut na podtrzymanie (maksymalnie 2x), lecz jeśli go nie zdajesz, tracisz jedynie 0,5 tury. Zdolność można użyć raz na 5 tur.
Podczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.

Typ: uderzenie, rozbłysk, Podtrzymywane (2)
Obrażenia: obrażenia broni+1/5 STR
Czas rzucania: 1 tura
Koszt: 4 Gniewu (za każdą turę)
Szansa: WS + MBB (wstęp i za każdą turę podtrzymania)`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
