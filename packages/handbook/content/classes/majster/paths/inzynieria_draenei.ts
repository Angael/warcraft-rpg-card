import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:majster:inzynieria_draenei",
    kind: "classPath",
    name: "Inżynieria Draenei",
    page: 176,
    images: [
      {
        src: "/wiki/images/classPath/majster_inzynieria_draenei.avif",
        page: 176,
        width: 543,
        height: 580,
      },
      {
        src: "/wiki/images/classPath/majster_inzynieria_draenei_02.avif",
        page: 176,
        width: 546,
        height: 615,
      },
    ],
    text: "",
    classId: "class:majster",
  },
  levels: [
    {
      level: {
        id: "pathLevel:majster:inzynieria_draenei:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 176,
        text: "",
        classPathId: "classPath:majster:inzynieria_draenei",
        level: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_draenei:1:krystaliczna_technologia",
          kind: "pathOption",
          name: "Krystaliczna technologia",
          page: 176,
          text: "trzon technologii Draenei oparty jest na specjalnych kryształach – redukuje masę „Złomu” i „Lepszego Złomu” do 0,05 j. Wszystkie „Mechanizmy: Stacje” Majstra zyskują +1/8 SPT punktów Życia, jak również +2% szansy na sukces aktywację efektu za każdy poziom umiejętności „Mistycyzm”.",
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 1,
        },
        {
          id: "pathOption:majster:inzynieria_draenei:1:otrzymujesz_umiejetnosc_mistycyzm_1",
          kind: "pathOption",
          name: "Otrzymujesz umiejętność „Mistycyzm (1)”.",
          page: 176,
          text: "Otrzymujesz umiejętność „Mistycyzm (1)”.",
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:mistycyzm",
              rank: 1,
            },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_draenei:1:opt_3",
          kind: "pathOption",
          name: "+2 AGY, +2 SPT",
          page: 176,
          text: "+2 AGY, +2 SPT",
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "AGY",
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
        id: "pathLevel:majster:inzynieria_draenei:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 176,
        text: "",
        classPathId: "classPath:majster:inzynieria_draenei",
        level: 3,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_draenei:3:rzemioslo_argus",
          kind: "pathOption",
          name: "Rzemiosło Argus",
          page: 176,
          text: "postać zyskuje dostęp do Księgi Zaklinania. Postać otrzymuje zdolność „Odczarowanie”, jak również zyskuje 2 PU do wydania na zdolności z tej księgi. Ilekroć postać używa zdolności „Odczarowanie” może wykonać rzut na „Majsterkowanie” – jeśli zda, generuje dodatkowo +1 punkt Złomu.",
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 3,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_zaklinania:odczarowanie",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_zaklinania",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:ksiega_zaklinania"],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_draenei:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 176,
        text: "",
        classPathId: "classPath:majster:inzynieria_draenei",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_draenei:7:mechanizm_stacja_teleportacji",
          kind: "pathOption",
          name: "Mechanizm: Stacja Teleportacji",
          page: 176,
          text: "postać tworzy stację, która ma 20 punktów Życia, 4 pancerza i rozmiar „średni”. Po upływie czasu działania przestaje ona działać, jednak samo urządzenie pozostaje na polu bitwy. Jeśli w ciągu walki nie została zniszczona, Majster odzyskuje 1 Złom..\n\nEfekt stacji jest pasywny: każda postać na polu przyległym do stacji może poświęcić 0,5 tury, by przenieść się na wybrane wolne pole w zasięgu do 8+1/15 INT (Majstra) j..",
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 7,
          fields: {
            Typ: "przywołanie",
            "Czas rzucania": "0,5 tury",
            Zasięg: "3 j.",
            Koszt: "4 Energii, 1 Złom",
            Szansa: "Majsterkowanie + 15",
            "Czas działania": "5 tur",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
              {
                resource: "scrap",
                amount: 1,
              },
            ],
            range: {
              base: 3,
            },
            castTime: {
              turns: 0.5,
            },
          },
        },
        {
          id: "pathOption:majster:inzynieria_draenei:7:matryca_defensywna",
          kind: "pathOption",
          name: "Matryca Defensywna",
          page: 176,
          text: "Majster zyskuje +1 punkt Odporności na Magię. Majster i jego sojusznicy będący w zasięgu do 3 j. od „Mechanizów: Stacji” zyskują +1 punkt Odporności na Magię.",
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 7,
          grants: [{ kind: "derivedStat", stat: "resistance", amount: 1 }],
        },
        {
          id: "pathOption:majster:inzynieria_draenei:7:kunszt_exodaru",
          kind: "pathOption",
          name: "Kunszt Exodaru",
          page: 176,
          text: "szansa na „Majsterkowanie” postaci rośnie o +1/5 SPT. Bazowe obrażenia broni dzierżonej przez postać (o ile jest ona zaklęta efektem z Księgi Zaklinania) wzrastają o +1.",
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 7,
          grants: [
            { kind: "derivedStat", stat: "enchantedDamage", amount: 1 },
            {
              kind: "skillChance",
              skillId: "skill:majsterkowanie",
              amount: 0,
              per: { of: "SPT", every: 5 },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_draenei:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 176,
        text: "",
        classPathId: "classPath:majster:inzynieria_draenei",
        level: 12,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_draenei:12:generacja_krysztalow",
          kind: "pathOption",
          name: "Generacja kryształów",
          page: 176,
          text: "ilekroć postać używa zdolności „Odczarowanie” na „Artefakcie”, wytwarza dodatkowo 1 punkt Złomu, natomiast jeśli użyje go w celu zniszczenia „Reliktu” lub „Przedmiotu Legendarego”, wytwarza 1 punkt Lepszego Złomu.",
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 12,
        },
        {
          id: "pathOption:majster:inzynieria_draenei:12:madrosc_wygnanych",
          kind: "pathOption",
          name: "Mądrość Wygnanych",
          page: 176,
          text: "postać zyskuje dodatkową pulę PU równą 1/15 SPT, którą może przeznaczyć na projkety z Księgi Technologii. Postać może poświęcić 4 godziny i 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], by zmienić wybrane w ramach tej puli projekty.",
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 12,
        },
        {
          id: "pathOption:majster:inzynieria_draenei:12:pielgrzymka_przez_gwiazdy",
          kind: "pathOption",
          name: "Pielgrzymka przez Gwiazdy",
          page: 176,
          text: "Majster może poświęcić 1 minutę, by uszczelnić pancerz swój lub chętnego sojusznika, zapewniając mu własny zapas powietrza, który starcza na 1/10 INT godzin. Takie zabepieczenie chroni również przed większością ciśnień, pozwalając operować zarówno w ciemności kosmosu, jak i w głębinach oceanów.",
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_draenei:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 176,
        text: "",
        classPathId: "classPath:majster:inzynieria_draenei",
        level: 18,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_draenei:18:krystaliczna_siec",
          kind: "pathOption",
          name: "Krystaliczna Sieć",
          page: 176,
          text: "wartość obrażeń, leczenia oraz osłon, które wywołuje Majster są zwiększone o +1 za każdy „Mechanizm: Stację” w zasięgu do 10 j. [bonus nie może przekroczyć 1/10 SPT Majstra].",
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 18,
        },
        {
          id: "pathOption:majster:inzynieria_draenei:18:pieczec_karaboru",
          kind: "pathOption",
          name: "Pieczęć Karaboru",
          page: 176,
          text: "postać zapewnia sojusznikom (posiadającym choć 1 element pancerza zaklęty przez Majstra) w zasięgu 10 j. bonus +1/15 SPT do otrzymywanego leczenia i osłon, a także +1 do zadawanych obrażeń. Efekt trwa do początku kolejnej tury Majstra. Jest to akcja darmowa, pewna, której można użyć raz na minutę.",
          fields: {
            "Czas rzucania": "darmowe",
            Zasięg: "10 j.",
            Szansa: "pewne",
            Odnowienie: "raz na minutę",
          },
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 18,
          mechanics: {
            range: {
              base: 10,
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "minute",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_draenei:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 176,
        text: "",
        classPathId: "classPath:majster:inzynieria_draenei",
        level: 22,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_draenei:22:aktywacja_sieci_obronnej",
          kind: "pathOption",
          name: "Aktywacja Sieci Obronnej",
          page: 176,
          text: "postać przelewa zapasy energii we wszystkie swoje „Mechanizmy: Stacje” – w chwili użycia, a także na początku kolejnej tury z każdej ze Stacji zostanie wystrzelny w zajbliższego wroga (w zasięgu do 20 j.,) pocisk, który zada mu przy trafieniu 1d8+1/15 INT + 1/20 SPT obrażeń [[przebijających|keyword:przebijajace]] [Magia Tajemna].\n\nAktywacja efektu to pewna akcja darmowa, której użyć można raz na godzinę.",
          classPathId: "classPath:majster:inzynieria_draenei",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
