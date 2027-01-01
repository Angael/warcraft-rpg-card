import type { PathFile } from "../../../../src/content.ts";
import { bareChestGrants } from "../../../../src/gearGrants.ts";

const data: PathFile = {
  path: {
    id: "classPath:czarnoksieznik:lowca_demonow",
    kind: "classPath",
    name: "Łowca Demonów",
    page: 151,
    images: [
      {
        src: "/wiki/images/classPath/czarnoksieznik_lowca_demonow.avif",
        page: 151,
        width: 611,
        height: 479,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_lowca_demonow_02.avif",
        page: 151,
        width: 609,
        height: 408,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_lowca_demonow_03.avif",
        page: 151,
        width: 512,
        height: 512,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_lowca_demonow_04.avif",
        page: 414,
        width: 959,
        height: 605,
      },
    ],
    text: "",
    classId: "class:czarnoksieznik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:czarnoksieznik:lowca_demonow:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 151,
        text: "",
        classPathId: "classPath:czarnoksieznik:lowca_demonow",
        level: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:1:sciezka_illidari",
          kind: "pathOption",
          name: "Ścieżka Illidari",
          page: 151,
          text: "Łowca Demonów traci dostęp do zdolności z księgi Demonologii, ale zyskuje dostęp do Księgi Magii Chaosu. Rozpoczyna ze zdolnością „Wypalone Oczy” z tejże księgi. Otrzymuje dostęp do pancerzy skórzanych.",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 1,
          grants: [
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:demonologia",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_magii_chaosu",
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:1:zwinny_mysliwy",
          kind: "pathOption",
          name: "Zwinny Myśliwy",
          page: 151,
          text: "zwiększa zasięg ruchów o +0/+1/+2. Przy wykonaniu akcji „Bieg”, postać otrzymuje do początku swojej następnej tury [[Ochronę (10)|keyword:ochrona_x]].",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 1,
          grants: [
            {
              kind: "movement",
              movement: 0,
              charge: 1,
              run: 2,
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:1:opt_3",
          kind: "pathOption",
          name: "+5 WS, +2 STA",
          page: 151,
          text: "+5 WS, +2 STA",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
              amount: 5,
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
        id: "pathLevel:czarnoksieznik:lowca_demonow:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 151,
        text: "",
        classPathId: "classPath:czarnoksieznik:lowca_demonow",
        level: 4,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:4:zwierzyna",
          kind: "pathOption",
          name: "Zwierzyna",
          page: 151,
          text: "zwiększa szansę na sukces akcji ofensywnych wymierzonych przeciw Demonom o 5, oraz wszystkie zadawane im obrażenia o 1.",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 4,
        },
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:4:opt_2",
          kind: "pathOption",
          name: "+3 STA lub +3 SPT",
          page: 151,
          text: "+3 STA lub +3 SPT",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 4,
          grants: [
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "sta",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 3,
                    },
                  ],
                },
                {
                  id: "spt",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 3,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:lowca_demonow:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 151,
        text: "",
        classPathId: "classPath:czarnoksieznik:lowca_demonow",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:8:gola_doskonalosc",
          kind: "pathOption",
          name: "Goła Doskonałość",
          page: 151,
          text: "jeśli nie nosisz elementu ekwipunku na tułowiu, otrzymujesz +0.5 Pancerza oraz 2+1/5 Poziomu do wszystkich Cech.",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 8,
          grants: bareChestGrants(0.5),
        },
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:8:lowca_czarnoksieznikow",
          kind: "pathOption",
          name: "Łowca Czarnoksiężników",
          grants: [{ kind: "derivedStat", stat: "resistance", amount: 2 }],
          page: 151,
          text: "zwiększa [[Odporność na Magię|keyword:odpornosc_na_magie]] o 2. Twoje ataki podstawowe niszczą 1 punkt Energii trafionego celu.",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 8,
        },
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:8:kopyta",
          kind: "pathOption",
          name: "Kopyta",
          grants: [{ kind: "movement", movement: 0, charge: 1, run: 1 }],
          page: 151,
          text: "twoje stopy zmieniają się w demoniczne kopyta. Zwiększa zasięg ruchów o +0/+1/+/1. Możesz wzmocnić akcję „Szarża” kosztem 1 dodatkowego punktu Kondycji, by zadała ona obrażenia zwiększone o +1d4 [fizyczne].",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 8,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:lowca_demonow:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 151,
        text: "",
        classPathId: "classPath:czarnoksieznik:lowca_demonow",
        level: 12,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:12:wyrzeczenia",
          kind: "pathOption",
          name: "Wyrzeczenia",
          page: 151,
          text: "możesz wybrać 1 dodatkowy talent poziomu 5.",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 12,
          grants: [
            {
              kind: "choice",
              id: "extra_talent",
              options: [
                {
                  id: "imp_onujacy_ochroniarze",
                  grants: [
                    {
                      kind: "ability",
                      abilityId:
                        "talent:czarnoksieznik:5:imp_onujacy_ochroniarze",
                    },
                  ],
                },
                {
                  id: "grymuar",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:czarnoksieznik:5:grymuar",
                    },
                  ],
                },
                {
                  id: "potega_samotnosci",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:czarnoksieznik:5:potega_samotnosci",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:12:rogi",
          kind: "pathOption",
          name: "Rogi",
          page: 151,
          text: "na twojej głowie rośnie para rogów. Twoja szansa na „Zastraszanie & Przesłuchiwanie” rośnie o +10, a pierwszy przerzut tej umiejętności podczas dnia nie wymaga użycia [[Punktu Przeznaczenia|keyword:punkty_przeznaczenia]].",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 12,
        },
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:12:opt_3",
          kind: "pathOption",
          name: "+3 STA lub +3 SPT",
          page: 151,
          text: "+3 STA lub +3 SPT",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 12,
          grants: [
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "sta",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 3,
                    },
                  ],
                },
                {
                  id: "spt",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 3,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:lowca_demonow:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 151,
        text: "",
        classPathId: "classPath:czarnoksieznik:lowca_demonow",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:17:cienisty_calun",
          kind: "pathOption",
          name: "Cienisty całun",
          page: 151,
          text: "otrzymujesz szansę na „Blok” równą 5 + 1/10 STA + 1/10 AGY. Zniweczenie obrażeń za pomocą „bloku” przywraca 1d4 punktów Życia [jeśli postać nie jest ranna, może zyskać ona zamiast tego [[osłonę|keyword:oslona]] o tej samej wartości lub +1 do obrażeń następnego ataku podstawowego – oba efekty utrzymują się maksymalnie 2 tury].",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 17,
        },
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:17:wladza_nad_swoim_przeznaczeniem",
          kind: "pathOption",
          name: "Władza nad swoim przeznaczeniem",
          page: 151,
          text: "kiedy postać chce użyć akcji trybu Heroicznego, wykonuje rzut d100 (tego rzutu nie można przerzucić).\n\nPrzy wartościach nieparzystych, [[Punkt Przeznaczenia|keyword:punkty_przeznaczenia]] nie jest niszczony (nie możesz ponownie go jednak wykorzystać do końca sesji). Jeśli wszystkie twoje Punkty Przeznaczenia są zniszczone, na początku kolejnej sesji regenerujesz 1 z nich.",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 17,
        },
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:17:skrzydla",
          kind: "pathOption",
          name: "Skrzydła",
          page: 151,
          text: "na plecach rosną Ci skrzydła, które nie są w stanie umożliwić Ci latać, lecz pozwalają szybować (jeśli jesteś w trakcie nieplanowanego upadku musisz zdać test na Koncentrację).\n\nGdy używasz „Szarży” i „Biegu”, istoty duże lub mniejsze nie blokują twojego ruchu, jednak możesz wciąż otrzymać ataki okazji. Jeśli masz wykupioną „Akrobatykę (4)”, zwiększa zasięg skoku w dal o +3, skoku wzwyż o +2, a obrażenia „Szarży” rosną o 1/20 PER.",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 17,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:lowca_demonow:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 151,
        text: "",
        classPathId: "classPath:czarnoksieznik:lowca_demonow",
        level: 22,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:lowca_demonow:22:forma_demona",
          kind: "pathOption",
          name: "Forma Demona",
          grants: [
            {
              kind: "armor",
              amount: 1,
              when: {
                active:
                  "pathOption:czarnoksieznik:lowca_demonow:22:forma_demona",
              },
            },
            {
              kind: "modifySchool",
              books: "all",
              ops: [{ op: "addCost", resource: "energy", amount: -1 }],
              when: {
                active:
                  "pathOption:czarnoksieznik:lowca_demonow:22:forma_demona",
              },
            },
          ],
          page: 151,
          text: "na 10 tur uwalniasz pełnię mocy swojego Demona. Twój Pancerz rośnie o 1, a koszt Energii twoich zdolności zmniejsza się o 1. Wejście w stan przywraca Ci 1+1/10 STA Życia. Zdolności można użyć raz na dzień. Możesz przebywać w tym stanie maksymalnie 1 minutę.",
          classPathId: "classPath:czarnoksieznik:lowca_demonow",
          level: 22,
          fields: {
            Typ: "stan",
            "Czas rzucania": "darmowe",
            Koszt: "2 Kondycji, 2 Energii",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [
              {
                resource: "stamina",
                amount: 2,
              },
              {
                resource: "energy",
                amount: 2,
              },
            ],
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
      ],
    },
  ],
  talentTiers: [
    {
      tier: {
        id: "talentTier:lowca_demonow:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 414,
        text: "",
        level: 5,
        classId: "class:lowca_demonow",
      },
      talents: [
        {
          id: "talent:lowca_demonow:5:demoniczna_wytrzymalosc",
          kind: "talent",
          name: "Demoniczna wytrzymałość",
          page: 414,
          text: "zwiększa Pancerz o 1 oraz Maksymalne Życie o 4. Zapewnia +5 bonusu do „Atletyki” i „Wytrzymałości”.",
          classId: "class:lowca_demonow",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "armor",
              amount: 1,
            },
            {
              kind: "resourceMax",
              resource: "health",
              amount: 4,
            },
            { kind: "skillChance", skillId: "skill:atletyka", amount: 5 },
            { kind: "skillChance", skillId: "skill:wytrzymalosc", amount: 5 },
          ],
        },
        {
          id: "talent:lowca_demonow:5:zemsta_nie_zna_leku",
          kind: "talent",
          name: "Zemsta nie zna lęku",
          page: 414,
          text: "zwiększa Odwagę o 20, jak również szansę na Koncentrację o +10. Jeśli przynajmniej 3 wrogie istoty znajdują się w zasięgu do 10 j, wszystkie zadawane przez postać obrażenia rosną o +1. [istoty duże liczą się jako 2 istoty dla tego efektu, a bardzo duże i większe na 3]",
          classId: "class:lowca_demonow",
          level: 5,
          activation: "pasywna",
          grants: [
            { kind: "derivedStat", stat: "courage", amount: 20 },
            { kind: "skillChance", skillId: "skill:koncentracja", amount: 10 },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:lowca_demonow:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 414,
        text: "",
        level: 10,
        classId: "class:lowca_demonow",
      },
      talents: [
        {
          id: "talent:lowca_demonow:10:postrach_wirujacej_otchlani",
          kind: "talent",
          name: "Postrach Wirującej Otchłani",
          page: 414,
          text: "pozwala na [[wykupienie zdolności|rule:wydawanie_punktow_umiejetnosci:zdolnosci]] Kręgu III z Księgi Magii Chaosu. Zwiększa szansę na sukces wszystkich zdolności tego typu o 5.",
          classId: "class:lowca_demonow",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_magii_chaosu",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:ksiega_magii_chaosu",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:lowca_demonow:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 414,
        text: "",
        level: 15,
        classId: "class:lowca_demonow",
      },
      talents: [
        {
          id: "talent:lowca_demonow:15:wypalajace_ataki",
          kind: "talent",
          name: "Wypalające ataki",
          page: 414,
          text: "twoje ataki podstawowe wypalają 1 punkt Energii celu i zadają o 1 punkt obrażeń więcej.",
          classId: "class:lowca_demonow",
          level: 15,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:lowca_demonow:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 414,
        text: "",
        level: 20,
        classId: "class:lowca_demonow",
      },
      talents: [
        {
          id: "talent:lowca_demonow:20:skupienie_na_celu",
          kind: "talent",
          name: "Skupienie na celu",
          page: 414,
          text: "jeśli zraniłeś jeden cel 3 razy w ciągu tury, otrzymujesz dodatkową akcję reakcji do początku następnej tury. Można otrzymać maksymalnie 1 dodatkową reakcję na turę.",
          classId: "class:lowca_demonow",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:lowca_demonow:20:rozerwanie",
          kind: "talent",
          name: "Rozerwanie",
          page: 414,
          text: "wzmacniasz swój kolejny atak spaczoną magią. Zada on dodatkowe obrażenia. Można użyć raz na atak. Można użyć drugi raz, by wzmocnić drugi atak w turze.",
          classId: "class:lowca_demonow",
          level: 20,
          activation: "aktywna",
          fields: {
            Typ: "wzmocnienie ataku",
            "Dodatkowe obrażenia": "1d4 [Fel]",
            Koszt: "2 Energii",
            "Czas rzucania": "darmowa",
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
              free: true,
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:lowca_demonow:25",
        kind: "talentTier",
        name: "Poziom 25",
        page: 414,
        text: "",
        level: 25,
        classId: "class:lowca_demonow",
      },
      talents: [
        {
          id: "talent:lowca_demonow:25:absorbcja_mocy",
          kind: "talent",
          name: "Absorbcja mocy",
          page: 414,
          text: "możesz pochłaniać moc z przedmiotów dotkniętych mocą Fel. Koszt to 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]]. Po wykonaniu rytuału, przedmiot pozostaje najczęściej nieuszkodzony, zostawiony fizycznie w stanie w jakim był przed wpływem magii Fel, lecz pozbawiony magii.\n\nCzas poświęcony na wessanie mocy oraz bonusy zależą od stopnia spaczenia:\n- Niewielkie (Przedmiot magiczny lub inne źródło na podobnym poziomie) – 10 minut, +2 do maksymalnej Energii lub Życia do końca dnia\n- Średnie (Artefakt lub inne źródło na podobnym poziomie) – 1 godzina, +3 do maksymalnej Energii lub Życia do końca dnia, +1 do maksymalnej Energii\n- Potężne (Relikt lub inne źródło na podobnym lub wyższym poziomie) – 4 godziny, +4 do maksymalnej Energii lub Życia do końca dnia, +1 do maksymalnej Energii, +1 do losowej cechy\n\nMożesz w ten sposób uzyskać na stałe maksymalnie +5 Energii oraz +5 do wszystkich cech. Jeśli wylosowałeś cechę, dla której posiadasz już bonus +5, losujesz ponownie. Nie ma ograniczenia na bonusy tymczasowe.",
          classId: "class:lowca_demonow",
          level: 25,
          activation: "aktywna",
        },
      ],
    },
  ],
};

export default data;
