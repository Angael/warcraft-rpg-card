import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:paladyn:lamacz_zaklec",
    kind: "classPath",
    name: "Łamacz Zaklęć",
    page: 73,
    images: [
      {
        src: "/wiki/images/classPath/paladyn_lamacz_zaklec.avif",
        page: 73,
        width: 601,
        height: 533,
      },
      {
        src: "/wiki/images/classPath/paladyn_lamacz_zaklec_02.avif",
        page: 73,
        width: 607,
        height: 602,
      },
    ],
    text: "",
    classId: "class:paladyn",
  },
  levels: [
    {
      level: {
        id: "pathLevel:paladyn:lamacz_zaklec:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 73,
        text: "",
        classPathId: "classPath:paladyn:lamacz_zaklec",
        level: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:lamacz_zaklec:1:lowca_magow",
          kind: "pathOption",
          name: "Łowca Magów",
          page: 73,
          text: "zwiększa Percepcję (PER) o 5. Rozpoczynasz z umiejętnością „Wyczucie Aury (2)”.",
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:wyczucie_aury",
              rank: 2,
              firstRank: 2,
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 5,
            },
          ],
        },
        {
          id: "pathOption:paladyn:lamacz_zaklec:1:spalanie_energii",
          kind: "pathOption",
          name: "Spalanie Energii",
          page: 73,
          text: "twoje [[ataki podstawowe|keyword:atak_podstawowy]] niszczą 2 punkty [[Energii|keyword:energia]] trafionemu celowi.",
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 1,
        },
        {
          id: "pathOption:paladyn:lamacz_zaklec:1:ochrona_od_magii",
          kind: "pathOption",
          name: "Ochrona od Magii",
          page: 73,
          text: "możesz zwiększyć [[Odporność na Magię|keyword:odpornosc_na_magie]] celu w zasięgu do 8+1/10 SPT j. o wartość równą 1d4-1+1/15 INT. Efekt działa do początku kolejnej tury Paladyna. Czas rzucania tej akcji to 0,5 tury, jej koszt to 2 [[Energii|keyword:energia]], a szansa na sukces wynosi UM+10. Można użyć na sobie.",
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 1,
        },
        {
          id: "pathOption:paladyn:lamacz_zaklec:1:opt_4",
          kind: "pathOption",
          name: "+2 INT, +2 STA",
          page: 73,
          text: "+2 INT, +2 STA",
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:lamacz_zaklec:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 73,
        text: "",
        classPathId: "classPath:paladyn:lamacz_zaklec",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:lamacz_zaklec:4:rozproszenie_magii",
          kind: "pathOption",
          name: "Rozproszenie Magii",
          page: 73,
          text: "otrzymujesz zdolność „Oczyszczenie”. Umożliwia użycie zdolności na wrogu, co powoduje zadanie mu [[obrażeń prawdziwych|keyword:prawdziwe]] o wartości uzdrowienia, jak również może (ocenia Mistrz Gry) powodować usunięcie z celu 1 pozytywnego efektu magicznego.",
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 4,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:swiatlo:oczyszczenie",
            },
          ],
        },
        {
          id: "pathOption:paladyn:lamacz_zaklec:4:zaklocajacy_cios",
          kind: "pathOption",
          name: "Zakłócający Cios",
          page: 73,
          text: "jako akcja darmowa możesz wzmocnić swój kolejny „Cios Krzyżowca” tak, by spowodował on u istoty, która otrzymała od niego obrażenia, rzut na „Koncentrację” z bonusem +10 - jeśli go nie zda, cel zostaje wyciszony na 1 turę. Efektu można użyć raz na 4 tury.",
          fields: {
            "Czas rzucania": "darmowe",
          },
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 4,
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:lamacz_zaklec:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 73,
        text: "",
        classPathId: "classPath:paladyn:lamacz_zaklec",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:lamacz_zaklec:9:znajomosc_wroga",
          kind: "pathOption",
          name: "Znajomość wroga",
          page: 73,
          text: "Zyskujesz dostęp do zdolności pierwszego Kręgu z ksiąg Ognia i Magii Tajemnej Maga. Otrzymujesz 3 PU do wydania na zdolności z tych ksiąg.",
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 9,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_ognia",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_mocy_tajemnych",
              maxCircle: 1,
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: [
                "abilitySchool:ksiega_ognia",
                "abilitySchool:ksiega_mocy_tajemnych",
              ],
            },
          ],
        },
        {
          id: "pathOption:paladyn:lamacz_zaklec:9:tarcza_swiatla",
          kind: "pathOption",
          name: "Tarcza Światła",
          page: 73,
          text: "jeśli używasz tarczy, twoja szansa na blok rośnie o 1+1/15 INT. Zmniejsza koszt użycia „Ochrony od Magii” o 1 [[Energii|keyword:energia]].",
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 9,
          grants: [
            {
              kind: "derivedStat",
              stat: "blockChance",
              amount: 1,
              when: { gear: "shield" },
              per: { of: "INT", every: 15 },
            },
          ],
        },
        {
          id: "pathOption:paladyn:lamacz_zaklec:9:strefa_kontroli",
          kind: "pathOption",
          name: "Strefa Kontroli",
          page: 73,
          text: "jeśli cel w zasięgu 8+1/10 SPT j. rzuca zdolność, której szansa na sukces liczona jest z UM, możesz przed ukończeniem jego rzucania użyć swojej reakcji, w celu podjęcia próby użycia „Ochrony od Magii” na siebie lub inny cel.",
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:lamacz_zaklec:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 73,
        text: "",
        classPathId: "classPath:paladyn:lamacz_zaklec",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:lamacz_zaklec:16:pocisk_spalenia_many",
          kind: "pathOption",
          name: "Pocisk Spalenia Many",
          page: 73,
          text: "możesz wysłać we wroga [[pocisk|keyword:pocisk]], który po trafieniu zada mu [[obrażenia prawdziwe|keyword:prawdziwe]] o wartości 1d4+1/20 SPT i spali mu tyle samo [[Energii|keyword:energia]].",
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 16,
          fields: {
            Typ: "pocisk, prawdziwe",
            Obrażenia: "1d4+1/20 SPT",
            Koszt: "2 Energii",
            "Czas rzucania": "0,5 tury",
            Zasięg: "8+1/20 PER",
            Szansa: "UM+5",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
            range: {
              base: 8,
              scale: {
                characteristic: "PER",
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
          id: "pathOption:paladyn:lamacz_zaklec:16:blyskawiczna_ochrona_przed_magia",
          kind: "pathOption",
          name: "Błyskawiczna Ochrona przed Magią",
          page: 73,
          text: "zwiększa Inteligencję (INT) Łamacza Zaklęć o 4. Kiedy twój [[atak podstawowy|keyword:atak_podstawowy]] zada obrażenia wrogowi, możesz użyć jednorazowo „Ochrony od Magii” jako akcji darmowej.",
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 16,
          grants: [{ kind: "characteristic", stat: "INT", amount: 4 }],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:lamacz_zaklec:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 73,
        text: "",
        classPathId: "classPath:paladyn:lamacz_zaklec",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:lamacz_zaklec:22:nieprzenikniona_ochrona",
          kind: "pathOption",
          name: "Nieprzenikniona Ochrona",
          page: 73,
          text: "Łamacz Zaklęć zyskuje na stałe 1 punkt Odporności na Magię. Kiedy cel objęty „Ochroną od Magii” otrzymuje [[obrażenia prawdziwe|keyword:prawdziwe]] od zdolności, liczą się one dla niego jako [[obrażenia przebijające|keyword:przebijajace]].",
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 22,
          grants: [{ kind: "derivedStat", stat: "resistance", amount: 1 }],
        },
        {
          id: "pathOption:paladyn:lamacz_zaklec:22:lamiaca_pieczec",
          kind: "pathOption",
          name: "Łamiąca Pieczęć",
          page: 73,
          text: "gdy widoczny przez ciebie wróg w zasięgu 10+1/10 PER j. używa zdolności, której szansa na sukces liczona jest z UM, możesz jako reakcja próbować stłamsić magię w jego rękach, wykonując test przeciwstawny – twoje UM+30, przeciwko jego UM.\n\nW przypadku twojej przewagi stopni sukcesu, wróg zużywa całe zasoby oraz czas rzucania, jednak bez żadnego efektu. Jeśli osiągnąłeś przynajmniej 5 stopni sukcesu w tym teście, refundujesz reakcję, a cel otrzyma karę do UM o wysokości -20 na 3 tury. Reakcji można użyć raz na 5 tur, kosztem 4 [[Energii|keyword:energia]].",
          fields: {
            Typ: "reakcja",
            Koszt: "4 Energii",
            Zasięg: "10+1/10 PER",
            Odnowienie: "raz na 5 tur",
          },
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 22,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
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
            cooldown: {
              every: 5,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:paladyn:lamacz_zaklec:22:kat_magow",
          kind: "pathOption",
          name: "Kat Magów",
          page: 73,
          text: "[[atak podstawowy|keyword:atak_podstawowy]], który zadał obrażenia wrogowi (cel otrzymał przynajmniej 1 punkt obrażeń), wywołuje u niego rzut na „Koncentrację” - przy porażce, cel zostaje wyciszony na 1 turę.\n\nJeśli atak wzmocniony był „Zakłócającym Ciosem”, szansa na sukces zdania tego testu na „Koncentrację” spada o 20 (cel nie wykonuje jednak osobnego rzutu dyktowanego „Zakłócającym Ciosem”).",
          classPathId: "classPath:paladyn:lamacz_zaklec",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
