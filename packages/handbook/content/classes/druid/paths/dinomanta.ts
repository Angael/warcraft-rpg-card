import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:druid:dinomanta",
    kind: "classPath",
    name: "Dinomanta",
    page: 128,
    images: [
      {
        src: "/wiki/images/classPath/druid_dinomanta.avif",
        page: 128,
        width: 529,
        height: 376,
      },
      {
        src: "/wiki/images/classPath/druid_dinomanta_02.avif",
        page: 128,
        width: 282,
        height: 299,
      },
      {
        src: "/wiki/images/classPath/druid_dinomanta_03.avif",
        page: 128,
        width: 235,
        height: 300,
      },
      {
        src: "/wiki/images/classPath/druid_dinomanta_04.avif",
        page: 128,
        width: 464,
        height: 562,
      },
      {
        src: "/wiki/images/classPath/druid_dinomanta_05.avif",
        page: 128,
        width: 496,
        height: 560,
      },
    ],
    text: "",
    classId: "class:druid",
  },
  levels: [
    {
      level: {
        id: "pathLevel:druid:dinomanta:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 128,
        text: "",
        classPathId: "classPath:druid:dinomanta",
        level: 1,
      },
      options: [
        {
          id: "pathOption:druid:dinomanta:1:akolita_loa",
          kind: "pathOption",
          name: "Akolita Loa",
          page: 128,
          text: "zwiększa Charyzmę (CHA), Ducha (SPT) i Inteligencję (INT) o 4. Zyskujesz umiejętność podstawową „Mistycyzm (1)”.",
          classPathId: "classPath:druid:dinomanta",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:mistycyzm",
              rank: 1,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 4,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 4,
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 4,
            },
          ],
        },
        {
          id: "pathOption:druid:dinomanta:1:dziki_mysliwy",
          kind: "pathOption",
          name: "Dziki Myśliwy",
          page: 128,
          text: "pierwsza akcja „Szarża” po rzucie na Inicjatywę zyskuje +20% szansy na trafienie krytyczne, jak również szansa na jej zniweczenie reakcją (włączając Blok) spada o 20.",
          classPathId: "classPath:druid:dinomanta",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:dinomanta:2",
        kind: "pathLevel",
        name: "Poziom 2",
        page: 128,
        text: "",
        classPathId: "classPath:druid:dinomanta",
        level: 2,
      },
      options: [
        {
          id: "pathOption:druid:dinomanta:2:prastare_formy",
          kind: "pathOption",
          name: "Prastare Formy",
          grants: [
            {
              kind: "skillChance",
              skillId: "skill:unik",
              amount: 10,
              when: { active: "ability:dzikosc:forma_wrony" },
            },
          ],
          page: 128,
          text: "twoje formy zmieniają się:\n- Forma Raptora (zamiast Formy Kota) – możesz podnieść obrażenia od Szarży o +1d6+1, zwiększając też koszt tej akcji o 2 Kondycji.\n- Forma Ankylodona (zamiast Formy Niedźwiedzia) – otrzymanie obrażeń zmniejsza wszystkie kolejne obrażenia, jakie otrzymasz do początku twojej najbliższej tury o 1. Zdolność może redukować obrażenia [[prawdziwe|keyword:prawdziwe]] i [[przebijające|keyword:przebijajace]]. Nie kumuluje się.\n- Forma Młockadona (zamiast Formy Morsa) – w formie Młockadona możesz atakować wrogów: obrażenia równe 1d8+1/10 STA.\n- Forma Pterrodaxa (zamiast Formy Wrony) – jeśli przez 2 tury lotu nie wykonałeś skrętów lub zmiany wysokości, kontynuacja lotu zużywa tylko połowę kosztu punktów Kondycji. Zwiększa szansę na Unik w tej formie o 10.\n- Forma Złorożca (zamiast Formy Jelenia) – bonus do obrażeń Szarży zwiększa się do 1d6+1/10 AGY, a bonus do Udźwigu zwiększa się do +6 j.",
          classPathId: "classPath:druid:dinomanta",
          level: 2,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:dinomanta:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 128,
        text: "",
        classPathId: "classPath:druid:dinomanta",
        level: 8,
      },
      options: [
        {
          id: "pathOption:druid:dinomanta:8:dzikie_sciezki",
          kind: "pathOption",
          name: "Dzikie Ścieżki",
          page: 128,
          text: "wybierasz 1 ze swoich form. Za każdym razem, kiedy w nią wejdziesz lub z niej wyjdziesz, otrzymasz dodatkową akcję reakcji do końca twojej następnej tury, jak również 2d4+4 punktów [[Osłony|keyword:oslona]] do początku następnej tury.",
          classPathId: "classPath:druid:dinomanta",
          level: 8,
        },
        {
          id: "pathOption:druid:dinomanta:8:4_sta",
          kind: "pathOption",
          name: "+4 STA",
          page: 128,
          text: "+4 STA",
          classPathId: "classPath:druid:dinomanta",
          level: 8,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:dinomanta:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 128,
        text: "",
        classPathId: "classPath:druid:dinomanta",
        level: 14,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:dinomanta:14:zywotnosc_gonka",
          kind: "pathOption",
          name: "Żywotność Gonka",
          page: 128,
          text: "raz na godzinę możesz przywrócić sobie natychmiastowo 1d4+1 Życia i 1d4 Energii [akcja darmowa, bez kosztu Energii].",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "brak",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:druid:dinomanta",
          level: 14,
          mechanics: {
            cost: [],
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
        {
          id: "pathOption:druid:dinomanta:14:dar_gonka",
          kind: "pathOption",
          name: "Dar Gonka",
          page: 128,
          text: "na początku walki regenerujesz 1 [[Punkt Przeznaczenia|keyword:punkty_przeznaczenia]]. [1 raz na godzinę].",
          classPathId: "classPath:druid:dinomanta",
          level: 14,
        },
        {
          id: "pathOption:druid:dinomanta:14:blogoslawienstwo_gonka",
          kind: "pathOption",
          name: "Błogosławieństwo Gonka",
          grants: [
            {
              kind: "derivedStat",
              stat: "meleeHit",
              amount: 5,
              when: { situation: "fightStart5" },
            },
            {
              kind: "derivedStat",
              stat: "shotHit",
              amount: 5,
              when: { situation: "fightStart5" },
            },
            {
              kind: "derivedStat",
              stat: "throwHit",
              amount: 5,
              when: { situation: "fightStart5" },
            },
            {
              kind: "abilityChance",
              amount: 5,
              when: { situation: "fightStart5" },
            },
            {
              kind: "skillChance",
              skillId: "skill:unik",
              amount: 5,
              when: { situation: "fightStart5" },
            },
            {
              kind: "skillChance",
              skillId: "skill:parada",
              amount: 5,
              when: { situation: "fightStart5" },
            },
            {
              kind: "skillChance",
              skillId: "skill:wytrzymalosc",
              amount: 5,
              when: { situation: "fightStart5" },
            },
            {
              kind: "skillChance",
              skillId: "skill:koncentracja",
              amount: 5,
              when: { situation: "fightStart5" },
            },
            {
              kind: "derivedStat",
              stat: "blockChance",
              amount: 5,
              when: { situation: "fightStart5" },
            },
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 3,
              when: { situation: "fightStart5" },
            },
          ],
          page: 128,
          text: "w pierwszych 5 turach walki zyskujesz +5 bonusu do szansy na sukces wszystkich akcji i +3 do szansy na trafienie krytyczne. [1 raz na godzinę]",
          classPathId: "classPath:druid:dinomanta",
          level: 14,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:dinomanta:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 128,
        text: "",
        classPathId: "classPath:druid:dinomanta",
        level: 22,
      },
      options: [
        {
          id: "pathOption:druid:dinomanta:22:forma_diablozaura",
          kind: "pathOption",
          name: "Forma Diabłozaura",
          grants: [
            {
              kind: "armor",
              amount: 4,
              when: {
                active: "pathOption:druid:dinomanta:22:forma_diablozaura",
              },
            },
            {
              kind: "resourceMax",
              resource: "health",
              amount: 30,
              when: {
                active: "pathOption:druid:dinomanta:22:forma_diablozaura",
              },
            },
            {
              kind: "movement",
              movement: -1,
              charge: -2,
              run: -2,
              when: {
                active: "pathOption:druid:dinomanta:22:forma_diablozaura",
              },
            },
            {
              kind: "skillChance",
              skillId: "skill:unik",
              amount: -15,
              when: {
                active: "pathOption:druid:dinomanta:22:forma_diablozaura",
              },
            },
            {
              kind: "skillChance",
              skillId: "skill:parada",
              amount: -15,
              when: {
                active: "pathOption:druid:dinomanta:22:forma_diablozaura",
              },
            },
          ],
          page: 128,
          text: "przemieniasz się w potężnego Diabłozaura. Zajmujesz 3x3 pola, masz karę -15 do sukcesu wszystkich akcji reakcji (nie licząc potencjalnego „bloku”). Będąc w tej formie możesz używać tylko zdolności typu „Dzikość”.",
          classPathId: "classPath:druid:dinomanta",
          level: 22,
          fields: {
            Typ: "transformacja",
            "Czas rzucania": "1 tura",
            Koszt: "3 Kondycji + 1 Energii na początku każdej tury",
            Szansa: "pewne",
            Obrażenia: "1d12+1d4+1/15 STR+1/10 STA [fizyczne]",
            "Zasięg ruchów": "-1/-2/-2",
            Życie: "forma bazowa + 30",
            "Dodatkowy pancerz": "+4",
          },
          mechanics: {
            castTime: {
              turns: 1,
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
