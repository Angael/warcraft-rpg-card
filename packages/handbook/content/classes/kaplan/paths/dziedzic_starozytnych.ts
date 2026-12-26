import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:dziedzic_starozytnych",
    kind: "classPath",
    name: "Dziedzic Starożytnych",
    page: 110,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_dziedzic_starozytnych.avif",
        page: 110,
        width: 616,
        height: 892,
      },
      {
        src: "/wiki/images/classPath/kaplan_dziedzic_starozytnych_02.avif",
        page: 110,
        width: 585,
        height: 509,
      },
      {
        src: "/wiki/images/classPath/kaplan_dziedzic_starozytnych_03.avif",
        page: 111,
        width: 586,
        height: 465,
      },
      {
        src: "/wiki/images/classPath/kaplan_dziedzic_starozytnych_04.avif",
        page: 111,
        width: 603,
        height: 832,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:dziedzic_starozytnych:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 110,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:dziedzic_starozytnych",
        level: 1,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:1:adept_slonca",
          kind: "pathOption",
          name: "Adept Słońca",
          page: 110,
          text: "po użyciu „Porażenia” lub „Pokuty”, następna zdolność lecząca z Księgi Światła Kapłana może zostać użyta na wrogu by zadać mu obrażenia zamiast go wyleczyć [przebijające, Ogień].",
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 1,
        },
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:1:opiekun_kolebki",
          kind: "pathOption",
          name: "Opiekun Kolebki",
          page: 110,
          text: "postać zyskuje dostęp do 1-wszego Kręgu Księgi Odnowienia Druida i 3 PU do wydania na zawarte w niej zdolności. Po uzdrowieniu sojusznika zdolnością z Ksiąg Kapłana, czas rzucania następnej zdolności z Księgi Druida spada o 0,5 tury, jednak jej koszt wzrasta o +1 Energii (efekt może nastąpić maksymalnie raz na turę).",
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:odnowienie",
              maxCircle: 1,
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: ["abilitySchool:odnowienie"],
            },
          ],
        },
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:1:akolita_starozytnych",
          kind: "pathOption",
          name: "Akolita Starożytnych",
          page: 110,
          text: "postać zyskuje „Mistycyzm (2, 3, 4)”, jak również „Wyczucie Aury (2, 3)” (niezależnie od wymagań poziomu).\n\nKiedy postać zużyje w swojej turze przynajmniej 6 punktów Energii, może wyprowadzić w cel w zasięgu do 10 j. pocisk magii, która zada przy trafieniu 1d4+1/20 SPT punktów obrażeń [[przebijających|keyword:przebijajace]] [Magia Tajemna] (jest to darmowa zdolność o szansie UM-10).",
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:mistycyzm",
              rank: 4,
            },
            {
              kind: "skillRank",
              skillId: "skill:wyczucie_aury",
              rank: 3,
            },
          ],
        },
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:1:straznik_zniszczenia",
          kind: "pathOption",
          name: "Strażnik Zniszczenia",
          page: 110,
          text: "kiedy postać używa zdolności zadającej obrażenia od „Cienia”, może przed wykonaniem rzutu dodać do ich wartości dodatkowo 1d4, jednak generując przy tym 1d4-1 [[Szaleństwa|keyword:szalenstwo]] lub może zmniejszyć ich wartość o 1d4 w celu zmniejszenia poziomu Szaleństwa o 1d4+1.",
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:dziedzic_starozytnych:6",
        kind: "pathLevel",
        name: "Poziom 6",
        page: 110,
        text: "Wybierz 2 z poniższych:",
        classPathId: "classPath:kaplan:dziedzic_starozytnych",
        level: 6,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:6:plaga_krwi",
          kind: "pathOption",
          name: "Plaga Krwi",
          page: 110,
          text: "postać zyskuje dostęp do 1-wszego Kręgu Księgi Krwi, jak również jej Żywotność (STA) wzrasta o +3.\n\nMożesz poświęcić 1 godzinę i 3 Punkty Przygotowania, by przemienić wodę w zbiorniku wodnym w niezdatną do picia, zatrutą krew – efekt utrzymuje się w promieniu do 1/5 SPT km od punktu rytuału i trwa do 1/20 CHA dni. W przypadku niewielkich zbiorników wodnych bez stałej wymiany wody (studnie, stawy) efekt utrzymuje się do 10x razy dłużej (ocenia Mistrz Gry).",
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 6,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 3,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_krwi",
              maxCircle: 1,
            },
          ],
        },
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:6:plaga_szaranczy",
          kind: "pathOption",
          name: "Plaga Szarańczy",
          page: 110,
          text: "przywołujesz Rój Szarańczy w zasięgu 8 j. na okres 4 tur. Jest to akcja pewna o czasie rzucania 0,5 tury i koszcie 1 Punktu Przygotowania. Jeśli na użycie zdolności poświęcono zamiast tego 1 minutę, czas przywołania zostaje wydłużony do 1 doby. Na raz można kontrolować jedynie jeden Rój Szarańczy.",
          summons: [
            { text: "Rój Szarańczy", creatures: ["creature:roj_szaranczy"] },
          ],
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 6,
        },
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:6:plaga_owrzodzen",
          kind: "pathOption",
          name: "Plaga Owrzodzeń",
          page: 110,
          text: "postać zyskuje dostęp do 1-wszego poziomu Księgi Cierpienia Czarnoksiężnika. Współczynniki z Inteligencji (INT) tej księgi zostają zamienione na wartości Ducha (SPT). Akcje ofensywne Kapłana i przywołane przez niego istoty zadają +1 obrażeń celowi objętemu zdolnością „Agonia”.",
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 6,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:cierpienie",
              maxCircle: 1,
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:cierpienie",
              note: "Współczynniki z Inteligencji (INT) tej księgi zostają zamienione na wartości Ducha (SPT).",
            },
          ],
        },
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:6:plaga_ciemnosci",
          kind: "pathOption",
          name: "Plaga Ciemności",
          page: 110,
          text: "zdolności z Księgi Cieni Kapłana nakładają na cel specjalne efekty do końca kolejnej tury Kapłana. Jeśli cel jest sprzymierzeńcem zyskuje Ochronę (10). Jeśli cel jest wrogiem, zyskuje on klątwę nakładającą karę -4% na trafienie krytyczne i -15 do testów na Spostrzegawczość. Efekty nie kumulują się.",
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 6,
        },
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:6:plaga_zab",
          kind: "pathOption",
          name: "Plaga Żab",
          page: 110,
          text: "zyskujesz zdolność „Zły Urok” Szamana.\n\nZyskujesz możliwość przywołania dwóch Ogromnych Żab w zasięgu 8 j. które będą słuchać twoich poleceń przez 1/10 SPT tur. Koszt przywołania Ogromnych Żab to 1 Punkt Przygotowania i 4 punkty Energii, a jego czas rzucania to 0,5 tury [akcja typu „Inne”, pewna]. Ilość przywołanych żab zwiększa się o +1 na poziomach 14-tym i 22-gim.",
          summons: [
            {
              text: "dwóch Ogromnych Żab",
              creatures: ["creature:ogromna_zaba"],
              count: 2,
              moreAtLevels: [14, 22],
            },
          ],
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 6,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:harmonia_zywiolow:zly_urok",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:dziedzic_starozytnych:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 111,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:dziedzic_starozytnych",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:11:zmumifikowani_straznicy",
          kind: "pathOption",
          name: "Zmumifikowani Strażnicy",
          page: 111,
          text: "Kapłan wzywa przodków krainy, by stanęli do walki. Przywołujesz 2 Mikro-mumie i 1 Czcigodną Mumię. Pozostają one pod twoją komendą przez maksymalnie 10 tur. Można użyć nie częściej niż raz dziennie, jako pewną akcję o czasie użycia 1 tury.",
          summons: [
            {
              text: "2 Mikro-mumie",
              creatures: ["creature:mikro_mumia"],
              count: 2,
            },
            {
              text: "1 Czcigodną Mumię",
              creatures: ["creature:czcigodna_mumia"],
            },
          ],
          fields: {
            "Czas rzucania": "1 tura",
            Szansa: "pewne",
            Odnowienie: "raz na dzień",
          },
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 11,
          mechanics: {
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
          id: "pathOption:kaplan:dziedzic_starozytnych:11:straz_obelisku_slonca",
          kind: "pathOption",
          name: "Straż Obelisku Słońca",
          page: 111,
          text: "postać zyskuje +4 CHA i +4 STA. Jeśli posiadasz bonus „Adept Słońca”, koszt Energii twoich zdolności leczących spada o -1. Jeśli posiadasz bonus „Opiekun Kolebki”, zyskujesz 1 dodatkowy Punkt Przygotowania.",
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 11,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 4,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 4,
            },
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
              when: {
                has: "pathOption:kaplan:dziedzic_starozytnych:1:opiekun_kolebki",
              },
            },
          ],
        },
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:11:kroniki_obelisku_ksiezyca",
          kind: "pathOption",
          name: "Kroniki Obelisku Księżyca",
          page: 111,
          text: "zyskujesz +6 INT i +3 SPT. Jeśli posiadasz bonus „Akolita Starożytnych”, zyskujesz również +10 Maksymalnej Energii. Jeśli posiadasz bonus „Strażnik Zniszczenia”, zyskujesz dostęp do 1-wszego Kręgu Księgi Zniszczenia Czarnoksiężnika, jednak typ obrażeń zdolności w niej zawartych zmienia się na „Cień”.",
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 11,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 6,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 10,
              when: {
                has: "pathOption:kaplan:dziedzic_starozytnych:1:akolita_starozytnych",
              },
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:zniszczenie",
              maxCircle: 1,
              when: {
                has: "pathOption:kaplan:dziedzic_starozytnych:1:straznik_zniszczenia",
              },
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:zniszczenie",
              note: "jednak typ obrażeń zdolności w niej zawartych zmienia się na „Cień”.",
              when: {
                has: "pathOption:kaplan:dziedzic_starozytnych:1:straznik_zniszczenia",
              },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:dziedzic_starozytnych:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 111,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:dziedzic_starozytnych",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:17:armie_bogow",
          kind: "pathOption",
          name: "Armie Bogów",
          page: 111,
          text: "postać zyskuje na koniec tury premie, które zależne są od liczby posiadanych przez siebie istot przywołanych:\n- jeśli postać kontroluje 3 istoty lub więcej, zyskuje do końca następnej tury +1 [[Odporności na Magię|keyword:odpornosc_na_magie]];\n- jeśli kontroluje 6 istot lub więcej, regeneruje na początku najbliższej tury dodatkowo +1 Energii;\n- jeśli kontroluje 9 istot lub więcej, w ciągu najbliższej tury może wykonać darmową akcję „Ruch”;\n- jeśli kontroluje 12 istot lub więcej, zyskuje [[osłonę|keyword:oslona]] o wartości 2d4+1/2 poziomu, która utrzymuje się do końca następnej tury.",
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 17,
        },
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:17:ksiegi_uldum",
          kind: "pathOption",
          name: "Księgi Uldum",
          page: 111,
          text: "kiedy postać używa zdolności aktywnej z jednej z dostępnych sobie Ksiąg, zyskuje premię +1 do obrażeń od zdolności, która może się kumulować (nie obrażenia w czasie, nie obszarowe).\n\nKiedy postać zamierza użyć zdolności z Księgi, która daje już bonus do obrażeń z tego efektu, wszystkie ładunki kumulacji są tracone i zdolność resetuje się. Wszystkie ładunki są tracone po walce.",
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 17,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:dziedzic_starozytnych:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 111,
        text: "",
        classPathId: "classPath:kaplan:dziedzic_starozytnych",
        level: 22,
      },
      options: [
        {
          id: "pathOption:kaplan:dziedzic_starozytnych:22:tytaniczny_kolos",
          kind: "pathOption",
          name: "Tytaniczny Kolos",
          page: 111,
          text: "postać może poświęcić 10 minut, 2 Punkty Przygotowania i 1 Kryształ Magiczny, by przywołać Tytanicznego Kolosa. Kolos nie jest bezpośrednio kontrolowany, jednak jest skłonny wykonywać komendy tak długo, jak są zgodne z wolą jego Mistrzów. Kolos musi wrócić do swojej Placówki w ciągu 1 doby. Nie można przywołać kolejnego Kolosa, póki obecny jest pod twoimi nakazami.\n\nKolos zyskuje dodatkowy efekt, zależny od wybranego bonusu ze ścieżki z poziomu 11-tego:\n- „Zmumifikowani Strażnicy” – kiedy Życie Kolosa spadnie do 0, jego Życie zostanie ustawione na 3d8+8. Efekt może nastąpić maksymalnie 1 raz na dobę.\n- „Straż Obelisku Słońca” – Kapłan otrzymuje efekt „Dar Słońca”, który zapewnia premię +5 do CHA, SPT, STA. Efekt utrzymuje się dopóki Kolos jest w zasięgu do 15 j. od Kapłana.\n- „Kroniki Obelisku Księżyca” - kiedy Kapłan używa zdolności, Kolos może raz na turę zwiększyć wartość jej obrażeń/leczenia/[[osłony|keyword:oslona]] o 1d4. Efekt może być użyty maksymalnie 2d4 razy na godzinę (rzut wykonywany na początku pierwszej walki w ciągu godziny).",
          summons: [
            {
              text: "Tytanicznego Kolosa",
              creatures: ["creature:tytaniczny_kolos"],
            },
          ],
          classPathId: "classPath:kaplan:dziedzic_starozytnych",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
