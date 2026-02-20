import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_DZIKOSC = {
  id: ABILITY_SCHOOL_ID.dzikosc,
  name: "Dzikość",
  abilities: {
    forma_kota: {
      id: "school:dzikosc:forma_kota",
      name: "Forma Kota",
      description: `Przemienia Druida w postać drapieżnego Kota, który jest niezwykle niebezpieczny. Powrót do postaci bazowej zabiera 0,5 tury.

Typ: transformacja
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne
Życie: forma bazowa
Obrażenia: 1d10+1/15 AGY [fizyczne]
Zasięg ruchów: +0/+0/+1
Można wykonywać jedynie zdolności z księgi Dzikości oraz typu „Inne”. Można rozmawiać i używać
umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    forma_niedzwiedzia: {
      id: "school:dzikosc:forma_niedzwiedzia",
      name: "Forma Niedźwiedzia",
      description: `Przemienia Druida w postać potężnego Niedźwiedzia, który jest niezwykle wytrzymały. Powrót do postaci bazowej zabiera 0,5 tury.

Typ: transformacja
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne
Życie: forma bazowa + 2
Dodatkowy pancerz: +2
Obrażenia: 1d6+1/15 STR [fizyczne]
Zasięg ruchów: -1/+1/+1
Można wykonywać jedynie zdolności z księgi Dzikości oraz typu „Inne”. Można rozmawiać i używać
umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku. `,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    forma_wrony: {
      id: "school:dzikosc:forma_wrony",
      name: "Forma Wrony",
      description: `Przemienia Druida w postać skrzydlatej wrony, który jest w stanie latać. Zasięg lotu na turę jest równy zasięgowi Biegu+1. Za każdą turę zakończoną w locie Druid zużywa 1 punkt Kondycji. Powrót do postaci bazowej zabiera 0,5 tury.

Typ: transformacja
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne
Życie: forma bazowa
Obrażenia: 1d4+1/20 AGY
Zasięg ruchów: -/-/+1 (w powietrzu) -1/-/- (na lądzie)
Nie można wykonywać zdolności i rozmawiać. Można używać umiejętności nie wymagających mowy. Nie
można używać broni ani innych przedmiotów z ekwipunku. Rozmiar Wrony to 1/2 rozmiaru pierwotnego
Druida. Można przenosić przedmioty o masie do 1+1/20 STR jednostek.

Awanse (3): Postać przywykła do lotów na większe odległości. W sytuacjach poza walką, koszt Kondycji
utrzymania się w locie spada do 1 na minutę.
Awanse (6): W sytuacjach poza walką koszt Kondycji utrzymania się w locie spada do 1 na godzinę`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    wejscie_w_cienie: {
      id: "school:dzikosc:wejscie_w_cienie",
      name: "Wejście w cienie",
      description:
        "Będąc w formie Kota zwiększa szansę na sukces akcji „Ukrycie” o 10. Pierwszy atak podstawowy po wyjściu z ukrycia zadaje dodatkowo 2 obrażenia.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    forma_jelenia: {
      id: "school:dzikosc:forma_jelenia",
      name: "Forma Jelenia",
      description:
        "[Brak kosztu PU; Wymagania: umiejętność podstawowa „Jeździectwo (1)”, STA >= 30] Przemieniasz się w szybkiego Jelenia, który sprawnie przemieszcza się po polu walki, a jeszcze skuteczniej w czasie długich podróży. Powrót do postaci bazowej zabiera 0,5 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    dzikosc: {
      id: "school:dzikosc:dzikosc",
      name: "Dzikość",
      description:
        "Zadaje obrażenia magiczne równe atakowi podstawowemu w obecnej formie. Użycie wymaga przebywania w Formie Kota lub Formie Niedźwiedzia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    pazur: {
      id: "school:dzikosc:pazur",
      name: "Pazur",
      description:
        "Zwiększasz wartość Pancerza oraz wzmacniasz kolejny atak podstawowy do końca swojej kolejnej tury. Zdolności można użyć tylko podczas przebywania w jednej ze Zwierzęcych Form.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    forma_morsa: {
      id: "school:dzikosc:forma_morsa",
      name: "Forma Morsa",
      description:
        "Przemienia Druida w postać grubego morsa, który jest w stanie zwinnie poruszać się pod wodą, jak również wstrzymać oddech na godzinę. Powrót do postaci bazowej zabiera 1 turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    dziki_ryk: {
      id: "school:dzikosc:dziki_ryk",
      name: "Dziki ryk",
      description:
        "Zwiększasz obrażenia zadawane przez kolejny atak podstawowy swój oraz twoich sojuszników w zasięgu. Użycie wymaga przebywania w jednej ze Zwierzęcych Form. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    zelaznokora_skora: {
      id: "school:dzikosc:zelaznokora_skora",
      name: "Żelaznokora skóra",
      description:
        "Otrzymanie obrażeń (w formie Kota lub Niedźwiedzia) zwiększa wartość pancerza do początku kolejnej tury Druida o 1 [kumuluje się maksymalnie do 2].",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    tarcza_zywej_kory: {
      id: "school:dzikosc:tarcza_zywej_kory",
      name: "Tarcza Żywej Kory",
      description:
        "Otaczasz się osłoną z żywej kory. Otrzymujesz osłonę utrzymującą się przez maksymalnie 2 kolejne tury. Zdolności tej można użyć w turze obok innej zdolności. Można użyć tylko w zwierzęcej formie.",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    dzikosc_zamaszysty_cios: {
      id: "school:dzikosc:dzikosc_zamaszysty_cios",
      name: "Zamaszysty cios",
      description:
        "Twój kolejny atak podstawowy zada obrażenia dodatkowym celom będącym w zwarciu (jednemu za każde dwa stopnie sukcesu). Użycie wymaga przebywania w Formie Kota lub Formie Niedźwiedzia.",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    prowokujacy_ryk: {
      id: "school:dzikosc:prowokujacy_ryk",
      name: "Prowokujący Ryk",
      description:
        "Wydajesz z siebie okrzyk, który prowokuje wrogów wokół Ciebie.",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    jednosc_z_natura: {
      id: "school:dzikosc:jednosc_z_natura",
      name: "Jedność z naturą",
      description:
        "Zapewnia 1 punkt Odporności na Magię. Ataki podstawowe pod postacią Kota zadają teraz: obrażenia broni [bazowe] +1d4+1/10 AGY. Zwiększa bonus za pancerz z postaci Niedźwiedzia z 2 do 3, oraz bonus Życia do +5, a także obrażenia od ataku podstawowego do 1d10+1/10 STR. Awanse (3): postać może użyć zdolności „Zamaszysty Cios” jako akcji darmowej, jednak z kosztem zwiększonym do 2 punktów Energii i 1 punktu Kondycji.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    mocarne_uderzenie: {
      id: "school:dzikosc:mocarne_uderzenie",
      name: "Mocarne Uderzenie",
      description:
        "Doskakujesz do wroga i wyprowadzasz w niego silne uderzenie, które zadaje mu dotkliwe obrażenia. Zdolność ta może zadawać obrażenia krytyczne, a szansa na nie jest zwiększona o +10%. W przypadku trafienia cel musi wykonać test na Ogłuszenie (10) – w przypadku porażki na zdanie tego testu [o ile jest duży lub mniejszy], zostaje on odrzucony o 1 j. do tyłu (+1 j. za każde 2 stopnie porażki na teście). Można użyć raz na 4 tury. Wymaga przebywania w formie Kota lub Niedźwiedzia.",
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    znak_klow_i_pazurow: {
      id: "school:dzikosc:znak_klow_i_pazurow",
      name: "Znak Kłów i Pazurów",
      description:
        "Na początku walki wybierasz cel (nie siebie). Jego obrażenia od ataku podstawowego rosną o 1/20 AGY druida.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    dzika_furia: {
      id: "school:dzikosc:dzika_furia",
      name: "Dzika Furia",
      description:
        "Skaczesz pomiędzy celami będącymi w zasięgu, zadając każdemu z nich ataki podstawowe. Można zaatakować w ten sposób maksymalnie 3+1/10 AGY celów. Wymaga przebywania w formie Kota lub Niedźwiedzia. Skoki nie generują ataków okazji. Zasięg skoku liczy się do celu najbliższego ataku (pierwszy atak od siebie, kolejne od poprzedniego celu). Można doskakiwać do celów obok których nie ma wolnego pola, o ile pozostaje nad nim przestrzeń, zdolna pomieścić użytkownika. Ostatni cel zdolności musi mieć obok siebie wolne pole.",
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    dzika_regeneracja: {
      id: "school:dzikosc:dzika_regeneracja",
      name: "Dzika Regeneracja",
      description:
        "Regenerujesz 10% swojego maksymalnego Życia [zaokrąglane do góry] na początku 3 kolejnych tur. Nie kumuluje się.",
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
