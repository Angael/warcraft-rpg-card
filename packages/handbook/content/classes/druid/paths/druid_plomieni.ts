import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:druid:druid_plomieni",
    kind: "classPath",
    name: "Druid Płomieni",
    page: 133,
    images: [
      {
        src: "/wiki/images/classPath/druid_druid_plomieni.avif",
        page: 133,
        width: 543,
        height: 596,
      },
      {
        src: "/wiki/images/classPath/druid_druid_plomieni_02.avif",
        page: 133,
        width: 594,
        height: 536,
      },
    ],
    text: "",
    classId: "class:druid",
  },
  levels: [
    {
      level: {
        id: "pathLevel:druid:druid_plomieni:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 133,
        text: "",
        classPathId: "classPath:druid:druid_plomieni",
        level: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_plomieni:1:wyslannik_krainy_ognia",
          kind: "pathOption",
          name: "Wysłannik Krainy Ognia",
          page: 133,
          text: "Druid zyskuje dostęp do Księgi Ognia Maga, ale traci dostęp do zdolności Księgi Odnowienia Druida. Druid nie traci dostępu do zdolności „Orzeźwienie”. Na poziomie 10-tym może wybrać talent „Specjalizacja w Magii Ognia” z drzewka Maga.",
          classPathId: "classPath:druid:druid_plomieni",
          level: 1,
          grants: [
            {
              kind: "talentOption",
              level: 10,
              talentIds: ["talent:mag:10:specjalizacja_w_magii_ognia"],
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_ognia",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:odnowienie",
            },
          ],
        },
        {
          id: "pathOption:druid:druid_plomieni:1:plomienne_formy",
          kind: "pathOption",
          name: "Płomienne Formy",
          page: 133,
          text: "kiedy przebywasz w zwierzęcej formie, zadajesz wszystkich istotom wokół siebie 1 punkt [[prawdziwych|keyword:prawdziwe]] obrażeń na koniec każdej twojej tury.",
          classPathId: "classPath:druid:druid_plomieni",
          level: 1,
        },
        {
          id: "pathOption:druid:druid_plomieni:1:2_int_2_agy",
          kind: "pathOption",
          name: "+2 INT, +2 AGY",
          page: 133,
          text: "+2 INT, +2 AGY",
          classPathId: "classPath:druid:druid_plomieni",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_plomieni:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 133,
        text: "",
        classPathId: "classPath:druid:druid_plomieni",
        level: 3,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_plomieni:3:tygiel_plomieni",
          kind: "pathOption",
          name: "Tygiel Płomieni",
          page: 133,
          text: "zwiększa UM Druida o 1/3 INT. Zyskujesz odporność na [[spowolnienie|keyword:spowolnienie_x_y]].",
          classPathId: "classPath:druid:druid_plomieni",
          level: 3,
          grants: [
            {
              kind: "derivedStat",
              stat: "magicSkills",
              amount: 0,
              per: { of: "INT", every: 3 },
            },
          ],
        },
        {
          id: "pathOption:druid:druid_plomieni:3:chroniaca_aura",
          kind: "pathOption",
          name: "Chroniąca Aura",
          page: 133,
          text: "będąc w zwierzęcej formie, na początku każdej tury otrzymujesz [[osłonę|keyword:oslona]] o wartości 1+1/20 INT punktów. Osłona utrzymuje się do początku kolejnej tury.",
          classPathId: "classPath:druid:druid_plomieni",
          level: 3,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_plomieni:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 133,
        text: "",
        classPathId: "classPath:druid:druid_plomieni",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_plomieni:7:zasklepienie_ran",
          kind: "pathOption",
          name: "Zasklepienie ran",
          page: 133,
          text: "„Orzeźwienie” przywraca swojemu celowi 1d4+1/20 INT Życia.",
          classPathId: "classPath:druid:druid_plomieni",
          level: 7,
        },
        {
          id: "pathOption:druid:druid_plomieni:7:natchnienie",
          kind: "pathOption",
          name: "Natchnienie",
          page: 133,
          text: "„Orzeźwienie” zwiększa szansę na sukces kolejnej akcji celu o 15.",
          classPathId: "classPath:druid:druid_plomieni",
          level: 7,
        },
        {
          id: "pathOption:druid:druid_plomieni:7:spalenie_dla_mocy",
          kind: "pathOption",
          name: "Spalenie dla mocy",
          page: 133,
          text: "tracisz dostęp do zdolności „Orzeźwienie”. Zyskujesz 1 PU. Możesz wybrać 1 z talentów 5-tego poziomu z drzewka Maga.",
          classPathId: "classPath:druid:druid_plomieni",
          level: 7,
          grants: [
            {
              kind: "choice",
              id: "extra_talent",
              options: [
                {
                  id: "kirys",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:mag:5:kirys",
                    },
                  ],
                },
                {
                  id: "mistrzostwo_w_rozdzkach",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:mag:5:mistrzostwo_w_rozdzkach",
                    },
                  ],
                },
                {
                  id: "tajemny_intelekt",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:mag:5:tajemny_intelekt",
                    },
                  ],
                },
                {
                  id: "ognisty_pocisk",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:mag:5:ognisty_pocisk",
                    },
                  ],
                },
              ],
            },
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
            },
            {
              kind: "abilityLoss",
              abilityId: "ability:odnowienie:orzezwienie",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_plomieni:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 133,
        text: "",
        classPathId: "classPath:druid:druid_plomieni",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_plomieni:13:dziki_duch",
          kind: "pathOption",
          name: "Dziki Duch",
          page: 133,
          text: "będąc w zwierzęcej formie możesz używać zdolności z Księgi Ognia Maga. Zwiększa WS o 4 i INT o 4.",
          classPathId: "classPath:druid:druid_plomieni",
          level: 13,
          grants: [
            { kind: "characteristic", stat: "WS", amount: 4 },
            { kind: "characteristic", stat: "INT", amount: 4 },
          ],
        },
        {
          id: "pathOption:druid:druid_plomieni:13:lot_feniksa",
          kind: "pathOption",
          name: "Lot Feniksa",
          page: 133,
          text: "wyskakujesz wysoko i opadasz w wybrane miejsce, zadając wszystkim w [[rozbłysku|keyword:rozblysk]] wokół ciebie 1d4+1/20 INT natychmiastowych obrażeń [[prawdziwych|keyword:prawdziwe]]. By można było użyć akcji, wymagana jest niezajęta przestrzeń przynajmniej 4 m wzwyż.",
          classPathId: "classPath:druid:druid_plomieni",
          level: 13,
          fields: {
            Typ: "translokacja",
            "Czas rzucania": "0,5 tury",
            Koszt: "4 Energii",
            Zasięg: "8 j.",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
            ],
            range: {
              base: 8,
            },
            castTime: {
              turns: 0.5,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_plomieni:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 133,
        text: "",
        classPathId: "classPath:druid:druid_plomieni",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_plomieni:16:portal_krainy_ognia",
          kind: "pathOption",
          name: "Portal Krainy Ognia",
          page: 133,
          text: "zyskujesz możliwość otwarcia portalu do Krainy Ognia. Ty i do 9 chętnych istot, które łączą swe ręce w kręgu, możecie przenieść się do Ognistego Wyłomu – bramy tej domeny. Rzucanie zdolności trwa 10 minut i wymaga zużycia 7 Kryształów Magicznych.",
          classPathId: "classPath:druid:druid_plomieni",
          level: 16,
        },
        {
          id: "pathOption:druid:druid_plomieni:16:przysiega_wladcy_plomieni_zadanie",
          kind: "pathOption",
          name: "Przysięga Władcy Płomieni (zadanie)",
          page: 133,
          text: "",
          classPathId: "classPath:druid:druid_plomieni",
          level: 16,
          fields: {
            Typ: "przywołanie",
            Szansa: "UM",
            Koszt: "4 Energii",
            "Czas rzucania": "1 tura",
          },
          activation: "zadanie",
          quest: {
            task: "Ostatecznie przypieczętuj swój związek z Płaszczyzną Żywiołu Ognia, udając się do niej i składając przysięgę oddania jej władcom.",
            reward:
              "- Przywołanie Żywiołaka Ognia – przywołujesz Żywiołaka Ognia. Utrzymuje się 4+1/20 INT tur.\n- Dar Ragnarosa – rzuty na ataki podstawowe, strzały podstawowe, zdolności i umiejętności bitewne, o wartościach 11, 22, 33, 44, 55, 66, 77, 88 i 99 przywracają Ci 3 punkty Energii, ale zadają Ci 2 punkty prawdziwych obrażeń.\n- Wygnanie – dotykasz istotę i wrzucasz ją do Krainy Ognia. Musi zdać przeciwstawny test na UM z rzucającym. Jeśli rzucający wygrywa, istota zostaje wygnana na 10 tur. Za każdą turę w obcej krainie otrzymuje 1d4 obrażeń prawdziwych. Jeśli istota nie teleportuje się z powrotem do materialnego świata, powróci sama po 10 turach. Jeśli istota umrze w Krainie Ognia, nigdy z niej nie powróci, a rzucający Druid jest świadomy jej zgonu",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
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
        id: "pathLevel:druid:druid_plomieni:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 133,
        text: "",
        classPathId: "classPath:druid:druid_plomieni",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_plomieni:21:siarkowe_plomienie",
          kind: "pathOption",
          name: "Siarkowe Płomienie",
          page: 133,
          text: "obrażenia od pocisków i zdolności natychmiastowych, jakie zadajesz, są zwiększone o 2. Zdolności w zakresie obrażeń krytycznych zadają 150% obrażeń.",
          classPathId: "classPath:druid:druid_plomieni",
          level: 21,
        },
        {
          id: "pathOption:druid:druid_plomieni:21:forma_ognistej_wiwerny",
          kind: "pathOption",
          name: "Forma Ognistej Wiwerny",
          page: 133,
          text: "możesz przemienić się w formę Ognistej Wiwerny.",
          classPathId: "classPath:druid:druid_plomieni",
          level: 21,
          fields: {
            Typ: "transformacja",
            "Czas rzucania": "1 tura",
            Koszt: "1 Energii na koniec każdej tury w tej formie",
            Szansa: "pewne",
          },
          mechanics: {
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
