import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_OGNIA = {
  id: ABILITY_SCHOOL_ID.ksiega_ognia,
  name: "Księga Ognia",
  abilities: {
    kula_ognia: {
      id: "school:ksiega_ognia:kula_ognia",
      name: "Kula Ognia",
      description: `Wystrzeliwujesz we wroga pocisk ognia.

Typ: pocisk
Obrażenia: 1d12+1/10 INT [Ogień]
Czas rzucania: 1 tura
Koszt: 2 Energii
Zasięg: 12+1/20 PER
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    podpalenie: {
      id: "school:ksiega_ognia:podpalenie",
      name: "Podpalenie",
      description: `Podpalasz ogniem wroga. Otrzymuje obrażenia w momencie rzucenia zdolności, jak również na początku 2 swoich kolejnych tur.

Typ: natychmiastowy, obrażenia w czasie (2)
Obrażenia: 1d4+1+1/20 INT [Ogień]
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Zasięg: 12+1/20 PER
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ksiega_ognia_ognisty_cios: {
      id: "school:ksiega_ognia:ksiega_ognia_ognisty_cios",
      name: "Ognisty Cios",
      description: `Otaczasz swoją broń płomieniami. Zwiększają one obrażenia kolejnego ataku podstawowego, a trafiony cel musi wykonać test na Wytrzymałość; jeśli go nie zda, zostanie odrzucony o 1d4 jednostki (odrzucenie działa na istoty rozmiaru: duży lub mniejsze). Jeśli wzmocnioną bronią jest „Lodowa Lanca”, trafiony cios spowoduje dodatkowo spowolnienie celu (2,2).

Typ: wzmocnienie ataku
Obrażenia dodatkowe: 1d4+1+1/20 INT [Ogień]
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    plomienne_ostrze: {
      id: "school:ksiega_ognia:plomienne_ostrze",
      name: "Płomienne Ostrze",
      description:
        "Po przemieszczeniu się o przynajmniej 5 j., twój kolejny atak podstawowy zada dodatkowo 1+1/20 INT obrażeń (nie kumuluje się). Bonus utrzymuje się do 3 tur.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    wypalenie_rany: {
      id: "school:ksiega_ognia:wypalenie_rany",
      name: "Wypalenie rany",
      description: `Zamykasz rany celu mocą ognia i przywracasz mu część Życia.

Typ: natychmiastowe
Leczenie: 1d4+1/20 INT
Czas rzucania: 0,5 tury
Koszt: 1 Energii
Zasięg: 5+1/20 INT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ksiega_ognia_spopielenie: {
      id: "school:ksiega_ognia:ksiega_ognia_spopielenie",
      name: "Spopielenie",
      description: `Cel wybucha od środka. Otrzymuje obrażenia przebijające.

Typ: natychmiastowe, przebijające
Obrażenia: 1d8+1/20 INT [Ogień]
Czas rzucania: 0,5 tury
Koszt: 6 Energii
Zasięg: 3+1/20 PER
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    ksiega_ognia_ognista_tarcza: {
      id: "school:ksiega_ognia:ksiega_ognia_ognista_tarcza",
      name: "Ognista Tarcza",
      description: `Pierwsze obrażenia od wroga, jaki otrzymasz w danej turze, spowodują wystrzelenie w atakującego Ognistego Pocisku (o ile jest w zasięgu).

Typ: stan, pocisk, reaktywne
Obrażenia: 1d6+1/20 INT obrażeń
Czas rzucania: 1 tura
Zasięg (Ognistego Pocisku): 10
Szansa (aktywacji stanu): pewne
Szansa (Ognistego Pocisku): UM+10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    uderzenie_plomieni: {
      id: "school:ksiega_ognia:uderzenie_plomieni",
      name: "Uderzenie Płomieni",
      description: `Cały obszar staje w morzu płomieni. Możesz zmniejszyć obszar o 1, jednak razem z tym zmniejszasz szansę na sukces zdolności o 5. Możesz zmniejszyć maksymalnie 3 razy (do obszaru 4).

Typ: natychmiastowe, obszarowe (7)
Obrażenia: 1d10+1/10 INT [Ogień]
Czas rzucania: 1 tura
Koszt: 7 Energii
Zasięg: 10+1/20 PER
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    ksiega_ognia_runa_ognia: {
      id: "school:ksiega_ognia:ksiega_ognia_runa_ognia",
      name: "Runa Ognia",
      description: `Tworzysz na ziemi (1 pole) ognistą pułapkę. Kiedy jakikolwiek cel (poza samym Magiem) wejdzie w to pole, Runa wybuchnie i zada dotkliwe obrażenia celowi i wszystkim jego sąsiadom. Runa utrzymuje się przez 10 tur. (licząc od kolejnej tury maga, do końca ostatniej tury).

Typ: natychmiastowe, pułapka
Obrażenia: 1d10+1/10 INT [Ogień]
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Zasięg: 8+1/20 PER
Szansa: UM + 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    pirowybuch: {
      id: "school:ksiega_ognia:pirowybuch",
      name: "Pirowybuch",
      description: `Pirowybuch to najpotężniejszy pocisk magiczny, jaki większość Magów jest w stanie wytworzyć. Tajniki tego zaklęcia są przekazywane tylko doświadczonym adeptom sztuki magicznej, gdyż moc, jaką daje Magowi to zaklęcie jest niewyobrażalna.

Typ: pocisk
Obrażenia: 1d10+5+1/5 INT [Ogień]
Czas rzucania: 1 tura
Koszt: 6 Energii
Zasięg: 15+1/10 PER
Szansa: UM – 10`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    nagrzewanie: {
      id: "school:ksiega_ognia:nagrzewanie",
      name: "Nagrzewanie",
      description:
        "Rzuty w zakresie trafienia krytycznego przy rzucaniu zdolności zwiększają Inicjatywę Maga do końca obecnej walki o 1, oraz dają Magowi ładunek „Nagrzania”. Kiedy masz 3 ładunki możesz je zużyć, zwiększyć swoją szansę na trafienie krytyczne o 10% na 3 kolejne tury. Efekt ten nie kumuluje się.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    deszcz_meteorow: {
      id: "school:ksiega_ognia:deszcz_meteorow",
      name: "Deszcz Meteorów",
      description: `Na początku kolejnej tury maga, na obszarze wycentrowanym na nim, spadną z niebios ogniste głazy. Każda istota w obszarze otrzyma dotkliwe obrażenia, oraz może zostać ogłuszona. Mag może wpływać na trajektorię meteorytów, aby uchronić do 1/10 INT istot przed trafieniem (w tym siebie), wykonując za każdą z nich test na UM-15. Deszcz można podtrzymać kolejną turę kosztem połowy energii oraz nie zużywając punktu przygotowania, jednak próba uchronienia każdego z pól staje się wtedy trudniejsza o 15.
Podczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.

Typ: pocisk, obszarowe (9), Podtrzymywane (1), ogłuszenie (-10)
Obrażenia: 1d10+4+1/10 INT
Czas rzucania: 1 tura
Koszt: 6 Energii, 1 Punkt Przygotowania (aktywacja) / 3 Energii (podtrzymywanie)
Szansa: UM-15`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    ostrze_zywego_ognia: {
      id: "school:ksiega_ognia:ostrze_zywego_ognia",
      name: "Ostrze Żywego Ognia",
      description:
        "Dodatkowe obrażenia zapewniane przez „Płomienne Ostrze” wzrastają do 1d4+1/20 INT (zamiast 1+1/20 INT).",
      requirements: ["zdolność „Płomienne Ostrze”"],
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    piromania: {
      id: "school:ksiega_ognia:piromania",
      name: "Piromania",
      description:
        "Trafienia krytyczne wpływają teraz na zdolności Księgi Ognia, a twoja szansa na trafienie krytyczne rośnie o 4%. Zamiast zwiększać obrażenia, powodują jednak możliwość objęcia celów, które otrzymały od zdolności obrażenia zdolnością „Podpalenie” (akcja pewna, darmowa i bez kosztu Energii). Pierwotne obrażenia „Podpalenia” rzuconego dzięki „Piromanii” kumulują się z obrażeniami zdolności, która wywołała „Piromanię”, dzięki czemu nie przechodzą powtórnie przez Pancerz czy Odporność na Magię. Awanse (4): zwiększa obrażenia zdolności „Podpalenie” do 2d4+1+1/20 INT (zamiast 1d4+1+1/20 INT). Awanse (8): zwiększa obrażenia zdolności „Podpalenie” do 2d4+1+1/15 INT (zamiast 2d4+1+1/20 INT).",
      requirements: ["zdolność „Podpalenie”"],
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    ogniste_pociski: {
      id: "school:ksiega_ognia:ogniste_pociski",
      name: "Ogniste pociski",
      description: `(jeśli wykupiono „Tajemne pociski (aktywna)” koszt wykupienia zdolności jest obniżony o 1 PU) Mag wystrzeliwuje w cel pięć magicznych pocisków Jeśli przynajmniej 3 pociski sięgnęły celu (rzut na obrażenia został wykonany), przywraca 3 punkty Energii.

Typ: pocisk, grad (5)
Obrażenia: 1d6+1/20 INT
Czas rzucania: 1 tura
Koszt: 3 Energii
Zasięg: 10+1/20 INT
Szansa: UM + 5`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    przyzwanie_feniksa: {
      id: "school:ksiega_ognia:przyzwanie_feniksa",
      name: "Przyzwanie Feniksa",
      description: `Posyłasz w niebo Ognistego Feniksa. W momencie przywołania wykona on lot od Ciebie na wskazaną pozycję w zasięgu, obejmując wszystkie cele w linii (szerokość 2 j.) zdolnością „Podpalenie” (typ: pocisk). Obrażenia zadawane przez „Ognisty Pocisk” Feniksa liczą się jako zdolności Maga, więc czerpią wszystkie benefity z jego zdolności pasywnych.

Typ: przywołanie, pocisk
Czas rzucania: 1 tura
Czas przywołania: 6 tur
Koszt: 7 Energii + 1 Punkt Przygotowania
Zasięg: 10
Szansa: UM`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    plomien_feniksa: {
      id: "school:ksiega_ognia:plomien_feniksa",
      name: "Płomień Feniksa",
      description: `Mag otacza się płaszczem płomieni. Otrzymuje bonus +2 do Odporności na Magię. Na początku dwóch kolejnych tur tracisz po 1 punkt Odporności na Magię i możesz wystrzelić w cel w zasięgu pocisk ognia (jako akcja darmowa), który zada obrażenia przy trafieniu celu. Jeśli pocisk ten trafi cel (wykonano rzut na obrażenia), wybucha i może trafić swoimi odłamkami w 2 inne cele w zasięgu do 3 j. od pierwotnego celu zdolności (odłamki zadają obrażenia prawdziwe). Zdolności tej można użyć jedynie raz na 3 tury. Jeśli w tej lub poprzedniej turze wyprowadziłeś trafienie krytyczne lub rzuciłeś na sukces zdolności w zakresie trafienia krytycznego (niezależnie czy wykonano rzut na obrażenia), możesz użyć tej zdolności obok innej zdolności w turze (niezależnie od ograniczeń akcji na turę).

Typ: wzmocnienie, pocisk, natychmiastowe
Czas rzucania: 0,5 tury
Koszt: 5 Energii
Szansa (główna zdolność): pewne
Obrażenia (pierwotny pocisk): 1d8+1/10 INT [Ogień]
Obrażenia (odłamek): 1d4+1 [Ogień, prawdziwe]
Zasięg (pocisk): 10+1/20 PER
Szansa (pocisk): UM+ 5`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
