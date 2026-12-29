import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:szaman:medrzec_glebin",
    kind: "classPath",
    name: "Mędrzec Głębin",
    page: 143,
    images: [
      {
        src: "/wiki/images/classPath/szaman_medrzec_glebin.avif",
        page: 143,
        width: 566,
        height: 668,
      },
      {
        src: "/wiki/images/classPath/szaman_medrzec_glebin_02.avif",
        page: 143,
        width: 575,
        height: 426,
      },
      {
        src: "/wiki/images/classPath/szaman_medrzec_glebin_03.avif",
        page: 143,
        width: 636,
        height: 405,
      },
    ],
    text: "",
    classId: "class:szaman",
  },
  levels: [
    {
      level: {
        id: "pathLevel:szaman:medrzec_glebin:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 143,
        text: "",
        classPathId: "classPath:szaman:medrzec_glebin",
        level: 1,
      },
      options: [
        {
          id: "pathOption:szaman:medrzec_glebin:1:moc_zmarznietych_morz",
          kind: "pathOption",
          name: "Moc Zmarzniętych Mórz",
          page: 143,
          text: "zyskujesz dostęp do Księgi Mrozu Maga [1-wszy i 2-gi Krąg]. Zdolności aktywne z tej księgi mogą być wybierane do puli „Mocy Duchów”. Dodatkowo, kiedy otrzymujesz dostęp do 3-ciego Kręgu Księgi Wody, zyskujesz też dostęp do 3-ciego Kręgu Księgi Lodu Maga.",
          classPathId: "classPath:szaman:medrzec_glebin",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_mrozu",
              maxCircle: 2,
            },
          ],
        },
        {
          id: "pathOption:szaman:medrzec_glebin:1:sluby_ubostwa",
          kind: "pathOption",
          name: "Śluby Ubóstwa",
          page: 143,
          text: "tracisz dostęp do pancerzy skórzanych i lekkich. Tracisz również dostęp do zdolności z księgi Ognia Szamana.",
          classPathId: "classPath:szaman:medrzec_glebin",
          level: 1,
          grants: [
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:ogien",
            },
          ],
        },
        {
          id: "pathOption:szaman:medrzec_glebin:1:ukajajace_wody",
          kind: "pathOption",
          name: "Ukajające Wody",
          page: 143,
          text: "kiedy masz otrzymać punkty Szaleństwa, otrzymujesz ich o 1 mniej [nie mniej niż 1]. Dodatkowo może uwalniać siebie lub innych od ciężaru spoczywającego na duszy. Za 25 punktów Doświadczenia (spowiadanego) może obniżyć jego Szaleństwo o 4+1d4.",
          classPathId: "classPath:szaman:medrzec_glebin",
          level: 1,
        },
        {
          id: "pathOption:szaman:medrzec_glebin:1:4_int_4_spt",
          kind: "pathOption",
          name: "+4 INT, +4 SPT",
          page: 143,
          text: "+4 INT, +4 SPT",
          classPathId: "classPath:szaman:medrzec_glebin",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 4,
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
        id: "pathLevel:szaman:medrzec_glebin:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 143,
        text: "",
        classPathId: "classPath:szaman:medrzec_glebin",
        level: 4,
      },
      options: [
        {
          id: "pathOption:szaman:medrzec_glebin:4:kaplani_morza",
          kind: "pathOption",
          name: "Kapłani Morza",
          page: 143,
          text: "otrzymujesz dostęp do zdolności 1-wszego Kręgu z ksiąg Światła i Dyscypliny Kapłana. Otrzymujesz za darmo zdolności „Słowo Mocy: Tarcza” i „Uzdrowienie”. Zdolności aktywne z tych ksiąg mogą być wybierane za PU z puli zapewnianej przez „Moc Duchów”.",
          classPathId: "classPath:szaman:medrzec_glebin",
          level: 4,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:dyscyplina:slowo_mocy_tarcza",
            },
            {
              kind: "ability",
              abilityId: "ability:swiatlo_kaplana:uzdrowienie",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:swiatlo_kaplana",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:dyscyplina",
              maxCircle: 1,
            },
          ],
        },
        {
          id: "pathOption:szaman:medrzec_glebin:4:1_odpornosci_na_magie",
          kind: "pathOption",
          name: "+1 Odporności na Magię",
          page: 143,
          text: "+1 [[Odporności na Magię|keyword:odpornosc_na_magie]]",
          classPathId: "classPath:szaman:medrzec_glebin",
          level: 4,
          grants: [{ kind: "derivedStat", stat: "resistance", amount: 1 }],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:medrzec_glebin:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 143,
        text: "",
        classPathId: "classPath:szaman:medrzec_glebin",
        level: 14,
      },
      options: [
        {
          id: "pathOption:szaman:medrzec_glebin:14:kapelan",
          kind: "pathOption",
          name: "Kapelan",
          page: 143,
          text: "otrzymujesz 1 wybrany talent 5-tego poziomu z drzewka Kapłana. Dodatkowo otrzymujesz dostęp do zdolności 2-giego Kręgu z księgi Światła lub Dyscypliny Kapłana.",
          classPathId: "classPath:szaman:medrzec_glebin",
          level: 14,
          grants: [
            {
              kind: "choice",
              id: "extra_talent",
              options: [
                {
                  id: "energia_z_pustki",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:kaplan:5:energia_z_pustki",
                    },
                  ],
                },
                {
                  id: "swiety_pospiech",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:kaplan:5:swiety_pospiech",
                    },
                  ],
                },
                {
                  id: "ukoronowanie_wiary",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:kaplan:5:ukoronowanie_wiary",
                    },
                  ],
                },
                {
                  id: "wiara_moja_tarcza",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:kaplan:5:wiara_moja_tarcza",
                    },
                  ],
                },
              ],
            },
            {
              kind: "choice",
              id: "ksiega",
              options: [
                {
                  id: "swiatlo_kaplana",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:swiatlo_kaplana",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "dyscyplina",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:dyscyplina",
                      maxCircle: 2,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "pathOption:szaman:medrzec_glebin:14:burzowe_wichry",
          kind: "pathOption",
          name: "Burzowe Wichry",
          page: 143,
          text: "kiedy wykonasz z sukcesem rzut celem użycia lub podtrzymania zdolności „Burza z Piorunami”, możesz dopłacić 3 punkty Energii, żeby przywrócić sobie 0,5 tury. Mędrzec i jego sojusznicy na obszarze działania tej zdolności otrzymują bonus +1/+1/+3 do zasięgu ruchów.",
          classPathId: "classPath:szaman:medrzec_glebin",
          level: 14,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:medrzec_glebin:19",
        kind: "pathLevel",
        name: "Poziom 19",
        page: 143,
        text: "",
        classPathId: "classPath:szaman:medrzec_glebin",
        level: 19,
      },
      options: [
        {
          id: "pathOption:szaman:medrzec_glebin:19:rytual_blogoslawienstwa_wod",
          kind: "pathOption",
          name: "Rytuał Błogosławieństwa Wód",
          page: 143,
          text: "możesz przeprowadzić 4 godzinny rytuał o koszcie 6 [[Punktów Przygotowania|keyword:punkty_przygotowania]]. Przed jego rozpoczęciem, wybierz jeden z jego możliwych efektów:\n- Rytuał Dobrych Rejsów – zwiększa szybkość danego statku o 25% na kolejny miesiąc. Zmniejsza szansę na wystąpienie niebezpiecznego „losowego spotkania” na morzu dwukrotnie.\n- Uświęcenie wód – uświęca wodę w wybranych zbiornikach w promieniu do 20 jednostek [metrów]. Uświęcona woda powoduje uleczenie tego, kto ją wypije o 3d4 Życia [za 250 ml, 0,5 tury]. Nieumarli, którzy wejdą w kontakt z tą wodą, otrzymają 3d4 obrażeń [[prawdziwych|keyword:prawdziwe]]. Woda pozostaje uświęcona przez tydzień.\n- Namaszczenie – błogosławisz 250 ml wody. Ten, kto ją wypije zostaje uzdrowiony ze wszystkich chorób, odzyska 100% swoich punktów Życia i zostanie oczyszczona ze wszystkich negatywnych efektów. Jeśli zostanie wlana do ust istoty, która zmarła do 3 dni temu [do 7, jeśli ciało było chłodzone lub objęte modlitwami], istota ta będzie mogła powrócić do ciała i zostać wskrzeszona.",
          classPathId: "classPath:szaman:medrzec_glebin",
          level: 19,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:medrzec_glebin:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 143,
        text: "",
        classPathId: "classPath:szaman:medrzec_glebin",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:medrzec_glebin:9:zamarzajace_nurty",
          kind: "pathOption",
          name: "Zamarzające nurty",
          page: 143,
          text: "użycie zdolności z Księgi Wody Szamana zapewnia ładunek „Lodowych Sopli”.",
          classPathId: "classPath:szaman:medrzec_glebin",
          level: 9,
        },
        {
          id: "pathOption:szaman:medrzec_glebin:9:trzaskajace_zimno",
          kind: "pathOption",
          name: "Trzaskające Zimno",
          page: 143,
          text: "kiedy wróg otrzyma obrażenia przy pomocy zdolności z Księgi Wody lub Mrozu, zyskuje status „Przemoczony” do końca kolejnej tury Szamana. Kiedy cel z tym efektem otrzyma obrażenia od zdolności z Księgi Powietrza, zdolność ta zada 150% obrażeń, a status „Przemoczony” zostanie usunięty.",
          classPathId: "classPath:szaman:medrzec_glebin",
          level: 9,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
