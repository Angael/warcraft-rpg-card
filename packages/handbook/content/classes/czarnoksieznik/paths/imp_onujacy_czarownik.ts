import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:czarnoksieznik:imp_onujacy_czarownik",
    kind: "classPath",
    name: "Imp-onujący Czarownik",
    page: 152,
    images: [
      {
        src: "/wiki/images/classPath/czarnoksieznik_imp_onujacy_czarownik.avif",
        page: 152,
        width: 508,
        height: 598,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_imp_onujacy_czarownik_02.avif",
        page: 152,
        width: 545,
        height: 579,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_imp_onujacy_czarownik_03.avif",
        page: 152,
        width: 940,
        height: 354,
      },
    ],
    text: "",
    classId: "class:czarnoksieznik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:czarnoksieznik:imp_onujacy_czarownik:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 152,
        text: "",
        classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
        level: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:imp_onujacy_czarownik:1:imp_chowaniec",
          kind: "pathOption",
          name: "Imp Chowaniec",
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: -1,
              when: {
                active:
                  "pathOption:czarnoksieznik:imp_onujacy_czarownik:1:imp_chowaniec",
              },
            },
          ],
          page: 152,
          text: "Czarnoksiężnik otrzymuje Impa Chowańca (wybór z tabelki). Kiedy Imp ten jest przywołany, zmniejsza maksymalną Energię postaci o 1.\n\nImp ten nie znika, kiedy Czarnoksiężnik traci przytomność czy usypia, lecz jedynie w przypadku śmierci swego Pana lub gdy sam zostaje odwołany [1 tura, akcja „Inne”]. Jeśli Imp polegnie w walce, można go przyzwać ponownie [tego samego Demona] rzucając czar przez okres 5 minut.\n\nImp Chowaniec może oddalić się od Czarnoksiężnika na odległość do 1 kilometra.",
          summons: [
            {
              text: "Impa Chowańca",
              creatures: [
                "creature:imp_magik",
                "creature:imp_zlomiarz",
                "creature:podstepny_diabelek",
                "creature:imp_biurkowy",
              ],
            },
          ],
          classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
          level: 1,
          refs: ["table:tabela_demonicznego_towarzysza"],
        },
        {
          id: "pathOption:czarnoksieznik:imp_onujacy_czarownik:1:opt_2",
          kind: "pathOption",
          name: "+2 INT, +2 SPT",
          page: 152,
          text: "+2 INT, +2 SPT",
          classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:imp_onujacy_czarownik:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 152,
        text: "",
        classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
        level: 4,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:imp_onujacy_czarownik:4:prawdziwi_przyjaciele",
          kind: "pathOption",
          name: "Prawdziwi Przyjaciele",
          grants: [
            {
              kind: "derivedStat",
              stat: "courage",
              amount: 10,
              when: { situation: "fiveImps" },
            },
            {
              kind: "derivedStat",
              stat: "meleeHit",
              amount: 5,
              when: { situation: "fiveImps" },
            },
            {
              kind: "derivedStat",
              stat: "shotHit",
              amount: 5,
              when: { situation: "fiveImps" },
            },
            {
              kind: "derivedStat",
              stat: "throwHit",
              amount: 5,
              when: { situation: "fiveImps" },
            },
          ],
          page: 152,
          text: "jeśli kontrolujesz przynajmniej 5 Impów, twoja Odwaga rośnie o 10, a szansa na sukces akcji ofensywnych wzrasta o 5.",
          classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
          level: 4,
        },
        {
          id: "pathOption:czarnoksieznik:imp_onujacy_czarownik:4:opt_2",
          kind: "pathOption",
          name: "+3 STA lub +3 SPT",
          page: 152,
          text: "+3 STA lub +3 SPT",
          classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
          level: 4,
          grants: [
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "sta",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 3,
                    },
                  ],
                },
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
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:imp_onujacy_czarownik:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 152,
        text: "",
        classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
        level: 9,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:imp_onujacy_czarownik:9:nieprzewidziane_imp_likacje",
          kind: "pathOption",
          name: "Nieprzewidziane Imp-likacje",
          page: 152,
          text: "jeśli jeden z twoich Żałosnych Impów zada obrażenia wrogowi [wykonany zostanie rzut na obrażenia], zwiększy szansę na sukces kolejnej akcji ofensywnej wszystkich innych przywołanych przez Ciebie Impów o 5 [efekt nie kumuluje się].",
          classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
          level: 9,
        },
        {
          id: "pathOption:czarnoksieznik:imp_onujacy_czarownik:9:diabelska_imp_rowizacja",
          kind: "pathOption",
          name: "Diabelska imp-rowizacja",
          page: 152,
          text: "jeśli przynajmniej 2 Impy znajdują się w promieniu 3 j. od ciebie, twoja szansa na sukces umiejętności podstawowych rośnie o 10.",
          classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
          level: 9,
        },
        {
          id: "pathOption:czarnoksieznik:imp_onujacy_czarownik:9:dobrze_odzywione_impy",
          kind: "pathOption",
          name: "Dobrze odżywione Impy",
          page: 152,
          text: "zwiększasz Życie swoich Impów o 2, a ich Pancerz o 1.",
          classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
          level: 9,
        },
        {
          id: "pathOption:czarnoksieznik:imp_onujacy_czarownik:9:a_jakie_szybkie",
          kind: "pathOption",
          name: "A jakie szybkie !",
          page: 152,
          text: "każdy z twoich Impów może wykonać raz na turę darmowo akcję „Ruch”.",
          classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:imp_onujacy_czarownik:15",
        kind: "pathLevel",
        name: "Poziom 15",
        page: 152,
        text: "",
        classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
        level: 15,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:imp_onujacy_czarownik:15:mistrz_impow",
          kind: "pathOption",
          name: "Mistrz Impów",
          page: 152,
          text: "otrzymujesz jeden z poniższych talentów Czarnoksiężnika:\n- „Imp-onujący Ochroniarze (pasywna/zadanie)”\n- „Diabelski Krąg (aktywna)”\n- „Równo-Imp-rawnienie! (pasywna)”\n- „Impy, to muszą być Impy. (pasywna)”",
          classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
          level: 15,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:imp_onujacy_czarownik:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 152,
        text: "",
        classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
        level: 21,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:imp_onujacy_czarownik:21:imp_onujaca_zamiana",
          kind: "pathOption",
          name: "Imp-onująca Zamiana",
          page: 152,
          text: "kiedy masz przywołać Żałosnego Impa, możesz wybrać, by spróbować wezwać na jego miejsce innego przedstawiciela Impiego Rodzaju. Wykonujesz rzut d100 – w zależności od wyniku, masz szansę, by pojawił się potężniejszy Imp:\n- 01-06: Imp-ulsywna Matka\n- 07-12: Imp-erator\n- 13-40: Szef Impów\n- 41-70: Imp Kawalerzysta\n- 71-100: Żałosny Imp\n\nCzas [[przywołania|keyword:przywolanie]] tego Impa jest równy czasowi przywołania Żałosnego Impa, który miał się pojawić. Efektu możesz użyć jako akcji darmowej raz na 4 tury.",
          summons: [
            {
              text: "innego przedstawiciela Impiego Rodzaju",
              creatures: [
                "creature:imp_ulsywna_matka",
                "creature:imp_erator",
                "creature:szef_impow",
                "creature:imp_kawalerzysta",
                "creature:zalosny_imp",
              ],
            },
          ],
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na 4 tury",
          },
          classPathId: "classPath:czarnoksieznik:imp_onujacy_czarownik",
          level: 21,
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
  ],
  talentTiers: [],
};

export default data;
