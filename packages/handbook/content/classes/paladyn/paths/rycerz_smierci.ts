import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:paladyn:rycerz_smierci",
    kind: "classPath",
    name: "Rycerz Śmierci",
    page: 78,
    images: [
      {
        src: "/wiki/images/classPath/paladyn_rycerz_smierci.avif",
        page: 78,
        width: 587,
        height: 546,
      },
      {
        src: "/wiki/images/classPath/paladyn_rycerz_smierci_02.avif",
        page: 78,
        width: 581,
        height: 515,
      },
      {
        src: "/wiki/images/classPath/paladyn_rycerz_smierci_03.avif",
        page: 405,
        width: 1087,
        height: 811,
      },
    ],
    text: "Rycerz Śmierci to upadły Paladyn, który porzuca łaskę Światłości i wkracza na drogę mroku. Ścieżkę Rycerza Śmierci można wybrać przy tworzeniu postaci (wtedy postać zaczyna od razu na poziomie trzecim).\n\nDodatkowo istnieje możliwość by Paladyn podążający inną ścieżką sprzedał swoją Duszę jakiejś potężnej istocie związanej ze Śmiercią (np. by ta wybawiła go od niechybnej zagłady z rąk wrogów). W takim przypadku, wszystkie bonusy zapewniane przez poprzednią Ścieżkę Paladyna znikają i otrzymuje nowe premie ze Ścieżki poniżej.",
    classId: "class:paladyn",
  },
  levels: [
    {
      level: {
        id: "pathLevel:paladyn:rycerz_smierci:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 78,
        text: "",
        classPathId: "classPath:paladyn:rycerz_smierci",
        level: 3,
      },
      options: [
        {
          id: "pathOption:paladyn:rycerz_smierci:3:rycerz_smierci",
          kind: "pathOption",
          name: "Rycerz Śmierci",
          page: 78,
          text: "otrzymujesz dostęp do Czarnej Księgi Śmierci. Możesz wykupywać z niej zdolności. Otrzymujesz zdolność „Moc Runiczna” (z tejże księgi) za darmo.",
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 3,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:czarna_ksiega_smierci:moc_runiczna",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:czarna_ksiega_smierci",
            },
          ],
        },
        {
          id: "pathOption:paladyn:rycerz_smierci:3:odrzucenie_swiatla",
          kind: "pathOption",
          name: "Odrzucenie Światła",
          page: 78,
          text: "Rycerz Śmierci traci dostęp do zdolności z księgi Światła. Ewentualne Punkty Umiejętności przeznaczone na zdolności z tego drzewka zostają zwrócone.",
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 3,
          grants: [
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:swiatlo",
              refund: true,
            },
          ],
        },
        {
          id: "pathOption:paladyn:rycerz_smierci:3:upadly",
          kind: "pathOption",
          name: "Upadły",
          page: 78,
          text: "podnosi Siłę (STR) o 3, Żywotność (STA) o 3 i Ducha (SPT) o 3.",
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 3,
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:rycerz_smierci:6",
        kind: "pathLevel",
        name: "Poziom 6",
        page: 78,
        text: "",
        classPathId: "classPath:paladyn:rycerz_smierci",
        level: 6,
      },
      options: [
        {
          id: "pathOption:paladyn:rycerz_smierci:6:godzina_smierci",
          kind: "pathOption",
          name: "Godzina Śmierci",
          page: 78,
          text: "tracisz jedną zdolność rasową (według tabeli), lecz zyskujesz w zamian zdolność:\n- „Nieumarły Rycerz” – postać nie żyje. Kiedy obliczasz wartość swojego maksymalnego [[Życia|keyword:zycie]] wybierasz korzystniejszy z poniższych wzorów i podstawiasz nim wartość STA we wzorze na Życie – 2/3 STA + 1/2 SPT lub 2/3 STA + 1/2 STR. Wartość punktów Życia przywracanych Rycerzowi Śmierci przez inne postacie jest obniżona o 1 punkt.",
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 6,
        },
        {
          id: "pathOption:paladyn:rycerz_smierci:6:spaczony_umysl",
          kind: "pathOption",
          name: "Spaczony Umysł",
          page: 78,
          text: "twoje punkty [[Szaleństwa|keyword:szalenstwo]] zostają ustawione na 33. Za każdym razem, kiedy wykonujesz od teraz test na Szaleństwo, rzucasz dodatkową kością (d100) i wybierasz korzystniejszy dla siebie wynik.",
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 6,
        },
        {
          id: "pathOption:paladyn:rycerz_smierci:6:opt_3",
          kind: "pathOption",
          name: "+3 SPT lub +3 STR",
          page: 78,
          text: "+3 SPT lub +3 STR",
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 6,
          grants: [
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "spt",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 3,
                    },
                  ],
                },
                {
                  id: "str",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "STR",
                      amount: 3,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:rycerz_smierci:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 78,
        text: "",
        classPathId: "classPath:paladyn:rycerz_smierci",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:rycerz_smierci:11:moc_krwi",
          kind: "pathOption",
          name: "Moc Krwi",
          page: 78,
          text: "zadanie wrogowi obrażeń [[atakiem podstawowym|keyword:atak_podstawowy]] przywraca Ci 2 punkty [[Życia|keyword:zycie]] (efekt aktywuje się maksymalnie raz na turę). Zwiększa szansę na [[trafienie krytyczne|keyword:trafienie_krytyczne]] o 4%.",
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 11,
          grants: [{ kind: "derivedStat", stat: "criticalChance", amount: 4 }],
        },
        {
          id: "pathOption:paladyn:rycerz_smierci:11:moc_mrozu",
          kind: "pathOption",
          name: "Moc Mrozu",
          page: 78,
          text: "Rycerz Śmierci może wykupywać zdolności 1 i 2 Kręgu z Księgi Mrozu Maga. Otrzymujesz zdolność „Lodowe Sople”, jak również możesz za darmo wybrać 2 inne zdolności Kręgu 1 z tej księgi. Zdolności z Czarnej Księgi Śmierci mogą generować ładunki „Lodowych Sopli”.",
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 11,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_mrozu:lodowe_sople",
            },
          ],
        },
        {
          id: "pathOption:paladyn:rycerz_smierci:11:moc_nieczysta",
          kind: "pathOption",
          name: "Moc Nieczysta",
          page: 78,
          text: "Rycerz Śmierci może wykupywać zdolności 1 Kręgu z Ksiąg Zniszczenia i Cierpienia Czarnoksiężnika. Otrzymujesz zdolność „Wyssanie Życia” – jej czas rzucania zostaje skrócony do 0,5 tury, jej obrażenia rosną o 1, lecz jej koszt rośnie o 1 Mocy Runicznej. Otrzymujesz 2 inne zdolności z tych ksiąg za darmo.",
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 11,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:cierpienie:wyssanie_zycia",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:zniszczenie",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:cierpienie",
              maxCircle: 1,
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:cierpienie:wyssanie_zycia",
              ops: [
                {
                  op: "setCastTime",
                  castTime: {
                    turns: 0.5,
                  },
                },
                {
                  op: "addCost",
                  resource: "runicPower",
                  amount: 1,
                },
                { op: "addValue", value: "damage", formula: "1" },
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:rycerz_smierci:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 78,
        text: "",
        classPathId: "classPath:paladyn:rycerz_smierci",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:rycerz_smierci:16:runa_popielnego_lodowca",
          kind: "pathOption",
          name: "Runa Popielnego Lodowca",
          page: 78,
          text: "możesz zużyć 1 punkt [[Energii|keyword:energia]], by móc wykonać nadliczbową [[akcję reakcji|keyword:reakcja]]. Można użyć 1/20 STA razy na godzinę.",
          fields: {
            Koszt: "1 Energii",
            Odnowienie: "1/20 STA razy na godzinę",
          },
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 16,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 1,
              },
            ],
          },
        },
        {
          id: "pathOption:paladyn:rycerz_smierci:16:runa_upadlego_krzyzowca",
          kind: "pathOption",
          name: "Runa Upadłego Krzyżowca",
          page: 78,
          text: "po rzuceniu z sukcesem „Ciosu Krzyżowca”, możesz zwiększyć wartość jego bonusu do obrażeń o 1, jak również swoją [[Odporność na Magię|keyword:odpornosc_na_magie]] o 1 (do początku następnej tury). Efekt nie kumuluje się. Można użyć 1/15 STR razy na godzinę.",
          fields: {
            Odnowienie: "1/15 STR razy na godzinę",
          },
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 16,
        },
        {
          id: "pathOption:paladyn:rycerz_smierci:16:runa_antymagiczna",
          kind: "pathOption",
          name: "Runa Antymagiczna",
          page: 78,
          text: "kiedy istota w zasięgu do 10 j. rzuci zdolność „natychmiastową” lub „pocisk”, możesz zmienić jej cel na siebie (stać się centrum obszaru dla zdolności [[obszarowych|keyword:obszarowe_x]]). Można użyć 1/15 SPT razy na godzinę.",
          fields: {
            Zasięg: "10 j.",
            Odnowienie: "1/15 SPT razy na godzinę",
          },
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 16,
          mechanics: {
            range: {
              base: 10,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:rycerz_smierci:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 78,
        text: "",
        classPathId: "classPath:paladyn:rycerz_smierci",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:rycerz_smierci:22:ostateczna_moc",
          kind: "pathOption",
          name: "Ostateczna Moc",
          page: 78,
          text: "każdą walkę rozpoczynasz z maksymalną ilością punktów Mocy Runicznej. Zwiększa obrażenia twoich zdolności ofensywnych typu „pocisk” i „natychmiastowe” o 1.",
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 22,
        },
        {
          id: "pathOption:paladyn:rycerz_smierci:22:obieg_mocy",
          kind: "pathOption",
          name: "Obieg Mocy",
          page: 78,
          text: "kiedy otrzymujesz obrażenia z ręki wroga, generujesz 1 punkt [[Energii|keyword:energia]] Runicznej (maksymalnie do 2 razy na turę). Zwiększa obrażenia [[ataków podstawowych|keyword:atak_podstawowy]] o 1.",
          classPathId: "classPath:paladyn:rycerz_smierci",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [
    {
      tier: {
        id: "talentTier:rycerz_smierci:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 405,
        text: "",
        level: 5,
        classId: "class:rycerz_smierci",
      },
      talents: [
        {
          id: "talent:rycerz_smierci:5:okowy_mrozu",
          kind: "talent",
          name: "Okowy Mrozu",
          page: 405,
          text: "nakładasz na wybranego wroga zamarznięte łańcuchy. Powodują one [[Spętanie|keyword:spetanie]] celu do końca jego kolejnej tury. Po wyjściu ze spętania, cel zostaje [[spowolniony|keyword:spowolnienie_x_y]].",
          classId: "class:rycerz_smierci",
          level: 5,
          activation: "aktywna",
          fields: {
            Typ: "natychmiastowe, spętanie, spowolnienie (1,2)",
            "Czas rzucania": "0,5 tury",
            Koszt: "1 Energii, 1 Mocy Runicznej",
            Zasięg: "8+1/20 SPT",
            Szansa: "UM+20",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 1,
              },
              {
                resource: "runicPower",
                amount: 1,
              },
            ],
            range: {
              base: 8,
              scale: {
                characteristic: "SPT",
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
          id: "talent:rycerz_smierci:5:lodowata_krew",
          kind: "talent",
          name: "Lodowata Krew",
          page: 405,
          text: "do początku następnej tury stajesz się odporny na [[efekty kontroli tłumu|keyword:efekty_kontroli_tlumu]].",
          classId: "class:rycerz_smierci",
          level: 5,
          activation: "aktywna",
          fields: {
            Koszt: "2 Energii, 1 Mocy Runicznej",
            "Czas rzucania": "darmowa/reakcja",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
              {
                resource: "runicPower",
                amount: 1,
              },
            ],
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:rycerz_smierci:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 405,
        text: "",
        level: 10,
        classId: "class:rycerz_smierci",
      },
      talents: [
        {
          id: "talent:rycerz_smierci:10:wladca_smierci",
          kind: "talent",
          name: "Władca Śmierci",
          page: 405,
          text: "pozwala na [[wykupienie zdolności|rule:wydawanie_punktow_umiejetnosci:zdolnosci]] Kręgu III z Czarnej Księgi Śmierci. Zwiększa szansę na sukces wszystkich zdolności tego typu o 5.",
          classId: "class:rycerz_smierci",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:czarna_ksiega_smierci",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:czarna_ksiega_smierci",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:rycerz_smierci:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 405,
        text: "",
        level: 15,
        classId: "class:rycerz_smierci",
      },
      talents: [
        {
          id: "talent:rycerz_smierci:15:aura_szalu",
          kind: "talent",
          name: "Aura Szału",
          page: 405,
          text: "wszyscy sojusznicy Rycerza Śmierci zadają o 1 punkt Obrażeń więcej [nie tyczy się istot przywołanych].",
          classId: "class:rycerz_smierci",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:rycerz_smierci:15:aura_umarlych",
          kind: "talent",
          name: "Aura Umarłych",
          page: 405,
          text: "wszystkie Szkielety przywołane przez Rycerza Śmierci utrzymują się o 2 tury dłużej, a obrażenia przez nie zadawane rosną do 1d8+2. Zwiększa próg śmierci postaci o 5.",
          classId: "class:rycerz_smierci",
          level: 15,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:rycerz_smierci:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 405,
        text: "",
        level: 20,
        classId: "class:rycerz_smierci",
      },
      talents: [
        {
          id: "talent:rycerz_smierci:20:desakracja",
          kind: "talent",
          name: "Desakracja",
          page: 405,
          text: "koszt „Konsekracji” spada o 1 Energii. Możesz użyć zdolności w sposób alternatywny dopłacając 1 punkt Energii Runicznej, by zdolność zadała obrażenia zwiększone o 1+1/5 poziomu Jeśli obszar tak wzmocnionej Konsekracji obejmuje Rycerza Śmierci lub sprzymierzonego nieumarłego, zostają oni uzdrowieni o 2d4 punktów Życia.",
          classId: "class:rycerz_smierci",
          level: 20,
          activation: "pasywna",
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:ochrona:konsekracja",
              ops: [
                {
                  op: "addCost",
                  resource: "energy",
                  amount: -1,
                },
              ],
            },
          ],
        },
        {
          id: "talent:rycerz_smierci:20:hebanowy_pancerz",
          kind: "talent",
          name: "Hebanowy Pancerz",
          page: 405,
          text: "otrzymujesz +5 do Życia, +2 do Energii, +3% szansy na [[trafienie krytyczne|keyword:trafienie_krytyczne]].",
          classId: "class:rycerz_smierci",
          level: 20,
          activation: "pasywna",
          grants: [
            { kind: "resourceMax", resource: "health", amount: 5 },
            { kind: "resourceMax", resource: "energy", amount: 2 },
            { kind: "derivedStat", stat: "criticalChance", amount: 3 },
          ],
        },
        {
          id: "talent:rycerz_smierci:20:szkieletowy_giermek",
          kind: "talent",
          name: "Szkieletowy Giermek",
          page: 405,
          text: "możesz stale kontrolować jeden ze swoich przywołanych szkieletów bez zmniejszenia maksymalnej energii [nie liczy się do limitu „Mrocznej Sztuki Kontroli Zmarłych”]. Ów szkielet ma bonus +1 Pancerza, +1/+1/- do zasięgu ruchów, +5 do szansy na trafienie i +1d4 do obrażeń [[ataku podstawowego|keyword:atak_podstawowy]].\n\nZyskujesz możliwość widzenia jego oczami i dokładnej kontroli jego ruchów, jednak w tym celu sam musisz znajdować się w stanie medytacji. Maksymalny zasięg na jaki może odejść od Ciebie Szkielet to 1/10 SPT kilometrów.",
          classId: "class:rycerz_smierci",
          level: 20,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:rycerz_smierci:25",
        kind: "talentTier",
        name: "Poziom 25",
        page: 405,
        text: "",
        level: 25,
        classId: "class:rycerz_smierci",
      },
      talents: [
        {
          id: "talent:rycerz_smierci:25:runiczne_ostrze",
          kind: "talent",
          name: "Runiczne Ostrze",
          page: 405,
          text: "możesz wybrać 1 dodatkowy bonus ścieżki Rycerza Śmierci z poziomu 16-tego. Zwiększa liczbę jego użyć o 1 na godzinę.",
          classId: "class:rycerz_smierci",
          level: 25,
        },
        {
          id: "talent:rycerz_smierci:25:absolutna_ochrona",
          kind: "talent",
          name: "Absolutna Ochrona",
          page: 405,
          text: "[[Tarcza Antymagiczna|ability:czarna_ksiega_smierci:tarcza_antymagiczna]] jest w stanie wytrzymać dodatkowo 10 obrażeń. Od teraz może chronić teraz również przed obrażeniami fizycznymi.",
          classId: "class:rycerz_smierci",
          level: 25,
        },
      ],
    },
  ],
};

export default data;
