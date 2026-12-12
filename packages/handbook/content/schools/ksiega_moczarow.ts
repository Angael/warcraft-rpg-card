import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_moczarow",
    kind: "abilitySchool",
    name: "Księga Moczarów",
    page: 444,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_moczarow.avif",
        page: 444,
        width: 745,
        height: 461,
      },
    ],
    text: "",
  },
  abilities: [
    {
      id: "ability:ksiega_moczarow:totemy_duchow_natury",
      kind: "ability",
      name: "Totemy Duchów Natury",
      page: 444,
      text: "Zdolność ma różne efekty, w zależności od twojej klasy:\n- Druid nie może przemieniać się w formy bez korzystania z przygotowanego specjalnego totemu. Niektóre totemy zapewniają dodatkowe bonusy swoim formom. Magia totemu zużywa się przy użyciu. Możesz tworzyć totemy dla form, które poznałeś (wykupione).\n- Szaman może użyć specjalnego totemu nasyconego mocą zwierząt, do przyzwania dowolnego totemu ze swoich zdolności, zapewniając totemowi, poza podstawowymi efektami, określone bonusy. Totem Żaby i Totem Krokoliszka nie wpływają na przyzywane totemy, natomiast umożliwiają przemianę w formy dostępne w tej księdze.\n\nPrzygotowanie konkretnego amuletu konkretnego zwierzęcia wymaga 1 Punkt Przygotowania i 30 minut wolnego czasu. Masa pojedynczego totemu to 0,2 j.",
      combat: {
        pending: [
          {
            need: "counter",
            note: "Przygotowanie totemu zwierzęcia kosztuje 1 Punkt Przygotowania i 30 minut; użycie zużywa magię totemu, którego wymaga forma Druida.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Totemy Żaby i Krokoliszka pozwalają Szamanowi użyć form. Inne zwierzęce totemy wzmacniają przyzwanego Totema.",
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:ksiega_moczarow:bagienny_podmuch",
      kind: "ability",
      name: "Bagienny Podmuch",
      page: 445,
      text: "Wytwarzasz podmuch błota i toksycznych, bagiennych gazów, który posyłasz we wskazanego wroga. Wróg trafiony w zakresie trafienia krytycznego musi wykonać darmowy test na „Wytrzymałość” – jeśli nie zda, otrzymuje obrażenia zwiększone o 1d6 i nakłada spowolnienie (1,1).",
      combat: {},
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "pocisk",
        Obrażenia: "1d6+1d10 SPT [Natura]",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Zasięg: "8+1/20 SPT",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "SPT",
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
      id: "ability:ksiega_moczarow:forma_zaby",
      kind: "ability",
      name: "Forma Żaby",
      page: 445,
      images: [
        {
          src: "/wiki/images/ability/ksiega_moczarow_forma_zaby.avif",
          page: 445,
          width: 443,
          height: 590,
        },
      ],
      text: "Przemienia postać w ogromną żabę, która jest wytrzymała i doskonale nadaje się do walki z przeciwnikami małymi i mniejszymi. Żaba jest istotą dużą. Powrót do postaci bazowej zabiera 1 turę.\n\nUwaga:\n- Można wykonywać jedynie zdolności z księgi „Dzikości”. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.\n\nDodatkowe zdolności:\n- Połknięcie – po trafieniu atakiem podst. w istotę małą lub mniejszą możesz spróbować połknąć cel – cel wykonuje darmowy test na „Wytrzymałość”, jeśli nie zdaje, zostaje zjedzony. Na raz możesz mieć zjedzony maksymalnie 1 cel mały (istoty bardzo małe liczą się jako 1/3 istoty małej). Połknięta istota otrzymuje na koniec każdej tury żaby 2d4 obrażeń [[prawdziwych|keyword:prawdziwe]]. Połknięta istota może w czasie swojej tury wykonać test przeciwstawny (swoja Atletyka przeciw Wytrzymałości żaby), by wydostać się z jej żołądka. Test może być wykonany raz na turę, lecz zajmuje jedynie 0,5 tury (nie można wykonywać innych akcji niż próba wydostania się).\n- Długi Język – żaba może wykonać atak podst. swoim językiem, co zmniejsza obrażenia o 1, jednak daje atakowi podst. zasięg równy 6 j.\n- Małe jest smaczne – zwiększa obrażenia ataku podstawowego względem małych i bardzo małych istot o 1d4.\n- Zdrowe Odżywanie – jeśli zmniejszysz punkty życia istoty małej lub mniejszej do 0 lub mniej atakiem podst. (możesz automatycznie połknąć cel) lub „połknięciem”, istota umiera i zostaje przez ciebie strawiona, co przywraca Ci 2d4+2 punktów Życia.",
      combat: {
        effect: {
          kind: "form",
          bonuses: [
            {
              kind: "stat",
              grant: { kind: "resourceMax", resource: "health", amount: 5 },
            },
            {
              kind: "stat",
              grant: { kind: "movement", movement: -1, charge: -1, run: -1 },
            },
            {
              kind: "stat",
              grant: {
                kind: "skillChance",
                skillId: "skill:wytrzymalosc",
                amount: 10,
              },
            },
            {
              kind: "reminder",
              note: "Możesz mówić i używać umiejętności; tylko zdolności Dzikości, bez broni i przedmiotów z ekwipunku.",
            },
            {
              kind: "damage",
              scope: { kind: "basicAttack" },
              amount: "1d4",
              when: [
                {
                  kind: "judged",
                  note: "Przeciw małej lub bardzo małej istocie.",
                },
              ],
            },
            {
              kind: "damage",
              scope: { kind: "basicAttack" },
              amount: -1,
              when: [{ kind: "judged", note: "Atak Długim Językiem." }],
            },
            {
              kind: "reminder",
              note: "Długi Język sięga 6 j. Po trafieniu małej lub mniejszej istoty możesz spróbować ją połknąć.",
            },
            {
              kind: "reminder",
              note: "Zabicie i strawienie małej lub mniejszej istoty przywraca 2d4+2 Życia.",
            },
          ],
          exitCastTime: { turns: 1 },
        },
        pending: [
          {
            need: "transformation",
            note: "Rozmiar duży i bazowe obrażenia paszczy 1d6 + 1 + 1/20 STR.",
          },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "transformacja",
        "Czas rzucania": "1 tura",
        Koszt: "brak",
        Szansa: "pewne",
        Życie: "+5",
        Ruch: "-1/-1/-1",
        "Obrażenia (paszcza)": "1d6 + 1 + 1/20 STR",
        "Bonus do „Wytrzymałości”": "+10",
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_moczarow:sila_stwora",
      kind: "ability",
      name: "Siła Stwora",
      page: 445,
      text: "Zwiększa Atletykę Żywiołaka Moczarów do Atletyka (3), co zwiększa szansę na sukces tej umiejętności istoty o +20. Na poziomach 10-tym i 17-tym postaci, szansa na sukces ataku podstawowego Żywiołaka wzrasta o +5.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Żywiołak Moczarów ma Atletykę (3), co daje +20 do jej szansy. Na poziomach postaci 10 i 17 jego atak podstawowy zyskuje po +5 szansy.",
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:ksiega_moczarow:kompost",
      kind: "ability",
      name: "Kompost",
      page: 446,
      text: "Niszczysz kontrolowanego przez Ciebie Żywiołaka Moczarów. Otrzymujesz do początku następnej tury Osłonę o wartości jego obecnych punktów Życia + 1/15 SPT. Żywiołak musi znajdować się w zasięgu. Żywiołak mógł wykonać w tej kolejce inicjatywy swoje akcje. Przy niepowodzeniu na rzut zdolności, Żywiołak i tak zostaje zniszczony, postać nie otrzymuje jednak [[osłony|keyword:oslona]].",
      combat: {
        pending: [
          {
            need: "buff",
            note: "Osłona równa obecnemu Życiu Żywiołaka Moczarów + 1/15 SPT do początku następnej tury. Żywiołak znika również przy porażce, wtedy bez Osłony.",
          },
        ],
        effect: {
          kind: "buff",
          bonuses: [],
          triggers: [{ on: "turnStart", endsEffect: true }],
        },
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "natychmiastowe, [[osłona|keyword:oslona]]",
        "Czas rzucania": "darmowe",
        Koszt: "1 Energii",
        Zasięg: "8+1/20 SPT",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "SPT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_moczarow:forma_krokoliszka",
      kind: "ability",
      name: "Forma Krokoliszka",
      page: 446,
      images: [
        {
          src: "/wiki/images/ability/ksiega_moczarow_forma_krokoliszka.avif",
          page: 446,
          width: 453,
          height: 508,
        },
      ],
      text: "Przemienia postać w przerażającego krokoliszka, który specjalizuje się w walce w wodzie i na wybrzeżu. Krokoliszek jest istotą dużą. Powrót do postaci bazowej zabiera 1 turę.\n\nUwaga:\n- Można wykonywać jedynie zdolności z księgi „Dzikości”. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku. Dodatkowe zdolności:\n- Wielkie szczęki – szansa na trafienie atakiem podstawowym szczękami jest zmniejszona o 30. Szansa na sukces zdolności „Dzikość”, jeśli ma ona skorzystać z kości obrażeń ataku szczękami jest zmniejszona o 40. Kary te zostają zmniejszone o połowę, jeśli te akcje są wyprowadzane z wody i zniesione całkowicie, jeśli dodatkową są wyprowadzane z Ukrycia.\n- Długi Ogon – atak podstawowy ogonem może być wyprowadzany w cele oddalone nawet o 2,5 j., jeśli w linii ataku nie znajduje się inna istota lub przeszkoda.\n- Wir Śmierci – kiedy Krokoliszek trafił wroga atakiem podstawowym szczękami (wykonano rzut na obrażenia) może wybrać by zacząć obracać się wokół swojej osi, dotkliwie raniąc wroga. Podjęcie akcji jest darmowe i zabiera 3 punkty Kondycji. Wykonaj z wrogiem test przeciwstawny na Wytrzymałość – jeśli wygrasz, zadajesz wrogowi 3d4 natychmiastowych obrażeń [[prawdziwych|keyword:prawdziwe]]. Jeśli znajdujesz się na lądzie dłużej niż od początku obecnej tury, obrażenia są zmniejszone o 1d4.\n\nDodatkowe zdolności:\n- Wielkie szczęki – szansa na trafienie atakiem podstawowym szczękami jest zmniejszona o 30. Szansa na sukces zdolności „Dzikość”, jeśli ma ona skorzystać z kości obrażeń ataku szczękami jest zmniejszona o 40. Kary te zostają zmniejszone o połowę, jeśli te akcje są wyprowadzane z wody i zniesione całkowicie, jeśli dodatkową są wyprowadzane z Ukrycia.\n- Długi Ogon – atak podstawowy ogonem może być wyprowadzany w cele oddalone nawet o 2,5 j., jeśli w linii ataku nie znajduje się inna istota lub przeszkoda.\n- Wir Śmierci – kiedy Krokoliszek trafił wroga atakiem podstawowym szczękami (wykonano rzut na obrażenia) może wybrać by zacząć obracać się wokół swojej osi, dotkliwie raniąc wroga. Podjęcie akcji jest darmowe i zabiera 3 punkty Kondycji. Wykonaj z wrogiem test przeciwstawny na Wytrzymałość – jeśli wygrasz, zadajesz wrogowi 3d4 natychmiastowych obrażeń prawdziwych. Jeśli znajdujesz się na lądzie dłużej niż od początku obecnej tury, obrażenia są zmniejszone o 1d4.",
      activation: "aktywna",
      circle: 1,
      requirements: ["umiejętność podstawowa „Pływanie (3)”"],
      combat: {
        effect: {
          kind: "form",
          bonuses: [
            {
              kind: "stat",
              grant: { kind: "resourceMax", resource: "health", amount: 4 },
            },
            {
              kind: "stat",
              grant: {
                kind: "skillChance",
                skillId: "skill:wytrzymalosc",
                amount: 10,
              },
            },
            {
              kind: "reminder",
              note: "Możesz mówić i używać umiejętności; tylko zdolności Dzikości, bez broni i przedmiotów z ekwipunku.",
            },
            {
              kind: "stat",
              grant: { kind: "movement", movement: -1, charge: -1, run: -1 },
              when: [{ kind: "judged", note: "Na lądzie." }],
            },
            {
              kind: "stat",
              grant: { kind: "movement", movement: 0, charge: 2, run: 3 },
              when: [{ kind: "judged", note: "W wodzie." }],
            },
            {
              kind: "chance",
              scope: { kind: "reaction", skillIds: ["skill:unik"] },
              amount: -10,
              when: [{ kind: "judged", note: "Na lądzie." }],
            },
            {
              kind: "chance",
              scope: { kind: "reaction", skillIds: ["skill:unik"] },
              amount: 5,
              when: [{ kind: "judged", note: "W wodzie." }],
            },
            {
              kind: "chance",
              scope: { kind: "basicAttack" },
              amount: -30,
              when: [
                {
                  kind: "judged",
                  note: "Użycie kości obrażeń szczęk poza wodą.",
                },
              ],
            },
            {
              kind: "chance",
              scope: { kind: "basicAttack" },
              amount: -15,
              when: [
                {
                  kind: "judged",
                  note: "Użycie kości obrażeń szczęk z wody bez Ukrycia.",
                },
              ],
            },
            {
              kind: "chance",
              scope: { kind: "school", schoolId: "abilitySchool:dzikosc" },
              amount: -40,
              when: [
                {
                  kind: "judged",
                  note: "Użycie kości obrażeń szczęk poza wodą.",
                },
              ],
            },
            {
              kind: "chance",
              scope: { kind: "school", schoolId: "abilitySchool:dzikosc" },
              amount: -20,
              when: [
                {
                  kind: "judged",
                  note: "Użycie kości obrażeń szczęk z wody bez Ukrycia.",
                },
              ],
            },
            {
              kind: "reminder",
              note: "Ogon sięga na 2,5 j. bez przeszkody. Po trafieniu szczękami można wydać 3 Kondycji na darmowy Wir Śmierci.",
            },
          ],
          exitCastTime: { turns: 1 },
        },
        pending: [
          {
            need: "transformation",
            note: "Rozmiar duży i zamiana bazowych obrażeń: szczęki 2d6+1/8 STR, ogon 1d8+1/10 STR.",
          },
        ],
      },
      fields: {
        Typ: "transformacja",
        "Czas rzucania": "1 tura",
        Koszt: "brak",
        Szansa: "pewne",
        Życie: "+4",
        Ruch: "-1/-1/-1 (na lądzie) / +0/+2/+3 (w wodzie)",
        "Atak podstawowy (atak szczękami)": "2d6+1/8 STR",
        "Atak podstawowy (cios ogonem)": "1d8+1/10 STR",
        "Bonus do „Wytrzymałości”": "+10",
        "Bonus do „Uniku”": "-10 (tylko na lądzie) / +5 (w wodzie)",
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:plywanie",
            rank: 3,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_moczarow:bagienna_wola_walki",
      kind: "ability",
      name: "Bagienna Wola Walki",
      page: 446,
      text: "Moc natury przepełnia twojego Żywiołaka Moczarów. Zyskuje on dodatkowe 0,5 tury w tej turze. Można użyć raz na godzinę. Jeśli posiadasz poziom 10-ty, można użyć 1 dodatkowy raz na godzinę, a jeśli na poziomie 13tym wybrałeś bonus ze ścieżki „Ale bagienna ta istota!”, ilość użyć tej zdolności (na godzinę) staje się równa 2+1/15 STA. Dodatkowo, jeśli posiadasz poziom 17-ty, w turze użycia „Bagiennej Woli Walki” Żywiołak Moczarów zyskuje 1 dodatkową akcję reakcji.",
      combat: {
        pending: [
          {
            need: "custom",
            note: "Użycia na godzinę: 1, od poziomu 10 dwa, z bonusem Ale bagienna ta istota! 2+1/15 STA.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Żywiołak Moczarów zyskuje 0,5 tury w tej turze, a od poziomu 17 także 1 reakcję.",
          },
        ],
      },
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "brak",
        Szansa: "pewne",
        Odnowienie: "raz na godzinę [więcej od poziomu 10]",
      },
      circle: 2,
      mechanicsCurated: {
        cooldown: {
          every: 1,
          unit: "hour",
        },
      },
      mechanics: {
        cost: [],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_moczarow:krew_uzdrawia_moczary",
      kind: "ability",
      name: "Krew uzdrawia moczary",
      page: 446,
      text: "Kiedy Żywiołak Moczarów zadaje obrażenia istocie, której wartość Życia jest równa lub mniejsza 1/3 jej wartości maksymalnej, Żywiołak regeneruje sobie 1 punkt brakującego Życia. Efekt może przywrócić maksymalnie 2 punkty Życia na turę.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Gdy Żywiołak Moczarów zrani cel z Życiem ≤1/3 maksymalnego, odzyskuje 1 Życia, do 2 na turę.",
          },
        ],
      },
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:ksiega_moczarow:blotnisty_gejzer",
      kind: "ability",
      name: "Błotnisty Gejzer",
      page: 447,
      text: "Skupiasz energię moczarów w danej lokalizacji, która jest terenem wodnym lub ziemnym (nie można użyć np. na litej skale, w powietrzu itp.). Na początku twojej najbliższej tury, wszystkie istoty na obszarze (i na wysokości do 20 j./metrów nad nim) otrzymają obrażenia od erupcji błotnistego gejzeru.",
      combat: {},
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "natychmiastowe, obszarowe (3)",
        Obrażenia: "3d6+1/15 SPT [Natura]",
        "Czas rzucania": "1 tura",
        Koszt: "8 Energii",
        Zasięg: "10+1/20 PER",
        Szansa: "UM – 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 8,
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
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_moczarow:bagienna_fala",
      kind: "ability",
      name: "Bagienna Fala",
      page: 447,
      text: "Uwalniasz ze swojej dłoni falę bagiennych toksyn, które zadają obrażenia przebijające wszystkim istotom w stożku. Trafieni wrogowie muszą zdać test na Wytrzymałość – jeśli nie zdadzą, otrzymują karę -20 na sukces kolejnej akcji ofensywnej (w swojej najbliższej turze), a jeśli nie zdadzą z co najmniej 4 stopniami porażki, tracą 0,5 tury ze swojej najbliższej tury (zamiast kary do szans).",
      activation: "aktywna",
      circle: 2,
      requirements: ["bonus „Bagienny Osiłek”, STA >/= 40"],
      combat: {},
      fields: {
        Typ: "natychmiastowe, stożek, przebijające",
        Obrażenia: "1d6+1/20 STA + 1/15 SPT [Natura]",
        "Czas rzucania": "1 tura",
        Koszt: "8 Energii",
        Szansa: "UM - 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 8,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [null],
    },
    {
      id: "ability:ksiega_moczarow:wiekszy_zwierzecy_totem",
      kind: "ability",
      name: "Większy Zwierzęcy Totem",
      page: 447,
      text: "Przelewasz moc w jeden z Totemów, które posiadasz. Następny Totem jakiego użyjesz do przemiany sprawi, że twoja zwierzęca forma otrzyma dodatkowo +5 Życia i 1 dodatkową reakcję na turę. Totem nie powodujący przemiany, otrzymuje zamiast tego +10 Życia i aktywuje swój efekt dwukrotnie w tej turze.",
      combat: {
        pending: [
          {
            need: "buff",
            note: "Następny Totem użyty do przemiany daje formie +5 Życia i +1 reakcję na turę.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Wzmocniony Totem bez przemiany ma +10 Życia i aktywuje efekt 2 razy w tej turze.",
          },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii, 1 Punkt Przygotowania",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_moczarow:krew_orzezwia_moczary",
      kind: "ability",
      name: "Krew orzeźwia moczary",
      page: 447,
      text: "Kiedy Żywiołak Moczarów zadaje obrażenia istocie, której wartość Życia jest równa lub mniejsza 1/3 jej wartości maksymalnej, Żywiołak może przywrócić 1 punkt Energii sobie lub innej istocie w promieniu do 6 j. Efekt może przywrócić maksymalnie 2 punkty Energii na turę.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Gdy Żywiołak Moczarów zrani cel z Życiem ≤1/3 maksymalnego, może dać 1 Energii sobie lub istocie w 6 j., do 2 na turę.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:ksiega_moczarow:glebia_mulu",
      kind: "ability",
      name: "Głębia Mułu",
      page: 448,
      text: "Zwiększa obrażenia „Bagiennego Podmuchu”, „Bagiennej Fali” i „Błotnistego Gejzeru” o 1d6-1. Jeśli twój Duch (SPT) jest większy lub równy 50, twoja „Bagienna Fala” nie wywołuje u sojuszników testu na Wytrzymałość.",
      combat: {
        passive: [
          {
            kind: "damage",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_moczarow:bagienny_podmuch",
            },
            amount: "1d6-1",
          },
          {
            kind: "damage",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_moczarow:bagienna_fala",
            },
            amount: "1d6-1",
          },
          {
            kind: "damage",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_moczarow:blotnisty_gejzer",
            },
            amount: "1d6-1",
          },
          {
            kind: "reminder",
            note: "Przy SPT ≥50 Bagienna Fala nie wymusza testu Wytrzymałości u sojuszników.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:ksiega_moczarow:bagno_nie_traci",
      kind: "ability",
      name: "Bagno nie traci!",
      page: 448,
      text: "Kiedy twój Żywiołak Moczarów umiera, zyskujesz +0,5 tury do wykonania w najbliższej turze (lub w obecnej, jeśli Żywiołak padł w czasie jej trwania).",
      combat: {
        pending: [
          {
            need: "trigger",
            note: "Śmierć Żywiołaka Moczarów dodaje 0,5 tury w obecnej turze, jeśli trwa, albo w najbliższej.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 1,
    },
    {
      id: "ability:ksiega_moczarow:bloto_ostateczne",
      kind: "ability",
      name: "Błoto Ostateczne",
      page: 447,
      text: "### Pasywna\nilekroć zadajesz obrażenia w cel, który jest spowolniony, te obrażenia są zwiększone o X wartości spowolnienia (X, Y). Zdolność nie daje korzyści, jeśli cel jest odporny na spowolnienie.\n\n### Aktywna\nWytwarzasz strefę błota, która spowalnia wszystkie cele na obszarze (nie licząc rzucającego i jego Żywiołaka Moczarów) (1,1) – efekt ten odświeża się co turę, o ile cel nie jest objęty innymi efektami spowolnienia. Jeśli istota była już spowolniona przed użyciem tej zdolności, wartość i czas tego spowolnienia (1,1) są dodawane do wartości spowolnienia, jakim objęty jest już cel.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Dodaj X do obrażeń w cel objęty Spowolnieniem (X,Y), jeśli cel nie jest na nie odporny.",
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 4,
      fields: {
        Typ: "natychmiastowe, obszarowe (33)",
        "Czas rzucania": "0,5 tury",
        Koszt: "7 Energii",
        Zasięg: "5",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 7,
          },
        ],
        range: {
          base: 5,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_moczarow:witalnosc_moczarow",
      kind: "ability",
      name: "Witalność Moczarów",
      page: 445,
      circle: 1,
      text: "### Pasywna\nkiedy używasz Punktu Przeznaczenia, by przerzucić wynik testu na „Wytrzymałość”, wykonujesz 2 rzuty i wybierasz korzystniejszy wynik.\n\n### Aktywna\nWzywasz moc Moczarów i otaczasz się osłoną, która utrzymuje się przez maksymalnie 3 tury. (licząc od kolejnej tury rzucającego, do końca ostatniej tury).",
      combat: {
        effect: { kind: "buff", duration: { turns: 4 }, bonuses: [] },
        pending: [
          {
            need: "buff",
            note: "Osłona 1d6+1/20 SPT przez 3 tury od kolejnej tury.",
          },
          {
            need: "reaction",
            note: "Punkt Przeznaczenia na Wytrzymałość pozwala wybrać lepszy z 2 rzutów.",
          },
        ],
      },
      activation: "pasywna/aktywna",
      fields: {
        Typ: "wzmocnienie, [[osłona|keyword:oslona]]",
        "Wartość Osłony": "1d6+1/20 SPT",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_moczarow:wiekszy_bo_na_bagiennym_nawozie",
      kind: "ability",
      name: "Większy, bo na bagiennym nawozie",
      page: 447,
      circle: 2,
      text: "### Pasywna\nŻywiołak Moczarów staje się istotą dużą. Jego maksymalne Życie wzrasta o +5.\n\n### Aktywna\nPrzywracasz Życie swojemu Żywiołakowi Moczarów. Liczy się jako akcja typu „Inne” względem użycia akcji w turze (dla tabeli Pecha nadal liczy się jako natychmiastowe). Liczy się jako akcja darmowa, jeśli zarówno wartość Życia Żywiołaka jak i Twoja są obecnie poniżej 1/2 wartości maksymalnej.",
      activation: "pasywna/aktywna",
      requirements: ["bonus „Bagienny Osiłek”, STA >/= 40"],
      combat: {
        passive: [
          {
            kind: "castTime",
            scope: {
              kind: "ability",
              abilityId:
                "ability:ksiega_moczarow:wiekszy_bo_na_bagiennym_nawozie",
            },
            castTime: { free: true },
            when: [
              { kind: "healthBelowPercent", percent: 50 },
              {
                kind: "judged",
                note: "Żywiołak Moczarów również poniżej połowy Życia.",
              },
            ],
          },
          {
            kind: "reminder",
            note: "Żywiołak Moczarów jest duży i ma +5 maksymalnego Życia. Leczenie liczy się do limitu akcji jako Inne.",
          },
        ],
      },
      fields: {
        Typ: "natychmiastowe",
        "Wartość leczenia": "1d6+1",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
        Zasięg: "10+1/20 PER",
        Szansa: "UM - 20",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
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
      requirementRules: [null],
    },
  ],
};

export default data;
