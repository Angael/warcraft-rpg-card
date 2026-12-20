import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:protekcja",
    kind: "abilitySchool",
    name: "Protekcja",
    page: 258,
    classId: "class:wojownik",
    text: "",
  },
  abilities: [
    {
      id: "ability:protekcja:grzmotniecie_tarcza",
      kind: "ability",
      name: "Grzmotnięcie tarczą",
      page: 258,
      text: "Uderzasz przeciwnika swoją tarczą, zadając mu druzgocące obrażenia. Można wyprowadzić w jednej turze wraz z inną akcją typu „Atak”. Można użyć tylko gdy trzymasz tarczę. Można użyć raz na dwie tury.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Wymaga tarczy; można użyć razem z inną akcją typu Atak w tej samej turze.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "uderzenie",
        Obrażenia: "1d8+1/20 STA",
        Koszt: "2 Gniewu",
        "Czas rzucania": "0,5 tury",
        Szansa: "WS + MBB + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "rage",
            amount: 2,
          },
        ],
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 2,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:protekcja:okrzyk_obronny",
      kind: "ability",
      name: "Okrzyk obronny",
      page: 258,
      text: "Zwiększasz szansę na sukces kolejnej reakcji twojej i twoich sojuszników o 15. Bonus utrzymuje się 2 tury (licząc od kolejnej tury Wojownika, do końca ostatniej tury).",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "chance",
              scope: { kind: "reaction", exceptSkillIds: ["skill:blok"] },
              amount: 15,
              when: [
                { kind: "judged", note: "Tylko od kolejnej tury Wojownika." },
              ],
            },
            {
              kind: "reminder",
              note: "Sojusznicy też dostają +15 do kolejnej reakcji (bez Bloku), przez 2 tury od twojej kolejnej tury.",
            },
          ],
          duration: { turns: 3 },
          consumedBy: { kind: "reaction", exceptSkillIds: ["skill:blok"] },
        },
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, okrzyk",
        "Czas rzucania": "darmowe",
        Koszt: "1 Triumfu",
        Zasięg: "3+1/20 CHA",
        Szansa: "pewna",
      },
      mechanics: {
        cost: [
          {
            resource: "triumph",
            amount: 1,
          },
        ],
        range: {
          base: 3,
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:protekcja:plomienna_obrona",
      kind: "ability",
      name: "Płomienna obrona",
      page: 258,
      text: "Zniweczenie ataku wroga przy użyciu „Bloku” lub umiejętności „Parada” generuje 1 Punkt Gniewu.",
      combat: {
        triggers: [
          {
            on: "success",
            scope: { kind: "reaction" },
            when: [
              {
                kind: "judged",
                note: "Atak wroga został zniweczony Blokiem lub Paradą.",
              },
            ],
            gain: [{ pool: { resource: "rage" }, amount: 1 }],
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:protekcja:podstawy_obrony",
      kind: "ability",
      name: "Podstawy obrony",
      page: 258,
      text: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      combat: {
        passive: [
          { kind: "reminder", note: "Pozwala prawidłowo korzystać z tarczy." },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:protekcja:prowokujacy_okrzyk",
      kind: "ability",
      name: "Prowokujący Okrzyk",
      page: 258,
      text: "Wszyscy wrogowie w zasięgu zostają sprowokowani.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, okrzyk, prowokacja (2)",
        "Czas rzucania": "darmowe",
        Koszt: "1 Triumfu",
        Zasięg: "3+1/20 CHA",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "triumph",
            amount: 1,
          },
        ],
        range: {
          base: 3,
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:protekcja:uderzenie_grzmotu",
      kind: "ability",
      name: "Uderzenie Grzmotu",
      page: 258,
      text: "Wojownik uderza w ziemię, wyzwalając czystą siłę, co zadaje obrażenia wszystkim istotom dookoła siebie. Generujesz 1 Gniew za każdy trafiony cel.",
      combat: {
        triggers: [
          {
            on: "manual",
            label: "Trafiony cel",
            gain: [{ pool: { resource: "rage" }, amount: 1 }],
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, rozbłysk",
        Obrażenia: "1d6+1+1/10 STA [Błyskawica]",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Gniewu",
        Szansa: "WS + MBB",
      },
      mechanics: {
        cost: [
          {
            resource: "rage",
            amount: 4,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:protekcja:walniecie",
      kind: "ability",
      name: "Walnięcie",
      page: 258,
      text: "Twój kolejny atak podstawowy przy uderzeniu w cel spowoduje przerwanie jego efektów podtrzymywanych oraz rzucanie potężnych zdolności. Cel zostaje [[wyciszony|keyword:wyciszenie_x]] na 1 turę. Można użyć nie częściej niż raz na 3 tury.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku, [[wyciszenie|keyword:wyciszenie_x]] (1)",
        Koszt: "3 Gniewu",
        "Czas rzucania": "darmowe",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "rage",
            amount: 3,
          },
        ],
        castTime: {
          free: true,
        },
        cooldown: {
          every: 3,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:protekcja:wiara_w_miesnie",
      kind: "ability",
      name: "Wiara w mięśnie",
      page: 258,
      text: "Wojownik może zastąpić swoją Żywotnością (STA) wartość Ducha (SPT) we wzorze na Odwagę. Zwiększa szansę na zdanie testów na Odwagę o +5.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "We wzorze na Odwagę możesz użyć STA zamiast SPT; +5 do testów Odwagi.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:protekcja:blok_tarcza",
      kind: "ability",
      name: "Blok tarczą",
      page: 259,
      text: "Zwiększa szansę na „blok” o 10 do początku następnej tury. Wymaga korzystania z tarczy. Można użyć maksymalnie raz na turę.",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "chance",
              scope: { kind: "reaction", skillIds: ["skill:blok"] },
              amount: 10,
              when: [{ kind: "judged", note: "Wymaga tarczy." }],
            },
          ],
          triggers: [{ on: "turnStart", endsEffect: true }],
        },
        uses: { per: "turn", count: 1 },
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "2 Gniewu",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "rage",
            amount: 2,
          },
        ],
        castTime: {
          free: true,
        },
        cooldown: {
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:protekcja:ciezki_metal",
      kind: "ability",
      name: "Ciężki Metal",
      page: 259,
      text: "Wydłuża czas działania zdolności „Blok tarczą” o 1 turę. Użycie zdolności „Grzmotnięcie Tarczą” wydłuża czas działania aktywnego „Bloku tarczą” o 1 turę.",
      combat: {
        passive: [
          {
            kind: "abilityNote",
            abilityIds: ["ability:protekcja:blok_tarcza"],
            note: "trwa o 1 turę dłużej",
          },
          {
            kind: "abilityNote",
            abilityIds: ["ability:protekcja:grzmotniecie_tarcza"],
            note: "wydłuża aktywny Blok tarczą o 1 turę",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:protekcja:dewastacja",
      kind: "ability",
      name: "Dewastacja",
      page: 259,
      text: "Nadajesz atakowi dodatkowy impet. Zada on zwiększone obrażenia i zmniejszy szansę na sukces kolejnej akcji trafionego celu o 10. Niepowodzenie w rzuceniu zdolności pobiera cały koszt Kondycji. Można użyć raz na turę.",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            { kind: "damage", scope: { kind: "basicAttack" }, amount: "1d4" },
          ],
          duration: { turns: 2 },
          triggers: [
            { on: "hit", scope: { kind: "basicAttack" }, endsEffect: true },
          ],
        },
        onFail: "fullCost",
      },
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "wzmocnienie ataku, klątwa",
        Obrażenia: "+1d4",
        "Czas rzucania": "darmowe",
        Koszt: "1 Kondycji",
        Szansa: "WS + MBB + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "stamina",
            amount: 1,
          },
        ],
        castTime: {
          free: true,
        },
        cooldown: {
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:protekcja:ignorowanie_bolu",
      kind: "ability",
      name: "Ignorowanie Bólu",
      page: 259,
      text: "Używasz wszystkich sił, by oprzeć się otrzymywanym obrażeniom. Ignorujesz 50% otrzymywanych obrażeń po redukcji przez pancerz lub odporność na magię] do początku następnej tury. Można użyć raz na turę.",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "reminder",
              note: "Ignorujesz 50% otrzymywanych obrażeń po pancerzu lub odporności na magię.",
            },
          ],
          triggers: [{ on: "turnStart", endsEffect: true }],
        },
      },
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "4 Gniewu",
        Szansa: "30+1/2 STA",
      },
      mechanics: {
        cost: [
          {
            resource: "rage",
            amount: 4,
          },
        ],
        castTime: {
          free: true,
        },
        cooldown: {
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:protekcja:nawalnica_grzmotu",
      kind: "ability",
      name: "Nawałnica Grzmotu",
      page: 259,
      text: "Zwiększa obrażenia „Uderzenia Grzmotu” o +1/5 poziomu. W momencie sukcesu rzutu na sukces zdolności (jednak przed rzutem na obrażenia) możesz dopłacić 1 punkt Gniewu i 1 Kondycji, by zdolność zadała obrażenia [[przebijające|keyword:przebijajace]].",
      combat: {
        passive: [
          {
            kind: "damage",
            scope: {
              kind: "ability",
              abilityId: "ability:protekcja:uderzenie_grzmotu",
            },
            amount: "1/5 poziomu",
          },
          {
            kind: "abilityNote",
            abilityIds: ["ability:protekcja:uderzenie_grzmotu"],
            note: "po sukcesie, przed rzutem na obrażenia, możesz dopłacić 1 Gniewu i 1 Kondycji, by zadało obrażenia przebijające",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:protekcja:ostatni_bastion",
      kind: "ability",
      name: "Ostatni Bastion",
      page: 259,
      text: "Gniew przepełniający Wojownika przezwycięża obrażenia i ból. Do końca następnej tury Wojownika, nie traci on przytomności, kiedy wartość jego życia spada do zera lub wartości ujemnych. Efekt ten nie wpływa na wartość obrażeń, jaka wywołuje śmierć postaci.",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "reminder",
              note: "Nie tracisz przytomności przy 0 lub mniej Życia. Próg śmierci się nie zmienia.",
            },
          ],
          duration: { turns: 2 },
        },
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowa",
        Koszt: "4 Gniewu",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "rage",
            amount: 4,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:protekcja:pancerna_szarza",
      kind: "ability",
      name: "Pancerna Szarża",
      page: 259,
      text: "Akcja „Szarża” zadaje dodatkowo 1/20 STA obrażeń.",
      combat: {
        passive: [
          {
            kind: "damage",
            scope: { kind: "basicAction", actionId: "action:szarza" },
            amount: "1/20 STA",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:protekcja:potega_pancerza",
      kind: "ability",
      name: "Potęga Pancerza",
      page: 259,
      text: "Obrażenia zadawane przez zdolność „Grzmotnięcie tarczą” są zwiększone o wartość pancerza.",
      combat: {
        passive: [
          {
            kind: "abilityNote",
            abilityIds: ["ability:protekcja:grzmotniecie_tarcza"],
            note: "obrażenia zwiększone o wartość twojego Pancerza",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:protekcja:stan_obronny",
      kind: "ability",
      name: "Stan Obronny",
      page: 259,
      text: "Otrzymujesz dodatkową akcję reakcji na turę.",
      combat: {
        effect: {
          kind: "stance",
          bonuses: [{ kind: "reactionsPerTurn", amount: 1 }],
        },
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "stan",
        "Czas rzucania": "1 tura",
        Koszt: "brak",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:protekcja:ulepszony_stan_obronny",
      kind: "ability",
      name: "Ulepszony Stan Obronny",
      page: 259,
      text: "Zwiększa Maksymalne Życie o 10. Kiedy jesteś w Stanie Obronnym, obrażenia twoich ataków podstawowych rosną o 1, jak również zyskujesz +1 Pancerza.",
      combat: {
        passive: [
          {
            kind: "damage",
            scope: { kind: "basicAttack" },
            amount: 1,
            when: [
              {
                kind: "effectActive",
                entryId: "ability:protekcja:stan_obronny",
              },
            ],
          },
          {
            kind: "stat",
            grant: { kind: "armor", amount: 1 },
            when: [
              {
                kind: "effectActive",
                entryId: "ability:protekcja:stan_obronny",
              },
            ],
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 3,
      grants: [
        {
          kind: "resourceMax",
          resource: "health",
          amount: 10,
        },
      ],
    },
  ],
};

export default data;
