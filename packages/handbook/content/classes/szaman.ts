import type { ClassFile } from "../../src/content.ts";

const data: ClassFile = {
  class: {
    id: "class:szaman",
    kind: "class",
    name: "Szaman",
    page: 54,
    images: [
      {
        src: "/wiki/images/class/szaman.avif",
        page: 54,
        width: 572,
        height: 443,
      },
    ],
    emblem: {
      src: "/wiki/images/classEmblem/szaman.avif",
      page: 330,
      width: 250,
      height: 242,
    },
    text: "Ekwipunek początkowy:\n- Maczuga dwuręczna lub Topór jednoręczny + Talizman wody [talizman] (+1 Energii, 0,25 j.),\n- Napierśnik [lekki, tułów]\n- prowiant na 5 dni\n\nZdolności:\n- „Pocisk Błyskawic” (aktywna)\n- „Moc Duchów” (pasywna)\n\nUmiejętności podstawowe: [[Wiedza o Świecie|skill:wiedza_o_swiecie]] (1), [[Sztuka Przetrwania|skill:sztuka_przetrwania]] (1), [[Mistycyzm|skill:mistycyzm]] (1), +3 PU na wybrane umiejętności podstawowe\n\nUmiejętności bitewne: [[Unik|skill:unik]] (1), [[Parada|skill:parada]] (1), [[Wyczucie Aury|skill:wyczucie_aury]] (1)\n\nUmiejętności zaawansowane: [[Mistrzostwo Broni Białej|skill:mistrzostwo_broni_bialej]] (1), [[Sztuka Magiczna|skill:sztuka_magiczna]] (1)",
    fields: {
      "Dostępny typ pancerza": "tkanina, skóra, lekki",
      Cechy: "+2 WS, +2 INT, +2 SPT",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "WS",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 2,
      },
      {
        kind: "skillRank",
        skillId: "skill:wiedza_o_swiecie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuka_przetrwania",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:mistycyzm",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:unik",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:parada",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wyczucie_aury",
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
        kind: "ability",
        abilityId: "ability:powietrze:pocisk_blyskawic",
      },
      {
        kind: "ability",
        abilityId: "ability:harmonia_zywiolow:moc_duchow",
      },
      {
        kind: "points",
        pool: "freeBasicPu",
        amount: 3,
      },
    ],
  },
  talentTiers: [
    {
      tier: {
        id: "talentTier:szaman:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 352,
        text: "",
        classId: "class:szaman",
        level: 5,
      },
      talents: [
        {
          id: "talent:szaman:5:wstrzas_lawy",
          kind: "talent",
          name: "Wstrząs Lawy",
          page: 352,
          text: "zadajesz celowi 1d6+1/10 INT obrażeń [Ogień]. Można użyć raz na 10 tur.",
          combat: {},
          classId: "class:szaman",
          level: 5,
          activation: "aktywna",
          fields: {
            Typ: "[[natychmiastowe|keyword:natychmiastowe]].",
            "Czas rzucania": "darmowa.",
            Koszt: "brak.",
            Zasięg: "10+1/20 PER.",
            Szansa: "pewna.",
          },
          mechanics: {
            cost: [],
            range: {
              base: 10,
              scale: {
                characteristic: "PER",
                add: 1,
                per: 20,
              },
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 10,
              unit: "turn",
            },
          },
        },
        {
          id: "talent:szaman:5:wstrzas_mrozu",
          kind: "talent",
          name: "Wstrząs Mrozu",
          page: 352,
          text: "zadajesz celowi 1d6+1/20 INT obrażeń [Lód] i nakładasz na niego spowolnienie (2,2). Można użyć raz na 10 tur.",
          combat: {},
          classId: "class:szaman",
          level: 5,
          activation: "aktywna",
          fields: {
            Typ: "[[natychmiastowe|keyword:natychmiastowe]].",
            "Czas rzucania": "darmowa.",
            Koszt: "brak.",
            Zasięg: "10+1/20 PER.",
            Szansa: "pewna",
          },
          mechanics: {
            cost: [],
            range: {
              base: 10,
              scale: {
                characteristic: "PER",
                add: 1,
                per: 20,
              },
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 10,
              unit: "turn",
            },
          },
        },
        {
          id: "talent:szaman:5:wstrzas_ziemi",
          kind: "talent",
          name: "Wstrząs Ziemi",
          page: 352,
          text: "zadajesz celowi 1d6+1/20 INT obrażeń. [Natura] Masz szansę na [[Ogłuszenie|keyword:ogluszenie_x]] (0). Można użyć raz na 10 tur.",
          combat: {},
          classId: "class:szaman",
          level: 5,
          activation: "aktywna",
          fields: {
            Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
            "Czas rzucania": "darmowa.",
            Koszt: "brak.",
            Zasięg: "10+1/20 PER.",
            Szansa: "pewna.",
          },
          mechanics: {
            cost: [],
            range: {
              base: 10,
              scale: {
                characteristic: "PER",
                add: 1,
                per: 20,
              },
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 10,
              unit: "turn",
            },
          },
        },
        {
          id: "talent:szaman:5:wstrzas_burzy",
          kind: "talent",
          name: "Wstrząs Burzy",
          page: 352,
          text: "zadajesz celowi 1d6+1/20 INT obrażeń. [Natura] Dodatkowo przywracasz sobie 1d4-1 punktów Energii. Można użyć raz na 10 tur.",
          combat: {
            triggers: [
              {
                on: "use",
                scope: {
                  kind: "ability",
                  abilityId: "talent:szaman:5:wstrzas_burzy",
                },
                gain: [{ pool: { resource: "energy" }, amount: "1d4-1" }],
              },
            ],
          },
          classId: "class:szaman",
          level: 5,
          activation: "aktywna",
          fields: {
            Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
            "Czas rzucania": "darmowa.",
            Koszt: "brak.",
            Zasięg: "10+1/20 PER.",
            Szansa: "pewna.",
          },
          mechanics: {
            cost: [],
            range: {
              base: 10,
              scale: {
                characteristic: "PER",
                add: 1,
                per: 20,
              },
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 10,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:szaman:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 352,
        text: "",
        classId: "class:szaman",
        level: 10,
      },
      talents: [
        {
          id: "talent:szaman:10:mistrzostwo_zywiolow_powietrze",
          kind: "talent",
          name: "Mistrzostwo Żywiołów: Powietrze",
          page: 352,
          text: "daje dostęp do zdolności Kręgu III z Księgi Powietrza. Zwiększa szansę na sukces wszystkich zdolności typu Żywiołów o 5.",
          combat: {},
          classId: "class:szaman",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:powietrze",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:powietrze",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:szaman:10:mistrzostwo_zywiolow_ogien",
          kind: "talent",
          name: "Mistrzostwo Żywiołów: Ogień",
          page: 352,
          text: "daje dostęp do zdolności Kręgu III z Księgi Ognia. Zwiększa szansę na sukces wszystkich zdolności typu Żywiołów o 5.",
          combat: {},
          classId: "class:szaman",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ogien",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:ogien",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:szaman:10:mistrzostwo_zywiolow_ziemia",
          kind: "talent",
          name: "Mistrzostwo Żywiołów: Ziemia",
          page: 352,
          text: "daje dostęp do zdolności Kręgu III z Księgi Ziemi. Zwiększa szansę na sukces wszystkich zdolności typu Żywiołów o 5.",
          combat: {},
          classId: "class:szaman",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ziemia",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:ziemia",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:szaman:10:mistrzostwo_zywiolow_woda",
          kind: "talent",
          name: "Mistrzostwo Żywiołów: Woda",
          page: 352,
          text: "daje dostęp do zdolności Kręgu III z Księgi Wody. Zwiększa szansę na sukces wszystkich zdolności typu Żywiołów o 5.",
          combat: {},
          classId: "class:szaman",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:woda",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:woda",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:szaman:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 352,
        text: "",
        classId: "class:szaman",
        level: 15,
      },
      talents: [
        {
          id: "talent:szaman:15:mistrzostwo_zywiolow_rozwoj",
          kind: "talent",
          name: "Mistrzostwo Żywiołów: Rozwój",
          page: 352,
          text: "zyskujesz dodatkowy talent poziomu 10-tego. Zyskujesz 1 PU do wydania na zdolności z tej Księgi.",
          combat: {},
          classId: "class:szaman",
          level: 15,
          activation: "pasywna",
          grants: [
            {
              kind: "choice",
              id: "extra_talent",
              options: [
                {
                  id: "mistrzostwo_zywiolow_powietrze",
                  grants: [
                    {
                      kind: "ability",
                      abilityId:
                        "talent:szaman:10:mistrzostwo_zywiolow_powietrze",
                    },
                    {
                      kind: "abilityPoints",
                      amount: 1,
                      schoolIds: ["abilitySchool:powietrze"],
                    },
                  ],
                },
                {
                  id: "mistrzostwo_zywiolow_ogien",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:10:mistrzostwo_zywiolow_ogien",
                    },
                    {
                      kind: "abilityPoints",
                      amount: 1,
                      schoolIds: ["abilitySchool:ogien"],
                    },
                  ],
                },
                {
                  id: "mistrzostwo_zywiolow_ziemia",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:10:mistrzostwo_zywiolow_ziemia",
                    },
                    {
                      kind: "abilityPoints",
                      amount: 1,
                      schoolIds: ["abilitySchool:ziemia"],
                    },
                  ],
                },
                {
                  id: "mistrzostwo_zywiolow_woda",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:10:mistrzostwo_zywiolow_woda",
                    },
                    {
                      kind: "abilityPoints",
                      amount: 1,
                      schoolIds: ["abilitySchool:woda"],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "talent:szaman:15:wzmocnienie_totemow",
          kind: "talent",
          name: "Wzmocnienie totemów",
          page: 352,
          text: "wydłuża czas działania wszystkich aktywnych obecnie totemów o 2 tury.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Wszystkie twoje aktywne totemy działają o 2 tury dłużej.",
              },
            ],
          },
          classId: "class:szaman",
          level: 15,
          activation: "aktywna",
          fields: {
            Typ: "inne.",
            "Czas rzucania": "0,5 tury.",
            Koszt: "2 Energii.",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
            castTime: {
              turns: 0.5,
            },
          },
        },
        {
          id: "talent:szaman:15:wstrzasy_wtorne",
          kind: "talent",
          name: "Wstrząsy wtórne",
          page: 352,
          text: "kiedy pierwotny cel zdolności „Wstrząs Lawy”, „Wstrząs Mrozu”, „Wstrząs Burzy” lub „Wstrząs Ziemi” umrze lub straci przytomność, możesz ponownie użyć tej zdolności [pojedynczy wróg może zresetować efekt maksymalnie raz na dobę].",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Możesz ponownie użyć Wstrząsu, gdy jego pierwotny cel umrze lub straci przytomność. Ten sam wróg może odnowić Wstrząs raz na dobę.",
              },
            ],
          },
          classId: "class:szaman",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:szaman:15:opt_4",
          kind: "talent",
          name: "Potęga Tarcz Żywiołów",
          page: 352,
          text: "Efekt pasywny: „Tarcze” Szamana („Tarcza Wichrów”, „Tarcza Błyskawic”, „Tarcza Ziemi”, „Tarcza Orzeźwiających Wód) zyskują +10 szansy na sukces, a ich koszt spada o 1 Energii.\n\nAktywna: Następne 2 „Tarcze” rzucone przez Szamana w tej turze stają się akcjami darmowymi.",
          combat: {
            passive: [
              {
                kind: "chance",
                scope: {
                  kind: "ability",
                  abilityId: "ability:powietrze:tarcza_wichrow",
                },
                amount: 10,
              },
              {
                kind: "chance",
                scope: {
                  kind: "ability",
                  abilityId: "ability:powietrze:tarcza_blyskawic",
                },
                amount: 10,
              },
              {
                kind: "chance",
                scope: {
                  kind: "ability",
                  abilityId: "ability:ziemia:tarcza_ziemi",
                },
                amount: 10,
              },
              {
                kind: "chance",
                scope: {
                  kind: "ability",
                  abilityId: "ability:woda:tarcza_orzezwiajacych_wod",
                },
                amount: 10,
              },
            ],
            pending: [
              {
                need: "buff",
                note: "Przez resztę tury 2 następne Tarcze są darmowymi akcjami.",
              },
            ],
          },
          classId: "class:szaman",
          level: 15,
          activation: "aktywna/pasywna",
          fields: {
            Typ: "[[wzmocnienie|keyword:wzmocnienie]]",
            "Czas rzucania": "1 tura",
            Koszt: "2 Energii",
            Szansa: "pewne",
          },
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:powietrze:tarcza_wichrow",
              ops: [
                {
                  op: "addCost",
                  resource: "energy",
                  amount: -1,
                },
              ],
              note: "zyskują +10 szansy na sukces",
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:powietrze:tarcza_blyskawic",
              ops: [
                {
                  op: "addCost",
                  resource: "energy",
                  amount: -1,
                },
              ],
              note: "zyskują +10 szansy na sukces",
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:ziemia:tarcza_ziemi",
              ops: [
                {
                  op: "addCost",
                  resource: "energy",
                  amount: -1,
                },
              ],
              note: "zyskują +10 szansy na sukces",
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:woda:tarcza_orzezwiajacych_wod",
              ops: [
                {
                  op: "addCost",
                  resource: "energy",
                  amount: -1,
                },
              ],
              note: "zyskują +10 szansy na sukces",
            },
          ],
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
            castTime: {
              turns: 1,
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:szaman:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 352,
        text: "",
        classId: "class:szaman",
        level: 20,
      },
      talents: [
        {
          id: "talent:szaman:20:mistrzostwo_zywiolow_rozwoj",
          kind: "talent",
          name: "Mistrzostwo Żywiołów: Rozwój",
          page: 352,
          text: "zyskujesz dodatkowy talent poziomu 10-tego. Zyskujesz 1 PU do wydania na zdolności z tej Księgi.",
          combat: {},
          classId: "class:szaman",
          level: 20,
          activation: "pasywna",
          grants: [
            {
              kind: "choice",
              id: "extra_talent",
              options: [
                {
                  id: "mistrzostwo_zywiolow_powietrze",
                  grants: [
                    {
                      kind: "ability",
                      abilityId:
                        "talent:szaman:10:mistrzostwo_zywiolow_powietrze",
                    },
                    {
                      kind: "abilityPoints",
                      amount: 1,
                      schoolIds: ["abilitySchool:powietrze"],
                    },
                  ],
                },
                {
                  id: "mistrzostwo_zywiolow_ogien",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:10:mistrzostwo_zywiolow_ogien",
                    },
                    {
                      kind: "abilityPoints",
                      amount: 1,
                      schoolIds: ["abilitySchool:ogien"],
                    },
                  ],
                },
                {
                  id: "mistrzostwo_zywiolow_ziemia",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:10:mistrzostwo_zywiolow_ziemia",
                    },
                    {
                      kind: "abilityPoints",
                      amount: 1,
                      schoolIds: ["abilitySchool:ziemia"],
                    },
                  ],
                },
                {
                  id: "mistrzostwo_zywiolow_woda",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:10:mistrzostwo_zywiolow_woda",
                    },
                    {
                      kind: "abilityPoints",
                      amount: 1,
                      schoolIds: ["abilitySchool:woda"],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "talent:szaman:20:ochrona_ziemi",
          kind: "talent",
          name: "Ochrona Ziemi",
          page: 352,
          text: "zapadasz się pod powierzchnię ziemi, co chroni Cię przed wszystkimi obrażeniami do początku następnej tury. Można użyć raz na walkę jako darmowej akcji lub reakcji.",
          combat: {
            effect: {
              kind: "buff",
              bonuses: [
                {
                  kind: "reminder",
                  note: "Do początku następnej tury nie otrzymujesz obrażeń.",
                },
              ],
              noManualExit: true,
              triggers: [{ on: "turnStart", endsEffect: true }],
            },
            ways: [
              { id: "akcja", label: "Darmowa akcja" },
              { id: "reakcja", label: "Reakcja" },
            ],
            passive: [
              {
                kind: "reminder",
                note: "Ochrona Ziemi użyta jako reakcja zużywa akcję reakcji.",
              },
            ],
          },
          classId: "class:szaman",
          level: 20,
          activation: "aktywna",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na walkę",
          },
          mechanicsCurated: {
            cost: [],
            cooldown: {
              every: 1,
              unit: "fight",
            },
          },
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "talent:szaman:20:totem_podniebny",
          kind: "talent",
          name: "Totem Podniebny",
          page: 352,
          text: "na wybraną pozycję spada z niebios potężny totem. Zadaje 2d8+1/20 SPT obrażeń i pozostaje w danej lokacji, blokując przejście. Trafiony wróg zostaje przesunięty o 1 j. do tyłu względem Szamana. Nie przesuwa celów bardzo dużych lub większych. Totem ma 25 punktów Życia i 4 punkt [[pancerza|keyword:pancerz]]. Można użyć 5 razy na dzień, maksymalnie 3 razy w ciągu godziny.",
          combat: {
            uses: { per: "day", count: 5 },
            passive: [
              { kind: "reminder", note: "Najwyżej 3 użycia na godzinę." },
              {
                kind: "reminder",
                note: "Totem blokuje przejście, ma 25 Życia i 4 Pancerza.",
              },
            ],
          },
          classId: "class:szaman",
          level: 20,
          activation: "aktywna",
          fields: {
            Typ: "[[pocisk|keyword:pocisk]].",
            Koszt: "6 Energii.",
            "Czas rzucania": "0,5 tury.",
            Szansa: "UM",
            Odnowienie: "3 razy na godzinę, 5 razy na dzień",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 6,
              },
            ],
            castTime: {
              turns: 0.5,
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:szaman:25",
        kind: "talentTier",
        name: "Poziom 25",
        page: 352,
        text: "",
        classId: "class:szaman",
        level: 25,
      },
      talents: [
        {
          id: "talent:szaman:25:mistrzostwo_zywiolow_rozwoj",
          kind: "talent",
          name: "Mistrzostwo Żywiołów: Rozwój",
          page: 352,
          text: "zyskujesz dodatkowy talent poziomu 10-tego. Zyskujesz 2 PU do wydania na wydania na zdolności z tej Księgi.",
          combat: {},
          classId: "class:szaman",
          level: 25,
          activation: "pasywna",
          grants: [
            {
              kind: "choice",
              id: "extra_talent",
              options: [
                {
                  id: "mistrzostwo_zywiolow_powietrze",
                  grants: [
                    {
                      kind: "ability",
                      abilityId:
                        "talent:szaman:10:mistrzostwo_zywiolow_powietrze",
                    },
                    {
                      kind: "abilityPoints",
                      amount: 2,
                      schoolIds: ["abilitySchool:powietrze"],
                    },
                  ],
                },
                {
                  id: "mistrzostwo_zywiolow_ogien",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:10:mistrzostwo_zywiolow_ogien",
                    },
                    {
                      kind: "abilityPoints",
                      amount: 2,
                      schoolIds: ["abilitySchool:ogien"],
                    },
                  ],
                },
                {
                  id: "mistrzostwo_zywiolow_ziemia",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:10:mistrzostwo_zywiolow_ziemia",
                    },
                    {
                      kind: "abilityPoints",
                      amount: 2,
                      schoolIds: ["abilitySchool:ziemia"],
                    },
                  ],
                },
                {
                  id: "mistrzostwo_zywiolow_woda",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:szaman:10:mistrzostwo_zywiolow_woda",
                    },
                    {
                      kind: "abilityPoints",
                      amount: 2,
                      schoolIds: ["abilitySchool:woda"],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "talent:szaman:25:wybraniec_wladcy_zywiolow",
          kind: "talent",
          name: "Wybraniec Władcy Żywiołów",
          page: 352,
          text: "jeśli posiadasz Mistrzostwo tylko w jednym Żywiole, otrzymujesz błogosławieństwo odpowiedniego Władcy Żywiołu:\n- Al’Akir, Władca Wiatrów – zwiększa zasięg Ruchów o +1/+1/+3. Zyskujesz dodatkową akcję reakcji na turę. Zyskujesz +2 [[Odporności na Magię|keyword:odpornosc_na_magie]].\n- Ragnaros, Władca Ognia – zwiększa szansę na trafienie krytyczne o 4%. „Furia Krainy Ognia” sprawia, że zdolności w zakresie równym lub mniejszym połowie wartości trafienia krytycznego (zaokrąglonej w dół) zadają 200% obrażeń [zamiast 150%].\n- Therazane, Skalna Matka – jeśli w obecnej turze nie przemieściłeś się, zyskujesz +1d4 [[Pancerza|keyword:pancerz]] do początku kolejnej tury.\n- Neptulon, Łowca Głębin – zwiększa [[Odporność na Magię|keyword:odpornosc_na_magie]] o 3. Zyskujesz całkowitą odporność na efekty kontroli umysłu bądź czytania w myślach. Zawsze posiadasz zdolność „Chodzenie po wodzie”, możesz ją aktywować jako akcję darmową, bez kosztu Energii, a zdolność jest aktywna do momentu wyłączenia przez Szamana. Dodatkowo możesz oddychać pod wodą.",
          combat: {
            passive: [
              {
                kind: "stat",
                grant: { kind: "movement", movement: 1, charge: 1, run: 3 },
                when: [
                  { kind: "judged", note: "Mistrzostwo tylko w Powietrzu." },
                ],
              },
              {
                kind: "reactionsPerTurn",
                amount: 1,
                when: [
                  { kind: "judged", note: "Mistrzostwo tylko w Powietrzu." },
                ],
              },
              {
                kind: "critRange",
                scope: { kind: "all" },
                amount: 4,
                when: [{ kind: "judged", note: "Mistrzostwo tylko w Ogniu." }],
              },
              {
                kind: "critMultiplier",
                scope: { kind: "abilities" },
                percent: 200,
                when: [
                  { kind: "judged", note: "Mistrzostwo tylko w Ogniu." },
                  {
                    kind: "judged",
                    note: "Wynik w zakresie nie większym niż połowa wartości trafienia krytycznego (zaokrąglonej w dół).",
                  },
                ],
              },
              {
                kind: "reminder",
                note: "Jeśli w tej turze się nie przemieściłeś, zyskujesz +1d4 Pancerza do początku kolejnej tury.",
                when: [{ kind: "judged", note: "Mistrzostwo tylko w Ziemi." }],
              },
              {
                kind: "reminder",
                note: "Chodzenie po wodzie aktywujesz jako akcję darmową bez kosztu Energii, działa do wyłączenia.",
                when: [{ kind: "judged", note: "Mistrzostwo tylko w Wodzie." }],
              },
              {
                kind: "reminder",
                note: "Błogosławieństwo Neptulona daje odporność na kontrolę umysłu i czytanie myśli oraz oddychanie pod wodą.",
                when: [{ kind: "judged", note: "Mistrzostwo tylko w Wodzie." }],
              },
            ],
            pending: [
              {
                need: "passive",
                note: "Odporność na Magię rośnie o 2 przy Mistrzostwie tylko w Powietrzu albo o 3 tylko w Wodzie.",
              },
            ],
          },
          classId: "class:szaman",
          level: 25,
          activation: "pasywna",
          pageEnd: 353,
        },
        {
          id: "talent:szaman:25:totemiczny_golem",
          kind: "talent",
          name: "Totemiczny Golem",
          page: 353,
          text: "łączysz wszystkie aktualnie aktywne totemy (w zasięgu do 8 j. od Szamana) w Golema. Golem posiada efekty wszystkich Totemów, z których został stworzony. Golem utrzymuje się do 1 minuty. Można użyć raz na godzinę.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Totemy do 8 j. łączą się w Golema z ich efektami, na maks. 1 minutę.",
              },
            ],
          },
          classId: "class:szaman",
          level: 25,
          activation: "aktywna",
          fields: {
            Typ: "inne",
            "Czas rzucania": "0,5 tury",
            Zasięg: "6 j.",
            Szansa: "pewne",
          },
          mechanicsCurated: {
            cost: [],
          },
          mechanics: {
            range: {
              base: 6,
            },
            castTime: {
              turns: 0.5,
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
};

export default data;
