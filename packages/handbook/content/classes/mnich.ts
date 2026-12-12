import type { ClassFile } from "../../src/content.ts";

const data: ClassFile = {
  class: {
    id: "class:mnich",
    kind: "class",
    name: "Mnich",
    page: 53,
    images: [
      {
        src: "/wiki/images/class/mnich.avif",
        page: 53,
        width: 589,
        height: 487,
      },
    ],
    emblem: {
      src: "/wiki/images/classEmblem/mnich.avif",
      page: 305,
      width: 250,
      height: 254,
    },
    text: "Ekwipunek początkowy:\n- Broń drzewcowa dwuręczna\n- napierśnik [skóra, tułów]\n- nogawice [skóra, nogi]\n- 1x Krzesiwo\n- prowiant na 5 dni\n\nZdolności:\n- „Cios „Gasimy Światło”” (aktywna) lub „Detoks” (aktywna) lub „Ognista Pięść” (aktywna)\n\nUmiejętności podstawowe: [[Atletyka|skill:atletyka]] (1), [[Pierwsza Pomoc & Medycyna|skill:pierwsza_pomoc_medycyna]] (1), [[Akrobatyka|skill:akrobatyka]] (1), +2 PU na wybrane umiejętności podstawowe\n\nUmiejętności bitewne: [[Wyczucie Aury|skill:wyczucie_aury]] (1), [[Koncentracja|skill:koncentracja]] (1), [[Wytrzymałość|skill:wytrzymalosc]] (1), [[Sztuki Walki|skill:sztuki_walki]] (1)\n\nUmiejętności zaawansowane: [[Mistrzostwo Broni Białej|skill:mistrzostwo_broni_bialej]] (1), [[Sztuka Magiczna|skill:sztuka_magiczna]] (1)",
    fields: {
      "Dostępny typ pancerza": "tkanina, skóra",
      Cechy: "+3 AGY, +3 SPT",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 3,
      },
      {
        kind: "skillRank",
        skillId: "skill:atletyka",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:pierwsza_pomoc_medycyna",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:akrobatyka",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wyczucie_aury",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:koncentracja",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wytrzymalosc",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuki_walki",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:mistrzostwo_broni_bialej",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuka_magiczna",
        rank: 1,
      },
      {
        kind: "choice",
        id: "starter_ability",
        options: [
          {
            id: "cios_gasimy_swiatlo",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:gorzelnik:cios_gasimy_swiatlo",
              },
            ],
          },
          {
            id: "detoks",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:tkanie_mgiel:detoks",
              },
            ],
          },
          {
            id: "ognista_piesc",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:chodzacy_po_wietrze:ognista_piesc",
              },
            ],
          },
        ],
      },
      {
        kind: "points",
        pool: "freeBasicPu",
        amount: 2,
      },
    ],
  },
  talentTiers: [
    {
      tier: {
        id: "talentTier:mnich:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 316,
        text: "",
        classId: "class:mnich",
        level: 10,
      },
      talents: [
        {
          id: "talent:mnich:10:medycyna_poludnia",
          kind: "talent",
          name: "Medycyna południa",
          page: 316,
          text: "„Medycyna południa” (pasywna) – pozwala na wykupienie zdolności Kręgu III typu „Tkanie Mgieł”. Zwiększa szansę na sukces wszystkich zdolności tego typu o 5.",
          combat: {},
          classId: "class:mnich",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:tkanie_mgiel",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:tkanie_mgiel",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:mnich:10:wiatr_jak_podloga",
          kind: "talent",
          name: "Wiatr jak podłoga",
          page: 316,
          text: "„Wiatr jak podłoga” (pasywna) – pozwala na wykupienie zdolności Kręgu III typu „Chodzący po wietrze”. Zwiększa szansę na sukces wszystkich zdolności tego typu o 5.",
          combat: {},
          classId: "class:mnich",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:chodzacy_po_wietrze",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:chodzacy_po_wietrze",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:mnich:10:zawodowy_alkoholik",
          kind: "talent",
          name: "Zawodowy alkoholik",
          page: 316,
          text: "„Zawodowy alkoholik” (pasywna) – pozwala na wykupienie zdolności Kręgu III typu „Gorzelnik”. Zwiększa szansę na sukces wszystkich zdolności tego typu o 5.",
          combat: {},
          classId: "class:mnich",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:gorzelnik",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:gorzelnik",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:mnich:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 316,
        text: "",
        classId: "class:mnich",
        level: 15,
      },
      talents: [
        {
          id: "talent:mnich:15:aura_wytrwalosci",
          kind: "talent",
          name: "Aura Wytrwałości",
          page: 316,
          text: "„Aura Wytrwałości” (pasywna) – wszyscy sojusznicy w promieniu do 3 j. [poza Mnichem] regenerują na koniec tury Mnicha 1 punkt Kondycji.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Na koniec twojej tury sojusznicy do 3 j. poza tobą odzyskują po 1 Kondycji.",
              },
            ],
          },
          classId: "class:mnich",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:mnich:15:potezny_podmuch",
          kind: "talent",
          name: "Potężny Podmuch",
          page: 316,
          text: "„Potężny Podmuch” (aktywna) – wprawiasz powietrze w wybranym kierunku w [[stożku|keyword:stozek]] w ruch. Mnich wykonuje przeciwstawny rzut: UM+10 (mnicha) przeciwko Wytrzymałości (celów). Istoty zostają odepchnięte o 1 j. za każdy stopień przewagi Mnicha w teście.",
          combat: {},
          classId: "class:mnich",
          level: 15,
          activation: "aktywna",
          fields: {
            Typ: "[[natychmiastowe|keyword:natychmiastowe]], stożek",
            "Czas rzucania": "0,5 tury",
            Koszt: "4 Energii",
            Szansa: "pewne",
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
          id: "talent:mnich:15:transfer_chi",
          kind: "talent",
          name: "Transfer Chi",
          page: 316,
          text: "„Transfer Chi” (aktywna) – pozwala przekazać sojusznikowi 5 punktów swojej Energii",
          combat: {},
          classId: "class:mnich",
          level: 15,
          activation: "aktywna",
          fields: {
            Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
            "Czas rzucania": "darmowa",
            Zasięg: "6",
            Szansa: "pewne",
          },
          mechanicsCurated: {
            cost: [
              {
                resource: "energy",
                amount: 5,
              },
            ],
          },
          mechanics: {
            range: {
              base: 6,
            },
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:mnich:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 316,
        text: "",
        classId: "class:mnich",
        level: 20,
      },
      talents: [
        {
          id: "talent:mnich:20:pospiech_do_sukcesu",
          kind: "talent",
          name: "Pośpiech do sukcesu",
          page: 316,
          text: "„Pośpiech do sukcesu” (pasywna) – przez pierwsze 3 tury walki, zyskujesz +5% szansy na sukces akcji ofensywnych, +2% szansy na trafienie krytyczne i +1 Odporności na Magię.",
          combat: {
            effect: {
              kind: "buff",
              duration: { turns: 3 },
              noManualExit: true,
              bonuses: [
                {
                  kind: "chance",
                  scope: { kind: "all" },
                  amount: 5,
                  when: [{ kind: "judged", note: "Akcja ofensywna." }],
                },
                { kind: "critRange", scope: { kind: "all" }, amount: 2 },
              ],
            },
            triggers: [{ on: "fightStart", startsEffect: true }],
            pending: [
              {
                need: "passive",
                note: "Przez pierwsze 3 tury walki Odporność na Magię rośnie o 1.",
              },
            ],
          },
          classId: "class:mnich",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:mnich:20:torpeda",
          kind: "talent",
          name: "Torpeda",
          page: 316,
          text: "„Torpeda” (pasywna) – zwiększa maksymalny zasięg zdolności „Turlanie się” o 1. Dzięki tej zdolności można przenikać przez wrogów, zadając im przy tym 1d6 punktów [[prawdziwych|keyword:prawdziwe]] obrażeń. Wrogowie zranieni przez „Turlanie się” zostają sprowokowani (1) (o ile ten ciągle będzie znajdował się z w ich zasięgu). Wróg może uniknąć „Turlania się”. Jeśli zadałeś wrogowi obrażenia „Turlaniem”, nie możesz użyć ponownie tej zdolności w tej turze.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Możesz przetoczyć się przez wrogów za 1d6 obrażeń prawdziwych i sprowokować ich (1) w zasięgu. Wrogowie mogą wykonać Unik. Po zadaniu obrażeń Turlaniem nie używaj go ponownie w tej turze.",
              },
            ],
          },
          classId: "class:mnich",
          level: 20,
          activation: "pasywna",
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:chodzacy_po_wietrze:turlanie_sie",
              ops: [
                {
                  op: "addRange",
                  amount: 1,
                },
              ],
            },
          ],
        },
        {
          id: "talent:mnich:20:znaki_i_kadzidla_ochronne",
          kind: "talent",
          name: "Znaki i Kadzidła Ochronne",
          page: 316,
          text: "„Znaki i Kadzidła Ochronne” (pasywna) – jeśli otrzymasz [[osłonę|keyword:oslona]] będąc poniżej 1/3 Maksymalnej wartości Życia, jej wartość zostanie powiększona o 4d4+1/15 SPT. Jeśli na początku kolejnej tury nadal jesteś objęty osłoną, zostaje ona zużyta, a ty regenerujesz Życie i Energię równe połowie wartości osłony. Efekt może aktywować się raz na godzinę.",
          combat: {
            pending: [
              {
                need: "trigger",
                note: "Otrzymana poniżej 1/3 Życia Osłona rośnie o 4d4+1/15 SPT. Na początku kolejnej tury zużyj pozostałą Osłonę i odzyskaj połowę jej wartości w Życiu i Energii, raz na godzinę.",
              },
            ],
          },
          classId: "class:mnich",
          level: 20,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:mnich:25",
        kind: "talentTier",
        name: "Poziom 25",
        page: 316,
        text: "",
        classId: "class:mnich",
        level: 25,
      },
      talents: [
        {
          id: "talent:mnich:25:oddech_niebian",
          kind: "talent",
          name: "Oddech Niebian",
          page: 316,
          text: 'Oddech Niebian (aktywna) – postać wyprowadza w [[stożku|keyword:stozek]] podmuch energii Chi, która obejmie określone cele w swoim zasięgu wybranym z poniższych efektów:\n- Chi-Ji - rzucający i sojusznicy w stożku zostają uzdrowieni o 2d4+1/20 CHA, jak również otrzymują dodatkową akcję [[reakcji|keyword:reakcja_2]] do końca następnej tury Mnicha;\n- Yu\'lon - wrogowie w zasięgu otrzymują 2d4+1/20 SPT obrażeń [[przebijających|keyword:przebijajace]] [Magia Tajemna]. Istoty, które otrzymały obrażenia od zdolności otrzymują karę o wartości -2 do Odporności na Magię do końca następnej tury Mnicha;\n- Niuzao - rzucający i sojusznicy w stożku otrzymują [[Osłonę|keyword:oslona]] o wartości 4d4+1/15 STA, jak również bonus do obrażeń od następnej akcji „szarża” (wykonanej w czasie działania osłony) o wartości +1/20 STA (Mnicha) obrażeń [fizyczne] – tak wzmocniona akcja „szarża” może (przy woli szarżującego) odrzucić cel (duży lub mniejszy) o 1 j. Osłona i dodatkowe efekty utrzymują się 2 tury.\n- Xuen - sojusznicy w stożku zdolności mogą jako darmową reakcję wykonać akcję "Ruch", która nie generuje ataków okazji. Do końca następnej tury Mnicha sojusznicy Ci zyskują +30 do Odwagi, jak również +5% szansy na trafienie krytyczne. „Oddechu Niebian" można użyć jako akcji darmowej typu [[natychmiastowe|keyword:natychmiastowe]] o szansie na sukces 91% i koszcie 4 Energii. Zdolności można użyć nie częściej niż raz na 4 tury.',
          combat: {
            ways: [
              {
                id: "chi_ji",
                label: "Chi-Ji",
                bonuses: [
                  {
                    kind: "reminder",
                    note: "Rzucający i sojusznicy odzyskują 2d4+1/20 CHA Życia.",
                  },
                ],
              },
              { id: "yulon", label: "Yu’lon" },
              { id: "niuzao", label: "Niuzao" },
              { id: "xuen", label: "Xuen" },
            ],
            pending: [
              {
                need: "waysOfUse",
                note: "Chi-Ji daje też dodatkową reakcję do końca następnej tury Mnicha. Niuzao daje rzucającemu i sojusznikom na 2 tury Osłonę 4d4+1/15 STA i +1/20 STA Mnicha do następnej Szarży podczas Osłony.",
              },
            ],
          },
          classId: "class:mnich",
          level: 25,
          activation: "aktywna",
          fields: {
            Typ: "natychmiastowe, stożek",
            "Czas rzucania": "darmowe",
            Koszt: "4 Energii",
            Szansa: "91%",
            Odnowienie: "raz na 4 tury",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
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
        {
          id: "talent:mnich:25:podmuch_wiatru",
          kind: "talent",
          name: "Podmuch wiatru",
          page: 316,
          text: "„Podmuch wiatru” (pasywna) – Po wykonaniu ruchu, szansa na trafienie krytyczne ataku podstawowego w tej turze rośnie o 3% oraz otrzymujesz + 1 punkt Pancerza do początku swojej następnej tury [Nie kumuluje się].",
          combat: {
            passive: [
              {
                kind: "critRange",
                scope: { kind: "basicAttack" },
                amount: 3,
                when: [
                  { kind: "judged", note: "Po wykonaniu ruchu w tej turze." },
                ],
              },
              {
                kind: "stat",
                grant: { kind: "armor", amount: 1 },
                when: [
                  {
                    kind: "judged",
                    note: "Po wykonaniu ruchu, do początku następnej tury; nie kumuluje się.",
                  },
                ],
              },
            ],
          },
          classId: "class:mnich",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:mnich:25:pijak",
          kind: "talent",
          name: "Pijak",
          page: 317,
          text: "„Pijak” (pasywna) – Zdolność „Antałek” przywraca przy użyciu 1d6 brakujących punktów Życia i 1 punkt Kondycji. Usuwa koszt energii „Antałka”.",
          combat: {
            triggers: [
              {
                on: "use",
                scope: {
                  kind: "ability",
                  abilityId: "ability:gorzelnik:antalek",
                },
                gain: [{ pool: { resource: "stamina" }, amount: 1 }],
              },
            ],
            pending: [
              {
                need: "trigger",
                note: "Użycie Antałka przywraca 1d6 brakującego Życia.",
              },
            ],
          },
          classId: "class:mnich",
          level: 25,
          activation: "pasywna",
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:gorzelnik:antalek",
              ops: [
                {
                  op: "setCost",
                  resource: "energy",
                  amount: 0,
                },
              ],
            },
          ],
        },
        {
          id: "talent:mnich:25:tajemna_technika_trojek",
          kind: "talent",
          name: "Tajemna Technika Trójek",
          page: 317,
          text: "„Tajemna Technika Trójek” (pasywna) – jeśli w ciągu 3 kolejnych tur wykonałeś (trafiłeś) po 1 ataku podstawowym lub zdolności typu uderzenie w ten sam cel, możesz zadać mu 1 atak podstawowy jako darmową akcję. Atak ten nie może być zablokowany przy użyciu „Bloku” lub zniweczony [[reakcją|keyword:reakcja_2]], ale nie ma możliwości zadania obrażeń krytycznych.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Po trafianiu tego samego celu przez 3 kolejne tury atakiem podstawowym lub uderzeniem możesz wykonać w niego darmowy atak podstawowy, bez reakcji celu i bez trafienia krytycznego.",
              },
            ],
          },
          classId: "class:mnich",
          level: 25,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:mnich:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 316,
        text: "",
        classId: "class:mnich",
        level: 5,
      },
      talents: [
        {
          id: "talent:mnich:5:laska_zurawia",
          kind: "talent",
          name: "Łaska Żurawia",
          page: 316,
          text: "„Łaska Żurawia” (pasywna) – zdolności leczące Mnicha przywracają o 1 punkt Życia więcej.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Twoje zdolności leczące przywracają o 1 Życia więcej.",
              },
            ],
          },
          classId: "class:mnich",
          level: 5,
          activation: "pasywna",
        },
        {
          id: "talent:mnich:5:madrosc_weza",
          kind: "talent",
          name: "Mądrość Węża",
          page: 316,
          text: "„Mądrość Węża” (pasywna) – zwiększa maksymalną Energię o 2 i Kondycję o 1.",
          combat: {},
          classId: "class:mnich",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 2,
            },
            {
              kind: "resourceMax",
              resource: "stamina",
              amount: 1,
            },
          ],
        },
        {
          id: "talent:mnich:5:niezlomnosc_wolu",
          kind: "talent",
          name: "Niezłomność Wołu",
          page: 316,
          text: "„Niezłomność Wołu” (pasywna) – zwiększa maksymalne Życie o 4.",
          combat: {},
          classId: "class:mnich",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 4,
            },
          ],
        },
        {
          id: "talent:mnich:5:odwaga_tygrysa",
          kind: "talent",
          name: "Odwaga Tygrysa",
          page: 316,
          text: "„Odwaga Tygrysa” (pasywna) – zwiększa Odwagę o 15, a także zasięg ruchu o +1/+1/+2.",
          combat: {
            pending: [{ need: "passive", note: "Odwaga rośnie o 15." }],
          },
          classId: "class:mnich",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "movement",
              movement: 1,
              charge: 1,
              run: 2,
            },
          ],
        },
      ],
    },
  ],
};

export default data;
