import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:szaman:mroczny_szaman",
    kind: "classPath",
    name: "Mroczny Szaman",
    page: 140,
    images: [
      {
        src: "/wiki/images/classPath/szaman_mroczny_szaman.avif",
        page: 140,
        width: 588,
        height: 619,
      },
      {
        src: "/wiki/images/classPath/szaman_mroczny_szaman_02.avif",
        page: 140,
        width: 551,
        height: 617,
      },
    ],
    text: "",
    classId: "class:szaman",
  },
  levels: [
    {
      level: {
        id: "pathLevel:szaman:mroczny_szaman:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 140,
        text: "",
        classPathId: "classPath:szaman:mroczny_szaman",
        level: 1,
      },
      options: [
        {
          id: "pathOption:szaman:mroczny_szaman:1:szaman_rozkladu",
          kind: "pathOption",
          name: "Szaman Rozkładu",
          page: 140,
          text: "daje Szamanowi możliwość wykupywania zdolności zawartych w Zakazanej Księdze Nekromancji. Zyskujesz zdolność „Kolekcjoner Dusz”, jak również możesz za darmo wykupić 1 inną zdolność pierwszego Kręgu z tej księgi. Zdolności aktywne z tej księgi mogą być wybierane z puli PU „Mocy Duchów”.",
          classPathId: "classPath:szaman:mroczny_szaman",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:zakazana_ksiega_nekromancji:kolekcjoner_dusz",
            },
          ],
        },
        {
          id: "pathOption:szaman:mroczny_szaman:1:mistrz_ewolucji",
          kind: "pathOption",
          name: "Mistrz Ewolucji",
          page: 140,
          text: "na początku sesji otrzymujesz 1 Punkt Ewolucji [PE]. Za każdy nie wykorzystany w czasie sesji [[Punkt Przeznaczenia|keyword:punkty_przeznaczenia]], Szaman otrzymuje na koniec sesji 1 dodatkowy PE. Limit PE to 25 punktów.\n\nMożesz zużyć zdobyte punkty PE, by wykupić „Ewolucję” z tabelki (dla siebie lub dla innego wybranego celu w zasięgu 10 jednostek). Możesz też zużyć 6 PE by wylosować Ewolucję z tej samej tabelki dla wskazanego celu.\n\nUżywanie punktów ewolucji to akcja bez kosztu energii, pewna, a czasie rzucania 1 tury. Musisz widzieć cel rzucania. Efekt Ewolucji może zostać oczyszczony przez efekty większego [[oczyszczenia|keyword:oczyszczenie]].",
          classPathId: "classPath:szaman:mroczny_szaman",
          level: 1,
          refs: ["table:tabela_ewolucji"],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:mroczny_szaman:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 140,
        text: "",
        classPathId: "classPath:szaman:mroczny_szaman",
        level: 13,
      },
      options: [
        {
          id: "pathOption:szaman:mroczny_szaman:13:dziwna_poczytalnosc",
          kind: "pathOption",
          name: "Dziwna Poczytalność",
          page: 140,
          text: "kiedy poziom Szaleństwa osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może zwiększyć się powyżej tego poziomu, ale nie możesz używać akcji generujących Szaleństwo.",
          classPathId: "classPath:szaman:mroczny_szaman",
          level: 13,
        },
        {
          id: "pathOption:szaman:mroczny_szaman:13:degenerujacy_cien_jesli_posiadasz_100_punktow",
          kind: "pathOption",
          name: "Degenerujący Cień",
          page: 140,
          text: "Jeśli posiadasz 100 punktów Szaleństwa, zyskujesz możliwość wzmocnienia swoich zdolności typu pocisk i natychmiastowe mocą Mroku – za koszt 3 Energii i 2 Kondycji zwiększasz obrażenia tej zdolności o 2d4 (1d4 w przypadku zdolności obszarowych i grad) [decyzja przed wykonaniem rzutu na obrażenia].",
          classPathId: "classPath:szaman:mroczny_szaman",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:mroczny_szaman:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 140,
        text: "",
        classPathId: "classPath:szaman:mroczny_szaman",
        level: 3,
      },
      options: [
        {
          id: "pathOption:szaman:mroczny_szaman:3:szalencze_starania",
          kind: "pathOption",
          name: "Szaleńcze Starania",
          page: 140,
          text: "możesz przerzucić jeden z wykonanych przez siebie rzutów w zamian za koszt zyskania 6 punktów Szaleństwa (nie częściej niż 2 razy na sesję).",
          classPathId: "classPath:szaman:mroczny_szaman",
          level: 3,
        },
        {
          id: "pathOption:szaman:mroczny_szaman:3:2_spt_2_sta_2_cha",
          kind: "pathOption",
          name: "+2 SPT, +2 STA, -2 CHA",
          page: 140,
          text: "+2 SPT, +2 STA, -2 CHA",
          classPathId: "classPath:szaman:mroczny_szaman",
          level: 3,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: -2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:mroczny_szaman:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 140,
        text: "",
        classPathId: "classPath:szaman:mroczny_szaman",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:mroczny_szaman:7:groteskowa_persona",
          kind: "pathOption",
          name: "Groteskowa Persona",
          page: 140,
          text: "jeśli Charyzma postaci jest mniejsza niż 10, postać zyskuje +1 [[Punkt Przygotowania|keyword:punkty_przygotowania]] i +1 PE na koniec każdej sesji. Kiedy obejmujesz cel „Licznymi Mackami”, możesz zapewnić mu +2 STA i do innej (wybranej) Cechy.",
          classPathId: "classPath:szaman:mroczny_szaman",
          level: 7,
        },
        {
          id: "pathOption:szaman:mroczny_szaman:7:terapia_wstrzasowa",
          kind: "pathOption",
          name: "Terapia Wstrząsowa",
          page: 140,
          text: "możesz wybrać 1 dodatkowy talent poziomu 5. Jeśli cel twojego Wstrząsu umarł w ciągu 3 tur od otrzymania od niego obrażeń, zyskujesz na koniec sesji dodatkowo 1 PE (efekt nie kumuluje się).",
          classPathId: "classPath:szaman:mroczny_szaman",
          level: 7,
          grants: [
            {
              kind: "choice",
              id: "extra_talent",
              options: [
                {
                  id: "wstrzas_lawy",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:5:wstrzas_lawy",
                    },
                  ],
                },
                {
                  id: "wstrzas_mrozu",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:5:wstrzas_mrozu",
                    },
                  ],
                },
                {
                  id: "wstrzas_ziemi",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:5:wstrzas_ziemi",
                    },
                  ],
                },
                {
                  id: "wstrzas_burzy",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:5:wstrzas_burzy",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "pathOption:szaman:mroczny_szaman:7:ewolucyjny_odrzut",
          kind: "pathOption",
          name: "Ewolucyjny Odrzut",
          page: 140,
          text: "jeśli w ciągu tury zużyłeś 5 punktów Energii, przywołujesz na jej koniec w zasięgu 3 j. Aberrację. Istota ta utrzymywać się będzie 3 tury. Maksymalne Życie Aberracji wzrasta o +2 za każdą Mutację, jakąś jesteś objęty.",
          summons: [{ text: "Aberrację", creatures: ["creature:aberracja"] }],
          classPathId: "classPath:szaman:mroczny_szaman",
          level: 7,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:mroczny_szaman:19",
        kind: "pathLevel",
        name: "Poziom 19",
        page: 140,
        text: "",
        classPathId: "classPath:szaman:mroczny_szaman",
        level: 19,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:mroczny_szaman:19:koszmarny_szlam",
          kind: "pathOption",
          name: "Koszmarny Szlam",
          page: 140,
          text: "tworzysz potworną aberrację, która będzie utrzymywała się przez okres 10 minut. Przywołanie tego Koszmarnego Szlamu jest akcją pewną, o koszcie 5 Energii i 2 PE, która zajmuje 0,5 tury.",
          summons: [
            {
              text: "potworną aberrację",
              creatures: ["creature:koszmarny_szlam"],
            },
          ],
          classPathId: "classPath:szaman:mroczny_szaman",
          level: 19,
        },
        {
          id: "pathOption:szaman:mroczny_szaman:19:nova_pustki_i_zepsucia_wywolujesz_wybuch",
          kind: "pathOption",
          name: "Nova Pustki i Zepsucia",
          page: 140,
          text: "Wywołujesz wybuch negatywnych energii, który obejmuje wszystkie cele na obszarze (9, 18 lub 27) w zasięgu do 10+1/5 INT j. Nova zadaje natychmiastowo obrażenia o wartości 1/15 INT(1d4+1) obrażeń [[prawdziwych|keyword:prawdziwe]] [Cień], jak również nakłada [[klątwę|keyword:klatwa_x]], która zadaje na początku każdej tury celu dodatkowe 1d4+1 obrażeń prawdziwych [Śmierć] – klątwa utrzymuje się do 10 tur.\n\nIstoty, które otrzymały od zdolności co najmniej 30 punktów obrażeń, zostają objęte losową Mutacją [jeśli istota jest śmiertelna – ostateczną decyzję co do statusu podejmuje Mistrz Gry]. W chwili przemiany istota musi zdać test na Odwagę – jeśli nie zda, zostaje Ogłuszona na 1d4 tur, jak również [[spowolnienie|keyword:spowolnienie_x_y]] (2,10)",
          classPathId: "classPath:szaman:mroczny_szaman",
          level: 19,
          fields: {
            "Czas rzucania": "1 tura",
            Koszt: "10 Energii",
            Szansa: "UM",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 10,
              },
            ],
            castTime: {
              turns: 1,
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
