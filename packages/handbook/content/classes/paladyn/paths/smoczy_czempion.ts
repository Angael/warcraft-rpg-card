import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:paladyn:smoczy_czempion",
    kind: "classPath",
    name: "Smoczy Czempion",
    page: 77,
    images: [
      {
        src: "/wiki/images/classPath/paladyn_smoczy_czempion.avif",
        page: 77,
        width: 587,
        height: 436,
      },
      {
        src: "/wiki/images/classPath/paladyn_smoczy_czempion_02.avif",
        page: 77,
        width: 1002,
        height: 392,
      },
    ],
    text: "",
    classId: "class:paladyn",
  },
  levels: [
    {
      level: {
        id: "pathLevel:paladyn:smoczy_czempion:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 77,
        text: "",
        classPathId: "classPath:paladyn:smoczy_czempion",
        level: 1,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:smoczy_czempion:1:stado",
          kind: "pathOption",
          name: "„Stado”",
          page: 77,
          text: "wybierz Smocze Stado z tabeli, któremu służysz. Otrzymujesz 1 Smocze Błogosławieństwo postaci wybranego Stada teraz, jak również na poziomach 7-mym, 14-tym, i 21-wszym.",
          classPathId: "classPath:paladyn:smoczy_czempion",
          level: 1,
        },
        {
          id: "pathOption:paladyn:smoczy_czempion:1:uderzenie_aspektu",
          kind: "pathOption",
          name: "„Uderzenie Aspektu”",
          page: 77,
          text: "atak wzmocniony „Ciosem Krzyżowca” (jeśli zadał obrażenia) otrzymuje specjalne wzmocnienie zależne od wybranego przez Ciebie Smoczego Stada (z tabeli).",
          classPathId: "classPath:paladyn:smoczy_czempion",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:smoczy_czempion:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 77,
        text: "",
        classPathId: "classPath:paladyn:smoczy_czempion",
        level: 4,
      },
      options: [
        {
          id: "pathOption:paladyn:smoczy_czempion:4:dziedzictwo_porzadku",
          kind: "pathOption",
          name: "Dziedzictwo Porządku",
          grants: [
            { kind: "skillChance", skillId: "skill:koncentracja", amount: 5 },
            { kind: "derivedStat", stat: "courage", amount: 5 },
            { kind: "derivedStat", stat: "magicSkills", amount: 5 },
          ],
          page: 77,
          text: "zwiększa „Koncentrację”, [[Odwagę|keyword:odwaga]] i Umiejętności Magiczne postaci o 5.",
          classPathId: "classPath:paladyn:smoczy_czempion",
          level: 4,
        },
        {
          id: "pathOption:paladyn:smoczy_czempion:4:opt_2",
          kind: "pathOption",
          name: "+2 Energii",
          page: 77,
          text: "+2 [[Energii|keyword:energia]]",
          classPathId: "classPath:paladyn:smoczy_czempion",
          level: 4,
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:smoczy_czempion:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 77,
        text: "",
        classPathId: "classPath:paladyn:smoczy_czempion",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:smoczy_czempion:7:opiekun_leza",
          kind: "pathOption",
          name: "Opiekun leża",
          page: 77,
          text: "po użyciu z sukcesem akcji typu Zdolność, postać może dopłacić 2 punkty [[Kondycji|keyword:kondycja]], by uzyskać w tej turze dodatkowe 0,5 tury do zużycia na akcję typu Atak. „Cios Krzyżowca” liczyć się może jako akcja typu Inne.",
          classPathId: "classPath:paladyn:smoczy_czempion",
          level: 7,
        },
        {
          id: "pathOption:paladyn:smoczy_czempion:7:luskowana_egida",
          kind: "pathOption",
          name: "Łuskowana Egida",
          page: 77,
          text: "sukces „Parady”, „bloku” lub „Wytrzymałości” zwiększa do końca najbliższej tury postaci jej [[Pancerz|keyword:pancerz]] o 1 – kolejne aktywacje efektu w czasie tury nie zapewniają dodatkowego Pancerza, a zamiast tego zwiększają [[Odporność na Magię|keyword:odpornosc_na_magie]] o 1 na ten sam okres czasu.",
          classPathId: "classPath:paladyn:smoczy_czempion",
          level: 7,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:smoczy_czempion:10",
        kind: "pathLevel",
        name: "Poziom 10",
        page: 77,
        text: "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego]:",
        classPathId: "classPath:paladyn:smoczy_czempion",
        level: 10,
      },
      options: [
        {
          id: "pathOption:paladyn:smoczy_czempion:10:straznicy_zycia_cel_zycia_swiatlo",
          kind: "pathOption",
          name: "Strażnicy Życia [„Cel Życia: Światło”]",
          page: 77,
          text: "zdolności „Święte Światło”, „Obdarowanie Wiarą” i „Oczyszczenie” mogą generować efekty „Uderzenia Aspektu”, jeśli celem jest sojusznik (a nie sam Paladyn). Efekty, które wymagają trafienia krytycznego, aktywują się przy rzuceniu tych zdolności w zakresie krytycznym.",
          classPathId: "classPath:paladyn:smoczy_czempion",
          level: 10,
        },
        {
          id: "pathOption:paladyn:smoczy_czempion:10:obroncy_azeroth_cel_zycia_ochrona",
          kind: "pathOption",
          name: "Obrońcy Azeroth [„Cel Życia: Ochrona”]",
          page: 77,
          text: "efekty „Uderzenia Aspektu” są wywoływane przez aktywację uzdrowienia „Wiernego Obrońcy”. Efekty, które wymagają trafienia krytycznego, aktywują się przy wyrzuceniu na kości wartości uzdrowienia zdolności wartości 2/3 lub większej.",
          classPathId: "classPath:paladyn:smoczy_czempion",
          level: 10,
        },
        {
          id: "pathOption:paladyn:smoczy_czempion:10:miecz_smoczych_rodow_cel_zycia_pomsta",
          kind: "pathOption",
          name: "Miecz Smoczych Rodów [„Cel Życia: Pomsta”]",
          page: 77,
          text: "naliczanie bonusu do szansy na [[trafienie krytyczne|keyword:trafienie_krytyczne]] z „Mocy Pomsty” zwiększa się do 2% za każde trafienie. Dodatkowo zwiększa limit tego efektu do maksymalnie 8%.",
          classPathId: "classPath:paladyn:smoczy_czempion",
          level: 10,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:smoczy_czempion:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 77,
        text: "",
        classPathId: "classPath:paladyn:smoczy_czempion",
        level: 14,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:smoczy_czempion:14:swiadectwa_zeszlych_wojen",
          kind: "pathOption",
          name: "Świadectwa zeszłych wojen",
          grants: [
            {
              kind: "derivedStat",
              stat: "meleeHit",
              amount: 5,
              when: { situation: "againstElements" },
            },
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 3,
              when: { situation: "againstElements" },
            },
          ],
          page: 77,
          text: "zwiększa szansę na sukces [[ataku podstawowego|keyword:atak_podstawowy]] 5, jak również [[trafienia krytyczne|keyword:trafienie_krytyczne]] o 3% w walce przeciwko Żywiołakom, Smokom i Demonom.",
          classPathId: "classPath:paladyn:smoczy_czempion",
          level: 14,
        },
        {
          id: "pathOption:paladyn:smoczy_czempion:14:pomniejsze_zioniecie",
          kind: "pathOption",
          name: "Pomniejsze Zionięcie",
          page: 77,
          text: "wywołujesz podmuch mocy swojego Stada, który zadaje obrażenia wszystkim istotom na obszarze. Obrażenia zdolności zwiększają się o 1d4 na poziomie 21-wszym.",
          classPathId: "classPath:paladyn:smoczy_czempion",
          level: 14,
          fields: {
            Typ: "pocisk, stożek",
            "Czas rzucania": "0,5 tury",
            Koszt: "3 Energii",
            Obrażenia: "2d4+1/15 SPT",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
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
      level: {
        id: "pathLevel:paladyn:smoczy_czempion:19",
        kind: "pathLevel",
        name: "Poziom 19",
        page: 77,
        text: "",
        classPathId: "classPath:paladyn:smoczy_czempion",
        level: 19,
      },
      options: [
        {
          id: "pathOption:paladyn:smoczy_czempion:19:smocze_oltarze",
          kind: "pathOption",
          name: "Smocze Ołtarze",
          page: 77,
          text: "odnajdź i złóż swoją przysięgę przed Aspektem lub innym odpowiednio potężnym smokiem (ocenia Mistrz Gry), by zwiększyć maksymalną [[Energię|keyword:energia]] i [[Kondycję|keyword:kondycja]] o 3, jak również uzyskać jeden z dwóch poniższych bonusów:\n- Zasłużony Sługa – twoja bliskość do smoczego rodzaju upodobania do niego twoje ciało. Otrzymujesz bonusy rasowe oraz upodabniasz się do jednej wybranej rasy Smoczych Służebników. Jeżeli już nim byłeś, otrzymujesz 3 PU oraz zwiększasz 2 wybrane cechy o 3.\n- Czempion Porozumienia – spływa na Ciebie część mocy wszystkich Aspektów. Zyskujesz 1 Smocze Błogosławieństwo postaci z każdego ze Smoczych Stad. Kiedy ma aktywować się efekt „Uderzenia Aspektu”, możesz wybrać by aktywować efekt innego Stada niż twoje główne (można aktywować efekt każdego z dodatkowych stad maksymalnie po 1 raz dziennie).",
          classPathId: "classPath:paladyn:smoczy_czempion",
          level: 19,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
