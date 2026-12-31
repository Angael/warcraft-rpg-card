import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:wielka_ksiega_grzybow",
    kind: "abilitySchool",
    name: "Wielka Księga Grzybów",
    page: 449,
    images: [
      {
        src: "/wiki/images/abilitySchool/wielka_ksiega_grzybow.avif",
        page: 449,
        width: 528,
        height: 534,
      },
    ],
    text: "",
  },
  abilities: [
    {
      id: "ability:wielka_ksiega_grzybow:grzybobranie",
      kind: "ability",
      name: "Grzybobranie",
      page: 449,
      text: "Możesz udać się na Grzybobranie, by nazbierać świeżych grzybów. Do końca obecnego dnia, możesz używać Punktów Przygotowania w celu uznania, że podczas czasu spędzonego na „Grzybobraniu” znalazłeś danego grzyba.\n\nUznanie, że znaleziono danego grzyba z listy poniżej jest akcją darmową o koszcie 1 Punktu Przygotowania. Niektóre zdolności mogą poszerzać pulę grzybów, jakie możesz znaleźć podczas „Grzybobrania” (ich koszt może się różnić i będzie zaznaczony w tych zdolnościach).\n\nGrzybami można rzucać (szansa na trafienie 60+poziom, typ: strzał) lub zjadać (akcja pewna, typ: Inne), a czas użycia obu tych akcji to 0,5 tury.\n\nGrzyby są świeże do końca obecnego dnia, potem nie nadają się już do użytku.\n\nLista grzybów:\n1. Bardzo odżywczy grzyb – zjedzenie grzyba przywraca istocie 1d4+1 Życia. Rzut tym grzybem zadaje 1 punkt obrażeń.\n2. Niesamowicie śmierdzący grzyb – zjedzenie tego grzyba wywołuje test na „Wytrzymałość”: porażka wywołuje wymioty, które zabierają 0,5 tury i zmniejszają szansę na kolejną reakcję (w tej lub następnej turze) o -20, sukces zaś wytwarza wokół Ciebie aurę smrodu na 1 minutę (nie może zostać oczyszczona) – wszystkie istoty na obszarze rozbłysku wokół Ciebie otrzymują karę -15 na sukces akcji ofensywnych i umiejętności. Rzut tym grzybem zadaje celowi 1 punkt obrażeń, jak również zmniejsza szansę na sukces jego akcji ofensywnych i umiejętności o -15 na okres do końca jego najbliższej tury.\n3. Grzyb pełen energii – zjedzenie tego grzyba zapewnia w kolejnej turze dodatkowo 0,5 tury. Rzut tym grzybem zadaje celowi 1d6+1 obrażeń (fizyczne).\n4. Naprawdę smaczny grzyb – zjedzenie tego grzyba zapewnia +10 na sukces kolejnej akcji. Rzut tym grzybem zadaje 1 punkt obrażeń.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "30 minut",
        Koszt: "brak",
        Szansa: "91%",
        "Lista grzybów": "",
      },
      mechanics: {
        cost: [],
        castTime: {
          minutes: 30,
        },
      },
    },
    {
      id: "ability:wielka_ksiega_grzybow:grzybowa_moc",
      kind: "ability",
      name: "Grzybowa Moc!",
      page: 449,
      text: "Przelewasz moc grzybów w dwóch pobliskich sojuszników. Cele otrzymują 2 punkty [[Osłony|keyword:oslona]], która utrzymuje się maksymalnie 3 tury. Pierwsza akcja ofensywna (nie obszarowe, nie grad) jaką wykonają cele w obecnej i kolejnej turze zada +2 obrażeń.\n\nMożesz użyć „Grzybowej Mocy!” tylko na 1 celu, ale nie wpływa to na koszt. Nie można użyć tej zdolności na sobie.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "wzmocnienie, [[osłona|keyword:oslona]]",
        "Czas rzucania": "0,5 tury",
        Koszt: "5 Energii",
        Zasięg: "3",
        Szansa: "UM + 5",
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
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:wielka_ksiega_grzybow:grzybiczy_promien",
      kind: "ability",
      name: "Grzybiczy Promień",
      page: 450,
      text: "Strzelasz w cel promieniem energii grzybni. Koszt Energii tej zdolności jest zredukowany do 0, jeśli w ciągu poprzedniej tury zużyłeś przynajmniej 7 punktów Energii.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "pocisk",
        Obrażenia: "1d6+1/15 SPT [Natura]",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
        Zasięg: "10+1/20 PER",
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
          base: 10,
          scale: {
            characteristic: "PER",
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
      id: "ability:wielka_ksiega_grzybow:grzybiczy_los",
      kind: "ability",
      name: "Grzybiczy Los",
      page: 450,
      text: "Wgłębiasz się w grzybnię w poszukiwaniu mocy. Wykonaj rzut 1d4, by uzyskać jeden poniższych efektów:\n1. Wytrwałość Grzyba – przywraca 1d4-1 punktów Życia i 1 punkt Kondycji\n2. Mądrość Grzyba – zwiększa o +10 szansę na sukces kolejnej akcji ofensywnej. Zada ona +1 obrażeń.\n3. Sprawność Grzyba – kolejne użycie umiejętności podstawowej (w tej lub kolejnej turze) ma +10 szansy na sukces, jak również ma czas użycia zmniejszony o -0,5 tury.\n4. Zasobność Grzyba – przywraca 2 punkty Energii. Następne użycie zdolności (w tej lub kolejnej turze) ma koszt Energii zwiększony o +1. Liczy się jako akcja typu „Inne”.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
        Szansa: "UM + 20",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:wielka_ksiega_grzybow:grzybica_stop",
      kind: "ability",
      name: "Grzybica Stóp",
      page: 450,
      text: "Wysyłasz z dłoni promień grzybni, który spowalnia wroga przy trafieniu.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "pocisk, spowolnienie (2,5)",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Zasięg: "10+1/20 PER",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "PER",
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
      id: "ability:wielka_ksiega_grzybow:legendarna_grzybica_stop",
      kind: "ability",
      name: "Legendarna Grzybica Stóp",
      page: 450,
      text: "Kiedy używasz zdolności „Grzybica Stóp”, możesz dopłacić 1 Punkt Przygotowania, by cel musiał wykonać test na Wytrzymałość – dodatkowe efekty zdolności zależą od wyniku testu:\n- Cel zdaje z > niż 4 stopniami sukcesu: brak dodatkowych efektów\n- Cel zdaje z ≤ 3 stopniami sukcesu: spowolnienie utrzymuje się przez minutę. Może zostać oczyszczone.\n- Cel nie zdaje testu: spowolnienie utrzymuje się bez określonego końca. Efekty oczyszczenia zmniejszają siłę spowolnienia o 1, lecz mogą zadziałać maksymalnie raz na dzień. Większe oczyszczenie usuwa efekt.",
      activation: "pasywna",
      circle: 1,
      requirements: ["zdolność „Grzybica Stóp”, poziom 12"],
      minLevel: 12,
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:wielka_ksiega_grzybow:grzybica_stop"],
          },
          {
            kind: "level",
            min: 12,
          },
        ],
      ],
    },
    {
      id: "ability:wielka_ksiega_grzybow:talent_do_grzybow",
      kind: "ability",
      name: "Talent do grzybów",
      grants: [{ kind: "talentTree", tree: "classPath:druid:grzybomanta" }],
      page: 450,
      text: "Daje dostęp do Drzewka talentów Wielkiej Księgi Grzybów. Gracz sam wybiera, z którego z Drzewek (swojej klasy czy Wielkiej Księgi Grzybów) talent wybierze na danym poziomie.",
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:wielka_ksiega_grzybow:zgrzybialy_osobnik",
      kind: "ability",
      name: "Zgrzybiały Osobnik",
      page: 450,
      text: "Na ciele grzybomanty rosną liczne grzyby, które może zebrać. Na początku każdego dnia pojawia się na nim grzyb, który może zerwać.\n\nWykonujesz rzut (1d4) by określić, który z listy grzybów z „Grzybobrania” urósł tego dnia. Możesz go zebrać bez kosztu Punktu Przygotowania. Rosnące Grzyby czerpią siłę z zasobów Grzybomanty, przez co jego Maksymalna Energia spada o 1.\n\n### Awanse (3)\n\nNa Druidzie rośnie więcej grzybów. Rzuć dodatkową kostką 1d4, by określić jaki inny grzyb z „Grzybobrania” rośnie dziś na Druidzie. Maksymalna Energia Grzybomanty spada ponownie o 1.\n\n### Awanse (5)\n\nNa Druidzie rośnie więcej grzybów. Rzuć dodatkową kostką 1d4, by określić jaki inny grzyb z „Grzybobrania” rośnie dziś na Druidzie. Jeśli masz wykupione „Dobre Grzyby” lub „Niedobre grzyby”, zamiast tego rzuć 1d4 i zbierz grzyba z listy odpowiedniej zdolności. Maksymalna Energia Grzybomanty spada o 1.",
      activation: "pasywna",
      circle: 2,
      requirements: ["zdolność „Grzybobranie”", "poziom 8"],
      minLevel: 8,
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:wielka_ksiega_grzybow:grzybobranie"],
          },
        ],
        [
          {
            kind: "level",
            min: 8,
          },
        ],
      ],
      grants: [
        { kind: "resourceMax", resource: "energy", amount: -1 },
        {
          kind: "resourceMax",
          resource: "energy",
          amount: -1,
          when: { advances: 3 },
        },
        {
          kind: "resourceMax",
          resource: "energy",
          amount: -1,
          when: { advances: 5 },
        },
      ],
    },
    {
      id: "ability:wielka_ksiega_grzybow:grzybowa_nova",
      kind: "ability",
      name: "Grzybowa Nova",
      page: 451,
      text: "Uwalniasz z siebie chmurę toksycznych zarodników. Zadajesz obrażenia istotom na obszarze rozbłysku, jak również wywołujesz u nich rzut na „Wytrzymałość” – jeśli nie zdadzą, otrzymują spowolnienie (2,1), a także nie mogą do początku najbliższej tury Grzybomanty wykonywać Ataków Okazji.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "natychmiastowe, rozbłysk",
        Obrażenia: "1d6+1/10 SPT [Natura]",
        "Czas rzucania": "0,5 tury",
        Koszt: "6 Energii",
        Szansa: "UM – 5",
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
    {
      id: "ability:wielka_ksiega_grzybow:zarodnikowy_pocisk",
      kind: "ability",
      name: "Zarodnikowy Pocisk",
      page: 451,
      text: "Ciskasz w cel pocisk z zarodników. Zadaje on celowi obrażenia przy trafieniu i połowę obrażeń w przypadku pomyślnego zniweczenia reakcją.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "pocisk",
        Obrażenia: "1d10+1/10 SPT [Natura]",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Zasięg: "6+1/20 PER",
        Szansa: "UM - 5",
      },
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
            characteristic: "PER",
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
      id: "ability:wielka_ksiega_grzybow:grzyb_z_wnetrza",
      kind: "ability",
      name: "Grzyb z Wnętrza",
      page: 451,
      text: "Grzybomanta zyskuje dodatkowe bonusy zależne od wybranego przez siebie talentu poziomu 10-tego:\n- Druid Pazura – kiedy przebywasz w jednej ze „Zwierzęcych Form”, wszystkie istoty na obszarze rozbłysku wokół Ciebie otrzymując karę -10 do szansy na „Koncentrację” i „Umiejętności Magiczne” (efekt ten jest podwajany, jeśli dana istota zadała Ci obrażenia w czasie swojej poprzedniej tury).\n- Wielki Uzdrowiciel – gdy leczysz sojusznika objetego „Magicznymi Sporami”, możesz zdecydować zdjąć z niego ten efekt aby zwiększyć wartość uzdrowienia o 1d4+wartość [[osłony|keyword:oslona]].\n- Mędrzec Grzybni – gdy rzucasz na efekt grzyba, którego możesz znaleźć „Grzybobraniem”, rzucasz dwukrotnie i wybierasz wynik. Alternatywnie, postać może nie wybierać talentu poziomu 10-tego. W takim przypadku zyskuje ona poniższy efekt:\n- Saprotrof – postać zyskuje dostęp do Zakazanej Księgi Nekromancji. Zyskujesz zdolności: „Kolekcjoner Dusz” i „Ożywienie Zwłok” z tejże księgi. Kiedy obejmujesz sprzymierzoną istotę efektem „Magicznych Spor”, możesz objąć dodatkowo do 1/20 SPT przywołanych istot sprzymierzonych Osłoną z tego efektu.",
      activation: "pasywna",
      circle: 2,
      requirements: ["poziom 10"],
      minLevel: 10,
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "level",
            min: 10,
          },
        ],
      ],
      grants: [
        {
          kind: "ability",
          abilityId: "ability:zakazana_ksiega_nekromancji:kolekcjoner_dusz",
        },
        {
          kind: "ability",
          abilityId: "ability:zakazana_ksiega_nekromancji:ozywienie_zwlok",
        },
      ],
    },
    {
      id: "ability:wielka_ksiega_grzybow:dobre_grzyby",
      kind: "ability",
      name: "Dobre Grzyby",
      page: 451,
      text: "Dodaje dodatkową listę grzybów, jakie znaleźć możesz „Grzybobraniem”. Koszt Punktów Przygotowania grzybów z listy tej zdolności to 2 Punkty Przygotowania. Lista grzybów:\n1. Święty Grzyb – zjedzenie grzyba napełnia duszę istoty Światłością: przywraca istocie 1d12+6 Życia, jak również zmniejsza poziom „Szaleństwa” istoty o 1d4. Zmniejsza obrażenia zadawane przez istotę na okres obecnej i następnej tury o 1/20 SPT (jedzącego). Rzut tym grzybem zadaje 1 punkt obrażeń [[prawdziwych|keyword:prawdziwe]] i zmniejsza obrażenia zadawane przez istotę o 2 na okres 1d4 tur.\n2. Tajemny Grzyb – zjedzenie grzyba przepełnia istotę magią tajemną: przywraca jej 1d4 Energii, jak również zwiększa wartość następnych obrażeń magicznych jakie ta zada o 1d4-1+1/20 SPT (jedzącego). Rzut tym grzybem zadaje 3d4+1 punkty obrażeń [[przebijających|keyword:przebijajace]] i otacza cel tajemną poświatą która sprawia, że ma on karę na sukces reakcji (nie darmowych) o wartości -10 do końca kolejnej tury rzucającego.\n3. Grzyb pełen Życia – w grzybie tym jest sama esencja Życia. Zjedzenie tego grzyba sprawia, że na koniec obecnej i 3 kolejnych tury istota będzie regenerowała +4 Punkty Życia, +2 Punkt Energii i +1 Punkt Kondycji. Rzut tym grzybem zadaje 1d8+1 obrażeń i wywołuje Spętanie celu na okres 1 tury.\n4. Azerydz – zjedzenie grzyba napełnia istotę energią samej planety: zapewnia 0,5 tury w kolejnej turze i zwiększa pierwsze zadane przez nią obrażenia w kolejnej turze o 2d4 (1d4 w wypadku zdolności obszarowych i „Grad”). Rzut Azerydzem powoduje wybuch na obszarze [3x3] - zmniejsza Odporność Na Magię istot objętych o 2 na 2 tury, następnie zadaje 1d12+2 obrażeń magicznych natychmiastowych.",
      activation: "pasywna",
      circle: 3,
      puCost: 2,
      requirements: ["zdolność „Grzybobranie”"],
      fields: {
        "Lista grzybów": "",
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:wielka_ksiega_grzybow:grzybobranie"],
          },
        ],
      ],
    },
    {
      id: "ability:wielka_ksiega_grzybow:niedobre_grzyby",
      kind: "ability",
      name: "Niedobre Grzyby",
      page: 452,
      text: "Dodaje dodatkową listę grzybów, jakie znaleźć możesz „Grzybobraniem”. Koszt Punktów Przygotowania grzybów z listy tej zdolności to 2 Punkty Przygotowania. Lista grzybów:\n1. Grzyb z Pustką w środku – w głowie osoby, która zjadła tego grzyba, pojawiają się liczne wizje różnych wersji przyszłości. Istota otrzymuje 1d4 Szaleństwa, otrzymuje +1 akcję reakcji w tej i następnej kolejce inicjatywy, a szansa na sukces akcji ofensywnych rośnie o +10. Rzut tym grzybem zadaje obrażenia obszarowe (2) o wartości 4d4+4 punktów obrażeń [[przebijających|keyword:przebijajace]] [Cień], a jeśli istota otrzymała od tej zdolności co najmniej 10 punktów obrażeń, musi wykonać rzut na „Koncentrację” – jeśli nie zda, otrzymuje 1d4 punktów Szaleństwa.\n2. Fel-grzyb – ten grzyb wypełniony spaczoną magii pochodzi ponoć z samej Wirującej Otchłani. Żywi się on życiem osoby, która go zjadła, zadając jej 2d4+2 punktów obrażeń [[prawdziwych|keyword:prawdziwe]] [Fel]. W zamian za to wypełnia ją jednak nieludzką mocą, generując 2d4-1 Energii lub Gniewu, jak również zapewniając +0,5 tury w obecnej oraz kolejnej turze istoty. Rzut tym grzybem zadaje obrażenia obszarowe (3) o wartości 2d12+2 punktów [Fel]. Osoba znajdująca się centrum obszaru wybuchu otrzymuje 150% obrażeń.\n3. Muchomor śmierci – grzyb wypełnia potężna moc Śmierci, która zadaje po 2+1d4 minutach od zjedzenia 6d6+6 punktów obrażeń prawdziwych [Śmierć], jak również obniża wartość maksymalnego życia celu o połowę tej wartości. Cel wykonuje darmowy test na „Wytrzymałość”, a jeśli zda otrzymuje jedynie połowę obrażeń. Grzyba tego można rozdrobnić i dodać do pokarmu lub napoju, jednak efektywność jest zależna od ilości spożytego zatrutego materiału. Rzut tym grzybem zadaje 4 punkty obrażeń prawdziwych, jak również nakłada klątwę, która zadaje na początek każdej tury celu 1d4 punkty obrażeń prawdziwych (po otrzymaniu obrażeń od klątwy, cel może jako darmową reakcję wykonać test na „Wytrzymałość” – jeśli zda, klątwa jest zdejmowana)\n4. Grzyb Runiczny – po zjedzeniu, moce runicznej magii dominacji przytłaczają wszystkie inne bodźce – istota nakłada Większe Oczyszczenie na wszystkie trwające efekty oraz wprowadza go w stan magicznej stazy do swojej kolejnej tury (nie może być celem akcji ofensywnych). Postać ta nie może wykonywać żadnych akcji, jak również nie może zostać celem efektów akcji sojuszników. Przy rzucie grzybem, powoduje test na Ogłuszenie (10). Po zakończeniu trwania Ogłuszenia, nakłada Spętanie. Po zakończeniu trwania Spętania, nakłada Spowolnienie [1,1].",
      activation: "pasywna",
      circle: 3,
      puCost: 2,
      fields: {
        "Lista grzybów": "",
      },
    },
    {
      id: "ability:wielka_ksiega_grzybow:usypiajace_zarodniki",
      kind: "ability",
      name: "Usypiające Zarodniki",
      page: 452,
      text: "Trafienia krytyczne wpływają teraz na zdolności Wielkiej Księgi Grzybów oraz rzuty Twoimi grzybami, a twoja szansa na trafienie krytyczne rośnie o 2%. Zamiast zwiększać obrażenia, powodują jednak Uśpienie (-10) u celów.",
      activation: "pasywna",
      circle: 3,
      puCost: 2,
      grants: [{ kind: "derivedStat", stat: "criticalChance", amount: 2 }],
    },
    {
      id: "ability:wielka_ksiega_grzybow:przeznaczenie_grzybow",
      kind: "ability",
      name: "Przeznaczenie Grzybów",
      page: 452,
      text: "Kiedy używasz zdolności „Grzybiczy Los”, otrzymujesz 2 różne efekty (wykonaj rzut 2d4). Jeśli wylosujesz ten sam efekt podczas pojedynczego użycia, efekty nie kumulują się.",
      activation: "pasywna",
      circle: 3,
      requirements: ["zdolność „Grzybiczy Los”"],
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:wielka_ksiega_grzybow:grzybiczy_los"],
          },
        ],
      ],
    },
    {
      id: "ability:wielka_ksiega_grzybow:przywolanie_grzybowego_olbrzyma",
      kind: "ability",
      name: "Przywołanie Grzybowego Olbrzyma",
      page: 452,
      text: "Skupiasz potęgę wszechobecnej grzybni, przyzywając Grzybowego Olbrzyma, by zgniótł twoich przeciwników.",
      summons: [
        {
          text: "Grzybowego Olbrzyma",
          creatures: ["creature:grzybowy_olbrzym_przywolany"],
        },
      ],
      activation: "aktywna",
      circle: 3,
      puCost: 3,
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "1 tura",
        "Czas przywołania": "5+1/20 SPT tur",
        Koszt: "10 Energii",
        Zasięg: "8+1/20 PER",
        Szansa: "UM - 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 10,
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
  ],
};

export default data;
