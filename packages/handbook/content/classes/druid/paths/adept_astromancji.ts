import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:druid:adept_astromancji",
    kind: "classPath",
    name: "Adept Astromancji",
    page: 134,
    images: [
      {
        src: "/wiki/images/classPath/druid_adept_astromancji.avif",
        page: 134,
        width: 539,
        height: 534,
      },
      {
        src: "/wiki/images/classPath/druid_adept_astromancji_02.avif",
        page: 134,
        width: 606,
        height: 421,
      },
    ],
    text: "",
    classId: "class:druid",
  },
  levels: [
    {
      level: {
        id: "pathLevel:druid:adept_astromancji:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 134,
        text: "",
        classPathId: "classPath:druid:adept_astromancji",
        level: 1,
      },
      options: [
        {
          id: "pathOption:druid:adept_astromancji:1:moce_niebios",
          kind: "pathOption",
          name: "Moce niebios",
          page: 134,
          text: "zyskujesz dostęp do Księgi Mocy Tajemnych Maga. Otrzymujesz 2 PU do wydania na zdolności z tejże księgi. Każda wykupiona zdolność aktywna z Ksiąg Druida zapewnia postaci 1 INT [maksymalnie 10 INT].",
          classPathId: "classPath:druid:adept_astromancji",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_mocy_tajemnych",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:ksiega_mocy_tajemnych"],
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 0,
              per: {
                of: "boughtAbilities",
                every: 1,
                max: 10,
                abilities: {
                  schoolIds: [
                    "abilitySchool:rownowaga",
                    "abilitySchool:dzikosc",
                    "abilitySchool:odnowienie",
                  ],
                  activeOnly: true,
                },
              },
            },
          ],
        },
        {
          id: "pathOption:druid:adept_astromancji:1:materia_miedzygwiezdna",
          kind: "pathOption",
          name: "Materia międzygwiezdna",
          page: 134,
          text: "gdy podczas walki użyjesz zdolności aktywnej z Księgi Równowagi, Mocy Tajemnych Maga lub pod koniec tury będąc w formie zwierzęcej, otrzymujesz 1 ładunek Gwiezdnego Pyłu (GP). Możesz posiadać maksymalnie 5+1/5 poziomu GP na raz. GP znika po 10 minutach bez walki. Możesz je wykorzystać na następujące sposoby (akcja darmowa typu „Inne”, raz na turę):\n- Twoja kolejna zdolność lecząca przywróci dodatkowe 1d4+1 Życia – 2 GP\n- Kolejny „Księżycowy Ogień”, „Słoneczny Blask” lub atak podstawowy zada obrażenia [[prawdziwe|keyword:prawdziwe]] – 2 GP\n- Przywracasz sobie 1d4+1 Życia – 2 GP\n- Odzyskujesz [[Punkt Przeznaczenia|keyword:punkty_przeznaczenia]] – 4 GP.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 1,
        },
        {
          id: "pathOption:druid:adept_astromancji:1:astromancja",
          kind: "pathOption",
          name: "Astromancja",
          page: 134,
          text: "Otrzymujesz zdolność „Astrologia”, nawet jeśli nie spełniasz wymagań. Wykonując rzut na sukces „Astrologii” rzucasz 2 razy i wybierasz lepszy wynik.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 1,
          grants: [
            { kind: "ability", abilityId: "ability:rownowaga:astrologia" },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:adept_astromancji:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 134,
        text: "",
        classPathId: "classPath:druid:adept_astromancji",
        level: 3,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:adept_astromancji:3:swiatlo_poranka",
          kind: "pathOption",
          name: "Światło poranka",
          page: 134,
          text: "sojusznicy objęci „Filarem Słonecznym” otrzymują bonus +1 do wszystkich efektów leczących na okres 3 kolejnych tur. Koszt tej zdolności obniża się o 1.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 3,
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:rownowaga:filar_sloneczny",
              ops: [{ op: "addCost", resource: "energy", amount: -1 }],
            },
          ],
        },
        {
          id: "pathOption:druid:adept_astromancji:3:ulotna_materia",
          kind: "pathOption",
          name: "Ulotna materia",
          page: 134,
          text: "zadawanie obrażeń atakiem podstawowym w formie zwierzęcej zapewnia 1 GP.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 3,
        },
        {
          id: "pathOption:druid:adept_astromancji:3:duch_nieba",
          kind: "pathOption",
          name: "Duch nieba",
          grants: [
            {
              kind: "abilityChance",
              amount: 10,
              abilityId: "ability:rownowaga:ksiezycowy_ogien",
              when: { situation: "nightSky" },
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:rownowaga:ksiezycowy_ogien",
              ops: [{ op: "addValue", value: "damage", formula: "1" }],
              when: { situation: "nightSky" },
            },
            {
              kind: "abilityChance",
              amount: 10,
              abilityId: "ability:rownowaga:ksiezycowy_ogien",
              when: { situation: "roofed" },
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:rownowaga:ksiezycowy_ogien",
              ops: [{ op: "addValue", value: "damage", formula: "1" }],
              when: { situation: "roofed" },
            },
            {
              kind: "abilityChance",
              amount: 10,
              abilityId: "ability:rownowaga:sloneczny_blask",
              when: { situation: "daySky" },
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:rownowaga:sloneczny_blask",
              ops: [{ op: "addValue", value: "damage", formula: "1" }],
              when: { situation: "daySky" },
            },
            {
              kind: "abilityChance",
              amount: 10,
              abilityId: "ability:rownowaga:sloneczny_blask",
              when: { situation: "roofed" },
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:rownowaga:sloneczny_blask",
              ops: [{ op: "addValue", value: "damage", formula: "1" }],
              when: { situation: "roofed" },
            },
          ],
          page: 134,
          text: "„Księżycowy Ogień” i „Słoneczny Blask” tracą karę za użycie w zadaszonym miejscu, a bonusy za porę dnia podwajają się.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 3,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:adept_astromancji:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 134,
        text: "",
        classPathId: "classPath:druid:adept_astromancji",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:adept_astromancji:8:energia_astralna",
          kind: "pathOption",
          name: "Energia astralna",
          page: 134,
          text: "po użyciu zdolności z Księgi Mocy Tajemnych maga, czas odnowienia „Orzeźwienia” skraca się o 1 turę. Efekt może wystąpić raz na turę.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 8,
        },
        {
          id: "pathOption:druid:adept_astromancji:8:migoczacy_na_horyzoncie",
          kind: "pathOption",
          name: "Migoczący na horyzoncie",
          page: 134,
          text: "będąc w formie zwierzęcej możesz używać „Błysku”. Użycie „Błysku” daje Ochronę (5) do twojej kolejnej tury.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 8,
        },
        {
          id: "pathOption:druid:adept_astromancji:8:leczace_gwiazdy",
          kind: "pathOption",
          name: "Leczące gwiazdy",
          page: 134,
          text: "możesz wzmocnić „Spadające Gwiazdy” by dodatkowo leczyły sojuszników na obszarze za 50% wartości.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 8,
          fields: {
            Koszt: "2 GP",
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:adept_astromancji:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 134,
        text: "",
        classPathId: "classPath:druid:adept_astromancji",
        level: 12,
      },
      options: [
        {
          id: "pathOption:druid:adept_astromancji:12:gwiazda_polnocna",
          kind: "pathOption",
          name: "Gwiazda północna",
          page: 134,
          text: "zwiększa zasięg wszystkich zdolności z Księgi Równowagi druida oraz Mocy Tajemnych maga o 1/10 PER.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 12,
          grants: [
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:rownowaga",
              ops: [
                { op: "addRange", amount: 0, per: { of: "PER", every: 10 } },
              ],
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:ksiega_mocy_tajemnych",
              ops: [
                { op: "addRange", amount: 0, per: { of: "PER", every: 10 } },
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:adept_astromancji:15",
        kind: "pathLevel",
        name: "Poziom 15",
        page: 134,
        text: "",
        classPathId: "classPath:druid:adept_astromancji",
        level: 15,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:adept_astromancji:15:poszerzenie_firmamentu",
          kind: "pathOption",
          name: "Poszerzenie firmamentu",
          page: 134,
          text: "możesz zwiększyć obszar „Spadających Gwiazd” lub „Furii Nocy” do (8) i zwiększyć ich obrażenia o 1.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 15,
          fields: {
            Koszt: "2 GP",
          },
        },
        {
          id: "pathOption:druid:adept_astromancji:15:wyladowanie",
          kind: "pathOption",
          name: "Wyładowanie",
          page: 134,
          text: "możesz zużyć wszystkie posiadane GP, by za każdy z nich na obszarze [[rozbłysku|keyword:rozblysk]] zadać 1d4-1 obrażeń [Magia Tajemna] i przywrócić tyle samo Życia sojusznikom. Efekt liczy się jako zdolność natychmiastowa typu „Inne” i zajmuje 0,5 tury.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 15,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:adept_astromancji:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 134,
        text: "",
        classPathId: "classPath:druid:adept_astromancji",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:adept_astromancji:21:objecia_kosmosu",
          kind: "pathOption",
          name: "Objęcia Kosmosu",
          page: 134,
          text: "Zyskujesz dostęp do III kręgu Księgi Mocy Tajemnych oraz Księgi Kosmosu, jak również zyskujesz 5 PU do wykorzystania na ich zawartości. Zyskujesz zdolność „Wywyższenie Konstelara” z Księgi Kosmosu.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 21,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_kosmosu:wywyzszenie_konstelara",
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_mocy_tajemnych",
              circle: 3,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_kosmosu",
            },
            {
              kind: "abilityPoints",
              amount: 5,
              schoolIds: [
                "abilitySchool:ksiega_mocy_tajemnych",
                "abilitySchool:ksiega_kosmosu",
              ],
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_kosmosu",
              circle: 3,
            },
          ],
        },
        {
          id: "pathOption:druid:adept_astromancji:21:wybraniec_sklepienia_niebieskiego",
          kind: "pathOption",
          name: "Wybraniec Sklepienia Niebieskiego",
          page: 134,
          text: "święte moce Bliźniaczych Księżyców, Słońca i Gwiazd są zawsze przy Tobie. Na początku każdej tury walki, rzuć 1d4 aby określić które z nich będzie Cię wspierać:\n- Gwiazdy – „Księżycowy Ogień”, „Spadające Gwiazdy” i „Furia Nocy” generują w tej turze 3 GP. Obrażenia tych zdolności są zwiększone o 1d4.\n- Słońce – „Słoneczny Blask” oraz „Gniew” są w tej turze akcjami darmowymi, których można użyć raz na turę.\n- Niebieskie Dziecko – żądne przygody dziecko daje ci odporność na efekty kontroli tłumu do twojej następnej tury oraz pozwala użyć darmowej 1 akcji typu „Ruch” w tej turze.\n- Elune, Biała Pani – księżyc otacza Cię swoją opieką. Otrzymujesz [[osłonę|keyword:oslona]] o wartości 2d4. Jeśli już posiadałeś osłonę, dodajesz tę wartość do pierwotnej osłony.",
          classPathId: "classPath:druid:adept_astromancji",
          level: 21,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
