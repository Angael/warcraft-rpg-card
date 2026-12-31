import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:majster:tytaniczna_inzynieria",
    kind: "classPath",
    name: "Tytaniczna Inżynieria",
    page: 179,
    images: [
      {
        src: "/wiki/images/classPath/majster_tytaniczna_inzynieria.avif",
        page: 179,
        width: 604,
        height: 390,
      },
      {
        src: "/wiki/images/classPath/majster_tytaniczna_inzynieria_02.avif",
        page: 179,
        width: 627,
        height: 555,
      },
    ],
    text: "",
    classId: "class:majster",
  },
  levels: [
    {
      level: {
        id: "pathLevel:majster:tytaniczna_inzynieria:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 179,
        text: "",
        classPathId: "classPath:majster:tytaniczna_inzynieria",
        level: 1,
      },
      options: [
        {
          id: "pathOption:majster:tytaniczna_inzynieria:1:konstrukcje_z_kamienia",
          kind: "pathOption",
          name: "Konstrukcje z kamienia",
          page: 179,
          text: '"Mechanizmy: Stacje" Majstra posiadają 1 Pancerza mniej, ale nie kosztują Złomu.',
          classPathId: "classPath:majster:tytaniczna_inzynieria",
          level: 1,
        },
        {
          id: "pathOption:majster:tytaniczna_inzynieria:1:arkaniczne_archiwum",
          kind: "pathOption",
          name: "Arkaniczne archiwum",
          page: 179,
          text: 'każda ranga "Wiedzy o Świecie" i "Mistycyzmu" zwiększa szansę aktywacji "Mechanizmów: Stacji" o 1.',
          classPathId: "classPath:majster:tytaniczna_inzynieria",
          level: 1,
        },
        {
          id: "pathOption:majster:tytaniczna_inzynieria:1:wyczucie_zyl_magii",
          kind: "pathOption",
          name: "Wyczucie żył magii",
          page: 179,
          text: 'zwiększa Ducha (SPT) i Inteligencję (INT) o 2. Rozpoczynasz z umiejętnością "Wyczucie Aury (1)".',
          classPathId: "classPath:majster:tytaniczna_inzynieria",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:wyczucie_aury",
              rank: 1,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:tytaniczna_inzynieria:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 179,
        text: "",
        classPathId: "classPath:majster:tytaniczna_inzynieria",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:tytaniczna_inzynieria:4:architekt_rzeczywistosci",
          kind: "pathOption",
          name: "Architekt rzeczywistości",
          page: 179,
          text: "otrzymujesz dostęp do księgi Mocy Tajemnych maga. Zyskujesz 3 PU do wydania w obrębie tej księgi.",
          classPathId: "classPath:majster:tytaniczna_inzynieria",
          level: 4,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_mocy_tajemnych",
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: ["abilitySchool:ksiega_mocy_tajemnych"],
            },
          ],
        },
        {
          id: "pathOption:majster:tytaniczna_inzynieria:4:forma_z_kamienia",
          kind: "pathOption",
          name: "Forma z kamienia",
          grants: [
            {
              kind: "armor",
              amount: 5,
              when: {
                active:
                  "pathOption:majster:tytaniczna_inzynieria:4:forma_z_kamienia",
              },
            },
          ],
          page: 179,
          text: 'zwiększa Pancerz o 5. Działa do początku następnej tury. Aktywacja "Formy z kamienia" usuwa 1 wybrany, negatywny efekt. Można użyć raz na godzinę, jako darmowej akcji "Inne". Jeśli już posiadasz ten efekt ze swojej rasy, wydłuża to efekt działania "Formy z kamienia" o 1 turę i pozwala usunąć 1 dodatkowy negatywny efekt przy aktywacji.',
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:majster:tytaniczna_inzynieria",
          level: 4,
          mechanics: {
            castTime: {
              free: true,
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
        id: "pathLevel:majster:tytaniczna_inzynieria:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 179,
        text: "",
        classPathId: "classPath:majster:tytaniczna_inzynieria",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:tytaniczna_inzynieria:7:oczyszczenie_organiczne",
          kind: "pathOption",
          name: "Oczyszczenie Organiczne",
          page: 179,
          text: "zwiększasz obrażenia od twoich materiałów wybuchowych o 1/20 INT na najbliższe 2 tury. Bonus działa wyłącznie na istoty organiczne i podwaja się w przypadku istot pustki. Można użyć 1/20 INT razy dziennie.",
          fields: {
            Typ: "wzmocnienie",
            "Czas rzucania": "0,5 tury",
            Szansa: "INT+25",
            Koszt: "3 Energii",
            Odnowienie: "1/20 INT razy dziennie",
          },
          classPathId: "classPath:majster:tytaniczna_inzynieria",
          level: 7,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
              },
            ],
            castTime: {
              turns: 0.5,
            },
          },
        },
        {
          id: "pathOption:majster:tytaniczna_inzynieria:7:oslona_dziedzictwa",
          kind: "pathOption",
          name: "Osłona dziedzictwa",
          page: 179,
          text: "podczas użycia „Bariery Energii”, możesz objąć jednocześnie jednej ze swoich Konstruktów [nie liczy się względem określenia wartości [[osłony|keyword:oslona]] i kosztu kolejnych użyć „Bariery Energii”].",
          classPathId: "classPath:majster:tytaniczna_inzynieria",
          level: 7,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:tytaniczna_inzynieria:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 179,
        text: "",
        classPathId: "classPath:majster:tytaniczna_inzynieria",
        level: 12,
      },
      options: [
        {
          id: "pathOption:majster:tytaniczna_inzynieria:12:rzadkie_materialy",
          kind: "pathOption",
          name: "Rzadkie materiały",
          page: 179,
          text: "podczas tworzenia swoich Konstruktów, możesz wydać 1 Lepszego Złomu by dać jej jedno z poniższych wzmocnień:\n- Elementium – +4 Odporności na Magię\n- Thorium – +1 Pancerza, +5 Życia\n- Mithril – +5% szansy na atak podstawowy/aktywację. Zwiększa zasięg ruchów o +1/+1/+2 (o ile konstrukt może się przemieszczać).\n- Titanium - koszta Energii związane z przyzwaniem lub objęciem pozytywnym efektem twojego konstruktu zmniejszone są o 1. (o ile celem jest wyłącznie ten jeden konstrukt).",
          classPathId: "classPath:majster:tytaniczna_inzynieria",
          level: 12,
        },
        {
          id: "pathOption:majster:tytaniczna_inzynieria:12:golemy_z_placowek",
          kind: "pathOption",
          name: "Golemy z placówek",
          page: 179,
          text: "możesz stworzyć Tytaniczny Konstrukt. Stworzenie go wymaga części o koszcie 2 Złota, 1 [[Punkty Przygotowania|keyword:punkty_przygotowania]] i 3 h czasu. Możesz kontrolować na raz 1/20 INT Tytanicznych Konstruktów.",
          summons: [
            {
              text: "Tytaniczny Konstrukt",
              creatures: ["creature:tytaniczny_konstrukt"],
            },
          ],
          classPathId: "classPath:majster:tytaniczna_inzynieria",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:tytaniczna_inzynieria:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 179,
        text: "",
        classPathId: "classPath:majster:tytaniczna_inzynieria",
        level: 17,
      },
      options: [
        {
          id: "pathOption:majster:tytaniczna_inzynieria:17:pradawna_wiedza",
          kind: "pathOption",
          name: "Pradawna Wiedza",
          page: 179,
          text: "",
          classPathId: "classPath:majster:tytaniczna_inzynieria",
          level: 17,
          activation: "zadanie",
          quest: {
            task: "Udaj się do tytanicznej placówki.",
            reward:
              "Otrzymujesz Dar wybranego tytana. Twoja maksymalna Energia wzrasta o 1/10 INT.",
          },
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 0,
              per: { of: "INT", every: 10 },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:tytaniczna_inzynieria:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 179,
        text: "",
        classPathId: "classPath:majster:tytaniczna_inzynieria",
        level: 22,
      },
      options: [
        {
          id: "pathOption:majster:tytaniczna_inzynieria:22:inspiracja_placowek",
          kind: "pathOption",
          name: "Inspiracja Placówek",
          page: 179,
          text: "na początku walki, wybierasz jeden z poniższych bonusów:\n- Ulduar – przywołujesz Tytaniczny Konstrukt w zasięgu 5 j. Nie liczy się do limitu kontrolowanych Tytanicznych Konstruktów.\n- Uldaman – tworzysz linię 5x1 j. z bloku skalnego, liczącego się jako „Projekt: Rozkładana Barykada”. Blok ma 100 Życia i 4 Pancerza.\n- Uldir – kolejne użycia „Defibrylacji” nie zmniejszają leczenia. Lecząc sojusznika, możesz oczyścić z niego 1 negatywny efekt.\n- Uldum – wzywasz Stację, która ma 25 Życia, 4 Pancerza i w przeciągu 4 tur zada 1d20+10 obrażeń [[prawdziwych|keyword:prawdziwe]] natychmiastowych wszystkim istotom na obszarze (10) w wybranym miejscu w zasięgu 20 j., po czym dezaktywuje się. Postawienie stacji powoduje utratę pierwszej tury.\n- Uldorus – wybierz Smocze Stado z tabeli. Zdolności „Genialny Strzał” i „Cios Techniczny” otrzymują wzmocnienia Uderzenia Aspektu.",
          summons: [
            {
              text: "Tytaniczny Konstrukt",
              creatures: ["creature:tytaniczny_konstrukt"],
            },
          ],
          classPathId: "classPath:majster:tytaniczna_inzynieria",
          level: 22,
          refs: ["table:tabela_smoczych_blogoslawienstw"],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
