import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
    kind: "classPath",
    name: "Prawnik z Piekła Rodem",
    page: 156,
    images: [
      {
        src: "/wiki/images/classPath/czarnoksieznik_prawnik_z_piekla_rodem.avif",
        page: 156,
        width: 531,
        height: 652,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_prawnik_z_piekla_rodem_02.avif",
        page: 156,
        width: 515,
        height: 529,
      },
    ],
    text: "",
    classId: "class:czarnoksieznik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:czarnoksieznik:prawnik_z_piekla_rodem:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 156,
        text: "",
        classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
        level: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:1:magiczne_pakty",
          kind: "pathOption",
          name: "Magiczne Pakty",
          page: 156,
          text: "Prawnik jest przedstawicielem potężnej istoty zajmującej się zawieraniem umów i paktów – może być to np. Demon, Przedwieczna Istota. Prawnik otrzymuje dostęp do 1-wszego Kręgu Księgi Paktów, otrzymuje zdolność „Duchowe Transakcje” i 2 PU do wydania na inne zdolności tejże Księgi.",
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_paktow:duchowe_transakcje",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_paktow",
              maxCircle: 1,
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:ksiega_paktow"],
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:1:umowa_wspolpracy",
          kind: "pathOption",
          name: "Umowa Współpracy",
          page: 156,
          text: "możesz podpisać z chętną istotą umowę, o współpracy we wspólnym interesie. Istota zobowiązuje się działać na korzyść mocodawcy Prawnika i pomagać jego przedstawicielom (można dostosować dodatkowe warunki). W zamian, Prawnik może podpisywać z istotą Umowy z księgi Paktów bez konieczności zapłaty przez tą istotę.\n\nMożna podpisać umowę z maksymalnie 1/10 INT istotami na raz. Podpisanie umowy z kolejną istotą, zniesie efekt umowy z pierwszej. Umowa samoczynnie przestaje działać, jeśli istota wykona działanie sprzeczne z jej postanowieniem.",
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 1,
        },
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:1:prawnik",
          kind: "pathOption",
          name: "Prawnik",
          page: 156,
          text: "kiedy wykonujesz rzut na „Wiedzę o Świecie” dotyczący znajomości prawa, rzucasz dwa razy i wybierasz korzystniejszy wynik.",
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 1,
        },
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:1:opt_4",
          kind: "pathOption",
          name: "+2 INT, +4 PER",
          page: 156,
          text: "+2 INT, +4 PER",
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:prawnik_z_piekla_rodem:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 156,
        text: "",
        classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:4:adwokat",
          kind: "pathOption",
          name: "Adwokat",
          page: 156,
          text: "kiedy jeden z twoich sojuszników (którego widzisz i znajduje się w zasięgu do 10 j.) odnosi krytyczną porażkę na jednym z rzutów na sukces, możesz anulować efekty jego krytycznej porażki. Efektu możesz użyć raz na godzinę.",
          fields: {
            Zasięg: "10 j.",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 4,
          mechanics: {
            range: {
              base: 10,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:4:prokurator",
          kind: "pathOption",
          name: "Prokurator",
          page: 156,
          text: "kiedy wróg (widziany przez Prawnika, w zasięgu do 10 j.) odnosi porażkę na rzucie na sukces zdolności (o którym Prawnik wiedział), może nałożyć na niego karę, którą otrzymałby w razie rzutu o wartości 99. Efektu można użyć raz na godzinę.",
          fields: {
            Zasięg: "10 j.",
          },
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 4,
          mechanics: {
            range: {
              base: 10,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:prawnik_z_piekla_rodem:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 156,
        text: "",
        classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:7:zlotousty",
          kind: "pathOption",
          name: "Złotousty",
          page: 156,
          text: "zwiększa twoją Charyzmę (CHA) o 1/5 Inteligencji (INT). Jeśli posiadasz co najmniej 40 bazowej Charyzmy, otrzymujesz +3 PU do wydania na zdolności z Księgi Paktów.",
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 7,
          grants: [
            {
              kind: "abilityPoints",
              amount: 0,
              schoolIds: ["abilitySchool:ksiega_paktow"],
              per: { of: "baseCHA", every: 40, times: 3, max: 3 },
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 0,
              per: { of: "INT", every: 5 },
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:7:jeden_swiadek_zaden_swiadek",
          kind: "pathOption",
          name: "Jeden świadek, żaden świadek",
          page: 156,
          text: "jeśli w zasięgu 7 j. od Prawnika znajduje się maksymalnie 1 przeciwnik, możesz jako darmową akcję o koszcie 2 Energii zadać mu 1d4+1/20 PER obrażeń [[prawdziwych|keyword:prawdziwe]]. Można użyć maksymalnie raz na turę.",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "2 Energii",
            Zasięg: "7 j.",
          },
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 7,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
            range: {
              base: 7,
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:prawnik_z_piekla_rodem:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 156,
        text: "",
        classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:13:twarde_prawo_ale_prawo",
          kind: "pathOption",
          name: "Twarde Prawo, ale prawo",
          page: 156,
          text: "za każdy aktywny Pakt, Prawnik otrzymuje +1 maksymalnego Życia. Jeśli aktywne są przynajmniej 3 pakty, otrzymujesz +1 Pancerza.",
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 13,
        },
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:13:osobisty_sekretarz",
          kind: "pathOption",
          name: "Osobisty Sekretarz",
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: -1,
              when: {
                active:
                  "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:13:osobisty_sekretarz",
              },
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 3,
              when: {
                active:
                  "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:13:osobisty_sekretarz",
              },
            },
          ],
          page: 156,
          text: "możesz przyzywać Impa Biurkowego. Kiedy Imp ten jest przywołany, zmniejsza maksymalną Energię postaci o 1, ale zwiększa współczynnik doświadczenia o 3% i Percepcję (PER) o 3. Imp znika dopiero gdy zostanie celowo odwołany [0,5 tury, akcja typu inne] lub Prawnik utraci przytomność lub zginie.",
          summons: [
            { text: "Impa Biurkowego", creatures: ["creature:imp_biurkowy"] },
          ],
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 13,
        },
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:13:cieniste_umowy",
          kind: "pathOption",
          name: "Cieniste umowy",
          page: 156,
          text: "możesz używać „Ponurego Paktu” nawet jeśli demon wykonywał akcje w tej turze. Użycie „Ponurego Paktu” daje również połowę wartości [[osłony|keyword:oslona]] wszystkim istotom, które objęte są dowolnym paktem z Czarnoksiężnikiem.",
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:prawnik_z_piekla_rodem:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 156,
        text: "",
        classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
        level: 17,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:17:in_dubio_pro_reo",
          kind: "pathOption",
          name: "In dubio, pro reo",
          page: 156,
          text: "sojusznik [nie Prawnik] objęty Paktem może raz dziennie wybrać, by dowolny wykonany rzut wykonać dwa razy i wybrać lepszy wynik. Decyzja musi zostać podjęta przed rzutem.",
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 17,
        },
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:17:opt_2",
          kind: "pathOption",
          name: "+2 INT, +1 PER, +1 CHA",
          page: 156,
          text: "+2 INT, +1 PER, +1 CHA",
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 17,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 1,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:prawnik_z_piekla_rodem:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 156,
        text: "",
        classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
        level: 21,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:21:aut_dedere_aut_iudicare",
          kind: "pathOption",
          name: "Aut dedere, aut iudicare",
          page: 156,
          text: "gdy w zasięgu do 10 j. istota traci przytomność, możesz jako reakcję zadać jej 1d10+4 punktów obrażeń, lub uleczyć za tę wartość. Efektu można użyć raz na godzinę.",
          fields: {
            Typ: "reakcja",
            Zasięg: "10 j.",
          },
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 21,
          mechanics: {
            range: {
              base: 10,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
        {
          id: "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:21:periculum_es_emptoris",
          kind: "pathOption",
          name: "Periculum es emptoris",
          page: 156,
          text: "zmniejsza koszt wszystkich Paktów o 1 SP (żaden pakt nie może kosztować jednak mniej niż 1 SP).",
          classPathId: "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
          level: 21,
          grants: [
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:ksiega_paktow",
              ops: [
                {
                  op: "addCost",
                  resource: "patronFavor",
                  amount: -1,
                  minimum: 1,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
