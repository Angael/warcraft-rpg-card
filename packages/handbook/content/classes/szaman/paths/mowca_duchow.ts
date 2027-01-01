import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:szaman:mowca_duchow",
    kind: "classPath",
    name: "Mówca Duchów",
    page: 145,
    images: [
      {
        src: "/wiki/images/classPath/szaman_mowca_duchow.avif",
        page: 145,
        width: 585,
        height: 405,
      },
      {
        src: "/wiki/images/classPath/szaman_mowca_duchow_02.avif",
        page: 145,
        width: 600,
        height: 403,
      },
      {
        src: "/wiki/images/classPath/szaman_mowca_duchow_03.avif",
        page: 145,
        width: 584,
        height: 607,
      },
    ],
    text: "",
    classId: "class:szaman",
  },
  levels: [
    {
      level: {
        id: "pathLevel:szaman:mowca_duchow:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 145,
        text: "",
        classPathId: "classPath:szaman:mowca_duchow",
        level: 1,
      },
      options: [
        {
          id: "pathOption:szaman:mowca_duchow:1:bliskosc_duchow",
          kind: "pathOption",
          name: "Bliskość Duchów",
          page: 145,
          text: "pula Punktów Umiejętności zapewniana przez „Moc Duchów” jest zwiększona o 3 PU. Tracisz dostęp do pancerzy lekkich.",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 1,
          grants: [
            {
              kind: "abilityPoints",
              amount: 3,
              addTo: "ability:harmonia_zywiolow:moc_duchow",
            },
          ],
        },
        {
          id: "pathOption:szaman:mowca_duchow:1:duchowy_wir",
          kind: "pathOption",
          name: "Duchowy Wir",
          page: 145,
          text: "Szaman posiada do 10 ładunków Wiru Duchów [WD]. Symbolizują jego wyjątkową bliskość z Duchami Żywiołów. O świcie każdego dnia Szaman regeneruje 2d4 WD.\n\nMożesz przeznaczać swoje WD na poniższe czynności:\n- Kiedy rzucisz z sukcesem zdolność leczącą, możesz zwiększyć wartość życia jakie przywróci o d4 [przed rzutem na wartość leczenia] – 2 WD\n- Kiedy rzucisz z sukcesem zdolność zadającą obrażenia, możesz zwiększyć wartość obrażeń jakie zada o d4 [przed rzutem na wartość obrażeń, kiedy wiesz, że zdolność sięgnęła celu] – 2 WD\n- Możesz wykonać dodatkowy darmowy atak lub strzał podstawowy [max. 1x na turę] – 4 WD\n- Regenerujesz 1 [[Punkt Przeznaczenia|keyword:punkty_przeznaczenia]] – 3 WD\n- Kiedy otrzymujesz obrażenia, możesz zmniejszyć ich wartość o 2d6+2 – 4 WD",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 1,
        },
        {
          id: "pathOption:szaman:mowca_duchow:1:2_sta_2_spt",
          kind: "pathOption",
          name: "+2 STA, +2 SPT",
          page: 145,
          text: "+2 STA, +2 SPT",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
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
        id: "pathLevel:szaman:mowca_duchow:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 145,
        text: "",
        classPathId: "classPath:szaman:mowca_duchow",
        level: 4,
      },
      options: [
        {
          id: "pathOption:szaman:mowca_duchow:4:pierwotny_szaman",
          kind: "pathOption",
          name: "Pierwotny Szaman",
          page: 145,
          text: "otrzymujesz dostęp do zdolności 1-wszego i 2-giego Kręgu z Księgi Odnowienia Druida. Możesz za darmo wybrać zdolności o wartości 2 PU z tych ksiąg. Możesz wybierać zdolności aktywne z tych ksiąg korzystając z puli PU „Mocy Duchów”.",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 4,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:odnowienie",
              maxCircle: 2,
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:odnowienie"],
              maxCircle: 2,
            },
          ],
        },
        {
          id: "pathOption:szaman:mowca_duchow:4:2_agy_2_spt",
          kind: "pathOption",
          name: "+2 AGY, +2 SPT",
          page: 145,
          text: "+2 AGY, +2 SPT",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 4,
          grants: [
            {
              kind: "characteristic",
              stat: "AGY",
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
        id: "pathLevel:szaman:mowca_duchow:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 145,
        text: "",
        classPathId: "classPath:szaman:mowca_duchow",
        level: 8,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:szaman:mowca_duchow:8:rytualista",
          kind: "pathOption",
          name: "Rytualista",
          page: 145,
          text: "zyskujesz zdolność pasywną „Zasoby Rytualne”. O świecie każdego dnia generujesz 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]] w Puli Rytualnej.",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 8,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:harmonia_zywiolow:zasoby_rytualne",
            },
          ],
        },
        {
          id: "pathOption:szaman:mowca_duchow:8:wierzchowiec_duchow",
          kind: "pathOption",
          name: "Wierzchowiec Duchów",
          page: 145,
          text: "możesz przeprowadzić Rytuał o czasie trwania 6 godzin i wymagający 4 [[Punktów Przygotowania|keyword:punkty_przygotowania]], by zwiększyć Pancerz Wierzchowca o +3, jego maksymalne Życie o 5.\n\nPodczas twojej tury, wierzchowiec może wykonać jako darmową akcję 1 atak podstawowy w cel znajdujący się w zwarciu, o szansie równej 55%, o obrażeniach 1d4+1. Dodatkowo, szansa na reakcje wierzchowca rośnie o 5. Tylko jeden wierzchowiec może być na raz wzmocniony.",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 8,
        },
        {
          id: "pathOption:szaman:mowca_duchow:8:totemista",
          kind: "pathOption",
          name: "Totemista",
          page: 145,
          text: "zwiększa punkty Życia twoich Totemów o 5, a ich Pancerz o 1. Przywołanie Totemu kosztuje o 1 punkt Energii mniej.",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 8,
          grants: [
            {
              kind: "modifySchool",
              books: "all",
              ofType: "totem",
              ops: [{ op: "addCost", resource: "energy", amount: -1 }],
              note: "zwiększa punkty Życia twoich Totemów o 5, a ich Pancerz o 1.",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:mowca_duchow:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 145,
        text: "",
        classPathId: "classPath:szaman:mowca_duchow",
        level: 12,
      },
      options: [
        {
          id: "pathOption:szaman:mowca_duchow:12:szybsze_rytualy",
          kind: "pathOption",
          name: "Szybsze Rytuały",
          page: 145,
          text: "skraca czas rzucania zdolności wykorzystujących [[Punkty Przygotowania|keyword:punkty_przygotowania]] z Puli Rytualnej o połowę, jak również obniża koszt tych zdolności o 1 Punkt przygotowania.",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 12,
        },
        {
          id: "pathOption:szaman:mowca_duchow:12:to_ten_totem",
          kind: "pathOption",
          name: "To ten totem",
          page: 145,
          text: "jeśli posiadasz przywołane przynajmniej dwa totemy, na koniec tury możesz zregenerować ładunek Wiru Duchów. Efekt może wystąpić maksymalnie 3 razy na dzień.",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 12,
        },
        {
          id: "pathOption:szaman:mowca_duchow:12:3_spt",
          kind: "pathOption",
          name: "+ 3 SPT",
          page: 145,
          text: "+ 3 SPT",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 12,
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
    {
      level: {
        id: "pathLevel:szaman:mowca_duchow:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 145,
        text: "",
        classPathId: "classPath:szaman:mowca_duchow",
        level: 18,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:szaman:mowca_duchow:18:komunia_z_zywiolami",
          kind: "pathOption",
          name: "Komunia z Żywiołami",
          page: 145,
          text: "zwiększa pulę Wiru Duchów do 15. O świcie każdego dnia regenerujesz dodatkowe 1d4 WD.",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 18,
        },
        {
          id: "pathOption:szaman:mowca_duchow:18:harmonia_drewna_i_magii",
          kind: "pathOption",
          name: "Harmonia Drewna i Magii",
          page: 145,
          text: "możesz zużyć 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], by wydłużyć czas działania twoich przywołanych totemów o 1 turę. Jest to pewna akcja darmowa [można użyć raz na godzinę].",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "1 Punkt Przygotowania",
            Szansa: "pewne",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:szaman:mowca_duchow",
          level: 18,
          mechanics: {
            cost: [
              {
                resource: "preparation",
                amount: 1,
              },
            ],
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
        {
          id: "pathOption:szaman:mowca_duchow:18:totemiczne_obrzedy",
          kind: "pathOption",
          name: "Totemiczne obrzędy",
          page: 145,
          text: "jeśli kontrolujesz 3 totemy (lub więcej), możesz zużyć 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], by aktywować efekt każdego z nich [maks. 1x/turę].",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 18,
        },
        {
          id: "pathOption:szaman:mowca_duchow:18:duch_zycia",
          kind: "pathOption",
          name: "Duch Życia",
          page: 145,
          text: "ilekroć uzdrawiasz sprzymierzoną istotę, możesz przywrócić sobie 1 Punkt Wiru Duchów. Efekt może wystąpić maksymalnie 3 razy na dzień.",
          classPathId: "classPath:szaman:mowca_duchow",
          level: 18,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
