import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:kaplan_tytanow",
    kind: "classPath",
    name: "Kapłan Tytanów",
    page: 103,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_kaplan_tytanow.avif",
        page: 103,
        width: 618,
        height: 573,
      },
      {
        src: "/wiki/images/classPath/kaplan_kaplan_tytanow_02.avif",
        page: 103,
        width: 572,
        height: 596,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:kaplan_tytanow:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 103,
        text: "",
        classPathId: "classPath:kaplan:kaplan_tytanow",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_tytanow:1:sciezka_porzadku",
          kind: "pathOption",
          name: "Ścieżka Porządku",
          page: 103,
          text: "Kapłan traci dostęp do zdolności z Księgi Cienia. Zamiast tego zyskuje dostęp do 1-wszego i 2-giegu Kręgu zdolności z Księgi Mocy Tajemnych Maga. Na poziomie 10 możesz wybrać talent „Specjalizacja w Magii Tajemnej” (z drzewka talentów Maga).",
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 1,
          grants: [
            {
              kind: "talentOption",
              level: 10,
              talentIds: ["talent:mag:10:specjalizacja_w_magii_tajemnej"],
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:cien",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_mocy_tajemnych",
              maxCircle: 2,
            },
          ],
        },
        {
          id: "pathOption:kaplan:kaplan_tytanow:1:dar_stworcow",
          kind: "pathOption",
          name: "Dar Stwórców",
          page: 103,
          text: "zwiększa UM Kapłana o 1/3 INT.",
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 1,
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
          id: "pathOption:kaplan:kaplan_tytanow:1:opt_3",
          kind: "pathOption",
          name: "+4 INT",
          page: 103,
          text: "+4 INT",
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_tytanow:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 103,
        text: "",
        classPathId: "classPath:kaplan:kaplan_tytanow",
        level: 4,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_tytanow:4:wybuch_tajemnego_swiatla",
          kind: "pathOption",
          name: "Wybuch Tajemnego Światła",
          page: 103,
          text: "łączysz Moce Tajemne i Światło. Zadaje obrażenia pojedynczemu celowi i wytwarza obok niego Anomalię. Kiedy ty lub sojusznik wejdziecie w nią (nie liczy się samo przebiegnięcie przez pole przez nią zajmowane), przywróci ona 1d4 Życia i Energii wbiegającemu i zniknie. Można użyć raz na 4 tury.",
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 4,
          fields: {
            Typ: "natychmiastowe",
            Obrażenia: "1d8+1/20INT+1/20SPT",
            Koszt: "2 Energii",
            "Czas rzucania": "0,5 tury",
            Zasięg: "8+1/20 PER",
            Szansa: "UM+10",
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
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:kaplan:kaplan_tytanow:4:opt_2",
          kind: "pathOption",
          name: "+2 INT, +2 SPT",
          page: 103,
          text: "+2 INT, +2 SPT",
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 4,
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
        id: "pathLevel:kaplan:kaplan_tytanow:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 103,
        text: "Wybierz jeden z poniższych talentów Maga:",
        classPathId: "classPath:kaplan:kaplan_tytanow",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_tytanow:7:tajemny_intelekt_pasywna",
          kind: "pathOption",
          name: "Tajemny Intelekt",
          page: 103,
          text: "„Tajemny Intelekt (pasywna)”",
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 7,
          activation: "pasywna",
          grants: [
            { kind: "ability", abilityId: "talent:mag:5:tajemny_intelekt" },
          ],
        },
        {
          id: "pathOption:kaplan:kaplan_tytanow:7:mobilnosc_pasywna",
          kind: "pathOption",
          name: "Mobilność",
          page: 103,
          text: "„Mobilność (pasywna)”",
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 7,
          activation: "pasywna",
          grants: [{ kind: "ability", abilityId: "talent:mag:15:mobilnosc" }],
        },
        {
          id: "pathOption:kaplan:kaplan_tytanow:7:niewidzialnosc_aktywna",
          kind: "pathOption",
          name: "Niewidzialność",
          page: 103,
          text: "„Niewidzialność (aktywna)”",
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 7,
          activation: "aktywna",
          grants: [
            { kind: "ability", abilityId: "talent:mag:15:niewidzialnosc" },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_tytanow:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 103,
        text: "",
        classPathId: "classPath:kaplan:kaplan_tytanow",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_tytanow:11:przeplyw_mocy",
          kind: "pathOption",
          name: "Przepływ Mocy",
          page: 103,
          text: "rzucenie z sukcesem zdolności z Księgi Światła lub Dyscypliny zmniejsza koszt kolejnej zdolności z księgi „Mocy Tajemnych” o 1 Energii. Efekt kumuluje się do 4 razy, a wszystkie ładunki są tracone w ciągu 10 minut bez walki.",
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 11,
        },
        {
          id: "pathOption:kaplan:kaplan_tytanow:11:nova_swiatla",
          kind: "pathOption",
          name: "Nova Światła",
          page: 103,
          text: "Błysk może przywrócić 1d4 punktów Życia celom obok pierwotnej lokalizacji Kapłana i punktu końcowego. Wartości leczenia z punktu wyjściowego i końcowego nie kumulują się.",
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 11,
        },
        {
          id: "pathOption:kaplan:kaplan_tytanow:11:sprzezenie_tajemne",
          kind: "pathOption",
          name: "Sprzężenie Tajemne",
          page: 103,
          text: "rzucenie z sukcesem zdolności z Księgi Mocy Tajemnych zwiększa wartość uzdrowienia kolejnej zdolności leczącej z Księgi Światła o 1. Efekt kumuluje się do 5 razy, a wszystkie ładunki są tracone w ciągu 10 minut bez walki.",
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 11,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_tytanow:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 103,
        text: "",
        classPathId: "classPath:kaplan:kaplan_tytanow",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_tytanow:16:zywiolak_swiata",
          kind: "pathOption",
          name: "Żywiołak Świata",
          page: 103,
          text: "zyskujesz możliwość przywołania Żywiołaka Świata. Jest to akcja typu „Inne” o czasie rzucania 1 tury, pewna, o koszcie 7 Energii i zasięgu 5 j. Akcję tą możesz wykonać raz na godzinę. Żywiołak po przywołaniu utrzymuje się 1d4+1+1/20 INT tur.",
          summons: [
            {
              text: "Żywiołaka Świata",
              creatures: ["creature:zywiolak_swiata_przywolany"],
            },
          ],
          fields: {
            Typ: "Inne",
            "Czas rzucania": "1 tura",
            Koszt: "7 Energii",
            Zasięg: "5 j.",
            Szansa: "pewne",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 16,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 7,
              },
            ],
            range: {
              base: 5,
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
        {
          id: "pathOption:kaplan:kaplan_tytanow:16:zywiolak_tajemny",
          kind: "pathOption",
          name: "Żywiołak Tajemny",
          page: 103,
          text: "zyskujesz możliwość przywołania Żywiołaka Tajemnego. Jest to akcja typu „Inne” o czasie rzucania 1 tury, pewna, o koszcie 7 Energii i zasięgu 5 jednostek. Akcję tą możesz wykonać raz na godzinę. Żywiołak po przywołaniu utrzymuje się 1d4+1+1/20 INT tur.",
          summons: [
            {
              text: "Żywiołaka Tajemnego",
              creatures: ["creature:zywiolak_tajemny_przywolany"],
            },
          ],
          fields: {
            Typ: "Inne",
            "Czas rzucania": "1 tura",
            Koszt: "7 Energii",
            Zasięg: "5 j.",
            Szansa: "pewne",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 16,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 7,
              },
            ],
            range: {
              base: 5,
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
    {
      level: {
        id: "pathLevel:kaplan:kaplan_tytanow:23",
        kind: "pathLevel",
        name: "Poziom 23",
        page: 103,
        text: "",
        classPathId: "classPath:kaplan:kaplan_tytanow",
        level: 23,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_tytanow:23:blogoslawienstwo_panteonu",
          kind: "pathOption",
          name: "Błogosławieństwo Panteonu",
          page: 103,
          text: "jeśli przy rzucie na sukces zdolności Kapłana wyrzucisz cyfrę w wartościach trafienia krytycznego, będziesz mógł rzucić „Tajemny Wybuch” lub „Tajemną Eksplozję” jako darmową akcje i bez kosztu Energii. Zwiększa szansę na trafienie krytyczne Kapłana o 3%.",
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 23,
          grants: [{ kind: "derivedStat", stat: "criticalChance", amount: 3 }],
        },
        {
          id: "pathOption:kaplan:kaplan_tytanow:23:moc_opiekunow",
          kind: "pathOption",
          name: "Moc Opiekunów",
          page: 103,
          text: "raz na dzień, masz możliwość wezwania na pomoc najbliższą placówkę Tytanów. Jest to akcja darmowa. Rzucasz (1d3) na efekt:\n1. Wsparcie Konstruktów – z portali pojawiają się Tytaniczne Konstrukty (4), które będą Cię wspomagać w walce. Teleportują się do Placówki po upływie 1 minuty.\n2. Płomień Mistrzów – na wybrany przez Ciebie obszar (9) spada Ogień z Nieba. Wszystkie istoty na obszarze otrzymują 3d8+1/5 SPT obrażeń [Magia Tajemna] natychmiastowych.\n3. Portal Ewakuacyjny – w promieniu 4 jednostek od Kapłana pojawia się portal, który prowadzi w głąb bezpiecznej placówki Tytanów. Utrzymuje się przez 5 tur.",
          summons: [
            {
              text: "Tytaniczne Konstrukty (4)",
              creatures: ["creature:tytaniczny_konstrukt"],
              count: 4,
            },
          ],
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na dzień",
          },
          classPathId: "classPath:kaplan:kaplan_tytanow",
          level: 23,
          mechanics: {
            castTime: {
              free: true,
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
