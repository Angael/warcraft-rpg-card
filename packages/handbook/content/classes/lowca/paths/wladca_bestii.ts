import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:lowca:wladca_bestii",
    kind: "classPath",
    name: "Władca Bestii",
    page: 82,
    images: [
      {
        src: "/wiki/images/classPath/lowca_wladca_bestii.avif",
        page: 82,
        width: 550,
        height: 576,
      },
      {
        src: "/wiki/images/classPath/lowca_wladca_bestii_02.avif",
        page: 82,
        width: 591,
        height: 572,
      },
    ],
    text: "",
    classId: "class:lowca",
  },
  levels: [
    {
      level: {
        id: "pathLevel:lowca:wladca_bestii:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 82,
        text: "",
        classPathId: "classPath:lowca:wladca_bestii",
        level: 1,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:wladca_bestii:1:treser",
          kind: "pathOption",
          name: "Treser",
          page: 82,
          text: "podnosi Charyzmę (CHA) o 4. Otrzymujesz zdolność „Trik”.",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 4,
            },
            {
              kind: "ability",
              abilityId: "ability:wladza_nad_zwierzetami:trik",
            },
          ],
        },
        {
          id: "pathOption:lowca:wladca_bestii:1:mysliwy",
          kind: "pathOption",
          name: "Myśliwy",
          page: 82,
          text: "rozpoczynasz z umiejętnością „Przeszukiwanie (1)”. Podnosi Percepcję (PER) o 4.",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:przeszukiwanie",
              rank: 1,
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 4,
            },
          ],
        },
        {
          id: "pathOption:lowca:wladca_bestii:1:poszukiwacz_przygod",
          kind: "pathOption",
          name: "Poszukiwacz Przygód",
          page: 82,
          text: "podnosi Zręczność (AGY) o 4. Rozpoczynasz z umiejętnością „Wiedza o świecie (1)”.",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:wiedza_o_swiecie",
              rank: 1,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 4,
            },
          ],
        },
        {
          id: "pathOption:lowca:wladca_bestii:1:pustelnik",
          kind: "pathOption",
          name: "Pustelnik",
          page: 82,
          text: "podnosi Ducha (SPT) o 4. Rozpoczynasz z umiejętnością „Koncentracja (1)”.",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:koncentracja",
              rank: 1,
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
        id: "pathLevel:lowca:wladca_bestii:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 82,
        text: "",
        classPathId: "classPath:lowca:wladca_bestii",
        level: 3,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:wladca_bestii:3:koordynacja",
          kind: "pathOption",
          name: "Koordynacja",
          page: 82,
          text: "akcje ofensywne Łowcy mają +5 szansy na sukces, jeśli wyprowadzane są wobec celów, które zranił już w tej turze Towarzysz (wykonano rzut na obrażenia).",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 3,
        },
        {
          id: "pathOption:lowca:wladca_bestii:3:adept_jezdziectwa",
          kind: "pathOption",
          name: "Adept jeździectwa",
          page: 82,
          text: "zwiększa zasięg [[ruchu|keyword:ruch]] Towarzyszy o +1/+1/+2. Otrzymujesz dostęp do [[Księgi Manewrów Jeździeckich|abilitySchool:ksiega_manewrow_jezdzieckich]] oraz umiejętność „Jeździectwo (1) i (2)”. Dodatkowo akcje ofensywne twoje i wierzchowca, nie [[wytrącają was już z równowagi|rule:ataki_wierzchowca]], niwelując karę do waszych ataków w tej samej turze.",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 3,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:jezdziectwo",
              rank: 2,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_manewrow_jezdzieckich",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:wladca_bestii:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 82,
        text: "",
        classPathId: "classPath:lowca:wladca_bestii",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:wladca_bestii:7:zwierzece_zmysly",
          kind: "pathOption",
          name: "Zwierzęce Zmysły",
          page: 82,
          text: "Zwierzęcy Towarzysz otrzymuje dodatkową akcję [[reakcji|keyword:reakcja]] na turę. Zwiększa szansę na sukces akcji reakcji Towarzysza o 5.",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 7,
        },
        {
          id: "pathOption:lowca:wladca_bestii:7:dobrze_wykarmiony",
          kind: "pathOption",
          name: "Dobrze wykarmiony",
          page: 82,
          text: "Zwierzęcy Towarzysz zyskuje 1 z bonusów (zależnie od typu):\n- Ofensywny – odejście od wroga nie generuje już Ataków Okazji. Zwiększa obrażenia z akcji Szarża o 1, a szansę na jej sukces o dodatkowe 7.\n- Defensywny – zwiększa rozmiar do dużego. [[Życie|keyword:zycie]] zwiększa się jednak o +4 (zamiast +2). Zdolność „Ryk” zajmuje teraz 0,5 tury.\n- Przebiegły – [[strzały|keyword:strzal]] podstawowe istoty nakładają na wroga [[spowolnienie|keyword:spowolnienie_x_y]] (1,1) [nie kumuluje się]. Znosi karę za strzał w zwarciu. Zwiększa zasięg [[strzału podstawowego|keyword:strzal_podstawowy]] Towarzysza o 2.",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 7,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:wladca_bestii:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 82,
        text: "",
        classPathId: "classPath:lowca:wladca_bestii",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:wladca_bestii:12:dotyk_przyjaciela",
          kind: "pathOption",
          name: "Dotyk Przyjaciela",
          page: 82,
          text: "zyskujesz zdolność leczenia swojego Towarzysza w walce. Jeśli znajdujesz się z nim w zwarciu, możesz użyć 0,5 tury, by przywrócić mu 1d6+1/20 CHA [[Życia|keyword:zycie]]. Akcja liczy się jako typ natychmiastowe i zużywa 3 [[punkty Energii|keyword:energia]]. Dodatkowo otrzymujesz zdolność „Wylizanie Ran”.",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 12,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:wladza_nad_zwierzetami:wylizanie_ran",
            },
          ],
        },
        {
          id: "pathOption:lowca:wladca_bestii:12:taktyka_walki_zaczepnej",
          kind: "pathOption",
          name: "Taktyka Walki Zaczepnej",
          page: 82,
          text: "zadajesz dodatkowo 2 obrażeń więcej od ataku i [[strzału podstawowego|keyword:strzal_podstawowy]] przeciwko celom będącym pod wpływem [[spowolnienia|keyword:spowolnienie_x_y]], [[spętania|keyword:spetanie]], [[ogłuszenia|keyword:ogluszenie_x]] lub [[strachu|keyword:strach_x]].",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:wladca_bestii:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 82,
        text: "",
        classPathId: "classPath:lowca:wladca_bestii",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:wladca_bestii:16:padnij",
          kind: "pathOption",
          name: "Padnij!",
          page: 82,
          text: "kiedy masz otrzymać Atak, [[Strzał|keyword:strzal]] lub Pocisk, a Towarzysz znajduje się w odległości do 3 j. od Ciebie, może on zużyć swoją [[reakcję|keyword:reakcja]], by skoczyć [nie wywołując Ataków Okazji] na jedno z pól na trajektorii akcji ofensywnej [w przypadku Ataku, dowolne wolne pole przyległe zarówno do Ciebie i atakującego] i przyjąć obrażenia na siebie [przed redukcją przez [[pancerz|keyword:pancerz]]].",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 16,
        },
        {
          id: "pathOption:lowca:wladca_bestii:16:nie_padaj",
          kind: "pathOption",
          name: "Nie padaj!",
          page: 82,
          text: "raz na godzinę, kiedy twój towarzysz ma spaść do poziomu poniżej 1 Życia [ale nie zginąć], możesz sprawić, by jego [[Życie|keyword:zycie]] zostało ustawione na 1d6.",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:wladca_bestii:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 82,
        text: "",
        classPathId: "classPath:lowca:wladca_bestii",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:wladca_bestii:22:szybcy_i_krytyczni",
          kind: "pathOption",
          name: "Szybcy i krytyczni",
          page: 82,
          text: "w pierwszych trzech (3) turach walki, szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] Twoja, jak również Zwierzęcego Towarzysza, rośnie o 5.",
          classPathId: "classPath:lowca:wladca_bestii",
          level: 22,
        },
        {
          id: "pathOption:lowca:wladca_bestii:22:wezwanie_wladcy",
          kind: "pathOption",
          name: "Wezwanie Władcy",
          page: 82,
          text: "wzywasz na pomoc w walce dzikie istoty. Na końcu następnej tury Łowcy na pole bitwy (10 j. od Łowcy) przybywa dwóch dodatkowych Zwierzęcych Towarzyszy (typów nieposiadanych przez Łowcę) [jednak z [[Życiem|keyword:zycie]] mniejszym o 3]. Istoty nie czerpią z wzmocnień zapewnianych przez zdolności pasywne ze Ścieżki, księgi „Władzy nad Zwierzętami” czy Talentów Łowcy.\n\nIstoty te pozostają do końca walki. Można użyć 2 razy dziennie (nie częściej niż raz na godzinę), jako pewnej akcji darmowej.",
          summons: [
            {
              text: "dwóch dodatkowych Zwierzęcych Towarzyszy",
              creatures: [
                "creature:ofensywny_przywolany",
                "creature:defensyny_przywolany",
                "creature:przebiegly_przywolany",
              ],
            },
          ],
          fields: {
            "Czas rzucania": "darmowe",
            Szansa: "pewne",
            Odnowienie: "raz na godzinę, 2 razy dziennie",
          },
          classPathId: "classPath:lowca:wladca_bestii",
          level: 22,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
