import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:walka",
    kind: "abilitySchool",
    name: "Walka",
    page: 288,
    parentId: "class:lotr",
    text: "",
    classId: "class:lotr",
  },
  abilities: [
    {
      id: "ability:walka:szybki_atak",
      kind: "ability",
      name: "Szybki Atak",
      page: 288,
      text: "Jeśli używasz jednej broni jednoręcznej do walki wręcz, po wyprowadzeniu z sukcesem 2 ataków podst., które trafiły w cel (wykonano rzuty na obrażenia), możesz wyprowadzić dodatkowo 1 darmowy atak podstawowy. Darmowy atak z tej zdolności, sam nie liczy się na poczet tej zdolności.\n\nMożesz używać Zręczności jako modyfikatora obrażeń ataków podstawowych broni jednoręcznej [1/20 AGY zamiast 1/20 STR]. Dodatkowo, jeśli używasz jednej broni do walki wręcz, a twoja druga dłoń pozostaje pusta, obrażenia bazowe broni rosną do 1d8 [zamiast 1d6], a modyfikator obrażeń rośnie do +1/15 AGY.",
      circle: 1,
      activation: "pasywna",
      requirements: ["nie można wykupić, jeśli wykupiono „Cios i Strzał”"],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: ["ability:walka:cios_i_strzal"],
          },
        ],
      ],
    },
    {
      id: "ability:walka:cios_i_strzal",
      kind: "ability",
      name: "Cios i Strzał",
      page: 288,
      text: "Jeśli używasz jednej broni jednoręcznej do walki wręcz, trafienie nią wroga (wykonano rzut na obrażenia) zwiększa szansę sukces kolejnego strzału podstawowego (w tej lub w następnej turze) wykonanego bronią zasięgową jednoręczną o +10, a jego obrażenia o +1.\n\nJeśli używasz jednej broni jednoręcznej do walki zasięgowej, trafienie nią wroga (wykonano rzut na obrażenia) zwiększa szansę na trafienie krytyczne twojego kolejnego ataku podstawowego (w tej lub w następnej turze) wykonanego bronią jednoręczną do walki wręcz o +10%.",
      circle: 1,
      activation: "pasywna",
      requirements: ["nie można wykupić, jeśli wykupiono „Szybki Atak”"],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: ["ability:walka:szybki_atak"],
          },
        ],
      ],
    },
    {
      id: "ability:walka:nieczyste_zagrywki",
      kind: "ability",
      name: "Nieczyste zagrywki",
      page: 288,
      text: "Umożliwia wykonanie w jednej turze więcej niż jednej akcji danego typu. Każda kolejna akcja tego samego typu ma swoją szansę na sukces zmniejszoną o 10 (kumulujące się). Nie dotyczy akcji darmowych.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:walka:sprint",
      kind: "ability",
      name: "Sprint",
      page: 288,
      text: "Kolejna akcja „Bieg” (w tej turze) wymaga jedynie 0,5 tury. Można użyć raz na turę.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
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
      id: "ability:walka:mistrz_zwarcia",
      kind: "ability",
      name: "Mistrz zwarcia",
      page: 288,
      text: "Znosi karę za strzał w zwarciu.",
      circle: 1,
      activation: "pasywna",
      requirements: ["umiejętność „Mistrzostwo Broni Strzeleckiej (3)”"],
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:mistrzostwo_broni_strzeleckiej",
            rank: 3,
          },
        ],
      ],
    },
    {
      id: "ability:walka:postawa_defensywna",
      kind: "ability",
      name: "Postawa defensywna",
      grants: [
        {
          kind: "skillChance",
          skillId: "skill:unik",
          amount: 5,
          when: { active: "ability:walka:postawa_defensywna" },
        },
        {
          kind: "skillChance",
          skillId: "skill:parada",
          amount: 5,
          when: { active: "ability:walka:postawa_defensywna" },
        },
        {
          kind: "skillChance",
          skillId: "skill:wytrzymalosc",
          amount: 5,
          when: { active: "ability:walka:postawa_defensywna" },
        },
        {
          kind: "skillChance",
          skillId: "skill:koncentracja",
          amount: 5,
          when: { active: "ability:walka:postawa_defensywna" },
        },
        {
          kind: "derivedStat",
          stat: "reactions",
          amount: 1,
          when: { active: "ability:walka:postawa_defensywna" },
        },
      ],
      page: 288,
      text: "Zwiększa szansę na sukces umiejętności [[reakcji|keyword:reakcja_2]] o 5 na jedną turę. Daje na ten okres dodatkową akcję reakcji. Można użyć raz na turę.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii",
        Szansa: "WS + MBB + 10",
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
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:walka:miedzy_oczy",
      kind: "ability",
      name: "Między oczy",
      page: 288,
      text: "Wykonujesz dokładny strzał ze swojej broni zasięgowej, zadając dotkliwe obrażenia. Może zadawać obrażenia krytyczne, a ich szansa na zadanie obrażeń krytycznych rośnie o 7. Zasięg równy zasięgowy broni zasięgowej Łotra. Można użyć raz na turę. Dla innych zdolności i efektów liczy się jako strzał podstawowy.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "strzał",
        Obrażenia:
          "1d6+1/10 PER [broń jednoręczna] | 1d8+1/8 PER [broń dwuręczna] [fizyczne]",
        Koszt: "2 Energii [broń jednoręczna] | 4 Energii [broń dwuręczna]",
        "Czas rzucania": "0,5 tury",
        Szansa: "BS + MBS",
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:walka:lamacz_mieczy",
      kind: "ability",
      name: "Łamacz Mieczy",
      page: 288,
      text: "Zwiększa szansę na sukces akcji „Rozbrojenie” o 10. Od teraz zajmuje 0,5 tury zamiast całej tury.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:walka:wieksza_parada",
      kind: "ability",
      name: "Większa Parada",
      page: 288,
      text: "Sukces akcji Parada zwiększa obrażenia od kolejnego ataku podstawowego o +2.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:walka:pchniecie",
      kind: "ability",
      name: "Pchnięcie",
      page: 289,
      text: "Twój kolejny atak podstawowy przebije cel, mogąc zadać obrażenia przeciwnikowi znajdującemu się za nim. Atak zada dodatkowe obrażenia. Można użyć raz na turę.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku, przeszycie (1)",
        "Obrażenia dodatkowe": "1+1/20 AGY",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii [broń jednoręczna] | 3 Energii [broń dwuręczna]",
        Szansa: "pewna",
      },
      mechanics: {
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
      id: "ability:walka:kontratak",
      kind: "ability",
      name: "Kontratak",
      page: 289,
      text: "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych [[reakcji|keyword:reakcja_2]], oraz nie może zadać on obrażeń krytycznych.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:walka:smierc_z_wysoka",
      kind: "ability",
      name: "Śmierć z wysoka",
      page: 289,
      text: 'Wykonujesz zwinny manewr zadając [[natychmiastowe|keyword:natychmiastowe]] obrażenia w [[rozbłysku|keyword:rozblysk]], następnie wyskakujesz i rzucasz się na cel w zasięgu, wykonując w niego atak podstawowy, z szansą na trafienie krytyczne zwiększoną o 10.\n\nKażdy cel trafiony przez rozbłysk liczy się jako 1 atak na poczet zdolności pasywnych "Skrytobójca" i "Szybki Atak". Wyskok nie generuje Ataków Okazji.',
      circle: 3,
      activation: "aktywna",
      requirements: ["zdolność „Zabójcza Kombinacja”"],
      puCost: 0,
      fields: {
        Typ: "uderzenie, [[translokacja|keyword:translokacja]], [[rozbłysk|keyword:rozblysk]], [[natychmiastowe|keyword:natychmiastowe]]",
        "Obrażenia (rozbłysk)": "1d6+1/20 AGY [fizyczne]",
        "Obrażenia (doskok)": "obrażenia broni [fizyczne]",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 ładunki Zabójczej Kombinacji, 2 Kondycji",
        Zasięg: "2+1/10 AGY",
        Szansa:
          "WS+MBB+10 ([[rozbłysk|keyword:rozblysk]]), szansa na atak podstawowy (doskok)",
      },
      mechanics: {
        cost: [
          {
            resource: "comboPoints",
            amount: 4,
          },
          {
            resource: "stamina",
            amount: 2,
          },
        ],
        range: {
          base: 2,
          scale: {
            characteristic: "AGY",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:mistrzostwo_cieni:zabojcza_kombinacja"],
          },
        ],
      ],
    },
    {
      id: "ability:walka:zabojczy_wir",
      kind: "ability",
      name: "Zabójczy Wir",
      page: 289,
      text: "Wykonujesz obrót, wykonując wściekłe, szybkie ataki wszystkimi brońmi jakie trzymasz w rękach. Każdą bronią jaką trzymasz, możesz wykonać 4+1/10 PER ataków lub strzałów podstawowych w cele w zasięgu danej broni. Każda broń nie może wyprowadzić więcej niż 1 atak/strzał w 1 cel.",
      circle: 3,
      activation: "aktywna",
      requirements: ["zdolność „Zabójcza Kombinacja”"],
      puCost: 0,
      fields: {
        Typ: "uderzenie, strzał",
        Obrażenia: "równe obrażeniom używanych broni",
        "Czas rzucania": "1 tura",
        Koszt: "4 ładunki Zabójczej Kombinacji",
        Zasięg:
          "[[rozbłysk|keyword:rozblysk]] (broń do walki wręcz), zasięg broni (broń do walki zasięgowej)",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "comboPoints",
            amount: 4,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:mistrzostwo_cieni:zabojcza_kombinacja"],
          },
        ],
      ],
    },
    {
      id: "ability:walka:smialy_atak",
      kind: "ability",
      name: "Śmiały atak",
      grants: [
        {
          kind: "derivedStat",
          stat: "meleeHit",
          amount: 5,
          when: { active: "ability:walka:smialy_atak" },
        },
        {
          kind: "derivedStat",
          stat: "shotHit",
          amount: 5,
          when: { active: "ability:walka:smialy_atak" },
        },
        {
          kind: "derivedStat",
          stat: "throwHit",
          amount: 5,
          when: { active: "ability:walka:smialy_atak" },
        },
        {
          kind: "derivedStat",
          stat: "meleeDamage",
          amount: 1,
          when: { active: "ability:walka:smialy_atak" },
        },
        {
          kind: "derivedStat",
          stat: "shotDamage",
          amount: 1,
          when: { active: "ability:walka:smialy_atak" },
        },
        {
          kind: "derivedStat",
          stat: "courage",
          amount: 10,
          when: { active: "ability:walka:smialy_atak" },
        },
        {
          kind: "skillChance",
          skillId: "skill:unik",
          amount: -10,
          when: { active: "ability:walka:smialy_atak" },
        },
        {
          kind: "skillChance",
          skillId: "skill:parada",
          amount: -10,
          when: { active: "ability:walka:smialy_atak" },
        },
      ],
      page: 289,
      text: "Pasywna: Twoje trafienie krytyczne we wroga (wykonany był rzut na obrażenia) powoduje, że możesz wykonać w niego w tej turze darmowy atak podstawowy. Nie może aktywować się więcej niż 1 raz w przeciągu tury.\n\nAktywna: postać może podnieść skuteczność swoich ataków do początku kolejnej tury. Po aktywacji tej zdolności, szansa na sukces ataków i strzałów podstawowych rośnie o +5, a ich obrażenia o +1, Odwaga postaci rośnie o +10, ale szansa na sukces „Uniku” i „Parady spadają o -10.",
      circle: 3,
      activation: "pasywna/aktywna",
      puCost: 3,
      fields: {
        Typ: "Wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "1 Energii lub 1 Kondycji",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:walka:smiala_inicjacja",
      kind: "ability",
      name: "Śmiała Inicjacja",
      page: 289,
      text: "Kiedy wykonujesz we wroga akcję „Szarża”, możesz oddać w niego 1 darmowy strzał podstawowy przy użyciu swojej zasięgowej broni jednoręcznej.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:walka:rzut_kosci",
      kind: "ability",
      name: "Rzut kości",
      page: 289,
      text: "Na początku tury losujesz 1 losowy efekt, który utrzymuje się do początku następnej tury (rzut 1d4).\n1. Generuje 2 punkty Energii\n2. Podnosi szansę na trafienie krytyczne o 5%\n3. Otrzymujesz dodatkową akcję [[reakcji|keyword:reakcja_2]]\n4. Na koniec tury możesz wykonać dodatkową akcję Ruch (pojedyncza)",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:walka:taniec_miecza",
      kind: "ability",
      name: "Taniec Miecza",
      page: 290,
      text: "Przemieszczasz się 2 jednostki do przodu i wyprowadzasz atak we wszystkich pobliskich wrogów. Możesz w ten sposób ominąć 1 wroga (nie generując ataku okazji) i przeniknąć sprytnymi ruchami na pole za nim. Każdy zraniony cel liczy się jako 1 atak na poczet zdolności pasywnej „Szybki Atak”.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "[[translokacja|keyword:translokacja]], uderzenie",
        Obrażenia: "1d6+1/20 AGY [fizyczne]",
        Koszt: "5 Energii",
        "Czas rzucania": "1 tura",
        Szansa: "WS + MBB",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:walka:naplyw_adrenaliny",
      kind: "ability",
      name: "Napływ Adrenaliny",
      page: 290,
      text: "Na początku 3 kolejnych tur, zregenerujesz dodatkowo 2 punkt Energii. Można użyć tylko, jeśli znajdujesz się poniżej 50% maksymalnych punktów Życia. Można użyć raz na godzinę.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "brak",
        Szansa: "pewne",
      },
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
      id: "ability:walka:ekspercki_kontratak",
      kind: "ability",
      name: "Ekspercki Kontratak",
      page: 290,
      text: "Usuwa koszt Kondycji Kontrataku. Jeśli Kontratak wykonano przy pomocy broni jednoręcznej w zakresie trafienia krytycznego, zadaje on 150% obrażeń [zdolność „Krytyczne Podejście” nie wpływa na kontrataki].",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: [
        "umiejętność „Spostrzegawczość (2)”, zdolności „Krytyczne Podejście”, „Kontratak”",
      ],
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:spostrzegawczosc",
            rank: 2,
          },
          {
            kind: "owns",
            entryIds: [
              "ability:zabojstwo:krytyczne_podejscie",
              "ability:walka:kontratak",
            ],
          },
        ],
      ],
    },
  ],
};

export default data;
