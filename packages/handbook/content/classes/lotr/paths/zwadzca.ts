import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:lotr:zwadzca",
    kind: "classPath",
    name: "Zwadźca",
    page: 97,
    images: [
      {
        src: "/wiki/images/classPath/lotr_zwadzca.avif",
        page: 97,
        width: 534,
        height: 700,
      },
      {
        src: "/wiki/images/classPath/lotr_zwadzca_02.avif",
        page: 97,
        width: 604,
        height: 765,
      },
    ],
    text: "",
    classId: "class:lotr",
  },
  levels: [
    {
      level: {
        id: "pathLevel:lotr:zwadzca:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 97,
        text: "",
        classPathId: "classPath:lotr:zwadzca",
        level: 1,
      },
      options: [
        {
          id: "pathOption:lotr:zwadzca:1:dusza_wojownika",
          kind: "pathOption",
          name: "Dusza Wojownika",
          page: 97,
          text: "Łotr traci dostęp do Księgi Zabójstwa, ale zyskuje dostęp do Księgi Pojedynków. Otrzymuje zdolność „Temperament” z tejże księgi. Na poziomie 10-tym możesz zamiast talentu wybrać, by móc wykupywać zdolności 3-ciego Kręgu z tejże księgi, a szansa na sukces wszystkich zdolności z tej księgi wzrosła o 5.",
          classPathId: "classPath:lotr:zwadzca",
          level: 1,
          grants: [
            {
              kind: "talentAlternative",
              level: 10,
              grants: [
                {
                  kind: "schoolCircle",
                  schoolId: "abilitySchool:ksiega_pojedynkow",
                  circle: 3,
                },
                {
                  kind: "schoolChance",
                  schoolId: "abilitySchool:ksiega_pojedynkow",
                  amount: 5,
                },
              ],
            },
            {
              kind: "ability",
              abilityId: "ability:ksiega_pojedynkow:temperament",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:zabojstwo",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_pojedynkow",
            },
          ],
        },
        {
          id: "pathOption:lotr:zwadzca:1:mistrzostwo_broni_bialej_mbb_lotra_podnosi_sie",
          kind: "pathOption",
          name: "Mistrzostwo Broni Białej (MBB) Łotra podnosi się na poziom wyższy, nawet jeśli nie spełnia wymagań poziomu.",
          page: 97,
          text: "Mistrzostwo Broni Białej (MBB) Łotra podnosi się na poziom wyższy, nawet jeśli nie spełnia wymagań poziomu.",
          classPathId: "classPath:lotr:zwadzca",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:zwadzca:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 97,
        text: "",
        classPathId: "classPath:lotr:zwadzca",
        level: 14,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:zwadzca:14:braterskie_zgranie",
          kind: "pathOption",
          name: "Braterskie zgranie",
          page: 97,
          text: "jako akcja darmowa postać może wybrać jednego sprzymierzeńca. Jeśli w ciągu kolejki inicjatywy zarówno Ty, jak i sprzymierzeniec zadaliście obrażenia temu samemu wrogowi, na jej koniec wasza szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] wzrasta o 1%. Efekt ten może kumulować się do 10 razy i utrzymuje się do minuty poza walką.\n\nDodatkowo, Zwadźca może jednorazowo w ciągu minuty wykonać w stronę swojego sprzymierzeńca darmową akcję „Ruch”.",
          fields: {
            "Czas rzucania": "darmowe",
          },
          classPathId: "classPath:lotr:zwadzca",
          level: 14,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:lotr:zwadzca:14:uczciwy_pojedynek",
          kind: "pathOption",
          name: "Uczciwy Pojedynek",
          page: 97,
          text: "jako akcja darmowa postać może wyzwać przeciwnika w zasięgu do 20 j. Zwadźca zyskuje +5 szansy na sukces [[ataku podstawowego|keyword:atak_podstawowy]], jak również +2% szansy na [[trafienie krytyczne|keyword:trafienie_krytyczne]] przeciwko temu celowi.\n\nEfektu można użyć raz na minutę. Jeśli w zasięgu 3j. od wroga nie ma twoich sojuszników, bonusy te są podwajane, a ataki okazji wyprowadzane przez Ciebie zadają mu obrażenia zwiększone o 2.",
          fields: {
            "Czas rzucania": "darmowe",
            Zasięg: "20 j.",
          },
          classPathId: "classPath:lotr:zwadzca",
          level: 14,
          mechanics: {
            range: {
              base: 20,
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "minute",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:zwadzca:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 97,
        text: "",
        classPathId: "classPath:lotr:zwadzca",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:zwadzca:21:garda",
          kind: "pathOption",
          name: "Garda",
          page: 97,
          text: "wyprowadzenie [[ataku podstawowego|keyword:atak_podstawowy]] w zakresie [[trafienia krytycznego|keyword:trafienie_krytyczne]] (niezależnie od sukcesu [[reakcji|keyword:reakcja]] celu) skraca czas użycia kolejnej „Akcji Defensywnej” o 0,5 tury (może się kumulować). „Akcja Defensywna” zapewnia również 15% szansy na „Blok” do początku kolejnej tury Zwadźcy.",
          classPathId: "classPath:lotr:zwadzca",
          level: 21,
        },
        {
          id: "pathOption:lotr:zwadzca:21:idealna_kontra",
          kind: "pathOption",
          name: "Idealna kontra",
          page: 97,
          text: "możesz sprawić, by trafiony [[atak podstawowy|keyword:atak_podstawowy]] wyprowadzony dzięki zdolności pasywnej „Kontratak” zadał 150% obrażeń. Efekt może wystąpić maksymalnie 2+1/10 AGY razy dziennie.",
          classPathId: "classPath:lotr:zwadzca",
          level: 21,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:zwadzca:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 97,
        text: "",
        classPathId: "classPath:lotr:zwadzca",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:zwadzca:4:praca_stop",
          kind: "pathOption",
          name: "Praca stóp",
          page: 97,
          text: "jeżeli podczas swojej tury poruszysz się na odległość 2 jednostek lub więcej, zyskujesz [[Ochronę|keyword:ochrona_x]] (10) do początku twojej kolejnej tury.",
          classPathId: "classPath:lotr:zwadzca",
          level: 4,
        },
        {
          id: "pathOption:lotr:zwadzca:4:mistrz_reakcji",
          kind: "pathOption",
          name: "Mistrz reakcji",
          page: 97,
          text: "jeżeli w swojej turze dokonałeś nieudanej [[reakcji|keyword:reakcja]] wobec akcji ofensywnej, możesz wybrać, aby otrzymać od tej akcji tylko połowę obrażeń [po redukcji przez [[Pancerz|keyword:pancerz]]]. Można użyć 2 + 1/20 AGY razy dziennie.",
          fields: {
            Odnowienie: "2+1/20 AGY razy dziennie",
          },
          classPathId: "classPath:lotr:zwadzca",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:zwadzca:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 97,
        text: "",
        classPathId: "classPath:lotr:zwadzca",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:zwadzca:7:specjalizacja_miecze",
          kind: "pathOption",
          name: "Specjalizacja: Miecze",
          page: 97,
          text: "efekt dodatkowy mieczy obejmuje 2 [[ataki podstawowe|keyword:atak_podstawowy]] (zamiast 1).",
          classPathId: "classPath:lotr:zwadzca",
          level: 7,
        },
        {
          id: "pathOption:lotr:zwadzca:7:specjalizacja_mloty",
          kind: "pathOption",
          name: "Specjalizacja: Młoty",
          page: 97,
          text: "[[atak podstawowy|keyword:atak_podstawowy]] przy użyciu młota w zakresie 01-08, wywoła u trafionego celu rzut na [[Ogłuszenie|keyword:ogluszenie_x]] (-10).",
          classPathId: "classPath:lotr:zwadzca",
          level: 7,
        },
        {
          id: "pathOption:lotr:zwadzca:7:specjalizacja_topory",
          kind: "pathOption",
          name: "Specjalizacja: Topory",
          page: 97,
          text: "trafienie [[atakiem podstawowym|keyword:atak_podstawowy]] toporem w zakresie 5+1/2 WS, zwiększa szansę na kolejny atak podstawowy o 15.",
          classPathId: "classPath:lotr:zwadzca",
          level: 7,
        },
        {
          id: "pathOption:lotr:zwadzca:7:specjalizacja_bron_drzewcowa",
          kind: "pathOption",
          name: "Specjalizacja: Broń Drzewcowa",
          page: 97,
          text: "twoje [[ataki podstawowe|keyword:atak_podstawowy]] wyprowadzone przy pomocy broni drzewcowej mogą być wyprowadzane w cele oddalone o 1,5 j. (o ile pomiędzy tobą a celem nie znajduje się żadna przeszkoda lub istota).",
          classPathId: "classPath:lotr:zwadzca",
          level: 7,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
