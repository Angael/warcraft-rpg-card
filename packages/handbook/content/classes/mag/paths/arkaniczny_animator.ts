import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mag:arkaniczny_animator",
    kind: "classPath",
    name: "Arkaniczny Animator",
    page: 169,
    images: [
      {
        src: "/wiki/images/classPath/mag_arkaniczny_animator.avif",
        page: 169,
        width: 608,
        height: 517,
      },
      {
        src: "/wiki/images/classPath/mag_arkaniczny_animator_02.avif",
        page: 169,
        width: 592,
        height: 623,
      },
      {
        src: "/wiki/images/classPath/mag_arkaniczny_animator_03.avif",
        page: 169,
        width: 524,
        height: 499,
      },
    ],
    text: "",
    classId: "class:mag",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mag:arkaniczny_animator:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 169,
        text: "",
        classPathId: "classPath:mag:arkaniczny_animator",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mag:arkaniczny_animator:1:ozywienie_przedmiotu",
          kind: "pathOption",
          name: "Ożywienie przedmiotu",
          page: 169,
          text: "możesz nadać umysł przedmiotowi, który go nie posiada. Może Ci służyć według tabeli, jednak przedmiot nie posiada i nie zachowuje wspomnień. Możesz ożywić przedmiot Bardzo Mały, od poziomu 5 – Mały, poziomu 10 – Średni, poziomu 15 – Duży, poziomu 20 – Bardzo Duży.\n\nRytuał trwa godzinę. Możesz nadać świadomość 1 przedmiotowi na raz – po nadaniu świadomości innemu przedmiotowi, poprzedni ją traci.",
          classPathId: "classPath:mag:arkaniczny_animator",
          level: 1,
          refs: ["table:tabela_nadania_swiadomosci"],
        },
        {
          id: "pathOption:mag:arkaniczny_animator:1:mag_materii",
          kind: "pathOption",
          name: "Mag materii",
          page: 169,
          text: "Rozpoczynasz grę ze zdolnościami „Zaklinanie”, „Telekineza”, „Lewitacja” i „Naprawa”.",
          classPathId: "classPath:mag:arkaniczny_animator",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:arkaniczny_animator:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 169,
        text: "",
        classPathId: "classPath:mag:arkaniczny_animator",
        level: 17,
      },
      options: [
        {
          id: "pathOption:mag:arkaniczny_animator:17:belkoczace_ksiegi",
          kind: "pathOption",
          name: "Bełkoczące Księgi",
          page: 169,
          text: "otrzymujesz zdolność „Zwój Ochrony Lokacji” z Księgi Inskrypcji. Możesz zakląć Zwoje zdolnościami Kręgu II. Możesz połączyć 4 zwoje w Bełkoczącą Księgę, która zna wszystkie zdolności Zwojów i może używać ich wymiennie. Dodatkowo potrafi poruszać się i mówić… najczęściej w najmniej odpowiednim momencie.",
          summons: [
            {
              text: "Bełkoczącą Księgę",
              creatures: ["creature:belkoczaca_ksiega"],
            },
          ],
          classPathId: "classPath:mag:arkaniczny_animator",
          level: 17,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_inskrypcji:zwoj_ochrony_lokacji",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:arkaniczny_animator:6",
        kind: "pathLevel",
        name: "Poziom 6",
        page: 169,
        text: "",
        classPathId: "classPath:mag:arkaniczny_animator",
        level: 6,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:arkaniczny_animator:6:w_mnogosci_sila",
          kind: "pathOption",
          name: "W mnogości siła",
          page: 169,
          text: "możesz użyć „Ożywienia Przedmiotu” na 2 przedmiotach jednocześnie, jednak ich szanse na wszystkie akcje są przepołowione.",
          classPathId: "classPath:mag:arkaniczny_animator",
          level: 6,
        },
        {
          id: "pathOption:mag:arkaniczny_animator:6:telekinetyczny_rzut",
          kind: "pathOption",
          name: "Telekinetyczny Rzut",
          page: 169,
          text: "magicznie rzucasz luźnym, lub ożywionym przez Ciebie przedmiotem w okolicy z ogromną prędkością. Przy trafieniu krytycznym luźnym przedmiotem, staje się ożywiony [na 4 tury, niezależnie od ograniczenia Ożywionych Przedmiotów]. Przy trafieniu krytycznym ożywionym przedmiotem, wywołuje [[Ogłuszenie (0)|keyword:ogluszenie_x]] celu.",
          classPathId: "classPath:mag:arkaniczny_animator",
          level: 6,
          fields: {
            Typ: "pocisk",
            Koszt: "2 Energii",
            Obrażenia: "1d10+1/10 INT",
            "Czas rzucania": "1 tura",
            Szansa: "UM+10",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
            castTime: {
              turns: 1,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:arkaniczny_animator:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 169,
        text: "",
        classPathId: "classPath:mag:arkaniczny_animator",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:arkaniczny_animator:12:ozywiona_zbroja",
          kind: "pathOption",
          name: "Ożywiona zbroja",
          page: 169,
          text: "możesz ożywić dowolny zestaw zbroi (głowa, tułów, ręce, nogi; dowolny typ) w Ożywioną Zbroję, która będzie walczyć u twojego boku.",
          summons: [
            {
              text: "Ożywioną Zbroję",
              creatures: ["creature:ozywiona_zbroja"],
            },
          ],
          classPathId: "classPath:mag:arkaniczny_animator",
          level: 12,
        },
        {
          id: "pathOption:mag:arkaniczny_animator:12:telekinetyczne_ostrza",
          kind: "pathOption",
          name: "Telekinetyczne Ostrza",
          page: 169,
          text: "umożliwia korzystanie z 2 broni jednoręcznych do walki wręcz, bez użycia rąk. Szansa na taki atak równa jest (WS+INT/2)+MBB, a obrażenia to 1d6+1/20 INT. Po skutecznym ataku taką bronią, możesz wyprowadzić kolejny, darmowy atak. [raz na turę]. Mag korzysta z efektów Zaklęć obecnych na broniach.",
          classPathId: "classPath:mag:arkaniczny_animator",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:arkaniczny_animator:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 169,
        text: "",
        classPathId: "classPath:mag:arkaniczny_animator",
        level: 21,
      },
      options: [
        {
          id: "pathOption:mag:arkaniczny_animator:21:burza_materii",
          kind: "pathOption",
          name: "Burza materii",
          page: 169,
          text: "mag wzbudza wszystkie przedmioty na obszarze, rozpętując chaos. Istoty znajdujące się w burzy dostają karę -10 do wszystkich akcji, a na koniec tury otrzymują obrażenia. Burza liczy się jako trudny teren.\n\nKażdy przedmiot ożywiony przez Maga jest odporny na te efekty, ponadto w obrębie burzy otrzymuje bonus +10 do wszystkich akcji, może wykonać darmową akcję „Ruch” raz na turę, oraz zwiększa obrażenia burzy o 1 [max 4]. Można użyć raz na godzinę.",
          fields: {
            Typ: "natychmiastowe, obszarowe (5), efekt powtórny (3)",
            Obrażenia: "1d12+1/10 INT",
            Koszt: "6 Energii",
            Zasięg: "10j.",
            "Czas rzucania": "1 tura",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:mag:arkaniczny_animator",
          level: 21,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 6,
              },
            ],
            range: {
              base: 10,
            },
            castTime: {
              turns: 1,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
