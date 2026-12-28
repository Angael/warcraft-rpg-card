import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:druid:nauki_cenariusa",
    kind: "classPath",
    name: "Nauki Cenariusa",
    page: 127,
    images: [
      {
        src: "/wiki/images/classPath/druid_nauki_cenariusa.avif",
        page: 127,
        width: 611,
        height: 492,
      },
      {
        src: "/wiki/images/classPath/druid_nauki_cenariusa_02.avif",
        page: 127,
        width: 603,
        height: 401,
      },
      {
        src: "/wiki/images/classPath/druid_nauki_cenariusa_03.avif",
        page: 127,
        width: 268,
        height: 336,
      },
    ],
    text: "",
    classId: "class:druid",
  },
  levels: [
    {
      level: {
        id: "pathLevel:druid:nauki_cenariusa:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 127,
        text: "",
        classPathId: "classPath:druid:nauki_cenariusa",
        level: 1,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:nauki_cenariusa:1:druid_pazura",
          kind: "pathOption",
          name: "Druid Pazura",
          page: 127,
          text: "zwiększa Żywotność (STA) o 4. Rozpoczyna ze zdolnością „Forma Niedźwiedzia”.",
          classPathId: "classPath:druid:nauki_cenariusa",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:dzikosc:forma_niedzwiedzia",
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 4,
            },
          ],
        },
        {
          id: "pathOption:druid:nauki_cenariusa:1:druid_szponu",
          kind: "pathOption",
          name: "Druid Szponu",
          page: 127,
          text: "podnosi Percepcję (PER) o 5. Rozpoczyna ze zdolnością „Forma Wrony”.",
          classPathId: "classPath:druid:nauki_cenariusa",
          level: 1,
          grants: [
            { kind: "ability", abilityId: "ability:dzikosc:forma_wrony" },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 5,
            },
          ],
        },
        {
          id: "pathOption:druid:nauki_cenariusa:1:druid_ksiezyca",
          kind: "pathOption",
          name: "Druid Księżyca",
          page: 127,
          text: "podnosi Ducha (SPT) o 4. Rozpoczyna ze zdolnością „Księżycowy Ogień”.",
          classPathId: "classPath:druid:nauki_cenariusa",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:rownowaga:ksiezycowy_ogien",
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:nauki_cenariusa:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 127,
        text: "",
        classPathId: "classPath:druid:nauki_cenariusa",
        level: 3,
      },
      options: [
        {
          id: "pathOption:druid:nauki_cenariusa:3:bliskosc_natury",
          kind: "pathOption",
          name: "Bliskość Natury",
          page: 127,
          text: "otrzymujesz +3 SPT za każdą posiadaną przez siebie unikatową „Formę”.",
          classPathId: "classPath:druid:nauki_cenariusa",
          level: 3,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 0,
              per: {
                of: "knownAbilities",
                every: 1,
                times: 3,
                abilities: {
                  transformationOnly: true,
                  schoolIds: [
                    "abilitySchool:dzikosc",
                    "abilitySchool:ksiega_moczarow",
                  ],
                },
              },
            },
          ],
        },
        {
          id: "pathOption:druid:nauki_cenariusa:3:2_agy_2_sta",
          kind: "pathOption",
          name: "+2 AGY, +2 STA",
          page: 127,
          text: "+2 AGY, +2 STA",
          classPathId: "classPath:druid:nauki_cenariusa",
          level: 3,
          grants: [
            {
              kind: "characteristic",
              stat: "AGY",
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
        id: "pathLevel:druid:nauki_cenariusa:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 127,
        text: "",
        classPathId: "classPath:druid:nauki_cenariusa",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:nauki_cenariusa:7:dar_lunozwierza",
          kind: "pathOption",
          name: "Dar Lunozwierza",
          page: 127,
          text: "twoje Maksymalne Życie rośnie o 1+1/15 SPT. Kiedy przemieniasz się w formę Niedźwiedzia, możesz użyć 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], by przemienić się w Lunozwierza. Posiada on bonusy do statystyk z formy Niedźwiedzia, może jednak używać zdolności z innych Ksiąg niż Dzikość, a zasięg tych zdolności rośnie o 2 j.",
          classPathId: "classPath:druid:nauki_cenariusa",
          level: 7,
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 1,
              per: { of: "SPT", every: 15 },
            },
          ],
        },
        {
          id: "pathOption:druid:nauki_cenariusa:7:szmaragdowy_calun",
          kind: "pathOption",
          name: "Szmaragdowy Całun",
          page: 127,
          text: "zwiększa Maksymalną Energię o 1+1/20 STA. Po wejściu w jedną ze zwierzęcych form otrzymujesz do początku swojej następnej tury +1 Pancerza i 15% szansy na blok.",
          classPathId: "classPath:druid:nauki_cenariusa",
          level: 7,
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 1,
              per: { of: "STA", every: 20 },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:nauki_cenariusa:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 127,
        text: "",
        classPathId: "classPath:druid:nauki_cenariusa",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:nauki_cenariusa:13:basniowy_ogien",
          kind: "pathOption",
          name: "Baśniowy Ogień",
          page: 127,
          text: "zmniejszasz Pancerz wybranego celu o 3 na 1+1/20 SPT tur (celu). Można użyć raz na 4 tury",
          classPathId: "classPath:druid:nauki_cenariusa",
          level: 13,
          fields: {
            Typ: "natychmiastowe",
            Koszt: "3 Energii",
            "Czas rzucania": "1 tura",
            Zasięg: "8+1/20 PER",
            Szansa: "UM+15",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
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
              turns: 1,
            },
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:druid:nauki_cenariusa:13:opiekun_kniei",
          kind: "pathOption",
          name: "Opiekun Kniei",
          page: 127,
          text: "jeśli kontrolujesz przynajmniej 3 Sadzonki lub Drzewce, jako darmową akcję raz na turę możesz przywrócić wybranej istocie przywołanej [swojej] d6+1/20 SPT punktów Życia.",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na turę",
          },
          classPathId: "classPath:druid:nauki_cenariusa",
          level: 13,
          mechanics: {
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
          id: "pathOption:druid:nauki_cenariusa:13:rownowaga_w_naturze",
          kind: "pathOption",
          name: "Równowaga w Naturze",
          page: 127,
          text: "atak podstawowy w formie zwierzęcej zwiększa obrażenia kolejnego „Księżycowego Ognia” o 1+1/20 SPT [może się kumulować maksymalnie 3 razy].",
          classPathId: "classPath:druid:nauki_cenariusa",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:nauki_cenariusa:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 127,
        text: "",
        classPathId: "classPath:druid:nauki_cenariusa",
        level: 17,
      },
      options: [
        {
          id: "pathOption:druid:nauki_cenariusa:17:rytual_arcydruida_zadanie",
          kind: "pathOption",
          name: "Rytuał Arcydruida (zadanie)",
          page: 127,
          text: "",
          classPathId: "classPath:druid:nauki_cenariusa",
          level: 17,
          activation: "zadanie",
          quest: {
            task: "Umocnij swój związek z naturą przy jednym z Drzew Świata.",
            reward:
              "Wybierz 1 z poniższych:\n- Nordrassil, Korona Niebios – twoje ciało przestaje się starzeć. Nie musisz jeść, pić ani spać, lecz możesz czerpać z nich korzyści. Jeśli w turze wydałeś co najmniej 4 punkty Energii, przywracasz sobie 1d4 punkty Życia. Jeśli w turze utraciłeś przynajmniej 4 punkty Życia, regenerujesz na jej koniec 1d4 Energii.\n- Shaladrassil, Korona Snów – otrzymujesz dostęp do wszystkich zdolności 3. Kręgu Druida. Dodatkowo zyskujesz 3 PU.\n- Teldrassil, Korona Ziemi – twoje Maksymalne Życie rośnie o 1+1/15 SPT. Twoja Maksymalna Energia rośnie o 1+1/15 STA.",
          },
          grants: [
            {
              kind: "choice",
              id: "drzewo_swiata",
              options: [
                {
                  id: "nordrassil",
                  label: "Nordrassil, Korona Niebios",
                  grants: [],
                },
                {
                  id: "shaladrassil",
                  label: "Shaladrassil, Korona Snów",
                  grants: [
                    {
                      kind: "schoolCircle",
                      schoolId: "abilitySchool:rownowaga",
                      circle: 3,
                    },
                    {
                      kind: "schoolCircle",
                      schoolId: "abilitySchool:dzikosc",
                      circle: 3,
                    },
                    {
                      kind: "schoolCircle",
                      schoolId: "abilitySchool:odnowienie",
                      circle: 3,
                    },
                    { kind: "points", pool: "generalPu", amount: 3 },
                  ],
                },
                {
                  id: "teldrassil",
                  label: "Teldrassil, Korona Ziemi",
                  grants: [
                    {
                      kind: "resourceMax",
                      resource: "health",
                      amount: 1,
                      per: { of: "SPT", every: 15 },
                    },
                    {
                      kind: "resourceMax",
                      resource: "energy",
                      amount: 1,
                      per: { of: "STA", every: 15 },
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
        id: "pathLevel:druid:nauki_cenariusa:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 127,
        text: "",
        classPathId: "classPath:druid:nauki_cenariusa",
        level: 21,
      },
      options: [
        {
          id: "pathOption:druid:nauki_cenariusa:21:cyklon",
          kind: "pathOption",
          name: "Cyklon",
          page: 127,
          text: "przyzywasz na lokalizację potężną Trąbę Powietrzną (2x2 pola). Przesuwa się powoli, zadając przylegającym do siebie celom obrażenia [przebijające] na koniec każdej swojej tury. Jeśli cel jest średni lub mniejszy, trąba odrzuca go o 1d4+1 j. Nie można jej zniszczyć, można za to odczarować. Utrzymuje się 3+1/20 INT tur.\n\n### Efekty\n\n- Wiatry – na koniec tury ma 91% szansy na zadanie w [[rozbłysku|keyword:rozblysk]] 1d8+1/20 SPT [[przebijających|keyword:przebijajace]], natychmiastowych obrażeń.",
          classPathId: "classPath:druid:nauki_cenariusa",
          level: 21,
          fields: {
            Typ: "przywołanie",
            Koszt: "8 Energii",
            Zasięg: "10 + 1/20 PER",
            Szansa: "UM+10",
            "Czas rzucania": "1 tura",
            Życie: "niezniszczalny",
            Ruch: "2/-/-",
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
                per: 20,
              },
            },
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
