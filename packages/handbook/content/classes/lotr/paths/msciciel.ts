import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:lotr:msciciel",
    kind: "classPath",
    name: "Mściciel",
    page: 91,
    images: [
      {
        src: "/wiki/images/classPath/lotr_msciciel.avif",
        page: 91,
        width: 494,
        height: 571,
      },
      {
        src: "/wiki/images/classPath/lotr_msciciel_02.avif",
        page: 91,
        width: 577,
        height: 487,
      },
      {
        src: "/wiki/images/classPath/lotr_msciciel_03.avif",
        page: 91,
        width: 561,
        height: 720,
      },
    ],
    text: "",
    classId: "class:lotr",
  },
  levels: [
    {
      level: {
        id: "pathLevel:lotr:msciciel:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 91,
        text: "",
        classPathId: "classPath:lotr:msciciel",
        level: 12,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:lotr:msciciel:12:spetanie",
          kind: "pathOption",
          name: "Spętanie",
          page: 91,
          text: "wyprowadzenie ataku okazji w cel, który został przez Ciebie trafiony [[atakiem podstawowym|keyword:atak_podstawowy]] w twojej ostatniej turze, jest [[reakcją|keyword:reakcja]] darmową.",
          classPathId: "classPath:lotr:msciciel",
          level: 12,
        },
        {
          id: "pathOption:lotr:msciciel:12:deszcz_ostrzy",
          kind: "pathOption",
          name: "Deszcz Ostrzy",
          page: 91,
          text: "„Wachlarz Ostrzy” może zadawać obrażenia krytyczne. Dodatkowo zwiększa jego szansę na sukces o 10.",
          classPathId: "classPath:lotr:msciciel",
          level: 12,
        },
        {
          id: "pathOption:lotr:msciciel:12:okaleczajace_uderzenia",
          kind: "pathOption",
          name: "Okaleczające Uderzenia",
          page: 91,
          text: "[[ataki podstawowe|keyword:atak_podstawowy]] nakładają na swój cel [[spowolnienie|keyword:spowolnienie_x_y]] (1,1). Skuteczność spowolnienia może się kumulować, lecz nie czas.",
          classPathId: "classPath:lotr:msciciel",
          level: 12,
        },
        {
          id: "pathOption:lotr:msciciel:12:ciagla_gotowosc",
          kind: "pathOption",
          name: "Ciągła Gotowość",
          page: 91,
          text: "[[atak podstawowy|keyword:atak_podstawowy]] „Kontrataku” zadaje obrażenia zwiększone o 1+1/15 PER.",
          classPathId: "classPath:lotr:msciciel",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:msciciel:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 91,
        text: "",
        classPathId: "classPath:lotr:msciciel",
        level: 1,
      },
      options: [
        {
          id: "pathOption:lotr:msciciel:1:uderzenie_cieni",
          kind: "pathOption",
          name: "Uderzenie Cieni",
          page: 91,
          text: "możesz dopłacić 2 [[punkty Energii|keyword:energia]], by akcje „Szarża” lub „Bieg” spowodowały teleportację na swoją pozycję [nie generując ataków okazji]. Musisz widzieć cel tych akcji.",
          classPathId: "classPath:lotr:msciciel",
          level: 1,
        },
        {
          id: "pathOption:lotr:msciciel:1:3_ws",
          kind: "pathOption",
          name: "+3 WS",
          page: 91,
          text: "+3 WS",
          classPathId: "classPath:lotr:msciciel",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
              amount: 3,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:msciciel:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 91,
        text: "",
        classPathId: "classPath:lotr:msciciel",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:msciciel:17:zemsta",
          kind: "pathOption",
          name: "„Zemsta!”",
          page: 91,
          text: "zranienie wroga trafieniem krytycznym przywraca Mścicielowi 2 punkty [[Życia|keyword:zycie]].",
          classPathId: "classPath:lotr:msciciel",
          level: 17,
        },
        {
          id: "pathOption:lotr:msciciel:17:mniejszy_bol",
          kind: "pathOption",
          name: "Mniejszy ból",
          page: 91,
          text: "otrzymanie obrażeń zwiększa [[Pancerz|keyword:pancerz]] Mściciela o 1 do początku jego kolejnej tury [nie kumuluje się].",
          classPathId: "classPath:lotr:msciciel",
          level: 17,
        },
        {
          id: "pathOption:lotr:msciciel:17:ostroznosc",
          kind: "pathOption",
          name: "Ostrożność",
          page: 91,
          text: "zwiększa szansę na sukces [[reakcji|keyword:reakcja]] „Parada” i „Unik” o 5.",
          classPathId: "classPath:lotr:msciciel",
          level: 17,
          grants: [
            { kind: "skillChance", skillId: "skill:parada", amount: 5 },
            { kind: "skillChance", skillId: "skill:unik", amount: 5 },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:msciciel:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 91,
        text: "",
        classPathId: "classPath:lotr:msciciel",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:msciciel:21:awatar_zemsty",
          kind: "pathOption",
          name: "Awatar Zemsty",
          page: 91,
          text: "na okres 3 tur przywołujesz swoją kopię. Rzucasz osobno na inicjatywę dla Awatara. Awatar dzieli z tobą [[Życie|keyword:zycie]] i [[Energię|keyword:energia]], ale może wykonywać wszystkie akcje co ty [z karą -30 do szans sukcesu] i reakcje [z karą -15].\n\n[[Przywołanie|keyword:przywolanie]] to akcja o czasie rzucania 0,5 tury, którą można użyć raz na dzień. Awatar ma swoją pierwszą turę w kolejnej kolejce.",
          fields: {
            Typ: "przywołanie",
            "Czas rzucania": "0,5 tury",
            Odnowienie: "raz na dzień",
          },
          classPathId: "classPath:lotr:msciciel",
          level: 21,
          mechanics: {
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
          id: "pathOption:lotr:msciciel:21:upadly_straznik",
          kind: "pathOption",
          name: "Upadły Strażnik",
          page: 91,
          text: "Mściciel otrzymuje dostęp do zdolności 1. i 2. Kręgu z Księgi Magii Chaosu. Otrzymujesz jednorazowo 4 PU do wydania na zdolności z tejże Księgi.",
          classPathId: "classPath:lotr:msciciel",
          level: 21,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_magii_chaosu",
              maxCircle: 2,
            },
            {
              kind: "abilityPoints",
              amount: 4,
              schoolIds: ["abilitySchool:ksiega_magii_chaosu"],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:msciciel:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 91,
        text: "",
        classPathId: "classPath:lotr:msciciel",
        level: 3,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:msciciel:3:obronca_ucisnionych",
          kind: "pathOption",
          name: "Obrońca Uciśnionych",
          page: 91,
          text: "za każdym razem, kiedy sprzymierzeniec otrzymuje obrażenia (nie istota przywołana), regenerujesz 1 [[punkt Energii|keyword:energia]] (maksymalnie 3+1/5 SPT Energii na 10 minut).",
          classPathId: "classPath:lotr:msciciel",
          level: 3,
        },
        {
          id: "pathOption:lotr:msciciel:3:prywatna_vendetta",
          kind: "pathOption",
          name: "Prywatna Vendetta",
          page: 91,
          text: "na początku walki (przed lub po rzucie na Inicjatywę) możesz zużyć 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], by zwiększyć swoją Inicjatywę o 4 oraz szansę na trafienie kryt. o 3% (do końca walki).",
          classPathId: "classPath:lotr:msciciel",
          level: 3,
        },
        {
          id: "pathOption:lotr:msciciel:3:wytrwalosc_w_lowach",
          kind: "pathOption",
          name: "Wytrwałość w łowach",
          page: 91,
          text: "za każde 3% szansy na [[trafienie krytyczne|keyword:trafienie_krytyczne]], twoje Maksymalne [[Życie|keyword:zycie]] rośnie o 1 [wzrost w trakcie walki nie wpływa na wartość obecną]. Dodatkowo zwiększa PER o 4.",
          classPathId: "classPath:lotr:msciciel",
          level: 3,
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 0,
              per: { of: "criticalChance", every: 3 },
            },
            { kind: "characteristic", stat: "PER", amount: 4 },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:msciciel:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 91,
        text: "",
        classPathId: "classPath:lotr:msciciel",
        level: 8,
      },
      options: [
        {
          id: "pathOption:lotr:msciciel:8:pancerz_sprawiedliwosci",
          kind: "pathOption",
          name: "Pancerz Sprawiedliwości",
          page: 91,
          text: "daje Mścicielowi możliwość korzystania z pancerzy lekkich i płytowych. Jeśli nosisz jeden z nich (chociaż 1 element), zmniejsza Zręczność (AGY) o 4.",
          classPathId: "classPath:lotr:msciciel",
          level: 8,
          grants: [
            {
              kind: "characteristic",
              stat: "AGY",
              amount: -4,
              when: { gear: "lightOrPlate" },
            },
          ],
        },
        {
          id: "pathOption:lotr:msciciel:8:2_sta_lub_2_spt",
          kind: "pathOption",
          name: "+2 STA lub +2 SPT",
          page: 91,
          text: "",
          classPathId: "classPath:lotr:msciciel",
          level: 8,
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
                      amount: 2,
                    },
                  ],
                },
                {
                  id: "spt",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 2,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
