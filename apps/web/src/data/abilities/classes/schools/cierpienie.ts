import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_CIERPIENIE = {
  id: ABILITY_SCHOOL_ID.cierpienie,
  name: "Cierpienie",
  abilities: {
    wyssanie_zycia: {
      id: "school:cierpienie:wyssanie_zycia",
      name: "Wyssanie Życia",
      description: `Wystrzeliwuje magiczny pocisk, który zadaje obrażenia przebijające i przekazuje połowę wartości skradzionego Życia rzucającemu. Wróg musi wykonać darmowy test na „Wytrzymałość” – jeśli nie zda, obrażenia zdolności rosną o +1d4.

Typ: natychmiastowe, przebijające
Obrażenia: 1d6+1/20 INT [Cień]
Koszt: 3 Energii
Czas rzucania: 1 tura
Szansa: UM+10
Zasięg: 6+1/20 SPT`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    cierpienie_podstawy_korzystania_z_rozdzek_i_kosturow: {
      id: "school:cierpienie:cierpienie_podstawy_korzystania_z_rozdzek_i_kosturow",
      name: "Podstawy korzystania z różdżek i kosturów",
      description:
        "Umożliwia postaci prawidłowe korzystanie z różdżek. Używanie Kostura zwiększa szansę na sukces „Uniku” i „Parady” o 5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    agonia: {
      id: "school:cierpienie:agonia",
      name: "Agonia",
      description: `Rzucasz klątwę na wroga, która sprawia, że otrzymuje prawdziwe obrażenia na początku każdej swojej tury.

Typ: natychmiastowe, obrażenia w czasie (3), prawdziwe
Obrażenia: 1d4+1/20 INT [Cień]
Koszt: 3 Energii
Czas rzucania: 0,5 tury
Zasięg: 8+1/20 INT
Szansa: UM+10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    pryzmat_spaczenia: {
      id: "school:cierpienie:pryzmat_spaczenia",
      name: "Pryzmat Spaczenia",
      description: `Rzucasz na wroga klątwę. Kiedy otrzyma on obrażenia od zdolności Czarnoksiężnika, połowa ich wartości (przed redukcją przez pancerz) zostanie zadana celom w rozbłysku. Efekt nie szkodzi Demonom.

Typ: natychmiastowe, klątwa
Czas działania: 3 tury
Koszt: 2 Energii
Czas rzucania: darmowe
Zasięg: 8+1/20 INT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    nawiedzenie: {
      id: "school:cierpienie:nawiedzenie",
      name: "Nawiedzenie",
      description: `Wysyłasz pocisk mrocznych wizji, które wywołują u wroga test na Odwagę-10.

Typ: natychmiastowe, strach (10)
Koszt: 3 Energii
Czas rzucania: 0,5 tury
Zasięg: 6+1/20 INT
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    kamien_zycia: {
      id: "school:cierpienie:kamien_zycia",
      name: "Kamień Życia",
      description: `Zamykasz energię życiową istoty w postaci kryształu, kosztem jej życia. Można go użyć w celu przywrócenia sobie punktów Życia. Wymaga przeprowadzenia rytuału na istocie rozumnej posiadającej duszę. Nie można mieć przy sobie więcej niż 1+1/10 Poziomu kamieni Życia naraz. Wytworzenie:

Typ: natychmiastowe
Koszt: zatrzymuje bazową regenerację Energii.
Czas rzucania: 60 - 1/5 INT minut
Wymaga: unieruchomionego, bezbronnego celu posiadającego duszę
Użycie:
Typ: użycie przedmiotu (inne)
Waga: 0,05 j.
Wartość leczenia: 1d4+1/10 SPT poświęconej istoty
Koszt: 1 Kamień Życia
Czas rzucania: 0,5 tury
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    niestabilne_cierpienie: {
      id: "school:cierpienie:niestabilne_cierpienie",
      name: "Niestabilne cierpienie",
      description:
        "Trafienie krytyczne wpływa na zdolność „Wyssanie Życia”: Zadaje 150% obrażeń i nakłada na cel zdolność „Agonia”.",
      requirements: ["zdolność „Agonia”"],
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    zepsuta_dusza: {
      id: "school:cierpienie:zepsuta_dusza",
      name: "Zepsuta Dusza",
      description:
        "Powodzenie w rzuceniu zdolności zwiększa szansę na sukces pierwszej zdolności (której rzucania podejmiesz się) w następnej turze o 5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    pietno_zepsucia: {
      id: "school:cierpienie:pietno_zepsucia",
      name: "Piętno zepsucia",
      description: `Nakłada na wroga piętno. Kiedy otrzymuje on obrażenia, szansa na sukces jego akcji zmniejsza się do końca walki o 1 (Kumuluje się do maksymalnie 10).

Typ: natychmiastowe, klątwa
Koszt: 4 Energii
Czas rzucania: darmowe
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    chmura_cierpienia: {
      id: "school:cierpienie:chmura_cierpienia",
      name: "Chmura Cierpienia",
      description: `Wywołujesz na obszarze eksplozję mieszanki magii Fel i Pustki. Wszystkie istoty na obszarze otrzymują obrażenia przebijające i muszą wykonać darmowy test na „Koncentrację” (Koncentracja - 25). Jeśli go nie zdadzą, zostają objęci zdolnością „Agonia”.

Typ: natychmiastowe, obszarowe (5), przebijające
Obrażenia: 1d6+1/20 INT [Cień]
Koszt: 5 Energii
Czas rzucania: 1 tura
Zasięg: 8+1/20 INT
Szansa: UM + 5`,
      requirements: ["zdolność „Agonia”"],
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    cierpienie_studnia_dusz: {
      id: "school:cierpienie:cierpienie_studnia_dusz",
      name: "Studnia Dusz",
      description:
        "Czarnoksiężnik uczy się kontrolować Energię zmarłych dusz. Może przywołać je i próbować zmusić do udzielenia informacji (rzut na UM +/- modyfikator w zależności od mocy ducha). W przypadku pojedynczej duszy można próbować nie częściej niż raz na dzień.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    gra_chaosu: {
      id: "school:cierpienie:gra_chaosu",
      name: "Gra Chaosu",
      description: `Skracasz czas rzucania następnej zdolności o czasie rzucania 1 tury lub większym której się podejmujesz w tej turze o 0,5 tury. Zmniejsza jednak szansę na sukces tej zdolności o 15. Można użyć nie częściej niż raz na 3 tury.

Typ: wzmocnienie
Koszt: 1 Energii
Czas rzucania: darmowe
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    zepsuta_sciezka: {
      id: "school:cierpienie:zepsuta_sciezka",
      name: "Zepsuta Ścieżka",
      description: `Wybierasz 3 punkty w zasięgu zdolności, które nie są zajmowane przez żadną istotę lub obiekt. Wytwarzasz na nich piętno widoczne tylko dla Ciebie. Kiedy jakaś istota wejdzie w jeden z punktów, wszystkie 3 punkty wybuchną energią zepsucia, stając się centrum obszaru (3). Wszystkie istoty na tych obszarach otrzymają obrażenia natychmiastowe przebijające, jak również zostaną objęte efektem obrażeń w czasie, który zadawać im będzie obrażenia przebijające przez 2 tury. Obrażenia różnych piętn nie kumulują się.

Typ: natychmiastowe, przebijające, obrażenia w czasie (2)
Obrażenia (detonacja): 1d8+1/15 INT [Fel]
Obrażenia (w czasie): 1d4+1/20 INT [Cień]
Koszt: 5 Energii
Czas rzucania: 0,5 tury
Szansa: UM+5
Zasięg: 10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    oczy_inkwizytora: {
      id: "school:cierpienie:oczy_inkwizytora",
      name: "Oczy Inkwizytora",
      description:
        "Pasywna: Twoim narządem wzroku stają się dwie kule mocy Fel - Oczy Inkwizytora (by wykupić zdolność wymagany brak fizycznego narządu wzroku). Kule nie są fizycznie połączone z twoim ciałem, łączą się jednak z twoim umysłem. Kule te mają średnie około 15 cm i liczą się jako obiekty bardzo małe. Kąt widzenia Oczu Inkwizytora jest niemal identyczny z oryginalnymi oczami. Oczy mogą dzielić z Tobą zajmowane pole, lub oddalić się od Ciebie na odległość maksymalnie 5 j. - mogą swobodnie latać w tym promieniu: przemieszczenie oka jest akcją darmową, jednak nie możesz przemieścić ponownie oka do początku swojej kolejnej tury. Oczy liczą się jako elementy ciała postaci. Akcja ofensywa przeciw oku jest równoznaczna z akcją ofensywną przeciw Czarnoksiężnikowi, jednak z racji na bardzo mały rozmiar obiektu, szansa na sukces akcji typu „atak” i „strzał” mają karę do szansy na trafienie o wartości -10. Jeśli Czarnoksiężnik i jego Oko zostają objęci zdolnością obszarową, efekt nie mnoży się, gdyż liczą się oni jako jedna istota (wyjątek stanowią zdolności, których efekt zależy od ilości pól objętych obszarem, a Oczy nie dzielą aktualnie pola z Czarnoksiężnikiem. Nie można objąć zarówno Oka jak i Czarnoksiężnika efektem zwiększającym liczbę celów objętych efektem (np. „Rozpłatanie” czy „Wielostrzał”, gdyż Czarnoksiężnik i Oko Inkwizytora liczą się jako jedna istota.\n\nAktywna - „Spojrzenie Inkwizytora”: wystrzeliwujesz promień Energii z jednego z Oczu Inkwizytora. Zasięg zdolności jest liczony od obecnej pozycji Oka. Po użyciu tej zdolności (niezależnie od sukcesu rzutu na sukces) z jednego Oka, możesz jako akcję darmową powtórzyć użycie tej zdolności jako akcję darmową i wystrzelić z drugiego Oka Inkwizytora, jednak z szansą na sukces zmniejszoną o -15. Użycie „Spojrzenia Inkwizytora” liczy się jako akcja typu „Inne”. Z pojedynczego Oka można próbować oddać wystrzał nie więcej niż raz na turę.\n\nTyp: pocisk\nObrażenia: 1d6+1/20 INT [Fel] (+1 jeśli cel jest objęty zdolnością „Agonia”)\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nZasięg: 8+1/20 PER\nSzansa: „Spostrzegawczość” + 10",
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    dusza_spaczona_magia_otchlani: {
      id: "school:cierpienie:dusza_spaczona_magia_otchlani",
      name: "Dusza Spaczona Magią Otchłani",
      description:
        "Powodzenie w rzucaniu zdolności zwiększa szansę na sukces pierwszej zdolności (której rzucania podejmiesz się) w kolejnej turze o dodatkowe +5, jak również zwiększa obrażenia tej zdolności o +1.",
      requirements: ["zdolność „Zepsuta Dusza”"],
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    wyssanie_duszy: {
      id: "school:cierpienie:wyssanie_duszy",
      name: "Wyssanie Duszy",
      description:
        "Pozbawienie wroga przytomności lub zabicie go zdolnością „Wyssanie Życia” przywraca dodatkowo 1d4 Energii. Jeśli używasz „Wyssania Życia” na istotę objętą „Agonią”, „Wyssanie Życia” zada obrażenia zwiększone o 1d4.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    ziarno_zepsucia: {
      id: "school:cierpienie:ziarno_zepsucia",
      name: "Ziarno Zepsucia",
      description:
        "Kiedy trafiasz przeciwnika akcją ofensywną, możesz przekląć go (do użycia raz na turę). Obejmujesz go efektem obrażeń w czasie (1), który zada 1 punkt obrażeń prawdziwych na początku jego tury. Pierwsza kolejna akcja celu (nie reakcja) będzie miała szansę na sukces zmniejszoną o 5.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    aura_zepsucia: {
      id: "school:cierpienie:aura_zepsucia",
      name: "Aura Zepsucia",
      description:
        "Każdy przeciwnik, który rozpoczyna turę na polach wokół Czarnoksiężnika, otrzymuje klątwę „Zepsucie” na okres 2 tur. „Zepsucie” zadaje obrażenia w czasie na początku tury objętego celu (1/20 INT, prawdziwe). Kolejne nałożenie „Zepsucia” nie powoduje kumulacji efektu klątwy, a jedynie odświeżenie czasu jego trwania. Zdolność „Wyssanie Życia” nakłada na wroga ładunek „Zepsucia”.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    upiorna_osobliwosc: {
      id: "school:cierpienie:upiorna_osobliwosc",
      name: "Upiorna Osobliwość",
      description: `Nakłada na wroga piętno. Jeśli w ciągu tury zadałeś mu przynajmniej 10 obrażeń, na jej koniec regenerujesz 1+1/20 STA Życia. Działa przez 5 tur. Kiedy cel zginie, przywracasz sobie 4 punkty Energii. Efektem może być objęty na raz maksymalnie 1 cel.

Typ: natychmiastowe, klątwa
Koszt: 3 Energii
Czas rzucania: darmowe
Szansa: UM`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
