import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mag:spaczony_mag",
    kind: "classPath",
    name: "Spaczony Mag",
    page: 164,
    images: [
      {
        src: "/wiki/images/classPath/mag_spaczony_mag.avif",
        page: 164,
        width: 559,
        height: 457,
      },
      {
        src: "/wiki/images/classPath/mag_spaczony_mag_02.avif",
        page: 164,
        width: 567,
        height: 699,
      },
    ],
    text: "",
    classId: "class:mag",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mag:spaczony_mag:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 164,
        text: "",
        classPathId: "classPath:mag:spaczony_mag",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mag:spaczony_mag:1:zakazana_magia",
          kind: "pathOption",
          name: "Zakazana Magia",
          page: 164,
          text: "daje Magowi możliwość wykupywania zdolności z księgi Cierpienia Czarnoksiężnika, traci jednak dostęp do zdolności z Księgi Mrozu. Otrzymujesz 3 PU do wydania na zdolności z księgi Cierpienia. Na poziomie 10-tym możesz wybrać „Mistrzostwo Cierpienia” z drzewka talentów Czarnoksiężnika.",
          classPathId: "classPath:mag:spaczony_mag",
          level: 1,
          grants: [
            {
              kind: "talentOption",
              level: 10,
              talentIds: ["talent:czarnoksieznik:10:mistrzostwo_cierpienia"],
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:cierpienie",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:ksiega_mrozu",
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: ["abilitySchool:cierpienie"],
            },
          ],
        },
        {
          id: "pathOption:mag:spaczony_mag:1:zielone_sfery",
          kind: "pathOption",
          name: "Zielone Sfery",
          page: 164,
          text: "zyskujesz możliwość wzmocnienia kolejnej zdolności z księgi Ognia (akcja darmowa). Można użyć do 3 razy na godzinę, nie częściej niż raz na turę. Wybierz jeden z efektów:\n- Zwiększasz obrażenia zdolności o 2+1/10 INT (1+1/20 INT w przypadku obrażeń w czasie, obrażeń obszarowych i gradu)\n- Podwajasz zasięg rzucenia zdolności\n- Zwiększasz obszar zdolności obszarowych (z X do X+4)",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na turę, 3 razy na godzinę",
          },
          classPathId: "classPath:mag:spaczony_mag",
          level: 1,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:mag:spaczony_mag:1:opt_3",
          kind: "pathOption",
          name: "+4 INT, +2 STA, -2 SPT",
          page: 164,
          text: "",
          classPathId: "classPath:mag:spaczony_mag",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 4,
            },
            {
              kind: "characteristic",
              stat: "STA",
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
        id: "pathLevel:mag:spaczony_mag:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 164,
        text: "",
        classPathId: "classPath:mag:spaczony_mag",
        level: 4,
      },
      options: [
        {
          id: "pathOption:mag:spaczony_mag:4:magia_zasilana_zyciem",
          kind: "pathOption",
          name: "Magia Zasilana Życiem",
          page: 164,
          text: "zwiększa twoje UM o wartość równą 10+1/5 STA.\n\nKiedy chcesz rzucić zdolność możesz wybrać, by zadała ona dodatkowo +1/10 STA obrażeń (+1/20 STA w przypadku obrażeń w czasie, obszarowych, gradu), jednak zadała również tobie obrażenia o wartości 2 punktów życia (obrażenia własne [[prawdziwe|keyword:prawdziwe]] otrzymywane niezależnie od wyniku testu na sukces zdolności). Koszt akcji to 1 punkt Kondycji.",
          classPathId: "classPath:mag:spaczony_mag",
          level: 4,
          grants: [
            {
              kind: "derivedStat",
              stat: "magicSkills",
              amount: 10,
              per: { of: "STA", every: 5 },
            },
          ],
        },
        {
          id: "pathOption:mag:spaczony_mag:4:opt_2",
          kind: "pathOption",
          name: "+4 Maksymalne Punkty Życia",
          page: 164,
          text: "",
          classPathId: "classPath:mag:spaczony_mag",
          level: 4,
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:spaczony_mag:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 164,
        text: "",
        classPathId: "classPath:mag:spaczony_mag",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:spaczony_mag:8:spaczone_plomienie",
          kind: "pathOption",
          name: "Spaczone Płomienie",
          page: 164,
          text: "jeśli 1 cel objęty jest zarówno efektem obrażeń w czasie z Księgi Ognia, jak również efektem negatywnym z księgi Cierpienia, na początek swojej tury będzie otrzymywał 1d4+1/20 INT obrażeń [[prawdziwych|keyword:prawdziwe]].",
          classPathId: "classPath:mag:spaczony_mag",
          level: 8,
        },
        {
          id: "pathOption:mag:spaczony_mag:8:zglebianie_demonologii",
          kind: "pathOption",
          name: "Zgłębianie Demonologii",
          page: 164,
          text: "otrzymujesz dostęp do 1-wszego i 2-giego poziomu Księgi Demonologii Czarnoksiężnika, jak również 3 PU do wydania na zdolności zawarte w tej księdze.",
          classPathId: "classPath:mag:spaczony_mag",
          level: 8,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:demonologia",
              maxCircle: 2,
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: ["abilitySchool:demonologia"],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:spaczony_mag:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 164,
        text: "",
        classPathId: "classPath:mag:spaczony_mag",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:spaczony_mag:12:plomien_i_bol",
          kind: "pathOption",
          name: "Płomień i Ból",
          page: 164,
          text: "możesz zużyć 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]] by sprawić, że czas rzucania kolejnej zdolności typu „obrażenia w czasie” lub „klątwa” będzie skrócony o 0,5 tury. Otrzymujesz +1 Punkt Przygotowania.",
          classPathId: "classPath:mag:spaczony_mag",
          level: 12,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
          ],
        },
        {
          id: "pathOption:mag:spaczony_mag:12:tarcza_zycia",
          kind: "pathOption",
          name: "Tarcza Życia",
          page: 164,
          text: "możesz zużyć 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], by otrzymać [[Osłonę|keyword:oslona]] o mocy 2d6+1/20 STA, jednak otrzymać również 1d4 własnych obrażeń [[prawdziwych|keyword:prawdziwe]]. Osłona otrzymuje się przez maksymalnie 4 godziny.",
          classPathId: "classPath:mag:spaczony_mag",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:spaczony_mag:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 164,
        text: "",
        classPathId: "classPath:mag:spaczony_mag",
        level: 16,
      },
      options: [
        {
          id: "pathOption:mag:spaczony_mag:16:reka_wirujacej_otchlani",
          kind: "pathOption",
          name: "Ręka Wirującej Otchłani",
          page: 164,
          text: "zwiększa zasięg wszystkich twoich zdolności o 2+1/8 STA.",
          classPathId: "classPath:mag:spaczony_mag",
          level: 16,
          grants: [
            {
              kind: "modifySchool",
              books: "all",
              ops: [
                { op: "addRange", amount: 2, per: { of: "STA", every: 8 } },
              ],
            },
          ],
        },
        {
          id: "pathOption:mag:spaczony_mag:16:opt_2",
          kind: "pathOption",
          name: "+3 STA, +1 Punkt Przygotowania",
          page: 164,
          text: "",
          classPathId: "classPath:mag:spaczony_mag",
          level: 16,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 3,
            },
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:spaczony_mag:20",
        kind: "pathLevel",
        name: "Poziom 20",
        page: 164,
        text: "",
        classPathId: "classPath:mag:spaczony_mag",
        level: 20,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:spaczony_mag:20:piromanta",
          kind: "pathOption",
          name: "Piromanta",
          page: 164,
          text: "za każdym razem kiedy wróg otrzymuje obrażenia w czasie (zadane przez jedną z twoich zdolności z księgi Ognia lub Cierpienia), otrzymujesz ładunek 1 ładunek „Piromanty”. Możesz mieć maksymalnie 10 ładunków.\n\nTracisz 1 ładunek na koniec każdej tury, w której nie użyłeś żadnej zdolności ofensywnej. Jako akcję darmową możesz zużywać ładunki, by otrzymać wybrany z poniższych efektów:\n- Regenerujesz 1d4 Energii – koszt: 3 ładunki\n- Regenerujesz 2d4 Życia – koszt: 3 ładunki\n- Zwiększasz zasięg swoich ruchów do końca obecnej tury o +1/+2/+3 – koszt: 3 ładunki\n- Regenerujesz 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]] – koszt: 8 ładunków",
          fields: {
            "Czas rzucania": "darmowe",
          },
          classPathId: "classPath:mag:spaczony_mag",
          level: 20,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:mag:spaczony_mag:20:moc_otchlani",
          kind: "pathOption",
          name: "Moc Otchłani",
          page: 164,
          text: "zwiększa twoją Maksymalną Wartość Życia o 2+1/5 INT. Możesz użyć „Zielonych Sfer” dodatkowo 2 razy na godzinę.",
          classPathId: "classPath:mag:spaczony_mag",
          level: 20,
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 2,
              per: { of: "INT", every: 5 },
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
