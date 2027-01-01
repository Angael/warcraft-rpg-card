import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:druid:druid_kla",
    kind: "classPath",
    name: "Druid Kła",
    page: 135,
    images: [
      {
        src: "/wiki/images/classPath/druid_druid_kla.avif",
        page: 135,
        width: 548,
        height: 503,
      },
      {
        src: "/wiki/images/classPath/druid_druid_kla_02.avif",
        page: 135,
        width: 547,
        height: 690,
      },
    ],
    text: "",
    classId: "class:druid",
  },
  levels: [
    {
      level: {
        id: "pathLevel:druid:druid_kla:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 135,
        text: "",
        classPathId: "classPath:druid:druid_kla",
        level: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_kla:1:wezowe_formy",
          kind: "pathOption",
          name: "Wężowe Formy",
          page: 135,
          text: '„Forma Kota” zmienia się w Formę Kobry. W tej formie trafienia krytyczne nakładają Jad Węża, która zada celowi na początku jego tury 1d4 [[prawdziwych|keyword:prawdziwe]] obrażeń (utrzymuje się przez 2 kolejne tury celu).\n\n"Forma Niedźwiedzia" zmienia się w "Formę Żmiji", zwiększając szansę na Unik o 5 i zapewniając Ochronę (10).\n\nKażda z form zapewnia również podstawowe efekty Formy Kota i Niedźwiedzia, oraz umożliwia użycie talentu "Strzał Kobry" łowcy jako strzał bronią miotaną (szansa BS+MBB+5) podczas przebywania w obu formach.\n\nObrażenia w czasie „Strzału Kobry” równe są wartości Jadu Węża, oraz liczą się jako objęcie istoty tym jadem (na potrzeby synergii).',
          classPathId: "classPath:druid:druid_kla",
          level: 1,
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:dzikosc:forma_kota",
              rename: "Forma Kobry",
              text: "Przemienia Druida w Formę Kobry. Powrót do postaci bazowej zabiera 0,5 tury.\n\nW tej formie trafienia krytyczne nakładają Jad Węża, która zada celowi na początku jego tury 1d4 prawdziwych obrażeń (utrzymuje się przez 2 kolejne tury celu).\n\nForma zapewnia również podstawowe efekty Formy Kota (statystyki poniżej) i liczy się jako ona przy zdolnościach, które jej wymagają, oraz umożliwia użycie talentu „Strzał Kobry” łowcy jako strzał bronią miotaną (szansa BS+MBB+5). Obrażenia w czasie „Strzału Kobry” równe są wartości Jadu Węża, oraz liczą się jako objęcie istoty tym jadem (na potrzeby synergii).\n\nMożna wykonywać jedynie zdolności z księgi Dzikości oraz typu „Inne”. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.",
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:dzikosc:forma_niedzwiedzia",
              rename: "Forma Żmiji",
              text: "Przemienia Druida w Formę Żmiji. Powrót do postaci bazowej zabiera 0,5 tury.\n\nW tej formie szansa na Unik zwiększa się o 5, a Druid zyskuje Ochronę (10).\n\nForma zapewnia również podstawowe efekty Formy Niedźwiedzia (statystyki poniżej) i liczy się jako ona przy zdolnościach, które jej wymagają, oraz umożliwia użycie talentu „Strzał Kobry” łowcy jako strzał bronią miotaną (szansa BS+MBB+5). Obrażenia w czasie „Strzału Kobry” równe są wartości Jadu Węża, oraz liczą się jako objęcie istoty tym jadem (na potrzeby synergii).\n\nMożna wykonywać jedynie zdolności z księgi Dzikości oraz typu „Inne”. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.",
            },
            {
              kind: "skillChance",
              skillId: "skill:unik",
              amount: 5,
              when: { active: "ability:dzikosc:forma_niedzwiedzia" },
            },
          ],
        },
        {
          id: "pathOption:druid:druid_kla:1:moc_natury",
          kind: "pathOption",
          name: "Moc natury",
          page: 135,
          text: "zyskujesz dostęp do 1-wszego i 2giego kręgu Księgi Wiatru Szamana. Otrzymujesz zdolność „Pocisk Błyskawic” z tej księgi.",
          classPathId: "classPath:druid:druid_kla",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:powietrze:pocisk_blyskawic",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:powietrze",
              maxCircle: 2,
            },
          ],
        },
        {
          id: "pathOption:druid:druid_kla:1:5_int_2_agy_2_spt",
          kind: "pathOption",
          name: "+5 INT, +2 AGY, -2 SPT",
          page: 135,
          text: "+5 INT, +2 AGY, -2 SPT",
          classPathId: "classPath:druid:druid_kla",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 5,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: -2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_kla:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 135,
        text: "",
        classPathId: "classPath:druid:druid_kla",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_kla:4:placzace_weze",
          kind: "pathOption",
          name: "Plączące węże",
          page: 135,
          text: "zdolności „Żywe Korzenie”, „Oplątujące Korzenie” i „Strefa Korzeni” oplątują wrogów wężami zamiast korzeni, nakładając Jad Węża przy trafieniu. Obrażenia te nie powodują przerwania [[Spętania|keyword:spetanie]].",
          classPathId: "classPath:druid:druid_kla",
          level: 4,
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:odnowienie:zywe_korzenie",
              note: "oplątują wrogów wężami zamiast korzeni, nakładając Jad Węża przy trafieniu. Obrażenia te nie powodują przerwania Spętania.",
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:odnowienie:oplatujace_korzenie",
              note: "oplątują wrogów wężami zamiast korzeni, nakładając Jad Węża przy trafieniu. Obrażenia te nie powodują przerwania Spętania.",
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:odnowienie:strefa_korzeni",
              note: "oplątują wrogów wężami zamiast korzeni, nakładając Jad Węża przy trafieniu. Obrażenia te nie powodują przerwania Spętania.",
            },
          ],
        },
        {
          id: "pathOption:druid:druid_kla:4:grom_z_jasnego_nieba",
          kind: "pathOption",
          name: "Grom z jasnego nieba",
          page: 135,
          text: "po użyciu zdolności „Słoneczny Blask” lub „Księżycowy Ogień”, możesz rzucić „Pocisk Błyskawic” w tej turze za 0,5 tury. Na poziomie 10-tym można użyć Rozwidlonej Błyskawicy zamiast Pocisku Błyskawic.",
          classPathId: "classPath:druid:druid_kla",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_kla:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 135,
        text: "",
        classPathId: "classPath:druid:druid_kla",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_kla:9:druidyczny_sen",
          kind: "pathOption",
          name: "Druidyczny Sen",
          page: 135,
          text: "wywołujesz Uśpienie (10) u wybranej istoty. Można użyć raz na 5 tur na celu.",
          fields: {
            Typ: "natychmiastowe",
            "Czas rzucania": "0,5 tury",
            Koszt: "2 Energii",
            Szansa: "UM+10",
            Zasięg: "12 j.",
            Odnowienie: "raz na 5 tur na cel",
          },
          classPathId: "classPath:druid:druid_kla",
          level: 9,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
            range: {
              base: 12,
            },
            castTime: {
              turns: 0.5,
            },
          },
        },
        {
          id: "pathOption:druid:druid_kla:9:dusiciel",
          kind: "pathOption",
          name: "Dusiciel",
          page: 135,
          text: "gdy znajdujesz się w Formie Kobry lub Żmiji, po skutecznym ataku możesz wykonać darmowy rzut na „Sztuki Walki”, by owinąć się wokół swojej ofiary, powodując [[Spętanie|keyword:spetanie]] jej oraz siebie (do czasu wyswobodzenia się ofiary, lub gdy puścisz ją za 0,5 tury). Zadanie obrażeń nie przerywa tego Spętania.",
          classPathId: "classPath:druid:druid_kla",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_kla:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 135,
        text: "",
        classPathId: "classPath:druid:druid_kla",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_kla:12:weze_to_musza_byc_weze",
          kind: "pathOption",
          name: "Węże, to muszą być węże",
          page: 135,
          text: "otrzymujesz zdolność „Sadzonka”. Zamiast Sadzonek, zdolność przyzywa śpiące Węże o tych samych statystykach, których zasięg ruchu wynosi 4/7/-, a po zadaniu obrażeń, nakładają Jad Węża.",
          classPathId: "classPath:druid:druid_kla",
          level: 12,
          grants: [
            { kind: "ability", abilityId: "ability:odnowienie:sadzonki" },
            {
              kind: "modifyAbility",
              abilityId: "ability:odnowienie:sadzonki",
              words: [
                { was: "3 Sadzonki", now: "3 śpiące Węże" },
                {
                  was: "Kiedy Sadzonki obudzą się",
                  now: "Kiedy Węże obudzą się",
                },
              ],
              summons: [
                {
                  text: "3 śpiące Węże",
                  creatures: [
                    "pathOption:druid:druid_kla:12:weze_to_musza_byc_weze",
                  ],
                  count: 3,
                },
              ],
              note: "Zamiast Sadzonek, zdolność przyzywa śpiące Węże o tych samych statystykach, których zasięg ruchu wynosi 4/7/-, a po zadaniu obrażeń, nakładają Jad Węża.",
            },
          ],
        },
        {
          id: "pathOption:druid:druid_kla:12:zwinne_wicie",
          kind: "pathOption",
          name: "Zwinne wicie",
          grants: [
            {
              kind: "movement",
              movement: 1,
              charge: 1,
              run: 1,
              when: { active: "ability:dzikosc:forma_kota" },
            },
            {
              kind: "movement",
              movement: 1,
              charge: 1,
              run: 1,
              when: { active: "ability:dzikosc:forma_niedzwiedzia" },
            },
          ],
          page: 135,
          text: "gdy znajdujesz się w Formie Kobry lub Żmiji, twój zasięg ruchów zwiększa się o +1/+1/+1, jak również nie wywołujesz Ataków Okazji.",
          classPathId: "classPath:druid:druid_kla",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_kla:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 135,
        text: "",
        classPathId: "classPath:druid:druid_kla",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_kla:17:paraliz",
          kind: "pathOption",
          name: "Paraliż",
          page: 135,
          text: "zadanie obrażeń zdolnością z księgi Wiatru Szamana istocie objętą Jadem Węża przedłuży czas działania Jadu o 1 turę oraz nałoży [[Spętanie|keyword:spetanie]].",
          classPathId: "classPath:druid:druid_kla",
          level: 17,
        },
        {
          id: "pathOption:druid:druid_kla:17:gruczoly_jadowe",
          kind: "pathOption",
          name: "Gruczoły Jadowe",
          page: 135,
          text: "zwiększa obrażenia Jadu Węża do 1d6.",
          classPathId: "classPath:druid:druid_kla",
          level: 17,
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:dzikosc:forma_kota",
              words: [
                {
                  was: "1d4 prawdziwych obrażeń",
                  now: "1d6 prawdziwych obrażeń",
                },
              ],
              note: "zwiększa obrażenia Jadu Węża do 1d6.",
            },
            {
              kind: "modifyAbility",
              abilityId: "pathOption:druid:druid_kla:1:wezowe_formy",
              words: [
                {
                  was: "1d4 prawdziwych obrażeń",
                  now: "1d6 prawdziwych obrażeń",
                },
              ],
              note: "zwiększa obrażenia Jadu Węża do 1d6.",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_kla:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 135,
        text: "",
        classPathId: "classPath:druid:druid_kla",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_kla:22:objecia_koszmaru",
          kind: "pathOption",
          name: "Objęcia Koszmaru",
          page: 135,
          text: "wyzwalasz potężną Energię wypaczonego Szmaragdowego Koszmaru, wykrzywiając okoliczną naturę i mutując zwierzęta.\n\nObejmujesz Uśpieniem (10) wszystkie istoty w zasięgu 10 j., nie licząc siebie i twoich istot przywołanych. Istoty śniące otrzymują 1d8+2 [[prawdziwych|keyword:prawdziwe]] obrażeń i 1 Szaleństwa na początku swojej tury. Można użyć raz na dzień.",
          fields: {
            Typ: "natychmiastowe",
            "Czas rzucania": "1 tura",
            Koszt: "10 Energii",
            Szansa: "UM-10",
            Zasięg: "10 j.",
          },
          classPathId: "classPath:druid:druid_kla",
          level: 22,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 10,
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
              unit: "day",
            },
          },
        },
        {
          id: "pathOption:druid:druid_kla:22:oczyszczony_druid_kla",
          kind: "pathOption",
          name: "Oczyszczony Druid Kła",
          page: 135,
          text: "wypierasz moce Koszmaru, skupiając się na swoim przeznaczeniu – przywracaniu natury do swojej świetności. Wokół Ciebie (10 j.) wyrastają kwiaty, krzewy, ziemia staje się żyzna, a źródła czyste.\n\nWszystkie istoty na obszarze odzyskują 2d4 Życia i 1d4 Energii przez kolejne 3 tury. Przywołujesz 2d4 uśpionych Sadzonek oraz 1d4 Drzewców na okres 10 tur. Można użyć raz na dzień.",
          summons: [
            {
              text: "2d4 uśpionych Sadzonek",
              creatures: ["creature:sadzonka"],
              count: "2d4",
            },
            {
              text: "1d4 Drzewców",
              creatures: ["creature:drzewiec"],
              count: "1d4",
            },
          ],
          classPathId: "classPath:druid:druid_kla",
          level: 22,
          fields: {
            Typ: "natychmiastowe",
            "Czas rzucania": "1 tura",
            Koszt: "10 Energii",
            Szansa: "UM-10",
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
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
