import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:woda",
    kind: "abilitySchool",
    name: "Woda",
    page: 347,
    parentId: "class:szaman",
    text: "",
    classId: "class:szaman",
  },
  abilities: [
    {
      id: "ability:woda:kontrola_wody",
      kind: "ability",
      name: "Kontrola Wody",
      page: 347,
      text: "Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczającą Cię niemagiczną wodę. Możesz używać tej zdolności na poniższe sposoby:\n\n- Możesz sprawić, że woda na polu 1 j. ochłodzi się lub ociepli o 10 stopni.\n\n- Możesz sprawić, że woda o objętości max. 1 metra sześciennego na polu powierzchni maksymalne metra\n\nkwadratowego rozstąpi się z niego na okoliczne pola, pozostawiając jedynie ślad wilgoci. Woda wróci na miejsce po upływie minuty lub wcześniej, jeśli Szaman tego zażyczy.\n\n- Możesz sprawić, by woda nad powierzchnią o polu 1 metra sześciennego zaczęła się skraplać, wywołując powstanie rosy / mżawki [zależnie od stopnia wilgotności powietrza].",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "10",
        Szansa: "pewna",
      },
      puCost: 0,
      requirements: ["SPT >= 35"],
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["SPT"],
            min: 35,
          },
        ],
      ],
    },
    {
      id: "ability:woda:pocisk_wody",
      kind: "ability",
      name: "Pocisk Wody",
      page: 347,
      text: "Wytwarzasz kulę z wody, którą wystrzeliwujesz we wskazanego wroga. Trafiony cel zostaje spowolniony. Koszt użycia wzrasta o 1, kiedy znajdujesz się na pustyni lub strefie wulkanicznej.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], spowolnienie (1.1)",
        Obrażenia: "1d8+1/15 INT [Natura]",
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "10+1/20 PER",
        Szansa: "UM + 15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:woda:rytual_stworzenia_wody",
      kind: "ability",
      name: "Rytuał Stworzenia Wody",
      page: 347,
      text: "Wytwarzasz 100 litrów krystalicznie czystej wody. Możesz wytworzyć je w beczce lub innym zbiorniku, lecz nie możesz dzielić tej wody automatycznie w momencie tworzenia – np. napełniając przy użyciu zdolności 100 osobnych butelek litrowych. Jeśli nie wytwarzasz wody w zbiorniku, po zakończeniu rzucania zaklęcia materializuje się ona jako wielka kula w promieniu do półtora metra od Ciebie. Można użyć w czasie 1 tury, wymaga to jednak wtedy zużycia 1 Punktu Przygotowania.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        "Czas rzucania": "10 minut",
        Koszt:
          "wstrzymuje bazową regenerację energii na czas rzucania zdolności",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        castTime: {
          minutes: 10,
        },
      },
    },
    {
      id: "ability:woda:orez_fal_oceanow",
      kind: "ability",
      name: "Oręż Fal Oceanów",
      page: 347,
      text: "Wzmacnia broń Szamana, sprawiając, że ataki podstawowe spowalniają cel. Tylko jeden typ wzmocnienia oręża może być użyty na raz („Kruszyskalny Oręż”, „Oręż Ognistego Języka” albo „Oręż Fal Oceanów”).",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]], spowolnienie (2,1)",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii",
        "Czas działania": "3+1/20 SPT tur",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:woda:totem_zyciodajny",
      kind: "ability",
      name: "Totem Życiodajny",
      page: 347,
      text: "Przywołujesz totem, który przywraca Życie rannemu celowi. Na raz może być aktywny 1 totem danego typu. Totem ma 5 punktów Życia i 1 punkt [[pancerza|keyword:pancerz]].",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        Koszt: "3 Energii",
        Zasięg: "6+1/20 INT",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM + 10",
        Efekt:
          "Na koniec tury Szamana, totem może przywrócić (wybranemu) rannemu celowi 3+1/20 INT punkty Życia.",
        "Szansa na uzdrowienie": "67 %",
        "Czas działania": "3 Tury",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:woda:pomniejszy_duch_wody",
      kind: "ability",
      name: "Pomniejszy Duch Wody",
      page: 348,
      text: "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Wody. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów.\n\nMożesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie [zajmuje to 0,5 tury i jest akcją pewną [„inne”]. Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Tronu Głębi, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Neptulona.\n\nDuszek może:\n\n- Komunikować się z Tobą werbalnie i telepatycznie [i wzajemnie], o ile znajdujecie się od siebie w zasięgu do 20 jednostek [metrów].\n\n- Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]], [[prawdziwe|keyword:prawdziwe]]",
        "Czas rzucania": "10 minut",
        "Czas przywołania": "3+1/20 SPT tur",
        Koszt: "brak",
        Zasięg: "1,5 j.",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [],
        range: {
          base: 1.5,
        },
        castTime: {
          minutes: 10,
        },
      },
    },
    {
      id: "ability:woda:uzdrawiajaca_fala",
      kind: "ability",
      name: "Uzdrawiająca Fala",
      page: 348,
      text: "Fala uzdrawiającej wody przywraca wybranemu sojusznikowi punkty Życia. Za każde 2 nadliczbowe punkty sukcesu, zdolność wyleczyć może dodatkowego sojusznika. Nie można rzucić na siebie, lecz może się odbić z powrotem w Szamana.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Wartość leczenia": "1d6+1/20 INT",
        Koszt: "3 Energii",
        "Czas rzucania": "1 tura",
        Zasięg: "10+1/20 INT",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:woda:banka",
      kind: "ability",
      name: "Bańka",
      page: 348,
      text: "Przejrzysta sfera wody pokrywa wybraną chętną istotę, pozwalając jej swobodnie poruszać się i oddychać pod wodą, bez kontaktu z nią. Obrażenia, które obejmują pole na którym znajduje się postać powodują pęknięcie bańki (np. obrażenia mentalne, trucizny i klątwy nie przerywają efektu). Jeśli integralność bańki zostanie zaburzona, bańka pęknie.\n\n### Awanse (5)\n\nBańka umożliwia niebitewne interakcje ze światem zewnętrznym bez uszkodzeń i może przetrwać (1/2 SPT) punktów obrażeń bez przerwania.\n\n### Awanse (10)\n\nBańka nie pęka przy otrzymaniu obrażeń. Szaman może celową ją odwołać, jako akcję darmową.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]]",
        "Czas rzucania": "1 tura",
        "Czas działania": "8 godzin lub do czasu pęknięcia bańki",
        Koszt:
          "3 Energii + wstrzymuje bazową regenerację energii podczas trwania zdolności.",
        Zasięg: "8+1/20 PER",
        Szansa: "UM+10",
      },
      requirements: ["umiejętność podstawowa Pływanie (3), SPT >= 30"],
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
      },
      mechanics: {
        range: {
          base: 8,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:plywanie",
            rank: 3,
          },
          {
            kind: "stat",
            stats: ["SPT"],
            min: 30,
          },
        ],
      ],
    },
    {
      id: "ability:woda:lawina",
      kind: "ability",
      name: "Lawina",
      page: 348,
      text: "Ciskasz we wroga śnieżną zawieruchą, która zadaje obrażenia i unieruchamia trafione cele. Istota w centralnym punkcie może uniknąć obrażeń, ale nie może uniknąć [[spętania|keyword:spetanie]].",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], spętanie, obszarowe (3)",
        Obrażenia: "1d8+1+1/10 INT [Lód]",
        "Czas rzucania": "1 tura",
        Koszt: "5 Energii",
        Zasięg: "10+1/20 PER",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:woda:przyplyw",
      kind: "ability",
      name: "Przypływ",
      page: 349,
      text: "Kiedy uzdrawiająca fala przywraca swojemu celowi życie, zyskujesz ładunek „Przypływu”. Generuje ona liczbę ładunków równą liczbie uleczonych celów. Kiedy zbierzesz 7 ładunków, możesz je zużyć, by rzucić 1 „Uzdrawiającą Falę” bez kosztu Energii i jako akcję darmową. Takie użycie „Uzdrawiającej Fali” pozwala objąć oczyszczeniem cele zdolności, usuwając jeden negatywny efekt magiczny z każdego celu.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:woda:duchowe_uzdrowienie",
      kind: "ability",
      name: "Duchowe uzdrowienie",
      page: 349,
      text: "Przywraca postaci połowę jej brakujących punktów Życia. Wartość uzdrowienia nie może przekroczyć SPT rzucającego.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        Koszt: "5 Energii, 1 Punkt Przygotowania",
        "Czas rzucania": "1 tura",
        Zasięg: "10+1/20 INT",
        Szansa: "UM – 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:woda:strumien_gejzeru",
      kind: "ability",
      name: "Strumień Gejzeru",
      page: 349,
      text: "Wystrzeliwujesz promień, który zadaje obrażenia pierwszemu trafionemu celowi w linii i odrzuca go o 1d4+1 j. [jeśli cel jest duży lub mniejszy]. Jeśli odrzucony cel trafi w ścianę (lub inną przeszkodę terenową), będzie musiał wykonać test na [[Ogłuszenie|keyword:ogluszenie_x]] (0), a jeśli w inną istotę, obie będą musiały zdać test na Ogłuszenie (-10).",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[przebijające|keyword:przebijajace]]",
        Obrażenia: "1d6+1/20 INT [Natura]",
        Koszt: "5 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "8+1/20 INT",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:woda:tarcza_orzezwiajacych_wod",
      kind: "ability",
      name: "Tarcza Orzeźwiających Wód",
      page: 349,
      text: "Otacza sojusznika tarczą z wodnych kul. Na początku kolejnej tury Szamana tarcza pęka, spowalniając wszystkie wrogie istoty na obszarze rozbłysku wokół celu użycia tarczy. Za każdym razem, gdy cel objęty tarczą otrzymuje obrażenia (nie własne), regeneruje on 1 punkt Energii. Jeśli tarcza objęła rozbłyskiem przynajmniej 3 wrogów, przywraca swojemu celowi 1d4 Życia. Można użyć na sobie. Można użyć raz na turę.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], spowolnienie (2,1)",
        Koszt: "5 Energii",
        "Czas rzucania": "darmowe",
        Zasięg: "6+1/20 INT",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          free: true,
        },
        cooldown: {
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:woda:leczacy_deszcz",
      kind: "ability",
      name: "Leczący Deszcz",
      page: 349,
      text: "Przywołujesz na obszarze przepełnione magiczną wodą chmury, z których padać zaczyna uzdrawiający deszcz. W momencie rzucenia z sukcesem zdolności, wszystkie przyjazne istoty na obszarze zostają uzdrowione. Efekt wystąpi również na początku dwóch kolejnych tur. Użycie zdolności, kiedy występują naturalne opady deszczu, ma koszt zmniejszony o 2 punkty Energii, jak również szansę na szansę na sukces użycia zwiększoną o +10. Zdolności można użyć nie częściej niż raz na 4 tury.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe (20), efekt powtórny (2)",
        "Wartość leczenia": "1d4+1",
        "Czas rzucania": "0,5 tury",
        Koszt: "8 Energii",
        Zasięg: "10+1/10 PER",
        Szansa: "UM - 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 8,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:woda:uzdrowienie_przodkow",
      kind: "ability",
      name: "Uzdrowienie Przodków",
      page: 349,
      text: "Przywracasz sojusznika [nie siebie] do pełni Życia. Wartość uzdrowienia nie może przekroczyć INT + SPT rzucającego. Można użyć raz na dzień.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "0,5 tury",
        Koszt: "7 Energii",
        Zasięg: "10+1/20 INT",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 7,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 1,
          unit: "day",
        },
      },
    },
    {
      id: "ability:woda:orez_laski_oceanow",
      kind: "ability",
      name: "Oręż Łaski Oceanów",
      page: 350,
      text: "Ataki podstawowe wzmocnione „Orężem Fal Oceanów” przywracają 1 wybranemu sojusznikowi w promieniu do 5 j. 1 punkt Życia. Trafienie krytyczne atakiem podstawowym przywraca zamiast tego 2 punkty Życia.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:woda:emisariusz_wody",
      kind: "ability",
      name: "Emisariusz Wody",
      page: 350,
      text: "Zwiększa [[Odporność na Magię|keyword:odpornosc_na_magie]] i Życie wszystkich twoich Żywiołaków o 2. Zwiększa zasięg ”Wodnego Pocisku” i „Życiodajnej Wody” Żywiołaka Wody o 4. Zwiększa wartość obrażeń/leczenia z „Wodnego Pocisku” i „Życiodajnej Wody” o +2. Cele trafione „Wodnym Pociskiem” zostają Spowolnione [1,1], a cele „Życiodajnej Wody” otrzymują Ochronę (10).",
      circle: 3,
      activation: "pasywna",
      puCost: 0,
    },
    {
      id: "ability:woda:totem_przeplywu_many",
      kind: "ability",
      name: "Totem Przepływu Many",
      page: 350,
      text: "Przywołujesz totem, który przywraca Energię wszystkim pobliskim celom. Utrzymuje się 3 tury. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Można użyć raz na walkę. Totem ma 5 punktów Życia i 1 punkt [[pancerza|keyword:pancerz]].",
      circle: 3,
      activation: "aktywna",
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        Koszt: "4 Energii",
        Zasięg: "3",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM",
        Efekt:
          "Na koniec tury Szamana, totem przywraca wszystkim pobliskim (2,5 j.) istotom 1 punkt Energii.",
        "Czas działania": "3 Tury",
        Odnowienie: "raz na walkę",
      },
      puCost: 2,
      mechanicsCurated: {
        cooldown: {
          every: 1,
          unit: "fight",
        },
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 3,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:woda:deszcz_i_pioruny",
      kind: "ability",
      name: "Deszcz i Pioruny",
      page: 350,
      text: 'Kiedy postać rzuca lub podtrzymuje zdolność "Burza z Piorunami", może rzucić zdolność „Leczący Deszcz” jako akcję darmową (musi ona wtedy obejmować ten sam obszar, który zajmuje "Burza z Piorunami").',
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: [
        "talent „Mistrzostwo Żywiołów: Powietrze”; zdolność „Leczący Deszcz”",
        "talent „Mistrzostwo Żywiołów: Powietrze”",
      ],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: [
              "talent:szaman:10:mistrzostwo_zywiolow_powietrze",
              "ability:woda:leczacy_deszcz",
            ],
          },
        ],
        [
          {
            kind: "owns",
            entryIds: ["talent:szaman:10:mistrzostwo_zywiolow_powietrze"],
          },
        ],
      ],
    },
    {
      id: "ability:woda:totem_uzdrawiajacej_glebi",
      kind: "ability",
      name: "Totem Uzdrawiającej Głębi",
      page: 350,
      text: "Przywołujesz totem, który przywraca Życie wszystkim pobliskim celom. Utrzymuje się przez 3 tury. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Na raz może być aktywny 1 totem danego typu. Totem ma 5 punktów Życia i 1 punkt [[pancerza|keyword:pancerz]].",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        Koszt: "5 Energii",
        Zasięg: "3",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM",
        Efekt:
          "Na koniec tury Szamana, totem przywraca wszystkim pobliskim ([[rozbłysk|keyword:rozblysk]]) sojusznikom 1d4+1/20 INT punktów Życia.",
        "Czas działania": "3 Tury",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 3,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:woda:dar_tronu_glebin",
      kind: "ability",
      name: "Dar Tronu Głębin",
      page: 350,
      text: "Otrzymujesz Błogosławieństwo Łowcy Głębin. Kiedy masz otrzymać obrażenia, możesz przemienić część swojego ciała narażoną na nie w formę wodną, co sprawi, że otrzymasz ich jedynie połowę. Efekt jest darmową reakcją, która ma sukces pewny, a którą wykorzystać można raz na turę, maksymalnie 3+1/15 SPT razy dziennie. Dodatkowo, kiedy aktywny masz ten stan, twój przywołany Żywiołak [o ile nie jest to Żywiołak Ognia] regeneruje na początku każdej twojej tury 1 punkt Życia [2 punkty Życia, jeśli jest to Żywiołak Wody].",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "stan",
        "Czas rzucania": "0,5 tury",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:woda:laska_kroczacego_z_duchami",
      kind: "ability",
      name: "Łaska Kroczącego z Duchami",
      page: 350,
      text: "Jeśli użyłeś w tej turze zdolności o czasie rzucania przynajmniej 0,5 tury, możesz na jej koniec wykonać jedną darmową akcję „Ruch”.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]]",
        Koszt: "2 Energii",
        "Czas rzucania": "darmowe",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:woda:oczyszczajace_wody",
      kind: "ability",
      name: "Oczyszczające Wody",
      page: 351,
      text: "Przeprowadzasz rytuał zdejmujący potężne klątwy i mroczną magię z celu. Przeprowadzenie rytuału wymaga 2 jednostek Pyłu Magicznego.\n\nW czasie wykonywania obrzędu wykonujesz 3 rzuty przeciwstawne na UM z rzucającym klątwę [rzut za każde 10 minut ukończonego rytuału]. Jeśli Szaman wygra 2 z tych rzutów, cel zostaje oczyszczony z większej klątwy. Cel rytuału musi być chętny lub unieruchomiony, jak również musi być przytomny. Po zakończeniu obrzędu, Szaman wie zazwyczaj czy udało mu się zdjąć klątwę.\n\nJeśli Szaman przeprowadza rytuał w miejscu szczególnie ważnym dla Żywiołu Wody, zyskuje bonus +10 do szans rzutu przeciwstawnego, a koszt Pyłu Magiczngo jest zniesiony.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: ["zdolność „Przypływ”, poziom: 14"],
      minLevel: 14,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], większe [[oczyszczenie|keyword:oczyszczenie]]",
        "Czas rzucania": "30 minut",
        Koszt: "2 Punkty Przygotowania",
        Zasięg: "2 j.",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "preparation",
            amount: 2,
          },
        ],
        range: {
          base: 2,
        },
        castTime: {
          minutes: 30,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:woda:przyplyw"],
          },
          {
            kind: "level",
            min: 14,
          },
        ],
      ],
    },
    {
      id: "ability:woda:wodospad",
      kind: "ability",
      name: "Wodospad",
      page: 351,
      text: "Używasz mocy Duchów Wody, by przywołać z Tronu Głębin ścianę czystej wody (3x1 j.). W momencie przywołania z nieba spada potężna masa wody (liczy się jako [[pocisk|keyword:pocisk]]), który zadaje dotkliwe obrażenia – istota chcąca wykonać reakcję unik, musi mieć możliwość opuszczenia obszaru Wodospadu tym ruchem. Każda istota, która rozpoczyna turę lub przejdzie przez pola na terenie objętym Wodospadem otrzymuje obrażenia ([[natychmiastowe|keyword:natychmiastowe]]) i zostaje objęta spowolnieniem (1,2). Wodospad utrzymuje się przez 3 tury. Po przywołaniu z sukcesem, nie można użyć ponownie zdolności przez 5 tur.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]], [[pocisk|keyword:pocisk]], [[natychmiastowe|keyword:natychmiastowe]], spowolnienie (1,2)",
        "Obrażenia (pierwotne, pocisk)": "2d6+1/15 INT",
        "Obrażenia (natychmiastowe)": "1d6+1/15 INT",
        Koszt: "9 Energii, 2 Kondycji",
        "Czas rzucania": "1 tura",
        Zasięg: "8+1/20 INT (do środka obszaru 3x1 Wodospadu)",
        Szansa: "UM",
      },
      mechanicsCurated: {
        cooldown: {
          every: 5,
          unit: "turn",
        },
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 9,
          },
          {
            resource: "stamina",
            amount: 2,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:woda:hydrosfera",
      kind: "ability",
      name: "Hydrosfera",
      page: 351,
      text: "Zamykasz wybraną istotę (dużą lub mniejszą) w sferze wody, uniemożliwiając wykonywanie przez nią ruchu do czasu przerwania Hydrosfery. Przez kolejne 2 tury celu, sfera zacznie podtapiać cel – zmniejsza szansę wszystkich akcji poza testami na „Pływanie” o 15, oraz jeśli cel nie posiada przynajmniej „Pływanie (2)”, w swojej turze musi wykonać rzut na sukces „Pływania” (0,5 tury), a w razie porażki traci pozostałą część tury i zaczyna się topić, otrzymując obrażenia.\n\nW trakcie trwania zdolności, istota wewnątrz nie może być celem akcji ofensywnych (wówczas obrażenia przyjmuje Hydrosfera, a nie cel, działając podobnie do Osłony) oraz sama nie może wykonywać akcji ofensywnych w cele inne niż Hydrosfera. Po pęknięciu Hydrosfery, cel jest spowolniony (2,1) i odporny na działanie Hydrosfery przez kolejną godzinę.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      requirements: ["zdolność „Bańka”"],
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], spowolnienie (2,1)",
        "Czas rzucania": "0,5 tury",
        "Czas działania": "2 tury (celu)",
        Koszt: "4 Energii",
        Obrażenia:
          "1d4 + liczba stopni porażki w teście na „Pływanie” [[prawdziwe|keyword:prawdziwe]]",
        "Życie Hydrosfery": "5+1/5 SPT",
        Szansa: "UM\n\nTALENTY SZAMANA",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:woda:banka"],
          },
        ],
      ],
    },
  ],
};

export default data;
