import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:szaman:elementalista_kregu_ziemi",
    kind: "classPath",
    name: "Elementalista Kręgu Ziemi",
    page: 139,
    images: [
      {
        src: "/wiki/images/classPath/szaman_elementalista_kregu_ziemi.avif",
        page: 139,
        width: 564,
        height: 411,
      },
      {
        src: "/wiki/images/classPath/szaman_elementalista_kregu_ziemi_02.avif",
        page: 139,
        width: 521,
        height: 381,
      },
      {
        src: "/wiki/images/classPath/szaman_elementalista_kregu_ziemi_03.avif",
        page: 139,
        width: 586,
        height: 550,
      },
    ],
    text: "",
    classId: "class:szaman",
  },
  levels: [
    {
      level: {
        id: "pathLevel:szaman:elementalista_kregu_ziemi:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 139,
        text: "",
        classPathId: "classPath:szaman:elementalista_kregu_ziemi",
        level: 1,
      },
      options: [
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:1:stroz_rownowagi",
          kind: "pathOption",
          name: "Stróż Równowagi",
          page: 139,
          text: "",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 1,
          activation: "zadanie",
          quest: {
            task: "Złóż 4 rytualne pokłony wszystkim żywiołowym władcom w 4 różnych miejscach bliskich żywiołom.",
            reward:
              "„Moc Duchów” pozwala Ci korzystać z każdej zdolności aktywnej z ksiąg Szamana.",
          },
        },
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:1:nagroda_moc_duchow_pozwala_ci_korzystac",
          kind: "pathOption",
          name: "Nagroda (?): „Moc Duchów” pozwala Ci korzystać",
          page: 139,
          text: "„Moc Duchów” pozwala Ci korzystać z każdej zdolności aktywnej z ksiąg Szamana.",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 1,
        },
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:1:harmonia_czterech_zywiolow",
          kind: "pathOption",
          name: "Harmonia Czterech Żywiołów",
          page: 139,
          text: "możesz powtarzać akcję typu „Zdolność” w turze, o ile te zdolności będą z innych ksiąg.",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 1,
        },
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:1:4_spt_2_int",
          kind: "pathOption",
          name: "+4 SPT, +2 INT",
          page: 139,
          text: "+4 SPT, +2 INT",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 4,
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
        id: "pathLevel:szaman:elementalista_kregu_ziemi:5",
        kind: "pathLevel",
        name: "Poziom 5",
        page: 139,
        text: "",
        classPathId: "classPath:szaman:elementalista_kregu_ziemi",
        level: 5,
      },
      options: [
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:5:fuzja_wstrzasow",
          kind: "pathOption",
          name: "Fuzja Wstrząsów",
          page: 139,
          text: "otrzymujesz wszystkie talenty poziomu 5-ego. Dzielą one czas odnowienia. Używając wstrząsu, możesz wybrać efekty 2 z nich i połączyć je w jedno. (obrażenia się nie sumują, lecz wybierany jest wyższy przelicznik).",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 5,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:elementalista_kregu_ziemi:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 139,
        text: "",
        classPathId: "classPath:szaman:elementalista_kregu_ziemi",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:9:widzacy",
          kind: "pathOption",
          name: "Widzący",
          page: 139,
          text: "otrzymujesz 1 [[Punkt Przeznaczenia|keyword:punkty_przeznaczenia]]. Użycie Punktu Przeznaczenia zapewnia 1d4+2/+2 [[Osłony|keyword:oslona]] i odnawia 1 Energii.",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 9,
          grants: [
            {
              kind: "destinyPoints",
              amount: 1,
            },
          ],
        },
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:9:sluga_sil_natury",
          kind: "pathOption",
          name: "Sługa Sił Natury",
          page: 139,
          text: "po użyciu zdolności z każdej Księgi żywiołów (Powietrze, Woda, Ogień, Ziemia, o czasie rzucania co najmniej 0,5 tury), wrogowie w zasięgu 7j. od szamana otrzymują 1d4+1 obrażeń [[prawdziwych|keyword:prawdziwe]] natychmiastowych, a sojusznicy zostają uzdrowieni o tę wartość.",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 9,
        },
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:9:echo_swiata",
          kind: "pathOption",
          name: "Echo Świata",
          page: 139,
          text: "po użyciu zdolności z każdej Księgi żywiołów dwukrotnie (o czasie rzucania co najmniej 0,5 tury), przywołujesz Żywiołaka podstawowych żywiołów (według „Przywołania Żywiołaka”). Możesz posiadać jednocześnie maksymalnie 1 Żywiołaka danego typu.",
          summons: [
            {
              text: "Żywiołaka podstawowych żywiołów",
              creatures: [
                "creature:zywiolak_ognia_przywolany",
                "creature:zywiolak_powietrza_przywolany",
                "creature:zywiolak_wody_przywolany",
                "creature:zywiolak_ziemi_przywolany",
              ],
            },
          ],
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:elementalista_kregu_ziemi:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 139,
        text: "",
        classPathId: "classPath:szaman:elementalista_kregu_ziemi",
        level: 13,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:13:wchloniecie_elementu",
          kind: "pathOption",
          name: "Wchłonięcie Elementu",
          page: 139,
          text: "gdy szaman otrzyma obrażenia typu Ogień, Błyskawica, fizyczne lub Natura, może wchłonąć 1d4 obrażeń i wzmocnić o tę samą wartość kolejną zdolność zadającą obrażenia tego typu. Jest to darmowa, pewna reakcja o koszcie 3 Energii.",
          fields: {
            Typ: "reakcja",
            "Czas rzucania": "darmowe",
            Koszt: "3 Energii",
            Szansa: "pewne",
          },
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 13,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
              },
            ],
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:13:opanowane_zywiolaki",
          kind: "pathOption",
          name: "Opanowane Żywiołaki",
          page: 139,
          text: "twoje Żywiołaki stają się odporne na [[Strach|keyword:strach_x]], [[Spętanie|keyword:spetanie]], [[Ogłuszenie|keyword:ogluszenie_x]] i [[Spowolnienie|keyword:spowolnienie_x_y]]. Otrzymują również +1 [[Odporności na Magię|keyword:odpornosc_na_magie]].",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 13,
        },
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:13:zywiolowy_zryw",
          kind: "pathOption",
          name: "Żywiołowy Zryw",
          page: 139,
          text: "przyjazne żywiołaki otrzymują 1 dodatkową turę w turze.",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 13,
          fields: {
            Typ: "inne",
            Koszt: "4 Energii",
            "Czas rzucania": "0,5 tury",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
            ],
            castTime: {
              turns: 0.5,
            },
          },
        },
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:13:porzadkowanie",
          kind: "pathOption",
          name: "Porządkowanie",
          page: 139,
          text: "zwiększa szansę na akcje ofensywne o 5 oraz ich obrażenia o 1, jeśli celem jest istota pustki, demon, lub ich czciciel.",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:elementalista_kregu_ziemi:19",
        kind: "pathLevel",
        name: "Poziom 19",
        page: 139,
        text: "",
        classPathId: "classPath:szaman:elementalista_kregu_ziemi",
        level: 19,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:19:natchnienie_zywiolu",
          kind: "pathOption",
          name: "Natchnienie Żywiołu",
          page: 139,
          text: "ilekroć użyjesz zdolności z Księgi żywiołów [o czasie rzucania co najmniej 0,5 tury] po raz pierwszy w walce, kolejny atak zostaje wzmocniony. Różne wzmocnienia kumulują się.\n- Powietrze – staje się trudniejszy do zniweczenia reakcją o 15 i może zostać wyprowadzony z odległości 2,5 j.\n- Ogień – zada dodatkowe 1d4 obrażeń. Jeśli rzucisz maksymalną wartość na dowolnej kości obrażeń, możesz dorzucić dodatkową, taką samą kość [raz na daną kość].\n- Woda – uzdrowi Cię za 1/4 zadanych obrażeń.\n- Ziemia – atak zada połowę obrażeń wrogom w [[rozbłysku|keyword:rozblysk]] wokół celu.",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 19,
        },
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:19:piaty_zywiol",
          kind: "pathOption",
          name: "Piąty Żywioł",
          page: 139,
          text: "otrzymujesz dostęp do Księgi Tkania Mgieł Mnicha i zdolność „Statuetka Jadeitowego Smoka” z tejże księgi. Statuetka liczy się jako totem.",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 19,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:tkanie_mgiel",
            },
            {
              kind: "ability",
              abilityId: "ability:tkanie_mgiel:statuetka_jadeitowego_smoka",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:elementalista_kregu_ziemi:23",
        kind: "pathLevel",
        name: "Poziom 23",
        page: 139,
        text: "",
        classPathId: "classPath:szaman:elementalista_kregu_ziemi",
        level: 23,
      },
      options: [
        {
          id: "pathOption:szaman:elementalista_kregu_ziemi:23:duchy_ziemi",
          kind: "pathOption",
          name: "Duchy Ziemi",
          page: 139,
          text: "wzywasz wszystkie 4 żywiołaki podstawowych żywiołów. Można użyć raz na godzinę.",
          classPathId: "classPath:szaman:elementalista_kregu_ziemi",
          level: 23,
          fields: {
            Typ: "przywołanie",
            "Czas rzucania": "1 tura",
            Koszt: "10 Energii",
            Szansa: "UM-10",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 10,
              },
            ],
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
  ],
  talentTiers: [],
};

export default data;
