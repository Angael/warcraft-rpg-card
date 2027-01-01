import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:demonologia",
    kind: "abilitySchool",
    name: "Demonologia",
    page: 362,
    parentId: "class:czarnoksieznik",
    text: "",
    classId: "class:czarnoksieznik",
  },
  abilities: [
    {
      id: "ability:demonologia:demoniczny_pocisk",
      kind: "ability",
      name: "Demoniczny Pocisk",
      page: 362,
      text: "[[Pocisk|keyword:pocisk]] Demonicznej Energii, który zadaje dodatkowo 1d4 punkty obrażeń, za każde 2 demony, przez Ciebie kontrolowane.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d4+1/20 INT [Fel]",
        Koszt: "3 Energii",
        "Czas rzucania": "1 tura",
        Zasięg: "8+1/20 PER",
        Szansa: "UM + 15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:demonologia:przywolanie_impow",
      kind: "ability",
      name: "Przywołanie Impów",
      page: 362,
      text: "Otwierasz [[portal|keyword:portal]] do Wirującej Pustki i przywołujesz 1d4 Impów. Impy utrzymują się przez 2 tury. Po rzuceniu szansy na sukces możesz dopłacić 2 Energii i zużyć dodatkowe 0,5 tury, by przywołać o 2 Impów więcej.",
      summons: [
        {
          text: "1d4 Impów",
          creatures: ["creature:zalosny_imp"],
          count: "1d4",
        },
      ],
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        Koszt: "2 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "4+1/20 INT",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 4,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:demonologia:oko_kilrogga",
      kind: "ability",
      name: "Oko Kilrogga",
      page: 362,
      text: "Przywołujesz Oko Kilrogga, które jest twoim zwiadowcą. Jego wzrok jest twoim wzrokiem. Możesz kontrolować na raz maksymalnie 1 Oko. Kontrola Oka to akcja darmowa. Odwołanie Oka przed czasem zajmuje 0,5 tury (akcja Inna).",
      summons: [{ text: "Oko Kilrogga", creatures: ["creature:oko_kilrogga"] }],
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        Koszt: "2 Energii + 1 Energii na początku każdej tury",
        "Czas przywołania": "10 minut (60 tur)",
        "Czas rzucania": "1 tura",
        Szansa: "UM + 10",
      },
      mechanics: {
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:demonologia:ponury_pakt",
      kind: "ability",
      name: "Ponury Pakt",
      page: 362,
      text: "Odsyłasz przyjaznego Demona z powrotem do Wirującej Pustki. Otrzymujesz [[osłonę|keyword:oslona]] o wartości aktualnego życia Demona. Osłona utrzymuje się przez okres 5 tur (licząc od kolejnej tury czarnoksiężnika, do końca ostatniej tury). Demon nie mógł wykonać akcji w tej turze.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[osłona|keyword:oslona]]",
        Koszt: "2 Energii",
        Zasięg: "6+1/20 INT",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM+15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:demonologia:demoniczne_przejscie",
      kind: "ability",
      name: "Demoniczne Przejście",
      page: 362,
      text: "Czarnoksiężnik otwiera [[portal|keyword:portal]] do pobliskiego punktu. Przez owe przejście może przejść każdy (działa w obie strony). Użycie portalu w celu przejścia przez niego zajmuje 0,5 tury.\n\nOsoba przechodząca przez portal musi wykonać rzut na [[Koncentrację|skill:koncentracja]]. Jeśli go nie zda, zostaje otumaniona od nadmiaru Energii Fel zaklęcia i cierpi na objawy podobne do choroby lokomocyjnej. Przez najbliższe 3 tury (począwszy od tej) jej szansa na sukces wszystkich akcji zostanie zmniejszona o 5.\n\n[[Portal|keyword:portal]] utrzymuje się do końca walki. Może być otwarte na raz maksymalnie jedno Demoniczne Przejście.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[portal|keyword:portal]]",
        "Czas rzucania": "darmowa",
        Koszt: "4 Energii",
        Szansa: "UM",
        "Zasięg pierwszego portalu": "5+1/20 INT",
        "Zasięg drugiego portalu": "12+1/10 INT",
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
      },
    },
    {
      id: "ability:demonologia:demoniczna_sila",
      kind: "ability",
      name: "Demoniczna Siła",
      page: 363,
      text: "Wzmacnia przywołane przez Ciebie demony, zwiększając ich szanse na sukces w tej turze o 10. Można użyć raz na turę.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]]",
        Koszt: "3 Energii",
        "Czas rzucania": "darmowa",
        Szansa: "UM",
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
      id: "ability:demonologia:imp_lozja",
      kind: "ability",
      name: "Imp-lozja",
      page: 363,
      text: "Ciskasz [[pocisk|keyword:pocisk]] magicznej energii, który zadaje [[prawdziwe|keyword:prawdziwe]] obrażenia.\n\nPrzywołuje Impy w liczbie równej zadanym obrażeniom [nie więcej niż 4 Impy]. Impy utrzymują się przez 2 tury. Impy pojawiają się przy celu trafienia.\n\nJeśli cel uniknie trafienia, następuje rzut na [[przywołanie|keyword:przywolanie]] samych Impów w odległości maksymalnego zasięgu zdolności.",
      summons: [
        {
          text: "Impy w liczbie równej zadanym obrażeniom",
          creatures: ["creature:zalosny_imp"],
        },
      ],
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[prawdziwe|keyword:prawdziwe]], [[przywołanie|keyword:przywolanie]]",
        Obrażenia: "1d4+1/20 INT [Fel]",
        Koszt: "4 Energii",
        "Czas rzucania": "1 tura",
        Zasięg: "6+1/20 INT",
        Szansa: "UM",
      },
      requirements: ["zdolność „Przywołanie Impów”"],
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:demonologia:przywolanie_impow"],
          },
        ],
      ],
    },
    {
      id: "ability:demonologia:przywolanie_pomniejszego_demona",
      kind: "ability",
      name: "Przywołanie Pomniejszego Demona",
      page: 363,
      text: "Przywołujesz Pomniejszego Demona, który będzie Ci towarzyszył, aż do odwołania lub do uśnięcia / utraty przytomności przez Czarnoksiężnika. Można kontrolować jednego Pomniejszego Demona na raz.\n\nDemon jest losowy, zależny od rzutu (1d6). Rzut w zakresie 01-15 przy próbie przywołania pozwala na wybór Demona. Możesz rzucać tę zdolność przez 1 minutę – po tym czasie możesz wybrać, jaki Demon się ukaże.\n\nPo zniknięciu Demona, Maksymalna Energia wraca do normy, jednak obecna Energia nie zmienia się.\n- 1. Szef Impów\n- 2. Sukkub\n- 3. Strażnik Gniewu\n- 4. Strażnik Spaczenia\n- 5. Ogar Spaczenia\n- 6. Wędrowiec Pustki",
      summons: [
        {
          text: "Pomniejszego Demona",
          creatures: [
            "creature:szef_impow",
            "creature:sukkub",
            "creature:straznik_gniewu",
            "creature:straznik_spaczenia",
            "creature:ogar_spaczenia",
            "creature:wedrowiec_pustki",
          ],
        },
      ],
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        "Czas rzucania": "1 tura / 1 minuta",
        "Czas przywołania":
          "do odwołania (1 tura [Akcja typu „Inne”]) lub do snu / utraty przytomności",
        Koszt: "zmniejsza maksymalną Energię na czas przywołania o 3",
        Zasięg: "3",
        Szansa: "UM + 15",
      },
      mechanics: {
        range: {
          base: 3,
        },
      },
    },
    {
      id: "ability:demonologia:ponury_rumak",
      kind: "ability",
      name: "Ponury Rumak",
      page: 363,
      text: "Przywołujesz Ponurego Rumaka, które może być twoim [[Wierzchowcem|keyword:wierzchowiec]]. Jego wzrok jest twoim wzrokiem. Demon nie pozwala innym istotom, by go ujeżdżały, chyba, że Czarnoksiężnik wydał mu inne polecenie. Po zniknięciu Demona, Maksymalna Energia wraca do normy, jednak obecna Energia nie zmienia się.",
      summons: [
        { text: "Ponurego Rumaka", creatures: ["creature:ponury_rumak"] },
      ],
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        Koszt: "zmniejsza maksymalną Energię na czas przywołania o 3",
        "Czas przywołania":
          "do odwołania (1 tura [Akcja typu „Inne”]) lub do snu / utraty przytomności",
        "Czas rzucania": "1 minuta",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          minutes: 1,
        },
      },
    },
    {
      id: "ability:demonologia:rytual_komunikacji_z_wirujaca_otchlania",
      kind: "ability",
      name: "Rytuał Komunikacji z Wirującą Otchłanią",
      page: 363,
      text: "Doświadczenie w Mocy Fel i kontaktach z Demonami umożliwia Ci komunikację z Wirującą Otchłanią. Po 30 minutowym przygotowaniu, możesz wysłać wiadomość głosową prosto do Wymiaru Wirującej Otchłani.\n\nMożesz próbować nadać ją do konkretnego Demona lub „w eter”. Demon, który usłyszy wiadomość może odpowiedzieć Ci, a nawet wdać się w konwersację.",
      activation: "aktywna",
      circle: 2,
      puCost: 0,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        Koszt:
          "2 Punkty Przygotowania, 15 Energii + brak regeneracji Energii w czasie komunikacji",
        "Czas rzucania": "30 minut",
        Szansa: "pewne",
      },
      requirements: ["umiejętność podstawowa Mistycyzm (3), poziom 10"],
      minLevel: 10,
      mechanics: {
        castTime: {
          minutes: 30,
        },
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:mistycyzm",
            rank: 3,
          },
          {
            kind: "level",
            min: 10,
          },
        ],
      ],
    },
    {
      id: "ability:demonologia:wybuchowa_imp_reza",
      kind: "ability",
      name: "Wybuchowa Imp-reza",
      page: 364,
      text: "Wysyłasz jednego z przywołanych przez siebie Impów, by wysadził się w cel, zadając mu obrażenia. Można użyć raz na turę. Powoduje zniknięcie użytego Impa w przypadku powodzenia zdolności. Imp nie mógł wykonać innej akcji w tej turze.",
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d8+1/10 INT [Fel]",
        Koszt: "3 Energii",
        "Czas rzucania": "darmowe",
        Zasięg: "3 j. od Impa",
        Szansa: "UM",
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
      id: "ability:demonologia:przyzwanie_poteznego_infernala",
      kind: "ability",
      name: "Przyzwanie Potężnego Infernala",
      page: 364,
      text: "Na wybrany punkt spada z Niebios Potężny Infernal, zadając obrażenia obszarowe i mając szansę na [[ogłuszenie|keyword:ogluszenie_x]]. Przywołuje Potężnego Infernala na okres 1d4+1/20 INT tur. Jest on pod twoją kontrolą. Można kontrolować jedynie jednego Potężnego Infernala na raz. Potem będzie ci towarzyszył, aż do powrotu do Wirującej Pustki.",
      summons: [
        {
          text: "Potężnego Infernala",
          creatures: ["creature:potezny_infernal"],
        },
      ],
      activation: "aktywna",
      circle: 3,
      puCost: 3,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]], [[pocisk|keyword:pocisk]], obszarowe (3), [[ogłuszenie|keyword:ogluszenie_x]] (10)",
        Obrażenia: "1d10+2+1/10 INT [Fel]",
        Koszt: "10 Energii",
        "Czas rzucania": "1 Tura",
        Zasięg: "10+1/20 INT",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 10,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:demonologia:przywolanie_impa_kawalerzysty",
      kind: "ability",
      name: "Przywołanie Impa Kawalerzysty",
      page: 364,
      text: "Przywołujesz Impa Kawalerzystę, który w momencie przywołania wykona w dowolny cel w swoim zasięgu ruchów akcję „Szarża”.\n\nZa każdym razem, gdy któryś z twoich Impów trafia cel, obniża to koszt użycia następnego „Przywołania Impa Kawalerzysty” o 1. Imp utrzymuje się 2 tury (licząc od kolejnej tury czarnoksiężnika, do końca ostatniej tury). Można użyć maksymalnie raz na 3 tury.",
      summons: [
        { text: "Impa Kawalerzystę", creatures: ["creature:imp_kawalerzysta"] },
      ],
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        Koszt: "5 Energii",
        "Czas rzucania": "darmowe",
        Zasięg: "3+1/20 INT",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 3,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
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
      id: "ability:demonologia:powoz_otchlani",
      kind: "ability",
      name: "Powóz Otchłani",
      grants: [
        {
          kind: "resourceMax",
          resource: "energy",
          amount: -8,
          when: { active: "ability:demonologia:powoz_otchlani" },
        },
      ],
      page: 364,
      text: "Kiedy używasz zdolności „Ponury Rumak”, możesz wybrać, by przywołać Mroczny Powóz z Otchłani, który zaprzęgnięty jest w Dwa Ponure Rumaki. Użycie zdolności w ten sposób zmniejsza maksymalną Energię na czas przywołania o 8. Powóz jest odsyłany razem z Demonami.\n\nPowóz Otchłani ma wymiary wewnętrzne 3 j. na 4 j. Ściana Powozu ma 3 punkty [[Pancerza|keyword:pancerz]] i 15 punktów Życia. Czarnoksiężnik może powozić powozem w sposób standardowy, jednak może rozkazać Ponurym Rumakom, by zmierzały w określonym kierunku drogą mentalną [rozkaz zajmuje 1 turę i jest akcją pewną].",
      summons: [
        {
          text: "Dwa Ponure Rumaki",
          creatures: ["creature:ponury_rumak"],
          count: 2,
        },
      ],
      activation: "pasywna",
      circle: 3,
      puCost: 0,
      requirements: [
        "zdolność „Ponury Rumak”, umiejętność podstawowa „Jeździectwo (2)”",
      ],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:demonologia:ponury_rumak"],
          },
          {
            kind: "skill",
            skillId: "skill:jezdziectwo",
            rank: 2,
          },
        ],
      ],
    },
    {
      id: "ability:demonologia:przywolanie_wiekszego_demona",
      kind: "ability",
      name: "Przywołanie Większego Demona",
      page: 364,
      text: "Czarnoksiężnik sięga swoją mocą do samych czeluści Wirującej Pustki, by wezwać Większego Demona, który będzie towarzyszył mu przez okres 10 minut. Wybierasz jednego z poniższych Demonów:\n- 1. Imp-ulsywna Matka\n- 2. Inkwizytor\n- 3. Mroczny Patrzący\n- 4. Imp-erator\n- 5. Strażnik Zagłady",
      summons: [
        {
          text: "Większego Demona",
          creatures: [
            "creature:imp_ulsywna_matka",
            "creature:inkwizytor_legionu",
            "creature:mroczny_patrzacy",
            "creature:imp_erator",
            "creature:straznik_zaglady",
          ],
        },
      ],
      activation: "aktywna",
      circle: 3,
      puCost: 3,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        Koszt: "15 Energii, 1 Kamień Życia",
        "Czas rzucania": "1 tura",
        Zasięg: "3+1/20 INT",
        Szansa: "pewne",
      },
      requirements: ["poziom 15"],
      minLevel: 15,
      mechanics: {
        range: {
          base: 3,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "level",
            min: 15,
          },
        ],
      ],
    },
    {
      id: "ability:demonologia:imp_onujace_impy",
      kind: "ability",
      name: "Imp-onujące Impy",
      page: 365,
      text: "Zwiększa szansę na sukces strzału podstawowego przywołanych przez ciebie Żałosnych Impów o 5. [[Strzał Podstawowy|keyword:strzal_podstawowy]] Żałosnych Impów zadaje teraz 1d8+3 [zamiast 1d6+2]. Zwiększa Życie Żałosnych Impów o 2.",
      activation: "pasywna",
      circle: 3,
      puCost: 2,
      requirements: [
        "nie można wykupić, jeśli wykupiono „Ekspertyza Przywołania Pomniejszego Demona”",
      ],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: [
              "ability:demonologia:ekspertyza_przywolania_pomniejszego_demona",
            ],
          },
        ],
      ],
    },
    {
      id: "ability:demonologia:ekspertyza_przywolania_pomniejszego_demona",
      kind: "ability",
      name: "Ekspertyza Przywołania Pomniejszego Demona",
      page: 365,
      text: "Twoje mroczne konszachty umożliwiają Ci pogłębienie sztuki przywołania. Możesz od tej chwili mieć przywołane na raz dwa Pomniejsze Demony [nie takie same]. Pomniejsze Demony nie znikają po uśnięciu lub utracie przytomności przez swego Mistrza – zamiast tego będą starać się wykonywać ostatni rozkaz.",
      activation: "pasywna",
      circle: 3,
      puCost: 3,
      requirements: ["nie można wykupić, jeśli wykupiono „Imp-onujące Impy”"],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: ["ability:demonologia:imp_onujace_impy"],
          },
        ],
      ],
    },
    {
      id: "ability:demonologia:mistrzostwo_przywolania_pomniejszego_demona",
      kind: "ability",
      name: "Mistrzostwo Przywołania Pomniejszego Demona",
      page: 365,
      text: "Wiedza Czarnoksiężnika pozwala mu przywoływać Pomniejsze Demony z ich pełną siłą. Każdy ze standardowych Pomniejszych Demonów otrzymuje dodatkowe bonusy:\n- 1. Szef Impów – zwiększa Maksymalne Życie o +4, a jego Energię o +2. Szansa na sukces ataku i strzału podstawowego tego demona rośnie o +10, jeśli swoje bonusy zapewnia mu „Odwaga w liczbie”.\n- 2. Sukkub – zwiększa Maksymalne Życie o +4, zasięg ruchów o +1/+1/+3, jak również szansę na trafienie ataku podstawowego o +5. Zwiększa szansę na sukces „Uwiedzenia” do 70% (zamiast 55%).\n- 3. Strażnik Gniewu – zwiększa Maksymalne Życie o +7, [[Pancerz|keyword:pancerz]] o +1, a szanse na sukces ataku podstawowego o +10. „Natarcie Legionu” pozwala na wyprowadzenie 3 darmowych ataków podstawowych (zamiast 2), a kara do obrażeń nakładana przez tą zdolność zmniejsza się do -1.\n- 4. Strażnik Spaczenia – zwiększa Maksymalne Życie o +8, Pancerz o +1, obrażenia ataku podstawowego o +2, a szansę na trafienie krytyczne o +6%. Trafienie ataku podstawowego w zakresie połowy wartości trafienia krytycznego zadaje 200% obrażeń (zamiast 150%).\n- 5. Ogar Spaczenia – zwiększa Maksymalne Życie o +6, [[Odporność na Magię|keyword:odpornosc_na_magie]] o +2 a szansę na trafienie ataku podstawowego o +5. Szansa na sukces „Łowcy Magów” rośnie do 45% (zamiast 30%), a próg dodatkowych efektów wzrasta do 01-15 (zamiast 01-10). Po udanym pożarciu zaklęcia wroga, kolejny atak podstawowy Ogara Spaczenia (w tej lub kolejnej turze) może zadać swojemu celowi +1d4+1 punktów obrażeń [Fel].\n- 6. Wędrowiec Pustki – zwiększa Maksymalne Życie o +12, wartość bloku do 20% (zamiast 15%), jak również obrażenia ataku podstawowego do 1d6+2 (zamiast 1d4+1).\n\nDodatkowo, wiedza na temat mieszkańców Wirującej Otchłani pozwala Czarnoksiężnikowi przywoływać jako swoje Pomniejsze Demony dodatkowe istoty, które poszerzają pulę wyboru. Przy losowaniu przyzwanego Pomniejszego Demona postać rzuca 1d10 i wybiera z całości puli:\n- 7. Biesun\n- 8. Mo’arg Inżynier\n- 9. Bestia Spaczenia\n- 10. Nietoperz Spaczenia",
      summons: [
        {
          text: "dodatkowe istoty",
          creatures: [
            "creature:szef_impow",
            "creature:sukkub",
            "creature:straznik_gniewu",
            "creature:straznik_spaczenia",
            "creature:ogar_spaczenia",
            "creature:wedrowiec_pustki",
            "creature:biesun",
            "creature:mo_arg_inzynier",
            "creature:bestia_spaczenia",
            "creature:nietoperz_spaczenia",
          ],
        },
      ],
      activation: "pasywna",
      circle: 3,
      puCost: 2,
      requirements: [
        "zdolność „Ekspertyza Przywołania Pomniejszego Demona”",
        "poziom: 14",
      ],
      minLevel: 14,
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: [
              "ability:demonologia:ekspertyza_przywolania_pomniejszego_demona",
            ],
          },
        ],
        [
          {
            kind: "level",
            min: 14,
          },
        ],
      ],
    },
  ],
};

export default data;
