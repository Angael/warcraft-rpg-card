import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_KOBOLDY_BOOK: RaceAbilityBook = {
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
  };
