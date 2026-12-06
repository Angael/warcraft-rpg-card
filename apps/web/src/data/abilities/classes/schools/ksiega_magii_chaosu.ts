import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_MAGII_CHAOSU = {
  id: ABILITY_SCHOOL_ID.ksiega_magii_chaosu,
  name: "Księga Magii Chaosu",
  abilities: {
    wypalone_oczy: {
      id: "school:ksiega_magii_chaosu:wypalone_oczy",
      name: "Wypalone Oczy",
      description:
        "Wizje Legionu otworzyły Ci umysł, lecz pozbawiły wzroku. Nauczyłeś się jednak kontrolować Energię Fel, by móc spoglądać na świat za pomocą magii. Twoja bazowa Percepcja (PER) spada o 15. Za każdy wykupiony poziom umiejętności „Wyczucie Aury”, twoja Percepcja rośnie o 10. Zyskujesz widzenie w Całkowitej Ciemności na 20 j., ale nie rozpoznajesz kolorów – cały świat postrzegasz w odcieniach zieleni.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    slad_duszy: {
      id: "school:ksiega_magii_chaosu:slad_duszy",
      name: "Ślad Duszy",
      description:
        "Ataki i zdolności Łowcy Demonów ranią też duszę celu. Pozostawia po sobie ślad niczym krwawienia, który jest w stanie wyczuć Łowca Demonów, nawet z odległości wielu kilometrów. Tropienie celu, który był przez Ciebie zraniony w okresie do 7 dni staje się łatwiejsze. Szansa na sukces umiejętności rośnie o 1/2 SPT, lub SPT jeśli cel był demonem.",
      requirements: [
        "SPT >= 30, umiejętność podstawowa „Sztuka Przetrwania (2)”",
      ],
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    ksiega_magii_chaosu_walka_oburacz: {
      id: "school:ksiega_magii_chaosu:ksiega_magii_chaosu_walka_oburacz",
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce (jako akcja darmowa, do końca tury). Dodatkowy atak może wystąpić maksymalnie raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    aura_plomieni: {
      id: "school:ksiega_magii_chaosu:aura_plomieni",
      name: "Aura Płomieni",
      description: `Otaczasz się Aurą Płomieni, która na koniec tury zadaje obrażenia prawdziwe wszystkim istotom wokół Ciebie.
Podczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.

Typ: wzmocnienie, prawdziwe, rozbłysk, Podtrzymywane (5)
Obrażenia: 1/20 INT [Fel]
Czas rzucania: 0,5 tury (aktywacja); darmowa (podtrzymanie)
Koszt: 2 Energii (aktywacja) +1 Energii na początku każdej tury (podtrzymanie)
Szansa: UM + 10 (aktywacja), UM + 20 (na początku każdej tury – podtrzymanie)`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    wzmocnienie_postrzegania: {
      id: "school:ksiega_magii_chaosu:wzmocnienie_postrzegania",
      name: "Wzmocnienie Postrzegania",
      description: `Wypuszczasz w otaczające Cię środowisko Falę Fel, polepszając twój „wzrok” wobec wszystkich obiektów i istot w zasięgu jej wpływu. Do końca tury, twoja szansa na trafienie wrogów przy pomocy ataku podstawowego jest większa o 10+1/10 INT. Niepowodzenie na rzucie pochłania cały koszt Energii. Można używać by wykryć Ukryte cele w zasięgu. Można użyć raz na turę.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 1 Energii
Zasięg: 10+1/10 INT
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    wieczne_lowy: {
      id: "school:ksiega_magii_chaosu:wieczne_lowy",
      name: "Wieczne Łowy",
      description:
        "Daje dostęp do Drzewka talentów Łowcy Demonów. Gracz sam wybiera, z którego z Drzewek (swojego czy Łowcy Demonów) talent wybierze na danym poziomie.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    ostrza_wyrzeczen: {
      id: "school:ksiega_magii_chaosu:ostrza_wyrzeczen",
      name: "Ostrza Wyrzeczeń",
      description:
        "Bonus ataku do broni dwuręcznych zmienia się na 1/10 STA, a jednoręcznych na 1/20 AGY (zamiast poprzedniego modyfikatora do obrażeń z cechy). Rzucenie zdolności sprawia, że twój kolejny skuteczny atak podstawowy (zadano obrażenia) zada dodatkowo 1d4-1+1/20 INT obrażeń (nie kumuluje się).",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    szarza_nienawisci: {
      id: "school:ksiega_magii_chaosu:szarza_nienawisci",
      name: "Szarża Nienawiści",
      description:
        "Podczas wykonywania „Szarży”, masz możliwość użyć jednej zdolności (o czasie rzucania 0,5 tury) jako akcji darmowej z podwojonym kosztem Energii. Szansa na sukces tej zdolności, spada o 20.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    klatwa_slabosci: {
      id: "school:ksiega_magii_chaosu:klatwa_slabosci",
      name: "Klątwa Słabości",
      description: `Osłabiasz wroga swoją magią. W najbliższej turze, wszystkie jego obrażenia będą zmniejszone o 1+1/5 poziomu. Można objąć jeden cel nie częściej niż raz na 4 tury.

Typ: natychmiastowe
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Zasięg: 10+1/20 PER
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    mrok_z_wnetrza: {
      id: "school:ksiega_magii_chaosu:mrok_z_wnetrza",
      name: "Mrok z Wnętrza",
      description:
        "Łowca Demonów zyskuje dodatkowe bonusy zależne od wybranego przez siebie talentu poziomu 10-tego:  Mistrzostwo Zniszczenia – zwiększa szansę na trafienie krytyczne postaci o 3%, a jej Inteligencję (INT) o +4. Kiedy użyjesz z sukcesem zdolność typu „Pocisk” lub „Natychmiastowe” możesz dopłacić 2 punkty Energii i 1 Kondycji, by zwiększyć jej obrażenia o 1d4.  Mistrzostwo Cierpienia – zwiększa maksymalne Życie postaci o 10. Cele objęte twoją „Agonią” lub „Zepsuciem” zadają Ci obrażenia zmniejszone o 1 punkt (ze wszystkich źródeł) (jeśli cel jest objęty obydwoma efektami, wartość otrzymywanych obrażeń jest zmniejszona o 2).  Postrach Wirującej Otchłani – zwiększa Walkę Wręcz (WS) postaci o +3, a jej Umiejętności Magiczne (UM) o +5. Na początku walki możesz wydać 3 punkty Energii, by zwiększyć swoją Szybkość na czas jej trwania o +4.  Strzelec wyborowy – zwiększa Strzelectwo (BS) postaci o 4. Trafienie krytyczne strzału podstawowego skraca czas użycia kolejnej akcji „Celowanie” o 0,5 tury (skrócenie czasu użycia kumuluje się).  Mistrz Przetrwania – zwiększa Zręczność (AGY) postaci o 3. Utrata przytomności lub śmierć celu twojego ataku podstawowego w twojej turze pozwala wykonać natychmiastową, darmową akcję „Szarża” w cel w zasięgu, o koszcie Kondycji zwiększonym o 3.  Władca Bestii – zwiększa maksymalne Życie zwierzęcego towarzysza o 5. Po akcji „Szarża” lub „Bieg”, towarzysz otrzymuje dodatkową reakcję do wykorzystania do swojej następnej tury.",
      requirements: ["poziom 10"],
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    esencja_demona: {
      id: "school:ksiega_magii_chaosu:esencja_demona",
      name: "Esencja Demona",
      description:
        "„Forma Demona” zyskuje dodatkowe bonusy zależne od wybranego przez siebie talentu poziomu 10-tego:  Mistrzostwo Zniszczenia – kiedy znajdujesz się w „Formie Demona”, obrażenia wszystkich twoich zdolności rosną o +2, a twoja szansa na trafienie krytyczne rośnie o +2%.  Mistrzostwo Cierpienia – „Forma Demona” zapewnia +1d4 Pancerza (zamiast +1), a koszt Kondycji wejścia w nią zostaje usunięty.  Postrach Wirującej Otchłani – kiedy znajdujesz się w „Formie Demona” wykonanie akcji „Ruch”, „Szarża” lub „Bieg” zapewnia dodatkową reakcję do początku następnej tury.  Strzelec wyborowy – kiedy znajdujesz się w „Formie Demona”, zasięg i obrażenia twojego strzału podstawowego wzrastają o 2.  Mistrz Przetrwania – kiedy znajdujesz się w „Formie Demona” i używasz dwóch broni jednoręcznych, użycie „Ciosu Mangusty” nakłada wzmocnienie jednocześnie na obie bronie. Jeśli używasz broni dwuręcznej, zwiększa bonus do obrażeń „Ciosu Mangusty” do +1/8 AGY.  Władca Bestii – kiedy twój towarzysz znajduje się w „Zwierzęcej Formie Demona”, zyskuje 2 Pancerza, a jego zasięg ruchów zwiększa się o +1/+2/+2.",
      requirements: ["poziom 22, „Mrok z Wnętrza”"],
      isPassive: true,
      puCost: 0,
      krag: 2,
    },
    promien_zaglady: {
      id: "school:ksiega_magii_chaosu:promien_zaglady",
      name: "Promień Zagłady",
      description: `Wystrzeliwujesz promień Fel, który zadaje obrażenia wszystkim w linii. W pierwszej turze zbierasz w sobie Energię, natomiast w kolejnych turach zadajesz wszystkim celom w ustalonej przez Ciebie wcześniej linii dotkliwe obrażenia. Istoty duże i większe, przez które promień przechodzi na wylot otrzymują 150% obrażeń. Przemieszczenie się przerywa efekt podtrzymania.
Podczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.

Typ: pocisk, przeszycie, Podtrzymywane (2)
Obrażenia: 1d12+1+1/10 INT [Fel]
Zasięg: 5+1/20 PER
Czas rzucania: 0,5 tury (przygotowanie) / 1 tura (aktywacja i podtrzymywanie)
Koszt: 4 Energii (aktywacja) / 3 Energii (podtrzymywanie)
Szansa: UM (aktywacja), UM+10 (podtrzymywanie)`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    nova_spaczenia: {
      id: "school:ksiega_magii_chaosu:nova_spaczenia",
      name: "Nova Spaczenia",
      description: `Zbierasz wokół siebie Energię Fel, która zwiększa twój Pancerz o 1 do początku następnej tury. Na początku twojej następnej tury Upadła Magia uwalnia się i zadaje obrażenia wszystkim istotom wokół ciebie.

Typ: wzmocnienie, natychmiastowe, rozbłysk
Obrażenia: 1d8+1/20 INT [Fel]
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wola_lamiaca_przeznaczenie: {
      id: "school:ksiega_magii_chaosu:wola_lamiaca_przeznaczenie",
      name: "Wola Łamiąca Przeznaczenie",
      description:
        "Kiedy używasz punktu przeznaczenia, rzucasz na nowy wynik 2 razy i wybierasz korzystniejszy rezultat. Awanse (5): Zyskujesz dodatkowy Punkt Przeznaczenia.",
      requirements: ["poziom 7"],
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    serce_demona: {
      id: "school:ksiega_magii_chaosu:serce_demona",
      name: "Serce Demona",
      description:
        "W twojej Piersi płonie ogień Fel. Za każdym razem, kiedy otrzymujesz obrażenia, żywi się on twoim Życiem. Jeśli w ciągu walki utraciłeś 20 punktów Życia, wyzwalasz wokół siebie wybuch, który zadaje 1d6 prawdziwych obrażeń wszystkim sąsiadom (rozbłysk) i regenerujesz 1d4-1 punktów Energii. Efekt może aktywować się wielokrotnie w ciągu walki.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    demoniczny_ped: {
      id: "school:ksiega_magii_chaosu:demoniczny_ped",
      name: "Demoniczny Pęd",
      description: `Kolejna akcja „Bieg” (w tej turze) wymaga jedynie 0,5 tury. Można użyć raz na turę. Kolejny atak podstawowy po wykonaniu tej akcji „Bieg” zyskuje bonusy jednakowe, jak te zapewniane przez Szarżę.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 3 Energii, 1 punkt Kondycji
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    ostrzal_spaczonej_magii: {
      id: "school:ksiega_magii_chaosu:ostrzal_spaczonej_magii",
      name: "Ostrzał Spaczonej Magii",
      description: `Wystrzeliwujesz w cel serię pocisków z energii Fel. Jeśli co najmniej 3 z nich zadadzą obrażenia celowi (wykonano rzut na obrażenia), możesz wyprowadzić w ten cel darmowy atak podstawowy (w tej lub następnej turze). Za każdym razem, kiedy zadajesz obrażenia atakiem podstawowym (wykonano rzut na obrażenia), zmniejsza koszt Energii kolejnego „Ostrzału Spaczonej Magii” o 1 (efekt resetuje się po minucie poza walką).

Typ: pocisk, grad (4)
Obrażenia: 1d8+1/10 INT
Czas rzucania: 0,5 tury
Koszt: 10 Energii
Zasięg: 10+1/20 PER
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    ciecia_chaosu: {
      id: "school:ksiega_magii_chaosu:ciecia_chaosu",
      name: "Cięcia Chaosu",
      description: `Skaczesz pomiędzy celami będącymi w zasięgu, wykonując w każdego z nich ataki podstawowe (osobny rzut na trafienie za każdy atak). Można zaatakować w ten sposób maksymalnie 1+1/10 AGY celów. Nie można skoczyć ponownie do tego samego celu podczas jednego użycia. Skoki nie generują ataków okazji. Zasięg skoku liczy się do celu najbliższego ataku (pierwszy atak od siebie, kolejne od poprzedniego celu). Można doskakiwać do celów obok których nie ma wolnego pola, o ile pozostaje nad nim przestrzeń, zdolna pomieścić użytkownika. Ostatni cel zdolności musi mieć obok siebie wolne pole.

Typ: uderzenie, translokacja
Obrażenia: równe atakowi podstawowemu [fizyczne]
Koszt: 7 Energii (broń dwuręczna), 4 (broń jednoręczna)
Zasięg skoku: 2+1/10 AGY
Czas rzucania: 1 tura
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    demoniczny_skok: {
      id: "school:ksiega_magii_chaosu:demoniczny_skok",
      name: "Demoniczny Skok",
      description: `Pasywna: zwiększa zasięg „Skoku w dal” o 1/15 AGY, a „Skoku wzwyż” o 1/20 AGY. Aktywna: Postać skacze, po czym spada na ziemię w innym miejscu, zadając obrażenia wszystkim celom na obszarze rozbłysku w miejscu lądowania (można uniknąć). Demoniczny Skok nie generuje ataków okazji.

Typ: Translokacja, rozbłysk
Obrażenia: 1d8+1/20 INT [fizyczne]
Zasięg: 3+1/10 AGY
Czas rzucania: 1 tura
Koszt: 2 Energii, 2 Kondycji
Szansa: umiejętność „Atletyka”+10 lub „Akrobatyka”+10`,
      requirements: [
        "AGY >= 30, umiejętność podstawowa „Akrobatyka (3)” lub „Atletyka (3)”",
      ],
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
