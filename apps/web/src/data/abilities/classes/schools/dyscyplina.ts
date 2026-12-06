import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_DYSCYPLINA = {
  id: ABILITY_SCHOOL_ID.dyscyplina,
  name: "Dyscyplina",
  abilities: {
    slowo_mocy_tarcza: {
      id: "school:dyscyplina:slowo_mocy_tarcza",
      name: "Słowo Mocy: Tarcza",
      description: `Obejmujesz sojusznika Boską opieką. Zapewniasz mu osłonę, która pochłonie przychodzące obrażenia. Utrzymuje się przez 3 tury (licząc od kolejnej tury Kapłana, do końca ostatniej tury).

Typ: natychmiastowe
Wartość: 1d8+1+1/10 SPT
Zasięg: 10
Koszt: 3 Energii
Czas rzucania: 1 Tura
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    pokuta: {
      id: "school:dyscyplina:pokuta",
      name: "Pokuta",
      description: `Kapłan skupia Siłę swojej Woli, zadając wrogowi obrażenia pociskiem Świętej Mocy. Możesz też użyć na sojuszniku, by przywrócić mu ilość Życia równą obrażeniom zdolności. Można użyć raz na 3 tury.

Typ: pocisk, grad (3)
Obrażenia: 1d6+1/20 SPT [Moc Święta]
Zasięg: 8
Koszt: 3 Energii
Czas rzucania: 1 Tura
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    krzyz_plomieni: {
      id: "school:dyscyplina:krzyz_plomieni",
      name: "Krzyż Płomieni",
      description: `Zadaje obrażenia na planie Krzyża o wymiarach 3x3. Kapłan przywraca sobie 1d(liczba zranionych wrogów) punktów Energii.

Typ: natychmiastowe
Obrażenia: 1d4+1/10 SPT [Moc Święta]
Zasięg: 8
Koszt: 3 Energii
Czas rzucania: 1 tura
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    dyscyplina_samodyscyplina: {
      id: "school:dyscyplina:dyscyplina_samodyscyplina",
      name: "Samodyscyplina",
      description:
        "Zwiększa odwagę o 10. Zdanie testu na odwagę przywraca 1d4 punkty Energii.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    dyscyplina_podstawy_korzystania_z_rozdzek_i_kosturow: {
      id: "school:dyscyplina:dyscyplina_podstawy_korzystania_z_rozdzek_i_kosturow",
      name: "Podstawy korzystania z różdżek i kosturów",
      description:
        "Umożliwia postaci prawidłowe korzystanie z różdżek. Używanie Kostura zwiększa szansę na sukces „Uniku” i „Parady” o 5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    duchowe_przewodzenie: {
      id: "school:dyscyplina:duchowe_przewodzenie",
      name: "Duchowe Przewodzenie",
      description:
        "Kiedy twój sojusznik wykonuje test na sukces umiejętności podstawowej, o której próbie podjęcia wiesz, możesz go dotknąć i pobłogosławić, zwiększając jego szansę na sukces o 10. Można użyć nie częściej niż raz na minutę.",
      requirements: ["CHA >= 30"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    znak_pokutnika: {
      id: "school:dyscyplina:znak_pokutnika",
      name: "Znak Pokutnika",
      description:
        "Objęcie sojusznika działaniem zdolności „Słowa Mocy: Tarcza”, „Słowa Mocy: Bariera” i „Słowa Mocy: Blask” zapewnia ładunek Znaku Pokutnika na celu, który utrzymuje się przez 2 tury (licząc od kolejnej tury Kapłana, do końca ostatniej tury). Kiedy zadajesz obrażenia wybranemu wrogowi przy pomocy „Pokuty”, przywracasz Życie wszystkim celom objętym „Znakiem Pokutnika” o wartość 2+1/20 SPT za każde uderzenie „Pokuty”.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    blogoslawiona_gorliwosc: {
      id: "school:dyscyplina:blogoslawiona_gorliwosc",
      name: "Błogosławiona Gorliwość",
      description: `Skupiasz energię swojej wiary, by twoja następna zdolność, jaką użyjesz w tej turze miała czas rzucania skrócony o 0,5 tury, a jej zasięg użycia (o ile nie jest to zdolność typu „Uderzenie”) zostaje zwiększony o 3 j.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 1 Energii + 1 Punkt Przygotowania
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    zarzut: {
      id: "school:dyscyplina:zarzut",
      name: "Zarzut",
      description: `Zadajesz wrogowi dotkliwe obrażenia i zmniejszasz Jego szanse na sukces wszystkich akcji w kolejnej turze o 15. Można użyć raz na 4 tury.

Typ: natychmiastowe, klątwa (1)
Obrażenia: 1d10+1/10 CHA [Moc Święta]
Zasięg: 8
Koszt: 4 Energii
Czas rzucania: 1 tura
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    slowo_mocy_nagana: {
      id: "school:dyscyplina:slowo_mocy_nagana",
      name: "Słowo Mocy: Nagana",
      description: `Wzmacniasz swoją kolejną „Pokutę” lub „Porażenie”. Zadadzą one dodatkowe obrażenia i przebiją cel, zadając obrażenia wrogowi znajdującemu się za nim. Można użyć raz na turę.

Typ: wzmocnienie, przeszycie (1)
Obrażenia dodatkowe: 1+1/20 SPT
Czas rzucania: darmowe
Koszt: 4 Energii (Pokuta) / 2 Energii (Porażenie)
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wieksza_pokuta: {
      id: "school:dyscyplina:wieksza_pokuta",
      name: "Większa Pokuta",
      description:
        "Obrażenia zdolności „Pokuta” rosną do 1d8+1/20 SPT. Awanse (6): Obrażenie zdolności „Pokuta” rosną do 1d10+1/20 SPT.",
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
    umocnienie: {
      id: "school:dyscyplina:umocnienie",
      name: "Umocnienie",
      description:
        "Jeśli wszystkie 3 pociski „Pokuty” trafią w cel, otrzyma on dodatkowo 1d6 obrażeń prawdziwych, a wszystkie cele objęte „Znakiem Pokutnika” otrzymają dodatkowo 2 punkty Energii.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    slowo_mocy_bariera: {
      id: "school:dyscyplina:slowo_mocy_bariera",
      name: "Słowo Mocy: Bariera",
      description: `Otaczasz sojuszników na obszarze tarczą mocy, które zapewnia im osłonę. Osłona utrzymuje się 3 tury (licząc od kolejnej tury każdego celu, do końca ostatniej tury).

Typ: natychmiastowe, obszarowe (5), osłona
Wartość: 1d6+1+1/20 SPT
Zasięg: 10
Koszt: 6 Energii
Czas rzucania: 1 tura
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    slowo_mocy_hart: {
      id: "school:dyscyplina:slowo_mocy_hart",
      name: "Słowo Mocy: Hart",
      description: `Zwiększasz maksymalne Życie wszystkich sojuszników na obszarze o 2+1/20 SPT na okres 10 minut.

Typ: wzmocnienie, obszarowe (5)
Zasięg: 10
Koszt: 4 Energii
Czas rzucania: 1 tura
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    odnowienie: {
      id: "school:dyscyplina:odnowienie",
      name: "Odnowienie",
      description:
        "Kiedy ty lub sojusznik objęty „Słowem Mocy: Tarcza” lub „Słowem Mocy: Bariera” rozpoczynacie turę, regenerujecie 1d4 punkty Życia.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    slowo_mocy_zapal: {
      id: "school:dyscyplina:slowo_mocy_zapal",
      name: "Słowo Mocy: Zapał",
      description: `Przepełniasz cel uświęconą motywacją, a jego ruchy zostają przyspieszone. Cel zyskuje na czas działania zdolności dodatkowe 0,5 tury na turę.

Typ: wzmocnienie
Zasięg: 6
Koszt: 6 Energii
Czas rzucania: 1 tura
Czas działania: 3 tury
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    sila_ducha: {
      id: "school:dyscyplina:sila_ducha",
      name: "Siła Ducha",
      description: `Zbierasz wokół sojusznika (lub siebie) moc magiczną, która na początku jego najbliższej tury uwolni się i odepchnie wszystkie pobliskie istoty (duże lub mniejsze) o 1d4+1/20 SPT jednostek od celu zdolności. Można użyć raz na 4 tury. Efekt tej zdolności nie generuje wobec odrzuconych celów ataków okazji.

Typ: wzmocnienie
Zasięg: 10
Koszt: 3 Energii
Czas rzucania: 0,5 tury
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    kontrola_nad_soba: {
      id: "school:dyscyplina:kontrola_nad_soba",
      name: "Kontrola nad sobą",
      description:
        "Gdy zniszczona zostanie osłona zapewniona przez „Słowo Mocy: Tarcza” lub „Słowo Mocy: Bariera”, Kapłan odzyskuje ładunek „Kontroli” (maksymalnie 5). Kiedy Kapłan posiądzie 5 ładunków „Kontroli”, będzie mógł je zużyć, by przerzucić swój dowolny rzut.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
