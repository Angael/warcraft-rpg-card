import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:paladyn:obronca",
    kind: "classPath",
    name: "Obrońca",
    page: 76,
    images: [
      {
        src: "/wiki/images/classPath/paladyn_obronca.avif",
        page: 76,
        width: 582,
        height: 734,
      },
      {
        src: "/wiki/images/classPath/paladyn_obronca_02.avif",
        page: 76,
        width: 566,
        height: 524,
      },
    ],
    text: "",
    classId: "class:paladyn",
  },
  levels: [
    {
      level: {
        id: "pathLevel:paladyn:obronca:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 76,
        text: "Jeśli Paladyn otrzymuje jedną z powyższych zdolności ze swojej rasy, nie wybiera już bonusu 1-wszego poziomu tej ścieżki. Zamiast tego na poziomie 1-wszym wybiera jedną z opcji poziomu 7-mego ścieżki.",
        classPathId: "classPath:paladyn:obronca",
        level: 1,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:obronca:1:dar_naaru",
          kind: "pathOption",
          name: "„Dar Naaru”",
          page: 76,
          text: "przywraca celowi w zasięgu 10 j. 1d6+2 [[Życia|keyword:zycie]]. Można użyć trzy razy na dzień, raz na 2 tury, jako darmowej, pewnej akcji „Inne”.",
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Zasięg: "10 j.",
            Szansa: "pewne",
            Odnowienie: "raz na 2 tury, 3 razy na dzień",
          },
          classPathId: "classPath:paladyn:obronca",
          level: 1,
          mechanics: {
            range: {
              base: 10,
            },
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:paladyn:obronca:1:gniew_naaru",
          kind: "pathOption",
          name: "„Gniew Naaru”",
          page: 76,
          text: "zadajesz celowi w zasięgu 10 j. 1d6+2 punktów natychmiastowych [[obrażeń przebijających|keyword:przebijajace]]. Można użyć trzy razy na dzień, raz na 2 tury, jako darmowej, pewnej akcji „Inne”.",
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Zasięg: "10 j.",
            Szansa: "pewne",
            Odnowienie: "raz na 2 tury, 3 razy na dzień",
          },
          classPathId: "classPath:paladyn:obronca",
          level: 1,
          mechanics: {
            range: {
              base: 10,
            },
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:obronca:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 76,
        text: "",
        classPathId: "classPath:paladyn:obronca",
        level: 3,
      },
      options: [
        {
          id: "pathOption:paladyn:obronca:3:rycerz_naaru",
          kind: "pathOption",
          name: "Rycerz Naaru",
          page: 76,
          text: "po użyciu bonusu z 1-wszego poziomu ścieżki, wartość twojego [[Pancerza|keyword:pancerz]], obrażenia jakie zadajesz, jak również wartość leczenia jakie wyprowadzasz rosną o 1 do początku twojej najbliższej tury.",
          classPathId: "classPath:paladyn:obronca",
          level: 3,
        },
        {
          id: "pathOption:paladyn:obronca:3:opt_2",
          kind: "pathOption",
          name: "+2 CHA, +2 STA",
          page: 76,
          text: "+2 CHA, +2 STA",
          classPathId: "classPath:paladyn:obronca",
          level: 3,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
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
        id: "pathLevel:paladyn:obronca:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 76,
        text: "",
        classPathId: "classPath:paladyn:obronca",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:obronca:7:wiernosc_w_trudach",
          kind: "pathOption",
          name: "Wierność w trudach",
          page: 76,
          text: "kiedy jeden z twoich sprzymierzeńców traci przytomność, zyskujesz możliwość użycia jednego z bonusów 1-wszego poziomu, jeden dodatkowy raz obecnego dnia. Efekt może aktywować się maksymalnie 1 raz za danego sojusznika dziennie. Nie liczy się wobec istot przywołanych czy zwierzęcych towarzyszy.",
          classPathId: "classPath:paladyn:obronca",
          level: 7,
        },
        {
          id: "pathOption:paladyn:obronca:7:swiatlosc_moc_okazala",
          kind: "pathOption",
          name: "Światłość Moc okazała",
          page: 76,
          text: "użycie bonusu 1-wszego poziomu ścieżki, inspiruje twoich sojuszników. Ich pierwsza akcja ofensywna / leczenie w ich najbliższej turze zada lub przywróci o 1 punkt [[Życia|keyword:zycie]] więcej. Wartość dodatkowego uzdrowienia / obrażeń wzrasta o 2 na poziomie 14-tym.",
          classPathId: "classPath:paladyn:obronca",
          level: 7,
        },
        {
          id: "pathOption:paladyn:obronca:7:prowadzace_swiatlo",
          kind: "pathOption",
          name: "Prowadzące Światło",
          page: 76,
          text: "po użyciu bonusu 1-wszego poziomu, twoja szansa na sukces akcji ofensywnych i zdolności leczących rośnie o 10 do początku twojej najbliższej tury. Począwszy od poziomu 14-tego zapewnia również dodatkowe 2% szansy na [[trafienie krytyczne|keyword:trafienie_krytyczne]] i szansa na sukces reakcji rośnie o 4.",
          classPathId: "classPath:paladyn:obronca",
          level: 7,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:obronca:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 76,
        text: "",
        classPathId: "classPath:paladyn:obronca",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:obronca:12:naprzeciw_demonom",
          kind: "pathOption",
          name: "Naprzeciw Demonom!",
          page: 76,
          text: 'zwiększa pierwszą instancję obrażeń w turze o 1 [bonus podwaja się wobec Demonów]. Raz na 10 minut możesz zredukować instancję obrażeń, którą masz przyjąć Ty lub sojusznik w zasięgu do 10 j. o 2d4+1/15 SPT [3d4+1/10 SPT, jeśli istotą atakującą był Demon i/lub akcja ofensywna ma typ obrażeń "Fel"]',
          fields: {
            Zasięg: "10 j.",
            Odnowienie: "raz na 10 minut",
          },
          classPathId: "classPath:paladyn:obronca",
          level: 12,
          mechanics: {
            range: {
              base: 10,
            },
            cooldown: {
              every: 10,
              unit: "minute",
            },
          },
        },
        {
          id: "pathOption:paladyn:obronca:12:blogoslawiony_orez",
          kind: "pathOption",
          name: "Błogosławiony Oręż",
          page: 76,
          text: "podczas 10 minutowej modlitwy, Paladyn może przelać moc wiary w swoją broń. Na kolejne 24 godziny broń ta zapewnia 6 bonusowych punktów Cech, które Paladyn może dowolnie rozdystrybuować między swoje Cechy [łącznie z BS i WS]. Bonusy nie działają, jeśli bronią posługuje się inna istota.",
          classPathId: "classPath:paladyn:obronca",
          level: 12,
        },
        {
          id: "pathOption:paladyn:obronca:12:ksiega_modlitw",
          kind: "pathOption",
          name: "Księga Modlitw",
          page: 76,
          text: "otrzymujesz pulę 1+1/15 SPT PU, która służyć może do poznania zdolności 1-wszego Kręgu z Ksiąg Światła i Dyscypliny Kapłana. Można wybrać tylko zdolności aktywne. Zdolności z tej puli mogą być wymieniane, wymaga to jednak 1 godziny modlitwy.\n\nPocząwszy od poziomu 18-tego, pula PU zwiększa się o 2, jak również możesz wybierać zdolności 2-giego Kręgu.",
          classPathId: "classPath:paladyn:obronca",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:obronca:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 76,
        text: "",
        classPathId: "classPath:paladyn:obronca",
        level: 17,
      },
      options: [
        {
          id: "pathOption:paladyn:obronca:17:czempion_naaru",
          kind: "pathOption",
          name: "Czempion Naaru",
          page: 76,
          text: "bonus z Poziomu 1 ścieżki może być użyty dodatkowo 2 razy na dzień.",
          classPathId: "classPath:paladyn:obronca",
          level: 17,
        },
        {
          id: "pathOption:paladyn:obronca:17:opt_2",
          kind: "pathOption",
          name: "+2 CHA, +2 SPT",
          page: 76,
          text: "+2 CHA, +2 SPT",
          classPathId: "classPath:paladyn:obronca",
          level: 17,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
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
        id: "pathLevel:paladyn:obronca:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 76,
        text: "",
        classPathId: "classPath:paladyn:obronca",
        level: 22,
      },
      options: [
        {
          id: "pathOption:paladyn:obronca:22:opieka_naaru",
          kind: "pathOption",
          name: "Opieka Naaru",
          page: 76,
          text: "kiedy wartość [[Życia|keyword:zycie]] Paladyna spadnie poniżej 0, na koniec aktualnej kolejki inicjatywy pojawia się eteryczna forma Naaru i uzdrawia postać, ustawiając wartość jej życia na 10+1/10 SPT. Jeśli Paladyn jest martwy, zostaje wskrzeszony, a wartość Życia ustawiona jak wyżej.\n\nCzas odnowienia efektu zależy od Mistrza Gry i nie informuje on gracza o jego wyniku.",
          classPathId: "classPath:paladyn:obronca",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
