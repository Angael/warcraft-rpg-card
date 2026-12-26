import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:wojownik:zolnierz_upadlych",
    kind: "classPath",
    name: "Żołnierz Upadłych",
    page: 67,
    images: [
      {
        src: "/wiki/images/classPath/wojownik_zolnierz_upadlych.avif",
        page: 67,
        width: 553,
        height: 428,
      },
      {
        src: "/wiki/images/classPath/wojownik_zolnierz_upadlych_02.avif",
        page: 67,
        width: 615,
        height: 415,
      },
      {
        src: "/wiki/images/classPath/wojownik_zolnierz_upadlych_03.avif",
        page: 67,
        width: 612,
        height: 522,
      },
    ],
    text: "",
    classId: "class:wojownik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:wojownik:zolnierz_upadlych:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 67,
        text: "",
        classPathId: "classPath:wojownik:zolnierz_upadlych",
        level: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:zolnierz_upadlych:1:moce_smierci",
          kind: "pathOption",
          name: "Moce śmierci",
          page: 67,
          text: "zyskujesz dostęp do Czarnej Księgi Śmierci, oraz zdolności „Moc Runiczna” i „Krwawy Pakt”. Zdolności zmniejszające maksymalną [[Energię|keyword:energia]], zmniejszają maksymalne [[Życie|keyword:zycie]].",
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:czarna_ksiega_smierci",
            },
            {
              kind: "ability",
              abilityId: "ability:czarna_ksiega_smierci:moc_runiczna",
            },
            {
              kind: "ability",
              abilityId: "ability:czarna_ksiega_smierci:krwawy_pakt",
            },
          ],
        },
        {
          id: "pathOption:wojownik:zolnierz_upadlych:1:rycerz_krwi",
          kind: "pathOption",
          name: "Rycerz krwi",
          page: 67,
          text: "postać nie może zadać obrażeń krytycznych w przytomne cele. Zamiast tego, nakłada na cel efekt „Krwawienia”, który zada na początku 2 kolejnych tur celu 1d4+1+1/10 poziomu [[obrażeń prawdziwych|keyword:prawdziwe]]. Jeśli miałbyś zadać 200% obrażeń krytycznych, zwiększasz kostkę obrażeń krwawienia [z d4 do d6].",
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 1,
        },
        {
          id: "pathOption:wojownik:zolnierz_upadlych:1:opt_3",
          kind: "pathOption",
          name: "+4 SPT, +2 STA",
          page: 67,
          text: "+4 SPT, +2 STA",
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 4,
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
        id: "pathLevel:wojownik:zolnierz_upadlych:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 67,
        text: "",
        classPathId: "classPath:wojownik:zolnierz_upadlych",
        level: 4,
      },
      options: [
        {
          id: "pathOption:wojownik:zolnierz_upadlych:4:laknace_ostrze",
          kind: "pathOption",
          name: "Łaknące Ostrze",
          page: 67,
          text: "wartość leczenia „Zwycięskiego zrywu” wzrasta do 1d4+1/20 SPT. Efekt nie jest tracony przy chybieniu. Zabójstwo wroga powoduje dodatkowe użycie efektu.",
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 4,
        },
        {
          id: "pathOption:wojownik:zolnierz_upadlych:4:nieuchronna_smierc",
          kind: "pathOption",
          name: "Nieuchronna Śmierć",
          page: 67,
          text: "możesz wykonać darmowy atak okazji, kosztem zyskania 1d4 [[Szaleństwa|keyword:szalenstwo]]. Efekt może wystąpić raz na 4 tury. Jeśli posiadasz więcej niż 75 Szaleństwa, efektu można użyć raz na turę, a szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] takiego ataku zwiększa się o 3%.",
          fields: {
            Odnowienie: "raz na 4 tury [raz na turę powyżej 75 Szaleństwa]",
          },
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:zolnierz_upadlych:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 67,
        text: "",
        classPathId: "classPath:wojownik:zolnierz_upadlych",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:zolnierz_upadlych:9:echo_umarlych",
          kind: "pathOption",
          name: "Echo umarłych",
          page: 67,
          text: "podczas użycia zdolności typu „Okrzyk”, możesz dopłacić 2 punkty Mocy Runicznej, aby podwoić jego zasięg. Dodatkowo, okrzyk aktywuje się ponownie w następnej turze [efekt powtórny (1)].",
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 9,
        },
        {
          id: "pathOption:wojownik:zolnierz_upadlych:9:w_objeciach_smierci",
          kind: "pathOption",
          name: "W objęciach śmierci",
          page: 67,
          text: "zamiast Gniewu, możesz podtrzymywać „Ostatni Bastion” kosztem 2 Mocy Runicznej i zyskania 1d4 [[Szaleństwa|keyword:szalenstwo]]. Efektu można użyć (1+1/25 Szaleństwa) razy w ciągu dnia.",
          fields: {
            Odnowienie: "1+1/25 Szaleństwa razy na dzień",
          },
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:zolnierz_upadlych:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 67,
        text: "",
        classPathId: "classPath:wojownik:zolnierz_upadlych",
        level: 14,
      },
      options: [
        {
          id: "pathOption:wojownik:zolnierz_upadlych:14:zmarly_czempion",
          kind: "pathOption",
          name: "Zmarły Czempion",
          page: 67,
          text: "jeśli posiadasz talent „Władca Śmierci”, zyskujesz zdolności „Cios Krzyżowca”, „Konsekracja” z Księgi Pomsty Paladyna oraz „Unicestwienie” z Czarnej Księgi Śmierci. Możesz zyskać te bonusy do zdolności Rycerza Śmierci, które pochodzą z wyboru Mocy Krwi.\n\nJeśli posiadasz inny talent poziomu 10, „Krwawienie” trwa o jedną turę dłużej.",
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 14,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:pomsta:cios_krzyzowca",
              when: {
                has: "talent:rycerz_smierci:10:wladca_smierci",
              },
            },
            {
              kind: "ability",
              abilityId: "ability:ochrona:konsekracja",
              when: {
                has: "talent:rycerz_smierci:10:wladca_smierci",
              },
            },
            {
              kind: "ability",
              abilityId: "ability:czarna_ksiega_smierci:unicestwienie",
              when: {
                has: "talent:rycerz_smierci:10:wladca_smierci",
              },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:zolnierz_upadlych:19",
        kind: "pathLevel",
        name: "Poziom 19",
        page: 67,
        text: "",
        classPathId: "classPath:wojownik:zolnierz_upadlych",
        level: 19,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:wojownik:zolnierz_upadlych:19:odrzucenie_smiertelnosci",
          kind: "pathOption",
          name: "Odrzucenie śmiertelności",
          page: 67,
          text: "postać staje się Nieumarła. Zyskuje zdolności rasowe „Wola Nieumarłego” i „Przegniły Umysł”, a maksymalne [[Życie|keyword:zycie]] wzrasta o 3+1/10 [[Szaleństwa|keyword:szalenstwo]], traci jednak bonus rasowy według tabeli.",
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 19,
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 3,
              per: { of: "madness", every: 10 },
            },
            {
              kind: "ability",
              abilityId: "ability:nieumarli:wola_nieumarlego",
            },
            { kind: "ability", abilityId: "ability:nieumarli:przegnily_umysl" },
          ],
        },
        {
          id: "pathOption:wojownik:zolnierz_upadlych:19:granica_poczytalnosci",
          kind: "pathOption",
          name: "Granica Poczytalności",
          page: 67,
          text: "kiedy poziom [[Szaleństwa|keyword:szalenstwo]] osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie zwiększa się powyżej tego poziomu. Zamiast tego, kiedy masz otrzymać Szaleństwo, otrzymujesz 3 [[obrażenia prawdziwe|keyword:prawdziwe]] za każdy nadliczbowy punkt Szaleństwa.",
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 19,
        },
        {
          id: "pathOption:wojownik:zolnierz_upadlych:19:krwotok",
          kind: "pathOption",
          name: "Krwotok",
          page: 67,
          text: "zwiększa kostkę obrażeń „Krwawienia” [z d4 do d6, z d6 do d8]. Możesz jako akcja darmowa pochłonąć wszystkie efekty „Krwawienia” i odzyskać 1d6+2 [[Życia|keyword:zycie]] za każdy.",
          fields: {
            "Czas rzucania": "darmowe",
          },
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 19,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:wojownik:zolnierz_upadlych:19:kontrola_posoki",
          kind: "pathOption",
          name: "Kontrola Posoki",
          page: 67,
          text: "koszt [[Życia|keyword:zycie]] zdolności zmniejsza się o 1. Zwiększa Ducha (SPT) o 4.",
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 19,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 4,
            },
            {
              kind: "modifySchool",
              books: "all",
              ops: [{ op: "addCost", resource: "health", amount: -1 }],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:zolnierz_upadlych:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 67,
        text: "",
        classPathId: "classPath:wojownik:zolnierz_upadlych",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:zolnierz_upadlych:22:mistrz_krwi",
          kind: "pathOption",
          name: "Mistrz Krwi",
          page: 67,
          text: "zyskujesz dostęp do 1 i 2 kręgu Księgi Krwi oraz 3 PU do wydania z tej księgi. Dostajesz jeden z talentów z tej księgi: „Pole Krwi”, „Lepka Krew” lub „Krwawa Globulka”.",
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 22,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_krwi",
              maxCircle: 2,
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: ["abilitySchool:ksiega_krwi"],
            },
            {
              kind: "choice",
              id: "talent_krwi",
              options: [
                {
                  id: "pole_krwi",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:krwowego_kultysty:5:pole_krwi",
                    },
                  ],
                },
                {
                  id: "lepka_krew",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:krwowego_kultysty:15:lepka_krew",
                    },
                  ],
                },
                {
                  id: "krwawa_globulka",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:krwowego_kultysty:20:krwawa_globulka",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "pathOption:wojownik:zolnierz_upadlych:22:awatar_potepienia",
          kind: "pathOption",
          name: "Awatar Potępienia",
          page: 67,
          text: "wszyscy nieprzytomni wrogowie w zasięgu 5j. od ciebie otrzymują na koniec twojej tury 1d6+1/20 SPT obrażeń. Jeśli od tego efektu zginie przynajmniej 1 wróg, możesz wykonać natychmiast zdolność ofensywną o czasie rzucania 0,5 tury, a twój Próg Obłędu zwiększa się o 1 (maksymalnie 25).",
          classPathId: "classPath:wojownik:zolnierz_upadlych",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
