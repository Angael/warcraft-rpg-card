import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:taureni",
    kind: "race",
    name: "Taureni",
    page: 29,
    images: [
      {
        src: "/wiki/images/origin/taureni_klan_krwawego_kopyta.avif",
        page: 29,
        width: 604,
        height: 548,
      },
    ],
    text: "### Koczowniczy Taureni\n\nTaureni są starożytnym, koczowniczym ludem. Niektóre taureńskie przekazy ustne zdają się opowiadać jeszcze o czasach Czarnego Imperium. Przez tysiąclecia Taureni przemierzali wielkie połacie Kalimdoru.\n\n### Wierzenia\n\nWszystkich Taurenów łączy szacunek do przodków i duchów natury. Ich miasta nie próbują nigdy zastąpić naturalnego środowiska, a raczej stopić się z nim. Stawiają swoje zabudowania na majestatycznych płaskowyżach, w bliskości pięknych klifów czy wodospadów. Dodatkowo, wielu Taurenów wyznaje nauki druidów.",
    fields: {
      Rozmiar: "duży [2,5-3,5 m]",
      Języki: "wspólny, orczy, taur-ahe",
      "Cechy rasowe": "+2 STR, +4 STA, -2 AGY, -2 PER",
      Otrzymuje: "„Sztuka Przetrwania (1)”",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STR",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STA",
        amount: 4,
      },
      {
        kind: "characteristic",
        stat: "AGY",
        amount: -2,
      },
      {
        kind: "characteristic",
        stat: "PER",
        amount: -2,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuka_przetrwania",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:taureni:dluga_wedrowka",
      },
    ],
  },
  abilities: [
    {
      id: "ability:taureni:dluga_wedrowka",
      kind: "ability",
      name: "Długa Wędrówka",
      page: 29,
      text: "co piąty poziom otrzymujesz 2 Żywotności (STA)[poziomy: 5, 10, 15, 20, 25].",
      combat: {},
      grants: [
        {
          kind: "characteristic",
          stat: "STA",
          amount: 2,
          when: {
            level: 5,
          },
        },
        {
          kind: "characteristic",
          stat: "STA",
          amount: 2,
          when: {
            level: 10,
          },
        },
        {
          kind: "characteristic",
          stat: "STA",
          amount: 2,
          when: {
            level: 15,
          },
        },
        {
          kind: "characteristic",
          stat: "STA",
          amount: 2,
          when: {
            level: 20,
          },
        },
        {
          kind: "characteristic",
          stat: "STA",
          amount: 2,
          when: {
            level: 25,
          },
        },
      ],
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:taureni:taureni_wysokogorscy",
        kind: "origin",
        name: "Taureni Wysokogórscy",
        page: 29,
        images: [
          {
            src: "/wiki/images/origin/taureni_taureni_wysokogorscy.avif",
            page: 29,
            width: 587,
            height: 392,
          },
        ],
        text: "Taureni zamieszkujący wysokie szczyty górskie Złamanych Wysp mają szczególny kontakt z naturą. Podczas Wojny Starożytnych ich przodkowie ruszyli do starcia przeciw Demonów u boku Dzikich Bogów. W nagrodę, półbóg Cenarius udzielił im i ich potomkom błogosławieństwa, którego znakiem jest ich charakterystyczne poroże.",
        fields: {
          Przynależność: "Horda lub Neutralne",
          "Cechy rasowe": "+2 AGY",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "AGY",
            amount: 2,
          },
          {
            kind: "ability",
            abilityId: "ability:taureni_taureni_wysokogorscy:dar_cenariusa",
          },
          {
            kind: "ability",
            abilityId: "ability:taureni_taureni_wysokogorscy:duch_eche_ro",
          },
        ],
      },
      abilities: [
        {
          id: "ability:taureni_taureni_wysokogorscy:dar_cenariusa",
          kind: "ability",
          name: "Dar Cenariusa",
          page: 29,
          text: "zwiększa bonus do szansy na sukces „Szarży” do 15 [zamiast 10]. Zwiększa obrażenia akcji „Szarża” o 1/20 STA.",
          combat: {
            passive: [
              {
                kind: "chance",
                scope: { kind: "basicAction", actionId: "action:szarza" },
                amount: 5,
              },
              {
                kind: "damage",
                scope: { kind: "basicAction", actionId: "action:szarza" },
                amount: "1/20 STA",
              },
            ],
          },
        },
        {
          id: "ability:taureni_taureni_wysokogorscy:duch_eche_ro",
          kind: "ability",
          name: "Duch Eche’ro",
          page: 29,
          text: "możesz wydać 2 punkty Energii, by zwiększyć zasięg ruchów do końca tury o +1/+2/+3 i otrzymać dodatkowo Osłonę o wartości 3 punkty [[Życia|keyword:zycie]] do końca kolejnej tury. Jest to akcja darmowa, którą można użyć raz na cztery tury „Inne”.",
          combat: {
            effect: {
              kind: "buff",
              bonuses: [
                {
                  kind: "stat",
                  grant: { kind: "movement", movement: 1, charge: 2, run: 3 },
                },
              ],
              noManualExit: true,
              duration: { turns: 1 },
            },
            pending: [
              {
                need: "buff",
                note: "Osłona o wartości 3 punktów Życia trwa do końca kolejnej tury.",
              },
            ],
          },
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Koszt: "2 Energii",
            Odnowienie: "raz na 4 tury",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
            castTime: {
              free: true,
            },
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:taureni:taunka",
        kind: "origin",
        name: "Taunka",
        page: 29,
        images: [
          {
            src: "/wiki/images/origin/taureni_taunka.avif",
            page: 29,
            width: 555,
            height: 540,
          },
        ],
        text: "### Przodkowie Taurenów, Którzy Przebywali na Północy\n\nKalimdoru przed Wielkim Rozdarciem, zostali w jego wyniku tam uwięzieni. Przez tysiąclecia przystosowywali się do trudnych warunków Northrendu. Obecnie są prawdziwymi mistrzami przetrwania.\n\n- +2 Energii",
        fields: {
          Przynależność: "Horda lub Neutralne",
          "Cechy rasowe": "+2 STA",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STA",
            amount: 2,
          },
          {
            kind: "ability",
            abilityId: "ability:taureni_taunka:rozgrzanie",
          },
        ],
      },
      abilities: [
        {
          id: "ability:taureni_taunka:rozgrzanie",
          kind: "ability",
          name: "Rozgrzanie",
          page: 29,
          text: "jeśli w przeciągu tury wydałeś przynajmniej 3 punkty Energii / Gniewu, zyskujesz 1 Odporności na Magię do początku kolejnej tury i regenerujesz 1 punkt [[Życia|keyword:zycie]]. Może wystąpić raz na turę.",
          combat: {
            triggers: [
              {
                on: "use",
                when: [
                  {
                    kind: "spentThisTurn",
                    resources: ["energy", "rage"],
                    atLeast: 3,
                  },
                ],
                perTurn: 1,
                gain: [{ pool: { resource: "health" }, amount: 1 }],
                startsEffect: true,
              },
            ],
            effect: {
              kind: "buff",
              bonuses: [
                {
                  kind: "stat",
                  grant: {
                    kind: "derivedStat",
                    stat: "magicResistance",
                    amount: 1,
                  },
                },
              ],
              noManualExit: true,
              triggers: [{ on: "turnStart", endsEffect: true }],
            },
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:taureni:klan_krwawego_kopyta",
        kind: "origin",
        name: "Klan Krwawego Kopyta",
        page: 29,
        images: [
          {
            src: "/wiki/images/origin/taureni_klan_krwawego_kopyta.avif",
            page: 29,
            width: 604,
            height: 548,
          },
        ],
        text: "Taureni z Klanu Krwawego Kopyta przeżyli w swojej historii wiele trudności i nieszczęść. Przez inwazje dzikich Centaurów zostali wypchnięci z żyznych pól krainy Mulgore i byli zmuszeni błąkać się po Pustkowiach w poszukiwaniu zasobów potrzebnych do przeżycia. Sytuacja odmieniła się, kiedy do Kalimdoru przybyła Horda pod wodzą Thralla. Orkowie pomogli Taurenom odbić swoją ojczyznę. Okazało się, że oba ludy łączy cześć oddawana przodkom i duchom natury, jak również honor i zaciekłość wykazywana w walce. Taureni dołączyli do Hordy, razem z Orkami i Trollami Mrocznej Włóczni stanowią jeden z jej głównych filarów.\n\n- +3 [[Życia|keyword:zycie]]",
        fields: {
          Przynależność: "Horda",
          "Cechy rasowe": "+2 SPT",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "SPT",
            amount: 2,
          },
          {
            kind: "ability",
            abilityId: "ability:taureni_klan_krwawego_kopyta:krzepa",
          },
        ],
      },
      abilities: [
        {
          id: "ability:taureni_klan_krwawego_kopyta:krzepa",
          kind: "ability",
          name: "Krzepa",
          page: 29,
          text: "obrażenia krytyczne zadawane przez postać zostają zwiększone o 1+1/20 STR [nie mnożące się]. Zdolności leczące w zakresie wartości krytycznych przywracają dodatkowo 1+1/20 SPT [[Życia|keyword:zycie]] swojemu celowi.",
          combat: {
            pending: [
              {
                need: "scopedBonus",
                note: "Krytyk: +1+1/20 STR do obrażeń bez mnożenia albo +1+1/20 SPT do przywracanego Życia przy leczeniu.",
              },
            ],
          },
        },
      ],
    },
  ],
};

export default data;
