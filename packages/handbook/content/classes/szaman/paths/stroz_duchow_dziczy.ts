import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:szaman:stroz_duchow_dziczy",
    kind: "classPath",
    name: "Stróż Duchów Dziczy",
    page: 142,
    images: [
      {
        src: "/wiki/images/classPath/szaman_stroz_duchow_dziczy.avif",
        page: 142,
        width: 551,
        height: 686,
      },
      {
        src: "/wiki/images/classPath/szaman_stroz_duchow_dziczy_02.avif",
        page: 142,
        width: 613,
        height: 442,
      },
    ],
    text: "",
    classId: "class:szaman",
  },
  levels: [
    {
      level: {
        id: "pathLevel:szaman:stroz_duchow_dziczy:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 142,
        text: "",
        classPathId: "classPath:szaman:stroz_duchow_dziczy",
        level: 1,
      },
      options: [
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:1:zwierzece_duchy",
          kind: "pathOption",
          name: "Zwierzęce Duchy",
          page: 142,
          text: "postać zyskuje dostęp do Księgi Dzikości Druida, jak również 2 PU do wykorzystania na zdolności Zwierzęcych Form.\n\nZwierzęce Formy zamieniają postać nie w zwierzęta z krwi i kości, a w duchy tychże, co zapewnia im bonus w postaci Ochrony (5). Będąc w formach Niedźwiedzia i Kota zyskujesz możliwość używania akcji typu „uderzenie”, „wzmocnienie ataku” i „wzmocnienie” z Ksiąg Żywiołów Szamana.",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:dzikosc",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:dzikosc"],
            },
          ],
        },
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:1:blogoslawienstwo_wilka",
          kind: "pathOption",
          name: "Błogosławieństwo Wilka",
          page: 142,
          text: "postać otrzymuje zdolność „Duch Wilka”. Transformacja ze zdolności „Duch Wilka” zaczyna liczyć się jako jedna ze Zwierzęcych Form.",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:harmonia_zywiolow:duch_wilka",
            },
          ],
        },
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:1:2_ws_4_agy_2_cha",
          kind: "pathOption",
          name: "+2 WS, +4 AGY, -2 CHA",
          page: 142,
          text: "+2 WS, +4 AGY, -2 CHA",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 4,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: -2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:stroz_duchow_dziczy:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 142,
        text: "",
        classPathId: "classPath:szaman:stroz_duchow_dziczy",
        level: 4,
      },
      options: [
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:4:duchy_dzikich_ostepow",
          kind: "pathOption",
          name: "Duchy Dzikich Ostępów",
          page: 142,
          text: "Zwierzęce Formy w które wchodzi Szaman zyskują specjalne dla siebie bonusy (tabela). Po osiągnięciu poziomu 10-tego, postać może zyskać przy wejściu w jedną ze Zwierzęcych Form jeden z bonusów (zależnie od wybranych talentów poziomu 10-tego) – koszt pozyskania bonusu to 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]].",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 4,
          refs: ["table:tabela_duchowych_zwierzecych_form"],
        },
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:4:1_punkt_przygotowania",
          kind: "pathOption",
          name: "+1 Punkt Przygotowania",
          page: 142,
          text: "+1 [[Punkt Przygotowania|keyword:punkty_przygotowania]]",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 4,
          grants: [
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
        id: "pathLevel:szaman:stroz_duchow_dziczy:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 142,
        text: "",
        classPathId: "classPath:szaman:stroz_duchow_dziczy",
        level: 7,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:7:totemiczna_wola",
          kind: "pathOption",
          name: "Totemiczna Wola",
          page: 142,
          text: "postać może używać zdolności przywołania totemów będąc w jednej ze swoich Zwierzęcych Form. Kiedy postać wchodzi w jedną ze swoich zwierzęcych form, skraca czas rzucania kolejnej zdolności przywołującej totem (w tej lub kolejnej turze) o 0,5 tury.",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 7,
        },
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:7:piesn_duchow",
          kind: "pathOption",
          name: "Pieśń Duchów",
          page: 142,
          text: "postać zyskuje zdolność „Pieśń Żywiołów” z Księgi Harmonii Żywiołów. Postać zyskuje dodatkowo +1 [[Punkt Przygotowania|keyword:punkty_przygotowania]].",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 7,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
            {
              kind: "ability",
              abilityId: "ability:harmonia_zywiolow:piesn_zywiolow",
            },
          ],
        },
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:7:esencja_przyjaznych_duchow",
          kind: "pathOption",
          name: "Esencja przyjaznych duchów",
          page: 142,
          text: "kiedy postać używała zdolności leczącej, która uzdrowiła przynajmniej 1 sojusznika (innego niż sam Szaman), może dopłacić 2 punkty Energii, by uzdrowić sojusznika dodatkowo o 1d4+1/20 SPT i zapewnić mu Ochronę (10/+5) na okres 3 tur.\n\nJeśli zdolność uzdrowiła więcej niż 1 cel, koszt użycia efektu rośnie o +1 Energii za każdy dodatkowy cel. Efektu można użyć nie częściej niż raz na 3 tury.",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 7,
          mechanics: {
            cooldown: {
              every: 3,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:7:duchowe_orzezwienie",
          kind: "pathOption",
          name: "Duchowe Orzeźwienie",
          page: 142,
          text: "postać zyskuje zdolność „Orzeźwienie” Druida. Użycie zdolności na zapewnia celowi dodatkowo Zdolności tej można użyć będąc w jednej ze Zwierzęcych Form. Postać zyskuje dodatkowo +4 SPT.",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 7,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 4,
            },
            {
              kind: "ability",
              abilityId: "ability:odnowienie:orzezwienie",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:stroz_duchow_dziczy:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 142,
        text: "",
        classPathId: "classPath:szaman:stroz_duchow_dziczy",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:13:ryty_dzikich_duchow",
          kind: "pathOption",
          name: "Ryty Dzikich Duchów",
          page: 142,
          text: "postać zyskuje pulę [[Punktów Przygotowania|keyword:punkty_przygotowania]] o wartości 1+1/20 SPT. Punkty z tej puli mogą być wykorzystywane jedynie dla pozyskiwania bonusów żywiołów przy wchodzeniu w Zwierzęce Formy.",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 13,
        },
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:13:szybkie_przemiany",
          kind: "pathOption",
          name: "Szybkie przemiany",
          page: 142,
          text: "postać może dopłacić 2 punkty Kondycji i 4 Energii, by kolejna akcja typu transformacja stała się akcją darmową. Efekt może nastąpić nie częściej niż raz na 3 tury.",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:stroz_duchow_dziczy:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 142,
        text: "",
        classPathId: "classPath:szaman:stroz_duchow_dziczy",
        level: 17,
      },
      options: [
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:17:potega_dzikich_duchow_postac_zyskuje_talent",
          kind: "pathOption",
          name: "Potęga Dzikich Duchów",
          page: 142,
          text: "Postać zyskuje talent „Druid Pazura” z drzewka talentów Druida. Postać zyskuje 3 PU do wydania na zdolności zawarte w Księdze Dzikości Druida.",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 17,
          grants: [
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: ["abilitySchool:dzikosc"],
            },
          ],
        },
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:17:2_agy_2_sta",
          kind: "pathOption",
          name: "+2 AGY, +2 STA",
          page: 142,
          text: "+2 AGY, +2 STA",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 17,
          grants: [
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 2,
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
        id: "pathLevel:szaman:stroz_duchow_dziczy:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 142,
        text: "",
        classPathId: "classPath:szaman:stroz_duchow_dziczy",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:22:harmoniczne_duchy",
          kind: "pathOption",
          name: "Harmoniczne Duchy",
          page: 142,
          text: "jeśli postać posiada więcej niż jeden talent 10-tego poziomu Szamana, zyskuje ona możliwość połączenia tych mocy. Kiedy postać wchodzi w jedną ze swoich Zwierzęcych Form, może wybrać by zapłacić sumarycznie 2 [[Punkty Przygotowania|keyword:punkty_przygotowania]] (zamiast 1 Punktu), by wybrać bonusy zapewniane przez 2 różne żywioły.",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 22,
        },
        {
          id: "pathOption:szaman:stroz_duchow_dziczy:22:synergia_zycia_i_ducha",
          kind: "pathOption",
          name: "Synergia Życia i Ducha",
          page: 142,
          text: "użycie z sukcesem zdolności z Księgi Druida (o czasie rzucania równym lub większym 0,5 tury) zwiększa obrażenia/leczenie kolejnej zdolności z Ksiąg Szamana o +2 (+1 jeśli zdolność wpływa na więcej niż jeden cel; efekt kumuluje się do 4 razy).",
          classPathId: "classPath:szaman:stroz_duchow_dziczy",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
