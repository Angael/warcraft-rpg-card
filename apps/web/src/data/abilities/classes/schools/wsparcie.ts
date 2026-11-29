import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_WSPARCIE = {
  id: ABILITY_SCHOOL_ID.wsparcie,
  name: "Wsparcie",
  abilities: {
    defibrylacja: {
      id: "school:wsparcie:defibrylacja",
      name: "Defibrylacja",
      description:
        "Postać wywołuje wyładowanie energii elektrycznej, które przywraca do sił wybrany cel. Leczenie wobec nieprzytomnego celu zwiększone jest do 200%. Każde kolejne użycie zdolności wobec tego samego celu w ciągu godziny ma wartość leczenia zmniejszoną o -2.\n\nTyp: natychmiastowe\nWartość leczenia: 1d6+1/15 INT\nCzas rzucania: 0,5 tury\nZasięg: 1,5 j.\nKoszt: 3 Energii\nSzansa: Majsterkowanie + 15",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    bariera_energii: {
      id: "school:wsparcie:bariera_energii",
      name: "Bariera Energii",
      description:
        "Chronisz sojusznika osłoną technologicznej energii. Każde kolejne użycie zdolności ma koszt Energii, jak i wartość Osłony zwiększone o +1 (efekt resetuje się w ciągu 1 minuty poza walką). Osłona utrzymuje się do 1+1/20 INT tur. Można użyć w tej samej turze obok innej zdolności z Księgi Ochrony. Można użyć nie częściej niż raz na turę.\n\nAwanse (4): zdolności można użyć jako akcji darmowej, jednak jej szansa na sukces zmniejszona jest wtedy do +10 (zamiast +30), a koszt Energii zwiększony o dodatkowe +1.\n\nTyp: natychmiastowe, osłona\nWartość leczenia: 1d4+1/10 INT\nCzas rzucania: 0,5 tury\nZasięg: 4+1/10 INT\nKoszt: 1 Energii\nSzansa: Majsterkowanie + 30",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    procedury_leczenia_bojowego: {
      id: "school:wsparcie:procedury_leczenia_bojowego",
      name: "Procedury leczenia bojowego",
      description:
        "Dzięki swojemu analitycznemu umysłowi i dostępowi do najlepszego sprzętu postać wykonuje w niezrównanym tempie procedury lecznicze na celu w zwarciu (można użyć na sobie). Wartość uzdrowienia zapewniana przez zdolność wzrasta o +1 za każdy nadliczbowy stopień sukcesu rzutu.\n\nTyp: natychmiastowe\nWartość leczenia: 1d8+1\nCzas rzucania: 1 tura\nZasięg: 1,5 j.\nKoszt: 1 Energii\nSzansa: Pierwsza Pomoc & Medycyna + 20",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    mechanizm_stacja_uzdrawiajaca: {
      id: "school:wsparcie:mechanizm_stacja_uzdrawiajaca",
      name: "Mechanizm: Stacja uzdrawiająca",
      description:
        "Postać rozstawia maszynę, która jest w stanie przywracać punkty Życia danemu celowi. Mechanizm na 20 punktów Życia, 4 punkty Pancerza i ma rozmiar „średni”. Po upływie czasu działania Mechanizmu kończy się zasilanie efektu leczącego (mechanizm przestaje działać), jednak samo urządzenie pozostaje na polu bitwy. Jeśli w ciągu walki mechanizm nie został zniszczony, Majster odzyskuje 1 punkt Złomu.\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nZasięg: 3 j.\nKoszt: 2 Energii, 1 Złom\nSzansa: Majsterkowanie + 15\nCzas działania: 5 tur\nEfekt: Na koniec tury Majstra, Mechanizm może przywrócić (wybranemu) rannemu celowi 1d6+2+1/20 INT punkty Życia.\nSzansa na uzdrowienie: 67%\nZasięg uzdrowienia: 6+1/20 INT",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    oslona_awaryjna: {
      id: "school:wsparcie:oslona_awaryjna",
      name: "Osłona awaryjna",
      description:
        "Postać może użyć zdolności „Bariera Energii” jako darmowej reakcji, bez kosztu Energii. Efekt tej zdolności pasywnej można aktywować nie częściej niż raz na 10 minut. Takie użycie zdolności liczy się względem określenia wartości osłony (obecnej i przyszłych), jak również kosztu kolejnych użyć. Awanse (4): wartość osłony zapieniana przez „Barierę Energii” wzrasta o +1.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    stacja_mobilnego_leczenia: {
      id: "school:wsparcie:stacja_mobilnego_leczenia",
      name: "Stacja mobilnego leczenia",
      description:
        "Kiedy postać używa zdolności „Mechanizm: Stacja uzdrawiająca” może zwiększyć koszt tej zdolności o +2 Energii, by mechanizm zyskał możliwości przemieszczania się. Raz w ciągu tury Majster może jako akcja darmowa nakazać Stacji uzdrawiającej przemieszczenie się o 3+1/20 INT jednostek – ruch ten może wywoływać potencjalne ataki okazji. Tak wzmocniona Stacja zyskuje również możliwość wykonywania reakcji „Unik” z szansą równą 30%. Stacja może wykonać maksymalnie dwie takie reakcje na turę.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    stacja_intensywnej_terapii: {
      id: "school:wsparcie:stacja_intensywnej_terapii",
      name: "Stacja intensywnej terapii",
      description:
        "Kiedy postać używa zdolności „Mechanizm: Stacja uzdrawiająca” może zwiększyć koszt tej zdolności o +2 Energii, by potencjał uzdrowienia mechanizmu zwiększył się. Kiedy stacja uzdrawia cel, który został uzdrowiony przez Stację uzdrawiającą w ciągu poprzedniej tury, wartość leczenia stacji dla tego celu jest zwiększona o +1 na okres 1 minuty (zwiększenie wartości następuje przed wykonaniem rzutu na wartość uzdrowienia). Efekt może kumulować się maksymalnie do wartości +1/10 INT.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    pocisk_oslepiajacy: {
      id: "school:wsparcie:pocisk_oslepiajacy",
      name: "Pocisk Oślepiający",
      description:
        "Postać używa jednego ze swoich urządzeń, by wystrzelić we wroga w zasięgu pocisk generujący rozbłysk światła. Trafiona postać (wykonano rzut na obrażenia) musi wykonać darmowy rzut na Koncentrację z karą -20. Jeśli cel nie zda tego rzutu, zostaje oślepiony – do końca swojej najbliższej tury, ilekroć cel wykonuje akcję typu „atak”, „strzał” lub „pocisk”, wykonuje on rzut 2-krotnie i wybiera gorszy wynik. Jeśli cel nie zdał testu na Koncentrację w zakresie 96-100, efekt oślepienia jest wydłużony o dodatkową turę.\n\nTyp: pocisk, przebijające\nObrażenia: 2d4+1/20 INT [Ogień]\nCzas rzucania: 1 tura\nZasięg: 10+1/20 INT\nKoszt: 3 Energii\nSzansa: Majsterkowanie + 10",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    doczepy_rakietowe: {
      id: "school:wsparcie:doczepy_rakietowe",
      name: "Doczepy rakietowe",
      description:
        'Zwiększasz zasięg ruchów wybranego celu w zasięgu o +1/+2/+3 na 2 tury. Cel może jako darmowa reakcja, wykonać natychmiastowo akcję "Ruch". Jeśli cel nosi Projekt: Rakietowe Buty, koszt Złomu wynosi 0, a zasięg użycia wynosi 20 j.\n\nTyp: wzmocnienie\nKoszt: 2 Energii, 1 Złomu\nCzas rzucania: 0,5 tury\nZasięg: 5 j.\nSzansa: Majsterkowanie+5',
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    mechanizm_stacja_leczenia_obszarowego: {
      id: "school:wsparcie:mechanizm_stacja_leczenia_obszarowego",
      name: "Mechanizm: Stacja leczenia obszarowego",
      description:
        "Kiedy postać używa zdolności „Mechanizm: Stacja uzdrawiająca” może zwiększyć koszt tej zdolności o +2 Energii, by mechanizm zyskał możliwości użycia alternatywnego efektu leczenia:\n\nEfekt: Na koniec tury Majstra, Mechanizm może przywrócić wszystkim rannym sojusznikom w zasięgu 1d4+2+1/20 INT punktów Życia.\nSzansa na uzdrowienie: 67%\nZasięg uzdrowienia: 2+1/20 INT",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    mechanizm_stacja_profilaktyki_obrazen: {
      id: "school:wsparcie:mechanizm_stacja_profilaktyki_obrazen",
      name: "Mechanizm: Stacja profilaktyki obrażeń",
      description:
        "Kiedy postać używa zdolności „Mechanizm: Stacja uzdrawiająca” może zwiększyć koszt tej zdolności o +2 Energii, by mechanizm nakładał na cel swojego uzdrowienia osłonę o wartości 3+1/20 INT lub zwiększa wartość obecnej osłony o +1/20 INT. Osłona resetuje się po upływie 2 tur lub utrzymuje się do końca trwania efektu, który wywołał osłonę (w przypadku zwiększenia wartości osłony z innego źródła). Dodatkowo, na koniec każdej tury Majstra, Stacja uzdrawiająca otrzymuje osłonę o wartości 6+1/20 INT, która utrzymuje się do końca kolejnej tury.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    wyzsze_napiecia: {
      id: "school:wsparcie:wyzsze_napiecia",
      name: "Wyższe napięcia",
      description:
        "Zwiększa wartość uzdrowienia „Defibrylacji” do 1d8+1/15 INT. Awanse (3): kiedy postać używa zdolności „Defibrylacja” (zdaje test na szansę zdolności), może ona podjąć decyzję by dopłacić 1 punkt Energii, by zwiększyć wartość uzdrowienia o 1d4. Awanse (6): zwiększa wartość uzdrowienia „Defibrylacji” do 1d8+1/10 INT.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    analiza_postepowania_leczniczego: {
      id: "school:wsparcie:analiza_postepowania_leczniczego",
      name: "Analiza postępowania leczniczego",
      description:
        "Za każdym razem, gdy postać używa z sukcesem zdolności „Defibrylacja” lub „Procedury leczenia bojowego”, aktywuje efekt „Mechanizmu: Stacja uzdrawiająca” lub wykonuje rzut na uzdrowienie wywołany miksturą, zyskuje ładunek „Analizy Leczenia”. Postać może posiadać maksymalnie ilość ładunków równą 1/5 INT. Postać traci 1 ładunek za każde 10 minut spędzone poza walką. Postać może zużyć jako akcja darmowa 3 ładunki, by skrócić czas użycia kolejnej zdolności leczącej z tej Księgi o 0,5 tury, jak również zwiększyć szansę na jej sukces o +10 (zarówno skrócenie czasu użycia, jak i bonus do szans mogą się kumulować).",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    oslepiajace_flary: {
      id: "school:wsparcie:oslepiajace_flary",
      name: "Oślepiające Flary",
      description:
        "Uzdrawianie siebie i sojuszników przez Majstra zapewnia ładowanie mechanizmów generujących flary. Kiedy postać uzdrowi w ciągu walki 25 punktów Życia, zyskuje 1 ładunek „Flar”. Kiedy postać używa zdolności „Pocisk Oślepiający”, może zużyć posiadane przez siebie ładunki „Flar” (dowolną wybraną ilość), by za każdy z nich móc wystrzelić pocisk w 1 dodatkowy cel za każdy zużyty ładunek.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    perfekcyjne_zarzadzanie_czasem_i_srodkami_leczniczymi: {
      id: "school:wsparcie:perfekcyjne_zarzadzanie_czasem_i_srodkami_leczniczymi",
      name: "Perfekcyjne zarządzanie czasem i środkami leczniczymi",
      description:
        "Pasywna: zwiększa maksymalną Energię postaci o +1/5 INT. Kiedy postać uzdrowi cel zdolnością „Procedury leczenia bojowego”, regeneruje 1 punkt Energii za każde 2 nadliczbowe stopnie sukcesu osiągnięte przy użyciu tej zdolności. Aktywna: postać przygotowuje się, by udzielić celowi szybkiej pomocy medycznej. Kiedy postać znajduje się w odległości nie większej niż 2+1/20 AGY od sojusznika, którego poziom życia jest mniejszy lub równy 50% wartości maksymalnej, może użyć tej zdolności by móc wykonać darmową akcję „Ruch” na wolne pole przyległe do celu. Jeśli Majster nie uzdrowi sojusznika do którego się przemieścił do końca trwania swojej następnej tury, traci on dodatkowo 3 punkty Kondycji (jeśli postać nie ma już dostatecznej ilości Kondycji, otrzymuje 5 punktów obrażeń prawdziwych za nadliczbowy punkt Kondycji).\n\nTyp: translokacja\nCzas rzucania: darmowe\nZasięg ruchu: 2+1/20 AGY j.\nKoszt: 2 Kondycji\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    protokol_szokowego_uzdrowienia: {
      id: "school:wsparcie:protokol_szokowego_uzdrowienia",
      name: "Protokół Szokowego Uzdrowienia",
      description:
        "Postać wywołuje na znaczącym obszarze wokół siebie rozbłysk energii elektrycznej, która przywraca siły sojusznikom w zasięgu, jak również rani wrogów w zasięgu, zadając im obrażenia prawdziwe. Leczenie wobec nieprzytomnego celu zwiększone do 200%. Można użyć nie częściej niż raz na 3 tury.\n\nTyp: natychmiastowe, przebijające\nWartość leczenia: 2d6-2+1/15 INT\nObrażenia: 1d6+1/20 INT [Błyskawica]\nCzas rzucania: 0,5 tury\nZasięg: 4+1/15 INT\nKoszt: 7 Energii\nSzansa: Majsterkowanie + 5",
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    awaryjny_defibrylator: {
      id: "school:wsparcie:awaryjny_defibrylator",
      name: "Awaryjny Defibrylator",
      description:
        'Możesz zamontować na sojuszniku Awaryjny Defibrylator o wadze 0,5 j., który w momencie utraty przytomności lub życia aktywuje się, obejmując go zdolnością "Defibrylacja". Pozostanie na dodatniej Puli Życia pozwala utrzymać się na nogach - cel nie zostaje Powalony i odzyskuje przytomność. Po użyciu, Awaryjny Defibrylator wyładowuje się - można naładować go, używając na nim zdolności "Defibrylacja" lub „Protokół Szokowego Uzdrowienia”. Jeśli Defibrylator nie zostanie użyty lud doładowany, rozładuje się automatycznie po 6+1/10 INT godzinach od założenia lub ostatniego naładowania.\n\nTyp: inne\nKoszt: 4 Energii, 2 Złomu, 1 Punkt Przygotowania\nCzas rzucania: 1 tura\nSzansa: Majsterkowanie',
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    elektrostymulacja: {
      id: "school:wsparcie:elektrostymulacja",
      name: "Elektrostymulacja",
      description:
        "Wzmacniasz działanie wybranego „Projektu: Moduł Eureka”, zwiększając możliwości mentalne sojusznika. Wybrana przez Ciebie istota nosząca Moduł Eureka otrzymuje bonus +10 do rzutów na Koncentrację, a wszystkie rzuty wykonane przez postać bazujące na Inteligencji (w tym potencjalnie na Umiejętności Magiczne) wykonywane są 2 razy i wybierany jest korzystniejszy wynik. Efekt trwa przez 2 tury celu. W momencie skończenia czasu działania zdolności cel musi wykonać test na Inteligencję – jeśli nie zda jego umysł staje się przeciążony i nie może zostać wybrany jako cel użycia tej zdolności przez 6 godzin.\n\nTyp: wzmocnienie\nKoszt: 3 Energii\nCzas rzucania: 0,5 tury\nCzas trwania: 2 tury (celu)\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
