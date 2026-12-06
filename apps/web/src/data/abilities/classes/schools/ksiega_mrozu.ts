import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_MROZU = {
  id: ABILITY_SCHOOL_ID.ksiega_mrozu,
  name: "Księga Mrozu",
  abilities: {
    lodowy_pocisk: {
      id: "school:ksiega_mrozu:lodowy_pocisk",
      name: "Lodowy Pocisk",
      description: `Pocisk chłodu, który przy trafieniu zadaje obrażenia i spowalnia cel.

Typ: pocisk, spowolnienie (1,2)
Obrażenia: 1d8+1/10 INT [Lód]
Czas rzucania: 1 tura
Koszt: 1 Energii
Zasięg: 7+1/20 INT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zamarzniecie: {
      id: "school:ksiega_mrozu:zamarzniecie",
      name: "Zamarznięcie",
      description: `Mag używając swojej mocy sprawia, że woda na danym obszarze zamarza. Maksymalnie może zamrozić 1/5 obszar do 1/5 INT j.

Typ: natychmiastowe, obszarowe (do 1/5 INT)
Czas rzucania: 0,5 tury
Koszt: 1 Energii
Zasięg: 10+1/20 INT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    lodowe_sople: {
      id: "school:ksiega_mrozu:lodowe_sople",
      name: "Lodowe Sople",
      description: `Za każdym razem, gdy uda Ci się rzucić zaklęcie Księgi Mrozu, zyskujesz 1 ładunek „Lodowych Sopli” (do maksymalnie pięciu sopli, znikające po minucie poza walką). Kiedy zbierzesz pięć ładunków, możesz aktywować Lodowe Sople, jako darmową akcję, by wystrzelić w wybranego wroga wszystkie 5 sopli. Wystrzelenie lodowych sopli nie generuje dodatkowego ładunku lodowych sopli.

Typ: pocisk, grad (5)
Obrażenia: 1d4+1/10 INT [Lód]
Czas rzucania: darmowa
Koszt: brak
Zasięg: 7+1/20 INT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    nova_mrozu: {
      id: "school:ksiega_mrozu:nova_mrozu",
      name: "Nova Mrozu",
      description: `Uwalniasz rozbłysk mroźnej Energii, który powoduje spętanie wszystkich istot znajdujących się na obszarze 3 j. wokół Maga. Otrzymanie obrażeń przez spętany cel przerywa efekt. Przez następną turę (po ukończeniu efektu spętania) cel jest dodatkowo spowolniony.

Typ: natychmiastowe, spętanie (1), spowolnienie (1,2)
Zasięg efektu: 3 j.
Czas rzucania: 0,5 tury
Koszt: 1 Energii
Szansa: UM + 20`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    rozbicie_zamrozenia: {
      id: "school:ksiega_mrozu:rozbicie_zamrozenia",
      name: "Rozbicie Zamrożenia",
      description: `Pochłania efekty spowolnienia nałożone na wrogów przez moc Maga i zadaje im prawdziwe obrażenia. Można użyć maksymalnie raz na turę.

Typ: natychmiastowe, prawdziwe
Obrażenia: 1d4+1/20 INT [Lód]
Czas rzucania: darmowe
Koszt: 2 Energii
Zasięg: 10+1/20 INT
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    podmuch_zimna: {
      id: "school:ksiega_mrozu:podmuch_zimna",
      name: "Podmuch Zimna",
      description: `Zadajesz obrażenia wszystkim celom w stożku i spowalniasz ich.

Typ: natychmiastowe, stożek, spowolnienie (2,1)
Obrażenia: 1d8+1/10 INT [Lód]
Czas rzucania: 0,5 tury
Koszt: 3 Energii
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wzmocnione_spowolnienie: {
      id: "school:ksiega_mrozu:wzmocnione_spowolnienie",
      name: "Wzmocnione spowolnienie",
      description:
        "Wszystkie efekty spowolnienia, jakie nakładasz, trwają o 1 turę dłużej.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    zamiec: {
      id: "school:ksiega_mrozu:zamiec",
      name: "Zamieć",
      description: `Mag przywołuje z niebios lodowe kolce, które spadają na wrogów. Dodatkowo towarzyszy im mroźny wiatr, który spowalnia wrogów. Efekt samoistnie podtrzymuje się w kolejnej turze.

Typ: pocisk, obszarowe (4), spowolnienie (2,1), efekt powtórny (1)
Obrażenia: 1d4+1/10 INT [Lód]
Czas rzucania: 1 tura
Koszt: 5 Energii
Zasięg: 7+1/20 INT
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    lodowa_lanca: {
      id: "school:ksiega_mrozu:lodowa_lanca",
      name: "Lodowa Lanca",
      description: `Tworzysz i wystrzeliwujesz lancę, która zadaje obrażenia wrogowi i celowi za nim. Efekt przeszycia jest niwelowany, jeśli pierwszy cel zablokuje Lancę blokiem. Mag może jej używać również jako dwuręcznej broni do walki wręcz; wtedy dodaje +1/10 INT do reakcji „Parady”.

Typ: pocisk, przeszycie (1)
Obrażenia: 1d12+1/10 INT [Lód]
Obrażenia (wręcz): 1d6+1/10 INT+1/10 STR
Czas rzucania: 1 tura
Koszt: 3 Energii
Zasięg: 12+1/20 INT
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    lodowa_tarcza: {
      id: "school:ksiega_mrozu:lodowa_tarcza",
      name: "Lodowa Tarcza",
      description: `Mag otacza się lodową powłoką. Zapewnia ona dodatkowy pancerz, jak i spowalnia każdego kto zaatakuje go w zwarciu (trafienie).

Typ: stan, reaktywne, spowolnienie (2,2)
Pancerz: +1
Czas rzucania: 1 tura
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    pierscien_lodu: {
      id: "school:ksiega_mrozu:pierscien_lodu",
      name: "Pierścień Lodu",
      description: `Tworzysz na ziemi magiczny krąg przepełniony magią lodu. Zadaje dotkliwe obrażenia oraz powoduje spętanie istot stojących na jego obrzeżach, jednak nie w środku. Cele zajmujące więcej niż 1 pole otrzymują dodatkowo 50% obrażeń za każde nadliczbowe pole kręgu, które zajmują. Pojedyncza istota może otrzymać maksymalnie 200% obrażeń.

Typ: natychmiastowe, pierścień (3), spętanie, spowolnienie (2,1)
Obrażenia: 1d10+4+1/10 INT [Lód]
Czas rzucania: 1 tura
Koszt: 9 Energii
Zasięg: 10+1/10 INT
Szansa: UM – 10`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    lodowa_kula: {
      id: "school:ksiega_mrozu:lodowa_kula",
      name: "Lodowa Kula",
      description: `Tworzysz na niezajętej pozycji w zasięgu Lodową Kulę. Utrzymuje się ona 3 tury, jest rozmiaru małego. Na końcu każdej tury zadaje 1 punkt obrażeń na obszarze rozbłysku wokół siebie. Generuje Magowi 1 ładunek „Lodowych Sopli” za każdy zraniony cel. Kula może się przemieszczać (począwszy od kolejnej tury od przywołania) o 3 j. na turę – nie przenika ona przez przeszkody czy istoty. Można użyć raz na 10 tur.

Typ: przywołanie, natychmiastowe, prawdziwe
Czas rzucania: darmowe
Czas działania: 3 tury
Koszt: 5 Energii
Zasięg: 10+1/10 PER
Szansa: UM +10`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    lodowy_blok: {
      id: "school:ksiega_mrozu:lodowy_blok",
      name: "Lodowy Blok",
      description: `Kiedy jesteś atakowany, zamiast wykonywać Unik lub Paradę, możesz zamknąć się w lodzie, co zapewnia potężną osłonę. Istota pozostaje zamrożona (przez co nie może wykonywać większości akcji) do momentu zniszczenia osłony lub do momentu rozmrożenia się, co zajmuje 0,5 tury i liczy się jako pewna akcja „Inne”. W czasie zamrożenia, zdolności typu „stan” nie działają, jednak nie zostają przerwane. Zdolności można użyć również jako akcji o czasie rzucania 0,5 tury. Efekt może być użyty dopiero po 3 turach od wyjścia ze stanu zamrożenia, by nie doprowadzić do hipotermii – jeśli używany jest częściej, użycie powoduje otrzymanie przez Maga 3d6+6 prawdziwych obrażeń. Będąc zamrożonym istota widzi i słyszy otaczający świat w ograniczonym stopniu – kara -30 do testów na „Spostrzegawczość”. Istota pozostająca zamrożona przez dłuższy czas zaczyna cierpieć na efekty hipotermii (o ile jest istotą żywą) – efekty zależne od czasu:  Dłużej niż minuta – po rozmrożeniu postać zyskuje karę -10 na sukces wszystkich akcji na godzinę.  Dłużej niż godzina – do końca dnia zmniejsza wartość Maksymalnego Życia istoty o 25%. Postać zyskuje do końca dnia karę -10 na sukces wszystkich akcji.  Dłużej niż 6 godzin – metabolizm postaci zaczyna spowalniać: kara do „Spostrzegawczości” rośnie do -45. Może podejmować próbę wyjścia z „Zamrożenia jedynie raz na godzinę”, jednak by akcja powiodła się Mag musi zdać test na „Wytrzymałość” (każda kolejna próba nakłada karę -10 do sukcesu, jednak szansa nie może być mniejsza niż 10%). Po wyjściu z zamrożenia efekty jak przy wyjściu po godzinie.  Dłużej niż dzień – postać wchodzi w stan zbliżony do hibernacji. Nie może sama próbować wyjść z efektu zamrożenia. Nieodpowiednie wydobycie istoty z efektu może zakończyć się dotkliwym urazem lub nawet jej śmiercią. Efekty po wyjściu zależne od czasu i okoliczności – oceniane przez Mistrza Gry.

Typ: reakcja / wzmocnienie, osłona
Osłona: 15+INT
Koszt: 3 Energii
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    zywiolak_mrozu: {
      id: "school:ksiega_mrozu:zywiolak_mrozu",
      name: "Żywiołak Mrozu",
      description: `Mistrz magii chłodu przywołuje potężnego Żywiołaka, który od teraz walczyć będzie u Jego boku przez ograniczony czas. Żywiołak ma dostęp do zdolności „Lodowy pocisk”. Można kontrolować maksymalnie 1 Żywiołaka. Jeśli nie kontrolujesz w danej chwili Żywiołaka, trafienie wroga „Lodowym soplem” zmniejsza koszt następnego użycia Żywiołaka Mrozu o 1 Energii. Kiedy „Kula Lodu” lub atak podstawowy Żywiołaka zadają wrogowi obrażenia, generuje Magowi 1 ładunek „Lodowych Sopli”.

Typ: przywołanie
Czas rzucania: 1 tura
Koszt: 10 Energii
Zasięg: 3+1/20 INT
Szansa: UM – 10
Czas przywołania: 10 minut`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    lodowe_wlocznie: {
      id: "school:ksiega_mrozu:lodowe_wlocznie",
      name: "Lodowe Włócznie",
      description:
        "Jeśli wróg zostanie trafiony przez przynajmniej 3 pociski wystrzelone przez „Lodowe Sople” w przeciągu jednej tury, generujesz automatycznie 2 ładunki „Lodowych Sopli”, a w kolejnej turze twoje zdolności zadadzą obrażenia zwiększone o 1/20 INT. Awanse (5): podnosi wartość obrażeń „Lodowych Sopli” do 1d6+1/10 INT (zamiast 1d4+1/10 INT).",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    lodowe_pociski: {
      id: "school:ksiega_mrozu:lodowe_pociski",
      name: "Lodowe pociski",
      description: `(jeśli wykupiono „Tajemne pociski (aktywna)”, koszt wykupienia zdolności jest obniżony o 1 PU) Mag wystrzeliwuje w cel trzy magiczne pociski. Jeśli przynajmniej 2 pociski sięgnęły celu (rzut na obrażenia został wykonany), przywraca 2 punkt Energii. Jeśli wszystkie 3 trafiły w cel (wykonano rzut na obrażenia), generujesz dodatkowo 1 ładunek „Lodowych Sopli”.

Typ: pocisk, grad (3), spowolnienie (1,1)
Obrażenia: 1d8-1+1/20 INT [Lód]
Czas rzucania: 1 tura
Koszt: 2 Energii
Zasięg: 10+1/20 INT
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
