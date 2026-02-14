export interface RaceAbilityBookEntry {
  name: string;
  description: string;
  isPassive: boolean;
  puCost: null;
  krag: null;
  school: null;
}

export interface RaceOriginAbilityBook {
  originName: string;
  abilities: readonly RaceAbilityBookEntry[];
}

export interface RaceAbilityBook {
  raceName: string;
  baseAbilities: readonly RaceAbilityBookEntry[];
  origins: readonly RaceOriginAbilityBook[];
}

export const RACE_ABILITY_BOOK = {
  Ludzie: {
    raceName: "Ludzie",
    baseAbilities: [
      {
        name: "Determinacja",
        description:
          "jeżeli postać nie zda testu, otrzymuje ładunek „Determinacji” [maksymalnie 7 ładunków]. Postać może zużyć (jako darmową akcję) wszystkie zebrane przez siebie ładunki, gdy ma nie zdać wybranego testu, by obniżyć wyrzucony wynik o 2 x liczba ładunków. Obniżenie wartości rzutu nie może wywołać krytycznego sukcesu.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Wzajemna nienawiść",
        description:
          "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych przeciwko Orkom.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "KRÓLESTWO STORMWIND",
        abilities: [
          {
            name: "Za Przymierze! (aktywna)",
            description:
              "zwiększasz szansę na sukces kolejnej akcji swojej i sojuszników w ich najbliższej turze o 10 oraz wartość pierwszych zadanych przez nich i siebie obrażeń o 2. Można użyć raz na godzinę, jako akcji darmowej „Inne”.",
            isPassive: false,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "KRÓLESTWO KUL’TIRAS",
        abilities: [
          {
            name: "Walka w Sztormach",
            description:
              "na początku tury masz 25% szansy na zignorowanie wybranego efektu spowolnienia, spętania, wyciszenia i ogłuszenia jakim jesteś objęty.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "UPADŁE KRÓLESTWA",
        abilities: [
          {
            name: "Silni Duchem",
            description:
              "kiedy posiadasz przynajmniej 1/2 swojej Energii / Gniewu, zyskujesz 2 punkty Odporności na Magię.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Zemsta",
            description:
              "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych przeciwko Nieumarłym.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Krasnoludy: {
    raceName: "Krasnoludy",
    baseAbilities: [
      {
        name: "Pragnienie odkryć",
        description:
          "za każdy przedmiot magiczny, z którego w danej chwili korzysta Krasnolud, jego Duch (SPT) i Żywotność (STA) wzrastają o 1.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Mocarna Głowa",
        description:
          "przy wykonywaniu testów na wpływ alkoholu, rzucasz 2 razy i wybierasz wynik.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "KLAN DZIKIEGO MŁOTA",
        abilities: [
          {
            name: "Tatuaże Burzy",
            description:
              "kiedy posiadasz mniej niż 1/3 swojego maksymalnego Życia, twoja szansa na trafienie krytyczne rośnie o 4%, a zasięg ruchu o +1/+1/+2.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "KLAN CZARNORYTNYCH",
        abilities: [
          {
            name: "Ognista Krew",
            description:
              "zyskujesz możliwość oczyszczenia jednego z negatywnych efektów magicznych, którym jesteś objęty. Jeśli Ci się to uda, regenerujesz 3 punkty Życia. Jest to pewna akcja darmowa „Inne” o koszcie 3 punktów Energii / Gniewu. Można użyć raz na turę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "KLAN MIEDZIOBRODYCH",
        abilities: [
          {
            name: "Forma z kamienia (aktywna)",
            description:
              "zwiększa Pancerz krasnoluda o 5. Działa do początku następnej tury krasnoluda. Aktywacja „Formy z kamienia” usuwa z krasnoluda 1 negatywny (wybrany) efekt. Można użyć raz na godzinę, jako darmowej akcji „Inne”.",
            isPassive: false,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Gnomy: {
    raceName: "Gnomy",
    baseAbilities: [
      {
        name: "Mistrzowie Ucieczki",
        description:
          "Gnom może zużyć 2 punkty Energii / Gniewu i 1 Kondycji, by w tej turze nie wywoływać ataków okazji.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Inżynieria Gnomów",
        description:
          "zyskujesz dostęp do Księgi Technologii. Otrzymujesz za darmo zdolność „Majster” oraz 3 PU do wydania na projekty z tejże Księgi.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "GNOMY GNOMEREGANU",
        abilities: [
          {
            name: "Błyskotliwość",
            description:
              "zwiększa Współczynnik Doświadczenia o 10%. Gnom rozpoczyna z dodatkowym Punktem Umiejętności.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Spełniony Geniusz",
            description:
              "po osiągnięciu poziomu 20-tego, Gnom otrzymuje 1 dodatkowy PU, a jego Inteligencja (INT) i Charyzma (CHA) rosną o 2.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "GNOMY MECHAGONU",
        abilities: [
          {
            name: "Analiza Bitewna",
            description:
              "jako darmową akcję możesz rozpocząć skanowanie wybranego celu. Możesz skanować na raz tylko jeden cel. Przez cały ten czas musisz widzieć cel. Po upływie 5 tur [30 sekund] szansa na sukces wszystkich akcji ofensywnych wymierzonych w ten cel wzrasta o 5, a zadawane mu obrażenia rosną o 1. Możesz wtedy zacząć skanować kolejny cel. Analiza celu utrzymuje się 10 minut. Możesz mieć zeskanowane na raz do 3 istot. Jeśli zeskanowany cel wejdzie w Ukrycie, nadal możesz go atakować, jednak z karą -20 na sukces. Dodatkowo, wszelkie testy na „Spostrzegawczość” lub „Przeszukiwanie” wobec zeskanowanego celu mają szanse na sukcez zwiększoną o 15.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  "Królestwo Gilneas": {
    raceName: "Królestwo Gilneas",
    baseAbilities: [],
    origins: [
      {
        originName: "LUDZIE Z GILNEAS",
        abilities: [
          {
            name: "Determinacja",
            description:
              "jeżeli postać nie zda testu, otrzymuje ładunek „Determinacji” [maksymalnie 7 ładunków]. Postać może zużyć (jako darmową akcję) wszystkie zebrane przez siebie ładunki, gdy ma nie zdać wybranego testu, by obniżyć wyrzucony wynik o 2 x liczba ładunków. Obniżenie wartości rzutu nie może wywołać krytycznego sukcesu.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Widmo Wilka",
            description:
              "na początku tury, Bohater ma 25 szansy na oczyszczenie 1 negatywnego (wybranego) efektu magicznego, którym jest objęty.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Niestygnący gniew",
            description:
              "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko Nieumarłym.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "WORGENI",
        abilities: [
          {
            name: "Forma Wilka",
            description:
              "przeklęty człowiek może zmieniać swoją formę w Worgena. W tej postaci zasięg jego Szarży i Biegu jest zwiększony o 1, a jego szansa na trafienie krytyczne rośnie o 3%. Jeśli jego ręce są wolne, mogą liczyć się jako naturalne bronie jednoręczne (zwarcie), które zadają 1d6+1/20 AGY obrażeń przy trafieniu. Transformacja jest darmową, pewną akcją. Powrót do formy Człowieka zajmuje 0,5 tury i jest pewną akcją typu „Inne”.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Klątwa Wilka",
            description:
              "tej istoty nie można wskrzesić jako nieumarłego. Zwiększa szansę na sukces akcji ofensywnych przeciwko Nieumarłym o 5.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Draenei: {
    raceName: "Draenei",
    baseAbilities: [
      {
        name: "Męczeński Żywot",
        description:
          "otrzymanie obrażeń (z rąk wroga) generuje Ci 1 punkt Energii (lub Gniewu). Może zadziałać maksymalnie 2 razy na turę.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "ARMIA ŚWIATŁOŚCI",
        abilities: [
          {
            name: "Gniew Naaru (aktywna)",
            description:
              "zadajesz celowi 1d6+2 punktów natychmiastowych obrażeń przebijających. Można użyć trzy razy na dzień – darmowa, pewna akcja „Inne”. Można użyć maksymalnie raz na dwie tury.",
            isPassive: false,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "ZŁAMANI",
        abilities: [
          {
            name: "Ścieżka przez Cienie (aktywna)",
            description:
              "Złamany ma możliwość wejścia w magiczne Ukrycie. Szansa na sukces równa „Ukrycie”+20, czas rzucania: darmowe, koszt: 2 Energii. Ukrycie utrzymuje się 10 minut. Można użyć trzy razy dziennie, nie częściej niż raz na godzinę.",
            isPassive: false,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "BONUSY DODATKOWE",
        abilities: [
          {
            name: "Dar Naaru (aktywna)",
            description:
              "przywraca celowi 1d6+2 Życia. Można użyć trzy razy na dzień, jako darmowej, pewnej akcji „Inne”. Można użyć raz na dwie tury.",
            isPassive: false,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  "Nocne Elfy": {
    raceName: "Nocne Elfy",
    baseAbilities: [],
    origins: [
      {
        originName: "KALDOREI",
        abilities: [
          {
            name: "Nocni łowcy",
            description:
              "zwiększa szansę na trafienie krytyczne Nocnego Elfa o 2% (4% podczas starć odbywających się po zachodzie Słońca).",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Nocne Istoty",
            description:
              "po zachodzie Słońca, szansa na sukces akcji „Unik”, „Parada” i „Ukrycie” rośnie o 5.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Dzieci Gwiazd",
            description:
              "co piąty poziom otrzymujesz dodatkowo 2 Ducha (SPT)[poziomy: 5, 10, 15, 20, 25].",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Pamięć Wojny Starożytnych",
            description:
              "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko Demonom.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "WYSOKO URODZENI",
        abilities: [
          {
            name: "Sztuczki",
            description:
              "otrzymujesz dostęp do Księgi Magii Uniwersalnej Maga i otrzymujesz 3 PU do wydania na zdolności z tejże księgi. Jeśli posiadałeś już do niej dostęp, zamiast tego zyskujesz 2 PU do wydania na zdolności z tejże księgi. Otrzymujesz dodatkowe 1 PU na poziomie 5, 10, 15, 20 i 25.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Magia w Żyłach",
            description:
              "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz [z roli], zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  "Wysokie Elfy": {
    raceName: "Wysokie Elfy",
    baseAbilities: [],
    origins: [
      {
        originName: "Origin 1",
        abilities: [
          {
            name: "Pakt Upadku",
            description:
              "Krwawy elf kradnie celowi część siły życiowej. Zadaje celowi 1d6+2 prawdziwych obrażeń i przywraca sobie Energię o tej samej wartości. Można użyć raz na godzinę. Jest to darmowa akcja pewna „Inne” o zasięgu 10 j.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Magiczne Zmysły",
            description:
              "co piąty poziom otrzymujesz dodatkowo 2 Percepcji (PER)[poziomy: 5, 10, 15, 20, 25].",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Magia w Żyłach",
            description:
              "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz [z roli], zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "Origin 2",
        abilities: [
          {
            name: "Światło Studni",
            description:
              "przywracasz sobie i wybranemu celowi 1d4+1 Życia. Regenerujesz tyle samo Energii. Można użyć raz na godzinę. Jest to darmowa akcja pewna „Inne” o zasięgu 10 jednostek.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "BONUSY DODATKOWE",
        abilities: [
          {
            name: "Tajemna Czystość",
            description:
              "trafienie krytyczne lub rzucenie zdolności w zakresie trafienia krytycznego regeneruje 1 punkt Energii. Może przywrócić maksymalnie 1 punkt Energii na turę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Orkowie: {
    raceName: "Orkowie",
    baseAbilities: [],
    origins: [
      {
        originName: "ORKOWIE MAG’HAR",
        abilities: [
          {
            name: "Ochrona Przodków",
            description:
              "prosisz przodków o pomoc. Generujesz 1d6+2 punktów Energii / Gniewu i zwiększasz swoją Odporność na Magię o 5 do początku swojej kolejnej tury. Można użyć raz na godzinę. Jest to darmowa akcja pewna „Inne”.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Szał bitewny",
            description:
              "otrzymanie obrażeń zwiększa szansę na trafienie krytyczne do najbliższego końca twojej tury o 5% (może się kumulować do 2 ładunków).",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "ORKOWIE HORDY",
        abilities: [
          {
            name: "Lok’tar Ogar!",
            description:
              "zwiększasz szansę na sukces kolejnej akcji swojej i sojuszników o 10. Do końca swoich kolejnych tur otrzymujecie odporność na efekty kontroli tłumu. Jest to darmowa, pewna akcja „Inne”. Można użyć raz na godzinę. Można użyć jako reakcji.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "BONUSY DODATKOWE",
        abilities: [
          {
            name: "Buzująca Krew",
            description:
              "kiedy otrzymujesz obrażenia, generujesz 1 punkt Energii / Gniewu. Może zadziałać maksymalnie raz na turę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Taureni: {
    raceName: "Taureni",
    baseAbilities: [
      {
        name: "Długa Wędrówka",
        description:
          "co piąty poziom otrzymujesz 2 Żywotności (STA)[poziomy: 5, 10, 15, 20, 25].",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "TAURENI WYSOKOGÓRSCY",
        abilities: [
          {
            name: "Dar Cenariusa",
            description:
              "zwiększa bonus do szansy na sukces „Szarży” do 15 [zamiast 10]. Zwiększa obrażenia akcji „Szarża” o 1/20 STA.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Duch Echo’re",
            description:
              "możesz wydać 2 punkty Energii, by zwiększyć zasięg ruchów do końca tury o +1/+2/+3 i otrzymać dodatkowo Osłonę o wartości 3 punkty Życia do końca kolejnej tury. Jest to akcja darmowa, którą można użyć raz na cztery tury „Inne”.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "KLAN KRWAWEGO KOPYTA",
        abilities: [
          {
            name: "Krzepa",
            description:
              "obrażenia krytyczne zadawane przez postać zostają zwiększone o 1+1/20 STR [nie mnożące się]. Zdolności leczące w zakresie wartości krytycznych przywracają dodatkowo 1+1/20 SPT Życia swojemu celowi.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "BONUSY DODATKOWE",
        abilities: [
          {
            name: "Rozgrzanie",
            description:
              "jeśli w przeciągu tury wydałeś przynajmniej 3 punkty Energii / Gniewu, zyskujesz 1 Odporności na Magię do początku kolejnej tury i regenerujesz 1 punkt Życia. Może wystąpić raz na turę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Ogry: {
    raceName: "Ogry",
    baseAbilities: [
      {
        name: "Maczuga od kołyski",
        description:
          "rozpoczyna z umiejętnością zaawansowaną „Mistrzostwo Broni Białej (1)”. Jeśli już posiadasz [z roli], zamiast tego „MBB (2)”. Jeśli również posiadasz, zyskujesz umiejętność „MBB (3)”.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "OGRZY MAGOWIE",
        abilities: [
          {
            name: "Głowa do Magii",
            description:
              "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz [z roli], zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "MOK’NATHAL",
        abilities: [
          {
            name: "Szał bitewny",
            description:
              "otrzymanie obrażeń zwiększa szansę na trafienie krytyczne do końca twojej najbliższej tury o 5% (może się kumulować do 3 ładunków).",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "OGRY WOJOWNICY",
        abilities: [
          {
            name: "Chodzące Mięśnie",
            description:
              "co piąty poziom otrzymujesz 2 punkty Siły (STR)[poziomy: 5, 10, 15, 20, 25].",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Potężne Grzmotnięcie",
            description:
              "raz na 4 tury masz możliwość wzmocnić swój kolejny atak podstawowy w tej turze. Jeśli trafi cel, zada mu dodatkowo 1d4 obrażeń i odrzuci cel o 1d4 j. do tyłu [o ile jest duży lub mniejszy]. Jest to darmowa, pewna akcja „Inne” .",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  "Plemiona Trolli": {
    raceName: "Plemiona Trolli",
    baseAbilities: [
      {
        name: "Trollowa regeneracja",
        description:
          "jeśli troll jest ranny, a nie otrzymał obrażeń w ciągu tej i ostatniej tury, na końcu tury przywraca sobie 1d4-1 punkty Życia (1d2-1 jeśli troll jest nieprzytomny).",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "TROLLE DRAKKARI",
        abilities: [
          {
            name: "Upór Północy",
            description:
              "kiedy obecna wartość Życia Trolla spadnie do 1/3 wartości maksymalnej, jego generacja Energii / Gniewu na początku tury wzrasta o 1.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "TROLLE AMANI",
        abilities: [
          {
            name: "Pomścić Zul’Jina! (aktywna)",
            description:
              "Ty i sojusznicy w promieniu 10 j. możecie wykonać w obecnej / najbliższej turze 1 akcję „Ruch” jako akcję darmową. Dodatkowo po wykonaniu tego ruchu, szansa na sukces kolejnej reakcji rośnie o 10. Można użyć raz na godzinę.",
            isPassive: false,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "TROLLE GURUBASHI",
        abilities: [
          {
            name: "Berserker",
            description:
              "kiedy obecna wartość życia Trolla jest poniżej 1/3 wartości maksymalnej, może otrzymać on dodatkowo 0,5 tury w obecnej turze. Efekt może być aktywowany nie częściej niż 1 raz na godzinę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "TROLLE FARRAKI",
        abilities: [
          {
            name: "Bogowie Piasków",
            description:
              "wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo:",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Gobliny: {
    raceName: "Gobliny",
    baseAbilities: [],
    origins: [],
  },
  "Plemię Mrocznej Włóczni": {
    raceName: "Plemię Mrocznej Włóczni",
    baseAbilities: [
      {
        name: "Trollowa regeneracja",
        description:
          "jeśli troll jest ranny, a nie otrzymał obrażeń w ciągu tej i ostatniej tury, na końcu tury przywraca sobie 1d4-1 punkty Życia (1d2-1 jeśli troll jest nieprzytomny).",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Patroni Łowców Cieni",
        description:
          "wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo:",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Czas to pieniądz",
        description:
          "zwiększa Szybkość o 4. W pierwszej turze walki, zyskujesz dodatkowo 0,5 tury, a zadawane obrażenia rosną o 1. Nie zyskujesz tego bonusu w turze zaskoczenia. Efekt może aktywować się raz na godzinę.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Niewyparzona Gęba",
        description:
          "co piąty poziom otrzymujesz 2 punkty Charyzmy (CHA) [poziomy: 5, 10, 15, 20, 25].",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Inżynieria Goblinów",
        description:
          "zyskujesz dostęp do Księgi Technologii. Otrzymujesz za darmo zdolność „Majster” oraz 3 PU do wydania na projekty z tejże Księgi.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  },
  Nieumarli: {
    raceName: "Nieumarli",
    baseAbilities: [
      {
        name: "Wola Nieumarłego",
        description:
          "kiedy Nieumarły używa Punktu Przeznaczenia, przywraca sobie (1+1/5 poziomu) d4 brakujących punktów Życia. Jeśli postać wykonuje przerzut wyniku testu na „Koncentrację” i nie zda, wynik liczy się jako jeden stopień sukcesu.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Przegniły Umysł",
        description:
          "podnosi wartość Progu Obłędu o 25. PORZUCENI: UMARŁE ELFY Kiedy Król Lisz zaatakował Quel’Thalas, wiele Wysokich Elfów straciło życie. Obecnie, razem z nieumarłymi ludźmi z Lordaeronu, stanowią „Porzuconych”.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "Origin 1",
        abilities: [
          {
            name: "Krzyk Banshee",
            description:
              "wydajesz przeraźliwy krzyk. Wszyscy wrogowie w promieniu 10 j. otrzymają 1d4 prawdziwych obrażeń, a ich szansa na sukces kolejnej akcji spadnie o 15. Można wykonać raz na godzinę, jako darmową, pewną akcję [typ: Inne].",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "SAN’LAYN",
        abilities: [
          {
            name: "Determinacja",
            description:
              "jeżeli postać nie zda testu, otrzymuje ładunek „Determinacji” [maksymalnie 7 ładunków]. Postać może zużyć (jako darmową akcję) wszystkie zebrane przez siebie ładunki, gdy ma nie zdać wybranego testu, by obniżyć wyrzucony wynik o 2 x liczba ładunków. Obniżenie wartości rzutu nie może wywołać krytycznego sukcesu.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "BONUSY DODATKOWE",
        abilities: [
          {
            name: "Nieczysta Regeneracja",
            description:
              "kiedy wartość Życia istoty spadnie poniżej 1/3 maksymalnej wartości, na początku czterech kolejnych tur przywróci sobie 1d4 punktów Życia. Może się aktywować raz na godzinę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Pandareni: {
    raceName: "Pandareni",
    baseAbilities: [],
    origins: [],
  },
  Tuskarrowie: {
    raceName: "Tuskarrowie",
    baseAbilities: [
      {
        name: "Przetrwanie w Chłodzie",
        description:
          "co piąty poziom otrzymuje 2 żywotności (STA) [poziomy: 5, 10, 15, 20, 25].",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Łowy w Śnieżycy",
        description:
          "jeśli wróg znajduje się w odległości do 4 j., szansa na trafienie strzałem podstawowym lub rzucenie w niego zaklęcia (poza obszarowymi) zwiększa się o 5, jak również ich obrażenia rosną o 1.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Znamienici Wielorybnicy",
        description:
          "pierwszy atak podstawowy w turze zadaje obrażenia zwiększone o 2, jeśli jest wymierzony w cel duży lub większy.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dusza podróżnika",
        description:
          "za każde 2 jednostki maksymalnego obciążenia zwiększa Ducha (SPT) o 1.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Wielki apetyt",
        description:
          "jeśli nie jesteś głodny, w pierwszych 4 turach walki [w których twoja energia nie jest równa wartości maksymalnej] regeneracja Energii zwiększa się o 1. Pandaren musi spożywać 1,5x standardowych dziennych porcji prowiantu dziennie.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  },
  Tortollanie: {
    raceName: "Tortollanie",
    baseAbilities: [],
    origins: [],
  },
  Sethrakowie: {
    raceName: "Sethrakowie",
    baseAbilities: [
      {
        name: "Pancerna Skorupa",
        description:
          "otrzymanie obrażeń (z rąk wroga) daje ładunek „Utwardzenia”. Po zebraniu 6 ładunków, możesz je zużyć, by zwiększyć swój Pancerz o 1 do początku swojej następnej tury. Ładunki resetują się po 10-minutowym okresie bez walki.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Mistrzowie zwojów",
        description:
          "Tortollanin zyskuje dostęp do unikatowej Księgi Inskrypcji. Może wybrać za darmo 2 zwoje 1 Kręgu.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Żółw dotarł do wody!",
        description:
          "Tortollanie mogą oddychać pod wodą. Czują się w niej jak w domu. Otrzymują umiejętność „Pływanie (2)”",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dzieci Loa Błyskawic",
        description:
          "jeśli w przeciągu tury zużyłeś 3 punkty Energii / Gniewu lub więcej, zyskujesz na jej koniec 1 ładunek „Napięcia”. Kiedy zbierzesz 3 ładunki, możesz je zużyć, by wywołać u istot na obszarze (4) test na Ogłuszenie (0). Jest to akcja darmowa „Inne” o zasięgu rzucania równym 4+1/15 SPT+1/20 STA. Ładunki nie są przenoszone między walkami.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Toksyna",
        description:
          "trafienia krytyczne zatruwają wroga. Będzie on otrzymywał na początku swojej tury 1 punkt prawdziwych obrażeń przez okres 4 tur. Kolejne trafienia krytyczne odświeżają ten efekt.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  },
  "Trolle Zandalari": {
    raceName: "Trolle Zandalari",
    baseAbilities: [
      {
        name: "Trollowa regeneracja",
        description:
          "jeśli troll jest ranny, a nie otrzymał obrażeń w ciągu tej i ostatniej tury, na końcu tury przywraca sobie 1d4-1 punktów Życia (1d2-1 jeśli troll jest nieprzytomny).",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Kraina Bogów",
        description:
          "otrzymujesz „Mistycyzm (1)”. Wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo:",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  },
  Arakkoa: {
    raceName: "Arakkoa",
    baseAbilities: [
      {
        name: "Szybka nauka",
        description:
          "przy awansie na poziomy: 2, 4, 6 i 8 otrzymujesz dodatkowy Punkt Umiejętności.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Poliglota",
        description:
          "kiedy jesteś świadkiem rozmowy w języku, którego nie znasz, możesz wykonać rzut na INT+20. Jeśli go zdasz, rozumiesz ogólny przekaz konwersacji.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "WYSOCY ARAKKOA",
        abilities: [
          {
            name: "Dzieci Niebios",
            description:
              "Arakkoa ma zdolność lotu. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji [m.in. bitewnych].",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "PRZEKLĘTY ARAKKOA",
        abilities: [
          {
            name: "Życie w cieniach",
            description:
              "Arakkoa rozpoczynają grę z umiejętnością „Ukrycie (2)”. Po wyjściu z Ukrycia, Arakkoa zyskuje 1 dodatkową akcję reakcji do początku swojej kolejnej tury.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Aqir: {
    raceName: "Aqir",
    baseAbilities: [
      {
        name: "Wysłannik Przedwiecznych Bogów",
        description:
          "zwiększa Odporność na Magię o 1. Jeśli masz przynajmniej 33 Szaleństwa, uzyskujesz dodatkowo 4 Szybkości.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dzieci Pustki",
        description: "podnosi wartość Progu Obłędu o 25.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "MANTYDZI",
        abilities: [
          {
            name: "Metamorfoza",
            description:
              "na poziomie 8-mym możesz wybrać jedną metamorfozę z tabeli. Możesz wybrać dodatkową metamorfozę na poziomach 16-tym i 24-tym.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "BONUSY DODATKOWE",
        abilities: [
          {
            name: "Pajęczyna Śmierci",
            description:
              "będąc w odległości 2 j., możesz owinąć cel w lepki kokon. Otrzymuje on 1d6+2 prawdziwych obrażeń i zostaje Spętany na 1 turę. Otrzymanie obrażeń przez cel przerwie Spętanie. Po skończeniu efektu Spętania, cel zostaje spowolniony (1,3). Można użyć raz na godzinę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Mogu: {
    raceName: "Mogu",
    baseAbilities: [],
    origins: [],
  },
  "Tol'vir": {
    raceName: "Tol'vir",
    baseAbilities: [
      {
        name: "Dziedzictwo Tytanów",
        description:
          "za każdy przedmiot magiczny, z którego w danej chwili korzysta Mogu, jego Duch (SPT) wzrasta o 1. Dodatkowo, otrzymuje bonus o wartości 1 Odporności na Magię, jeśli cały jego ekwipunek składa się z przedmiotów magicznych.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Potęga Króla Grzmotu",
        description:
          "za każdym razem, kiedy zadajesz wrogowi obrażenia [nie obrażenia w czasie], zyskujesz 1 ładunek „Grzmotu”. Po zebraniu 5 ładunków, możesz przywrócić sobie 1d4 Energii i sprawić, by kolejny trafiony atak podstawowy, strzał podstawowy lub pocisk użyty w tej turze zadały obrażenia zwiększone o 1/15 SPT. Ładunki resetują się każdego dnia.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Istota czteronożna",
        description:
          "istota wykorzystuje do przemieszczania się cztery kończyny dolne. Zyskuje efekty z suplementu istoty czworonożnej. Zasięgi skoków postaci wzrastają o 2.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Kraina Stwórców",
        description:
          "za każdy przedmiot magiczny, z którego w danej chwili korzysta Tol’vir, jego Duch (SPT) i Zręczność (AGY) wzrastają o 1.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Tytaniczni strażnicy",
        description:
          "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko istotom pustki.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Na cztery łapy",
        description:
          "powstanie z Powalenia jest akcją darmową. Obrażenia od upadku zmniejszają się o 1/10",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dary Wielkiego Ra",
        description:
          "przed zachodem słońca, szansa na sukces „Koncentracji” i „Odwagi” wzrasta o 5.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  },
  Murloki: {
    raceName: "Murloki",
    baseAbilities: [
      {
        name: "Śluz",
        description:
          "kiedy Murlok otrzymuje obrażenia [nie w czasie], istoty wokół niego zostają spowolnione [1,1]. Efekt ten nie kumuluje się.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Jak ryba w wodzie",
        description:
          "Murlok rozpoczyna grę z umiejętnością podstawową „Pływanie (3)”. Zwiększa zasięg ruchu w wodzie o +1/+1/+3. Murlok może swobodnie oddychać pod wodą, tak samo jak na lądzie.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Długim marszem Życie jest",
        description:
          "Murlok rozpoczyna grę, jako młody osobnik. Co poziom, wzrost Murloka rośnie dodatkowo o 0,09 metra. Z biegiem czasu dorasta i zdobywa dodatkowe umiejętności:",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  },
  Nagi: {
    raceName: "Nagi",
    baseAbilities: [],
    origins: [
      {
        originName: "Origin 1",
        abilities: [
          {
            name: "Wężowe ciało",
            description:
              "istota nie posiada nóg. Zyskuje efekty z suplementu istoty pełzającej.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Magia w Żyłach",
            description:
              "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz [z roli], zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Blask Azshary",
            description:
              "Charyzma postaci rośnie o 1+1/10 INT. Raz na minutę możesz przywrócić celowi w zasięgu do 5+1/10 INT j. Energię o wartości 1d4+1/20 CHA (akcja pewna typu „Inne” o czasie rzucania 0,5 tury).",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Czarodzieła",
            description:
              "istota otrzymuje dostęp do Czarodzieła. Na początku walki wybierz jedno z nich, a aktywuje się w jej trakcie.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Postrach Wód",
            description:
              "Naga rozpoczyna grę z umiejętnością podstawową „Pływanie (4)”. Zwiększa zasięg ruchu w wodzie o +0/+1/+2. Postać może swobodnie oddychać pod wodą, tak samo jak na lądzie.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "SYRENA",
        abilities: [
          {
            name: "Wężowe ciało",
            description:
              "istota nie posiada nóg. Zyskuje efekty z suplementu istoty pełzającej.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Siła Nazjatar",
            description:
              "wraz z biegiem lat Myrmidoni stają się potężniejsi. Na poziomach 5, 10, 15, 20 i 25 zyskują +1 STR i +1 STA, jak również rosną o 0,25 m długości. Na poziomie 10-tym wybierz jeden z poniższych efektów: o Czempion – zapewnia +2% szansy na trafienie krytyczne, kiedy postać posługuje się bronią dwuręczną do walki w zwarciu. Trafienie krytyczne zapewnia 1 bonusu do obrażeń kolejnemu atakowi podstawowemu; o Zwiadowca – zapewnia 2 PU na umiejętności podstawowe. Każdy poziom „Sztuki Przetrwania” zapewnia +1 BS, i +1 PER; o Naga Anomalia – postać zyskuje 1 wybraną Mutację, jak również +2 do wybranej Cechy. Na poziomie 20-tym istota staje się duża.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Jinyu: {
    raceName: "Jinyu",
    baseAbilities: [],
    origins: [
      {
        originName: "Origin 1",
        abilities: [
          {
            name: "Magia Źródeł",
            description:
              "po skutecznym wykonaniu zdolności w turze, na jej koniec możesz jednokrotnie przywrócić 1 punkt Życia sobie, lub wybranemu sojusznikowi w zasięgu 5 j.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Strumień Świadomości",
            description:
              "Jinyu może zapytać duchy wody o odpowiedź na jasno określone przez siebie pytanie. Pytanie nie powinno tyczyć się wyników określonych akcji, a informacji statycznych [lokacja, tożsamość itp.]. Odpowiedź najczęściej pojawi się w formie wizji, nie zawsze łatwej do interpretacji. Nie musi ona zawierać dokładnej odpowiedzi na zadane pytanie. Przeprowadzenie rytuału zajmuje 30 minut i musi odbywać się pod wodą. Możesz przeprowadzić 1 rytuał dziennie.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Harmonia Wód",
            description:
              "otrzymuje „Koncentracja (1)”. Po zdaniu testu na Koncentrację, generujesz 1d4-1 Energii / Gniewu i redukujesz Szaleństwo o 1.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Jak ryba w wodzie",
            description:
              "Jinyu rozpoczyna grę z umiejętnością podstawową „Pływanie (3)”. Zwiększa zasięg ruchu w wodzie o +1/+1/+3. Jinyu może swobodnie oddychać pod wodą, tak samo jak na lądzie.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "JINYU Z PEARLFIN",
        abilities: [
          {
            name: "Taniec ostrzy",
            description:
              "jeśli w swojej turze przemieściłeś się o co najmniej 4 j., oraz wykonałeś akcję ofensywną, zyskujesz 1 ładunek Zwinności. Możesz posiadać maksymalnie 5 ładunków. Na początku tury, możesz jako darmowa akcja wykorzystać 2 Zwinności by podnieść pierwsze zadawane obrażenia w obecnej turze o 1+1/10 poziomu lub zwiększyć zasięg ruchów o +1/+1/+2 w tej turze.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Walczący o przetrwanie",
            description:
              "Jeśli Życie Ankoana spadnie poniżej 1/3 maksymalnej wartości, otrzymuje dodatkową reakcję na turę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Nemezis z głębin",
            description:
              "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko Nagom.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Hozeni: {
    raceName: "Hozeni",
    baseAbilities: [],
    origins: [],
  },
  Furbolgi: {
    raceName: "Furbolgi",
    baseAbilities: [
      {
        name: "Życie na drzewach",
        description:
          "kiedy istota wspina się, jej prędkość jest jednakowa z prędkością ruchu. Kiedy wykonujesz test na „Akrobatykę”, wykonujesz 2 rzuty i wybierasz korzystniejszy,",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Małpia Ucieczka",
        description:
          "możesz wykonać specjalną akcję „Bieg” za 0,5 tury mniej. Jeśli wykorzystasz tą akcję, nie wywołasz ataków okazji, a wszystkie istoty na obszarze rozbłysku wokół punktu początkowego zostają spowolnione (2,1). Małpią Ucieczkę możesz wykonać jedynie jednokrotnie – potem, musisz zjeść 1 porcję dziennego prowiantu, by efektu można było użyć ponownie.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Gibka Małpa",
        description:
          "rozpoczyna z umiejętnością „Unik (1)”. Zwiększa szansę na sukces „Uniku” o 3.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dar Ursola",
        description:
          "zyskujesz 2 PU do wydania na zdolności 1-wszego Kręgu z jednej z poniższych Ksiąg: „Ziemi” Szamana, „Odnowienia” Druida lub „Cienia” Kapłana. Na poziomie 10-tym, możesz otrzymać jedną zdolność aktywną 2-giego Kręgu z tej samej Księgi. Jeśli nie masz dostępu do zasobów Energii, twoja Energia równa jest 6+1/5 poziomu.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dar Ursoca",
        description:
          "jeśli w ciągu tury zużyłeś przynajmniej 3 Energii / Gniewu, zyskujesz na jej koniec 1 Odporności na Magię do końca swojej następnej tury. Raz na dzień, może wyzwolić z siebie okrzyk, który zwiększy Pancerz wszystkich twoich sojuszników [nie twój] o +1 do początku twojej kolejnej tury.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  },
  "Smoczy Służebnicy": {
    raceName: "Smoczy Służebnicy",
    baseAbilities: [
      {
        name: "Moc Aspektów",
        description:
          "wybierz Smocze Stado z tabeli, a otrzymasz jego błogosławieństwo postaci. Otrzymujesz tożsame błogosławieństwa na poziomach 8-mym, 15-tym i 23-cim.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dziedzictwo Porządku",
        description:
          "zwiększa szansę na sukces Koncentracji o 5. Kiedy postać ma otrzymać Szaleństwo pierwszy raz w ciągu dnia, redukuje jego ilość o 1d4.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "DRAKONIDZI",
        abilities: [
          {
            name: "Smocze Łuski",
            description:
              "istota otrzymuje 15/+5 szansy na „blok”. Istota posiada 15 szansy na „blok” nawet kiedy jest ogłuszona i nieprzytomna. Po udanym „bloku” kolejne obrażenia zadane przez istotę (ma być wykonany rzut) wzrastają o 2 (1 jeśli „grad” lub „obszarowe”).",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "DRACTHYR",
        abilities: [
          {
            name: "Smocze Skrzydła",
            description:
              "istota ma zdolność lotu. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji [m.in. bitewnych]. Istota nie może zatrzymać się w powietrzu.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "SMOCZE POMIOTY",
        abilities: [
          {
            name: "Drakoniczna Wiedza",
            description:
              "kiedy postać ma wykonać test, może wybrać by wykonać rzut 2 razy i wybrać wynik. Efekt może nastąpić 3 razy dziennie.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Istota czteronożna",
            description:
              "istota wykorzystuje do przemieszczania się czterech kończyn dolnych. Zyskuje efekty z suplementu istoty czworonożnej.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Vrykule: {
    raceName: "Vrykule",
    baseAbilities: [
      {
        name: "Heroiczna Saga",
        description:
          "użycie akcji „Trybu Heroicznego” zwiększa współczynnik doświadczenia postaci do początku następnej sesji o 25% (efekt nie kumuluje się). Na początku każdej sesji postać ma szansę zregenerować jeden ze zniszczonych Punktów Przeznaczenia równą 10+1/2 poziomu %.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "KLANY BURZOWYCH SZCZYTÓW",
        abilities: [
          {
            name: "Gniew Thorima",
            description:
              "pierwsza instancja obrażeń zadana danemu wrogowi w ciągu godziny zostaje zwiększona o 1d4+1 punktów obrażeń [Błyskawica].",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "NADMORSKIE KLANY",
        abilities: [
          {
            name: "Atak Łupieżcy",
            description:
              "postać posiada dodatkowy zasób „Łupienie”(maksymalnie 20 ładunków). Postać zaczyna walkę z ilością ładunków równą ilości widzianych przez siebie wrogów w zasięgu do 25 j. Jeśli w ciągu tury postać wykonała rzut na obrażenia, zyskuje na jej koniec dodatkowy 1 ładunek. Za koszt 5 ładunków, postać może wzmocnić jedną ze swoich akcji ofensywnych (nie obszarowe, nie grad), by zwiększyć jej obrażenia o 1d4. Po ukończonej walce, szansa na sukces „Przeszukiwania” w zamiarze ograbienia celu tego ataku rośnie o 10, a ilość znalezionych monet lub podobnych dóbr niemagicznych może być większa nawet o 20%.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "BONUSY DODATKOWE",
        abilities: [
          {
            name: "Wola Nieumarłego",
            description:
              "kiedy Nieumarły używa Punktu Przeznaczenia, przywraca sobie (1+1/5 poziomu) d4 brakujących punktów Życia. Jeśli postać wykonuje przerzut wyniku testu na „Koncentrację” i nie zda, wynik liczy się jako jeden stopień sukcesu.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Przegniły Umysł",
            description: "podnosi wartość Progu Obłędu o 25.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  },
  Centaury: {
    raceName: "Centaury",
    baseAbilities: [],
    origins: [],
  },
  Kolcobestie: {
    raceName: "Kolcobestie",
    baseAbilities: [
      {
        name: "Atak kopytami",
        description:
          "Centaur może poświęcić 0,5 tury by wyprowadzić specjalną akcję typu „Atak” przy pomocy swoich kopyt [może zadawać obrażenia krytyczne]. Zadaje on obrażenia o wartości 1d4+1/20 STA i szansie na sukces równej WS+MBB+10. Atak ten możesz wykonać jako akcję darmową, po zakończeniu ruchu przy pomocy „Szarży” lub „Biegu”.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Istota czteronożna",
        description:
          "istota wykorzystuje do przemieszczania się czterech kończyn dolnych. Zyskuje efekty z suplementu istoty czworonożnej. Prędkość podróży Centaura [niebitewna] wynosić może do 12+1/20 STA + 1/20 AGY km/h.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Końska Prędkość",
        description: "zwiększa zasięg ruchów o +1/+1/+3.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Walka zaczepna",
        description:
          "istota otrzymuje zdolność „Heroiczny rzut” z księgi Oręża Wojownika. Pierwszy wykonany w ciągu godziny „Heroiczny rzut” nie pobiera kosztu w Punkcie Przygotowania.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Stepowy Łupieżca",
        description:
          "otrzymuje „Przeszukiwanie (1)”. Raz na dzień możesz przerzucić wartość rzutu na tą umiejętność bez użycia Punktu Przeznaczenia.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Przetrwanie na Pustkowiach",
        description:
          "gdy Kolcobestia otrzymuje umiejętność podstawową z rasy lub klasy, może wybrać by zamiast tego zrefundować jej koszt PU. PU z tych umiejętności mogą zostać wykorzystane do zakupienia jedynie innych umiejętności podstawowych. Dodatkowo, rasa ta otrzymuje +2 PU przeznaczone do wydania na umiejętności.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dar Agamaggana",
        description:
          "zwiększa Odporność na Magię o 1. Kiedy istota ma poniżej 1/3 maksymalnego Życia, jej szansa na sukces akcji ofensywnych rośnie o 5.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Kolce",
        description:
          "Kolcobestia może poświęcić 0,5 tury, by wyprowadzić w cel zasięgu 6 j. specjalny strzał podstawowy jednym ze swoich kolców. Strzał zadaje przy trafieniu 1d6+1/20 STA obrażeń. Szansa na trafienie strzału to 60+poziom. Kiedy jesteś trafiony akcją ofensywną, którą możesz „Uniknąć” lub „Parować”, możesz zamiast tego zużyć reakcję, by wystrzelić w istotę atakującą [o ile jest w zasięgu] jeden z Kolców. Akcja wroga i wystrzelenie kolca dzieją się równolegle i w razie trafień efekty obu tych akcji wchodzą w życie.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  },
  Gnolle: {
    raceName: "Gnolle",
    baseAbilities: [],
    origins: [],
  },
  Koboldy: {
    raceName: "Koboldy",
    baseAbilities: [
      {
        name: "Drapieżność",
        description:
          "kiedy Gnoll zadaje obrażenia wrogowi [nie w czasie], zyskuje +3% szansy na trafienie krytyczne do końca kolejnej tury [nie kumuluje się]. Po zabiciu wroga, który składał się z ciała, możesz poświęcić 5 minut, by pozyskać z pozostałości określoną liczbę dziennych porcji jedzenia [cel mały: 1 porcja, średni: 2 porcje, duży: 4 porcje].",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Taktyka stadna",
        description:
          "jeśli w promieniu 4 j., jest co najmniej 2 innych sojuszników [nie istoty przywołane], Gnoll zyskuje 1 Pancerza, a szansa na sukces akcji „Unik” zwiększa się o 4.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Łupieżca",
        description:
          "Rozpoczyna z umiejętnością „Przeszukiwanie (1)”. Kiedy wykonujesz rzut na Przeszukiwanie w celu znalezienia cennych przedmiotów w cudzej własności, rzucasz 1 dodatkową kością i wybierasz korzystniejszy wynik.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Świecunia",
        description:
          "Kobold nie rozstaje się ze swoją Świecunią. Zawsze ma ją na swojej głowie. Kobold musi poświęcić przynajmniej 15 minut dzienne, na zaopatrzenie ją woskowiną ze swoich uszu. Jeśli Świecunia pali się, Kobold zyskuje 10 Odwagi. Na poziomie 1-wszym poznajesz 2 zdolności 1-wszego Kręgu z Księgi Ognia Maga, ale może z nich korzystać tylko, jeśli Świecunia się pali. Świecunia oświetla dodatkowo ciemności, stanowiąc punkt światła. Jeśli nie posiadasz zasobu Energii, wynosi ona 6+1/5 poziomu.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Lęk przed Ciemnością",
        description:
          "Świecunia Kobolda ma 10 punktów „stabilności”. Jeśli płonie, na początku każdej tury odzyskuje 1 punkt. Kiedy Kobold otrzymuje obrażenia [nie w czasie, nie własne], Świecunia traci 1 punkt. Utrata przytomności powoduje utratę 4 punktów. Kiedy Świecunia zgaśnie, potrzeba 1 tury by ją rozpalić. Rozpalona od nowa Świecunia ma 6 punktów stabilności. Kobold otrzymuje modyfikatory, zależne od „stabilności” Świecuni: stabilność od 7 do 10: + 5% szansy na sukces akcji ofensywnych.; stabilność o wartościach od 3 do 6: +1/+1/+2 Ruchu; stabilność od 0 do 2: -10 Odwagi, a na początku każdej tury Kobold musi zdać test na Odwagę – jeśli nie zda, ucieka w panice (efekt „Strach”).",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  },
  Eteryczni: {
    raceName: "Eteryczni",
    baseAbilities: [
      {
        name: "Ciało z Energii",
        description:
          "Eteryczni nie mają ciała; składają się z czystej magii i bandaży trzymających ich kształt w ryzach. Zyskują następujące cechy: o Początkowe Życie Eterycznego zmniejsza się o 10. Otrzymuje za to dodatkowe Życie o wartości 1/3 SPT. Jeśli nie posiadasz zasobu Energii (np. z powodu zdolności), co piąty poziom otrzymujesz +2 SPT [poziomy: 5, 10, 15, 20, 25]. o Nie możesz stać się Nieumarłym. Nie musisz oddychać ani spać. Musisz spożywać posiłki i pić. o Możesz dostosowywać kształt i rozmiar swojego ciała (+- 40 cm).",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Technomancja",
        description:
          "otrzymujesz oba bonusy poziomu 16 ze ścieżki „Zaklinacza Bojowego”. Jeśli zyskasz te bonusy na późniejszym etapie gry (ze ścieżki), zamiast tego otrzymasz +3 do dwóch wybranych cech i 1 PU.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Międzygwiezdni Handlarze",
        description:
          "możesz zidentyfikować jeden magiczny przedmiot w zasięgu 15 j. w 1 turę (maksymalnie poziomu Artefakt). Efektu można użyć 2 razy na dzień.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  },
  Vulpera: {
    raceName: "Vulpera",
    baseAbilities: [
      {
        name: "Lis Pustyni",
        description: "zwiększa zasięg ruchów o +1/+1/+3.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Wszystko się upchnie",
        description:
          "zwiększa Maksymalne Obciążenie o 4 j. Może przystosować swojego wierzchowca, by zwiększyć jego Udźwig Sprzętu o 25%.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Mistrzowie Przetrwania",
        description:
          "rozpoczyna z umiejętnością „Sztuka Przetrwania (3)”. Rzuty na „Sztukę Przetrwania” mogą się odbywać przy korzystaniu ze Zręczności albo Percepcji (zamiast Żywotności) Jeśli istota poświęci na odpoczynek przynajmniej 10 minut, otrzymuje dodatkowe maksymalne punkty Życia o wartości 1 + 1/5 poziomu + 1/20 AGY [nie kumulują się]. Zanikają one po 3 godzinach bez odpoczynku.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  },
} as const;

const normalizeLabel = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

const getRaceBookEntry = (raceName: string): RaceAbilityBook | null => {
  const target = normalizeLabel(raceName);
  for (const [knownRaceName, book] of Object.entries(RACE_ABILITY_BOOK)) {
    if (normalizeLabel(knownRaceName) === target) {
      return book as RaceAbilityBook;
    }
  }
  return null;
};

export const getRaceOrigins = (raceName: string): string[] => {
  const entry = getRaceBookEntry(raceName);
  if (!entry) return [];
  return entry.origins
    .filter(
      (origin) =>
        origin.abilities.length > 0 &&
        origin.originName !== "BONUSY DODATKOWE" &&
        !origin.originName.startsWith("Origin "),
    )
    .map((origin) => origin.originName);
};

export const getRaceAbilityBook = (
  raceName: string,
): RaceAbilityBook | null => {
  return getRaceBookEntry(raceName);
};
