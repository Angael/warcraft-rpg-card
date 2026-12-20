import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:wysokie_elfy",
    kind: "race",
    name: "Wysokie Elfy",
    page: 27,
    images: [
      {
        src: "/wiki/images/origin/wysokie_elfy_wysokie_elfy_srebrne_przymierze.avif",
        page: 27,
        width: 531,
        height: 415,
      },
    ],
    text: "### Założenie Quel’thalas\n\nPo zakończonej Wojnie Starożytnych, społeczność Elfów w Kalimdorze odrzuciła użytkowanie mocy tajemnej. Wysokie Elfy są potomkami Wysoko Urodzonych (najwyższej kasty upadłego Imperium Kaldorei), którzy wyruszyli za Ocean, by zbudować własne królestwo i w spokoju kontynuować zgłębianie tajników magii. Porzucili kult księżyca i nocną aktywność, na zawsze wiążąc się ze Słońcem.\n\n### Wojny z Imperium Amani\n\nZiemie, na których osiadły Elfy, nie były niezamieszkałe. Piękne, mistyczne lasy stanowiły dom dla Trolli Amani – dumnego plemienia wojowników. Elfy toczyły z Trollami wojny przez tysiąclecia, wzmagając obustronną nienawiść.\n\n### Zniszczenie Studni Słońca\n\nStudnia Słońca zaopatrywała populację Elfów w energię magiczną. To starożytne miejsce mocy zostało zniszczone podczas niedawnej inwazji Plagi. Wiele Elfów zginęło w tamtych dniach. Rozbite społeczeństwo, bez źródła mocy, rozpadło się na dwie główne frakcje. Większa z nich przyjęła miano Krwawych Elfów i odwróciła się od Przymierza, które odmówiło im pomocy w potrzebie.",
    fields: {
      Rozmiar: "średni [1,7-2,0 m]",
      Języki: "wspólny, thalassian",
      "Cechy rasowe": "+2 AGY, +2 PER, -2 STA",
      Otrzymuje: "„Wyczucie Aury (1)”",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "PER",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STA",
        amount: -2,
      },
      {
        kind: "skillRank",
        skillId: "skill:wyczucie_aury",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:wysokie_elfy:magiczne_zmysly",
      },
      {
        kind: "ability",
        abilityId: "ability:wysokie_elfy:magia_w_zylach",
      },
    ],
  },
  abilities: [
    {
      id: "ability:wysokie_elfy:magiczne_zmysly",
      kind: "ability",
      name: "Magiczne Zmysły",
      page: 27,
      text: "co piąty poziom otrzymujesz dodatkowo 2 Percepcji (PER)[poziomy: 5, 10, 15, 20, 25].",
      combat: {},
      grants: [
        {
          kind: "characteristic",
          stat: "PER",
          amount: 2,
          when: {
            level: 5,
          },
        },
        {
          kind: "characteristic",
          stat: "PER",
          amount: 2,
          when: {
            level: 10,
          },
        },
        {
          kind: "characteristic",
          stat: "PER",
          amount: 2,
          when: {
            level: 15,
          },
        },
        {
          kind: "characteristic",
          stat: "PER",
          amount: 2,
          when: {
            level: 20,
          },
        },
        {
          kind: "characteristic",
          stat: "PER",
          amount: 2,
          when: {
            level: 25,
          },
        },
      ],
    },
    {
      id: "ability:wysokie_elfy:magia_w_zylach",
      kind: "ability",
      name: "Magia w Żyłach",
      page: 27,
      text: "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz [z klasy], zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
      combat: {},
      grants: [
        {
          kind: "skillRankIncrease",
          skillId: "skill:sztuka_magiczna",
          levels: 1,
        },
      ],
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:wysokie_elfy:krwawe_elfy_pakt_upadku",
        kind: "origin",
        name: "Krwawa Elfy: Pakt Upadku",
        page: 27,
        images: [
          {
            src: "/wiki/images/origin/wysokie_elfy_krwawe_elfy_pakt_upadku.avif",
            page: 27,
            width: 576,
            height: 538,
          },
        ],
        text: "Po zniszczeniu przez Plagę Studni Słońca, Elfy zaczęły popadać w głód many. Zapasy kryształów magicznych szybko się zmniejszały. Pozbawione sojuszników, Elfy udały się pod wodzą księcia Kael’thasa w daleką i niebezpieczną podróż do ruin Draenoru. Tam odnalazły one moc, która uchroni ich lud na zawsze od głodu – demoniczną energię Fel. Dzięki nauce jej kontroli, Elfy mogą wysysać energię z żywych istot. Utraciły jednak przez to łaskę Światła.",
        fields: {
          Przynależność: "Horda",
          "Cechy rasowe": "+3 PER, +3 INT, -3 SPT",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "PER",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "INT",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "SPT",
            amount: -3,
          },
          {
            kind: "ability",
            abilityId:
              "ability:wysokie_elfy_krwawe_elfy_pakt_upadku:pakt_upadku",
          },
        ],
      },
      abilities: [
        {
          id: "ability:wysokie_elfy_krwawe_elfy_pakt_upadku:pakt_upadku",
          kind: "ability",
          name: "Pakt Upadku",
          page: 27,
          text: "Krwawy elf kradnie celowi część siły życiowej. Zadaje celowi 1d6+2 [[prawdziwych|keyword:prawdziwe]] obrażeń i przywraca sobie Energię o tej samej wartości. Można użyć raz na godzinę. Jest to darmowa akcja pewna „Inne” o zasięgu 10 j.",
          combat: {
            triggers: [
              {
                on: "use",
                scope: {
                  kind: "ability",
                  abilityId:
                    "ability:wysokie_elfy_krwawe_elfy_pakt_upadku:pakt_upadku",
                },
                gain: [{ pool: { resource: "energy" }, amount: "1d6+2" }],
              },
            ],
            passive: [
              {
                kind: "reminder",
                note: "Energii odzyskujesz tyle, ile zadałeś obrażeń prawdziwych: popraw rzut w powiadomieniu. Raz na godzinę.",
              },
            ],
          },
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Zasięg: "10 j.",
            Szansa: "pewne",
          },
          mechanics: {
            range: {
              base: 10,
            },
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
      origin: {
        id: "origin:wysokie_elfy:krwawe_elfy_laska_slonca",
        kind: "origin",
        name: "Krwawa Elfy: Łaska Słońca",
        page: 27,
        images: [
          {
            src: "/wiki/images/origin/wysokie_elfy_krwawe_elfy_laska_slonca.avif",
            page: 27,
            width: 598,
            height: 449,
          },
        ],
        text: "Po odparciu Władcy Demonów Kil’Jaedena, Krwawe Elfy udowodniły, że są w stanie odkupić swoje liczne grzechy. Dzięki ofierze Mu’ru, jednego ze Świetlistych Naaru, Słoneczna Studnia została odnowiona jako mieszanka czystych energii Tajemnej i Światła. Ci, którzy chcą porzucić drogę spaczenia mogą złączyć swego ducha z tym świętym miejsce i być wolni od głodu magii.",
        fields: {
          Przynależność: "Horda",
          "Cechy rasowe": "+3 SPT, +3 CHA, -3 INT",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "SPT",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "CHA",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "INT",
            amount: -3,
          },
          {
            kind: "ability",
            abilityId:
              "ability:wysokie_elfy_krwawe_elfy_laska_slonca:swiatlo_studni",
          },
        ],
      },
      abilities: [
        {
          id: "ability:wysokie_elfy_krwawe_elfy_laska_slonca:swiatlo_studni",
          kind: "ability",
          name: "Światło Studni",
          page: 27,
          text: "przywracasz sobie i wybranemu celowi 1d4+1 [[Życia|keyword:zycie]]. Regenerujesz tyle samo Energii. Można użyć raz na godzinę. Jest to darmowa akcja pewna „Inne” o zasięgu 10 jednostek.",
          combat: {
            triggers: [
              {
                on: "use",
                scope: {
                  kind: "ability",
                  abilityId:
                    "ability:wysokie_elfy_krwawe_elfy_laska_slonca:swiatlo_studni",
                },
                gain: [{ pool: { resource: "health" }, amount: "1d4+1" }],
              },
            ],
            passive: [
              {
                kind: "reminder",
                note: "Energii odzyskujesz tyle samo, ile Życia (ten sam rzut): dodaj ją sam. Raz na godzinę.",
              },
            ],
          },
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Zasięg: "10 j.",
            Szansa: "pewne",
          },
          mechanics: {
            range: {
              base: 10,
            },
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
      origin: {
        id: "origin:wysokie_elfy:wysokie_elfy_srebrne_przymierze",
        kind: "origin",
        name: "Wysokie Elfy: Srebrne Przymierze",
        page: 27,
        images: [
          {
            src: "/wiki/images/origin/wysokie_elfy_wysokie_elfy_srebrne_przymierze.avif",
            page: 27,
            width: 531,
            height: 415,
          },
        ],
        text: "Nie wszystkie Elfy odwróciły się od Przymierza. Te, które odmówiły przyjęcia miana Krwawych Elfów i utrzymują dawne sojusze, nadal tytułują się Wysokimi Elfami. Ich społeczność odeszła z królestwa Quel’Thalas i skupiła się w mieście Dalaranie, które zaspokaja ich popyt na magię.",
        fields: {
          Przynależność: "Przymierze",
          "Cechy rasowe": "+3 INT",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "INT",
            amount: 3,
          },
          {
            kind: "ability",
            abilityId:
              "ability:wysokie_elfy_wysokie_elfy_srebrne_przymierze:tajemna_czystosc",
          },
        ],
      },
      abilities: [
        {
          id: "ability:wysokie_elfy_wysokie_elfy_srebrne_przymierze:tajemna_czystosc",
          kind: "ability",
          name: "Tajemna Czystość",
          page: 27,
          text: "trafienie krytyczne lub rzucenie zdolności w zakresie trafienia krytycznego regeneruje 1 punkt Energii. Może przywrócić maksymalnie 1 punkt Energii na turę.",
          combat: {
            triggers: [
              {
                on: "crit",
                perTurn: 1,
                gain: [{ pool: { resource: "energy" }, amount: 1 }],
              },
            ],
          },
        },
      ],
    },
  ],
};

export default data;
