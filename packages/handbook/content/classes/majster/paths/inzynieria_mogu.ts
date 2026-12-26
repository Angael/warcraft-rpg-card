import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:majster:inzynieria_mogu",
    kind: "classPath",
    name: "Inżynieria Mogu",
    page: 180,
    images: [
      {
        src: "/wiki/images/classPath/majster_inzynieria_mogu.avif",
        page: 180,
        width: 540,
        height: 368,
      },
      {
        src: "/wiki/images/classPath/majster_inzynieria_mogu_02.avif",
        page: 180,
        width: 593,
        height: 666,
      },
      {
        src: "/wiki/images/classPath/majster_inzynieria_mogu_03.avif",
        page: 180,
        width: 542,
        height: 613,
      },
    ],
    text: "",
    classId: "class:majster",
  },
  levels: [
    {
      level: {
        id: "pathLevel:majster:inzynieria_mogu:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 180,
        text: "",
        classPathId: "classPath:majster:inzynieria_mogu",
        level: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_mogu:1:zyciodajna_anima",
          kind: "pathOption",
          name: "Życiodajna Anima",
          page: 180,
          text: "zyskujesz dostęp do zdolności z mistycznej Księgi Krwi. Tracisz jednak dostęp do zdolności z księgi Rozbiórki.",
          classPathId: "classPath:majster:inzynieria_mogu",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_krwi",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:rozbiorka",
            },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_mogu:1:tytaniczna_inspiracja",
          kind: "pathOption",
          name: "Tytaniczna Inspiracja",
          page: 180,
          text: "otrzymujesz “Mistycyzm (1)”. “Recykling Golemów” zapewnia 1/20 INT Złomu.",
          classPathId: "classPath:majster:inzynieria_mogu",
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
          id: "pathOption:majster:inzynieria_mogu:1:opt_3",
          kind: "pathOption",
          name: "+4 SPT",
          page: 180,
          text: "+4 SPT",
          classPathId: "classPath:majster:inzynieria_mogu",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_mogu:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 180,
        text: "",
        classPathId: "classPath:majster:inzynieria_mogu",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_mogu:4:plyny_zasilajace",
          kind: "pathOption",
          name: "Płyny zasilające",
          page: 180,
          text: "twoje Konstrukty mogą być leczone jak istota organiczna i zyskują +1/10 SPT Życia.",
          classPathId: "classPath:majster:inzynieria_mogu",
          level: 4,
        },
        {
          id: "pathOption:majster:inzynieria_mogu:4:stabilizacja_zycia",
          kind: "pathOption",
          name: "Stabilizacja życia",
          page: 180,
          text: "możesz przywrócić celowi 1d4+1 Życia, oczyścić z niej 1 negatywny efekt [magiczny lub niemagiczny] oraz resetujesz jego karę do „Defibrylacji”.",
          classPathId: "classPath:majster:inzynieria_mogu",
          level: 4,
          fields: {
            Typ: "natychmiastowe",
            "Czas rzucania": "0,5 tury",
            Koszt: "4 Energii",
            Zasięg: "3 j.",
            Szansa: "UM+10",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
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
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_mogu:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 180,
        text: "",
        classPathId: "classPath:majster:inzynieria_mogu",
        level: 8,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_mogu:8:nauki_lei_shena",
          kind: "pathOption",
          name: "Nauki Lei Shena",
          page: 180,
          text: "zyskujesz dostęp do 1-wszego i 2-giego kręgu Księgi Wiatru Szamana. Otrzymujesz zdolność „Pocisk Błyskawic” z tej księgi. Zwiększa zasięg zdolności „Defibrylacja” o 5 j.",
          classPathId: "classPath:majster:inzynieria_mogu",
          level: 8,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:powietrze:pocisk_blyskawic",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:powietrze",
              maxCircle: 2,
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:wsparcie:defibrylacja",
              ops: [
                {
                  op: "addRange",
                  amount: 5,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_mogu:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 180,
        text: "",
        classPathId: "classPath:majster:inzynieria_mogu",
        level: 13,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_mogu:13:formowanie_ciala",
          kind: "pathOption",
          name: "Formowanie Ciała",
          page: 180,
          text: "zyskujesz możliwość formowania ciał istot organicznych w niezmiernie bolesnym rytuale, według tabeli.",
          classPathId: "classPath:majster:inzynieria_mogu",
          level: 13,
          refs: ["table:tabela_formowania_ciala"],
        },
        {
          id: "pathOption:majster:inzynieria_mogu:13:kula_krwi",
          kind: "pathOption",
          name: "Kula Krwi",
          page: 180,
          text: "masz możliwość przeprowadzenia rytuału, który wyssie z istoty krew i zmagazynuje ją w postaci kuli, lewitującej w odległości do 2 j. od postaci i podążającej za jej wolą. Cel musi mieć rozmiar średni lub duży i być żywy [nie Nieumarły, Konstrukt, Demon lub byt Pustki]. Przeprowadzenie rytuału zajmuje 10 minut i ma pewny sukces.\n\nKula znika, kiedy stracisz przytomność, uśniesz lub po upływie 24 godzin. Kula ma 7+poziom postaci punktów Życia. Istota objęta rytuałem otrzymuje obrażenia [[prawdziwe|keyword:prawdziwe]] o wartości Życia Kuli. Możesz kontrolować jedynie 1 kulę na raz. Kula nie może zostać uleczona.\n\nPodczas rzucania zdolności kosztującej Życie, możesz zdecydować, by zamiast Ciebie to Kula poniosła koszt Życia. Kula znika po wyczerpaniu zapasów zmagazynowanej krwi.",
          classPathId: "classPath:majster:inzynieria_mogu",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_mogu:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 180,
        text: "",
        classPathId: "classPath:majster:inzynieria_mogu",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_mogu:17:poswiecenie_dla_nauki",
          kind: "pathOption",
          name: "Poświęcenie dla nauki",
          page: 180,
          text: "generujesz 1d4 Złomu i Energii. Można użyć 1/20 SPT razy na dzień.",
          fields: {
            Typ: "natychmiastowe",
            "Czas rzucania": "darmowe",
            Koszt: "6 Życia",
            Szansa: "UM+15",
            Odnowienie: "1/20 SPT razy na dzień",
          },
          classPathId: "classPath:majster:inzynieria_mogu",
          level: 17,
          mechanics: {
            cost: [
              {
                resource: "health",
                amount: 6,
              },
            ],
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:majster:inzynieria_mogu:17:nieograniczone_uzycie_animy",
          kind: "pathOption",
          name: "Nieograniczone użycie Animy",
          page: 180,
          text: "znosi ograniczenia wykupywania zdolności z księgi Wsparcia Majstra, wynikające z wykupienia innej zdolności. Otrzymujesz 2 PU do wydania w obrębie tej księgi.",
          classPathId: "classPath:majster:inzynieria_mogu",
          level: 17,
          grants: [
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:wsparcie"],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_mogu:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 180,
        text: "",
        classPathId: "classPath:majster:inzynieria_mogu",
        level: 21,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_mogu:21:golem_animy",
          kind: "pathOption",
          name: "Golem Animy",
          page: 180,
          text: "możesz stworzyć Krwawego Golema. Zajmuje to 6 godzin i wymaga surowców o koszcie 10 złotych monet, 1 Kryształu Magicznego, 5 Maksymalnego Życia i 10 litrów krwi.\n\nDo zasilenia golema możesz użyć Kuli Krwi – wówczas Kula znajdować się będzie w golemie i zwiększy jego Życie. Możesz jednocześnie kontrolować 1 Krwawego Golema. Przy jego dezaktywacji, twoje Maksymalne Życie wraca do normy.",
          summons: [
            { text: "Krwawego Golema", creatures: ["creature:krwawy_golem"] },
          ],
          classPathId: "classPath:majster:inzynieria_mogu",
          level: 21,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
