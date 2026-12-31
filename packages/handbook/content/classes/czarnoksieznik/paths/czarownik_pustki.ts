import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:czarnoksieznik:czarownik_pustki",
    kind: "classPath",
    name: "Czarownik Pustki",
    page: 157,
    images: [
      {
        src: "/wiki/images/classPath/czarnoksieznik_czarownik_pustki.avif",
        page: 157,
        width: 476,
        height: 445,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_czarownik_pustki_02.avif",
        page: 157,
        width: 508,
        height: 455,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_czarownik_pustki_03.avif",
        page: 157,
        width: 576,
        height: 598,
      },
    ],
    text: "",
    classId: "class:czarnoksieznik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:czarnoksieznik:czarownik_pustki:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 157,
        text: "",
        classPathId: "classPath:czarnoksieznik:czarownik_pustki",
        level: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:1:pomioty_pustki",
          kind: "pathOption",
          name: "Pomioty Pustki",
          page: 157,
          text: "kiedy miałbyś przywołać Impa, przywołujesz Pomiota Pustki. Wszystkie efekty, zdolności, talenty wzmacniające Impy będą wzmacniać Pomioty Pustki.",
          summons: [
            { text: "Pomiota Pustki", creatures: ["creature:pomiot_pustki"] },
          ],
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 1,
        },
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:1:pustka_w_umysle",
          kind: "pathOption",
          name: "Pustka w Umyśle",
          page: 157,
          text: "na poziomie 10-tym, Czarownik nie może wybrać żadnego talentu.",
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 1,
          grants: [
            {
              kind: "talentLoss",
              levels: [10],
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:1:ksiega_cienia",
          kind: "pathOption",
          name: "Księga Cienia",
          page: 157,
          text: "zyskujesz dostęp do zdolności 1-wszego i 2-giego Kręgu księgi Cienia Kapłana.",
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:cien",
              maxCircle: 2,
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:1:niespetany_wedrowiec",
          kind: "pathOption",
          name: "Niespętany Wędrowiec",
          page: 157,
          text: "Czarownik otrzymuje zdolność „[[Przywołanie|keyword:przywolanie]] Pomniejszego Demona”. Zdolność ta zawsze przyzwie Wędrowca Pustki. Zwiększa szansę na blok tej istoty o dodatkowe 5.",
          summons: [
            {
              text: "Wędrowca Pustki",
              creatures: ["creature:wedrowiec_pustki"],
            },
          ],
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:demonologia:przywolanie_pomniejszego_demona",
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:1:opt_5",
          kind: "pathOption",
          name: "+4 SPT",
          page: 157,
          text: "+4 SPT",
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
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
        id: "pathLevel:czarnoksieznik:czarownik_pustki:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 157,
        text: "",
        classPathId: "classPath:czarnoksieznik:czarownik_pustki",
        level: 4,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:4:energia_z_pustki",
          kind: "pathOption",
          name: "Energia z pustki",
          page: 157,
          text: "możesz używać zdolności bez kosztu Energii. Zamiast tego generujesz ilość punktów [[Szaleństwa|keyword:szalenstwo]] o wartości kosztu Energii zdolności.",
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 4,
        },
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:4:szalenstwo_duchow",
          kind: "pathOption",
          name: "Szaleństwo Duchów",
          page: 157,
          text: "zwiększa Życie twoich istot przywołanych się o 1/20 twojego [[Szaleństwa|keyword:szalenstwo]]. Zwiększa szansę na atak Wędrowca Pustki o 10.",
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:czarownik_pustki:10",
        kind: "pathLevel",
        name: "Poziom 10",
        page: 157,
        text: "",
        classPathId: "classPath:czarnoksieznik:czarownik_pustki",
        level: 10,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:10:wyssanie_umyslu",
          kind: "pathOption",
          name: "Wyssanie Umysłu",
          page: 157,
          text: "przy użyciu zdolności „Wyssanie Życia” darmowy test odbywa się na Wytrzymałość lub Koncentrację (wybierany jest niższy próg). Jeśli cel nie zda, poza dodatkowymi obrażeniami, zostanie Wyciszony. Dodatkowo zwiększa obrażenia tej zdolności do 1d8+1/15 INT, a jej zasięg o 3.",
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 10,
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:cierpienie:wyssanie_zycia",
              ops: [
                {
                  op: "addRange",
                  amount: 3,
                },
                { op: "setValue", value: "damage", formula: "1d8+1/15 INT" },
              ],
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:10:zaczerpniecie_obledu",
          kind: "pathOption",
          name: "Zaczerpnięcie Obłędu",
          page: 157,
          text: "zdolność „Zaczerpnięcie Życia” przywraca dodatkową Energię o wartości 1/25 twojego [[Szaleństwa|keyword:szalenstwo]].",
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 10,
        },
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:10:wladca_pustki",
          kind: "pathOption",
          name: "Władca Pustki",
          page: 157,
          text: "pasywnie zwiększa szansę na sukces ataków Pomiotów Pustki o 5.\n\nRaz na godzinę możesz wzmocnić swojego Wędrowca Pustki. Urośnie on do dużego rozmiaru, obrażenia ataku podstawowego wzrosną o 2, a jego życie wzrośnie o 5. Będzie zadawał wszystkim istotom wokół siebie 1 punkt [[prawdziwych|keyword:prawdziwe]] obrażeń i uzdrawiał się za wartość zadanych obrażeń. Szansa na sukces akcji wszystkich Pomiotów Pustki w promieniu 5 j. od Władcy Pustki wzrośnie o 5.\n\n[[Przemiana|keyword:przemiana]] jest akcją darmową o pewnym sukcesie i trwa 10 tur.",
          fields: {
            "Czas rzucania": "darmowe",
            Szansa: "pewne",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 10,
          mechanics: {
            castTime: {
              free: true,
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
        id: "pathLevel:czarnoksieznik:czarownik_pustki:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 157,
        text: "",
        classPathId: "classPath:czarnoksieznik:czarownik_pustki",
        level: 14,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:14:skraj_poczytalnosci",
          kind: "pathOption",
          name: "Skraj Poczytalności",
          page: 157,
          text: "kiedy poziom [[Szaleństwa|keyword:szalenstwo]] osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może zwiększyć się powyżej tego poziomu.\n\nZamiast tego, za każdym razem, kiedy masz otrzymać kolejne punkty Szaleństwa, wykonujesz Trudny Test na Szaleństwo. Jeśli go zdasz, otrzymasz 1 punkt [[prawdziwych|keyword:prawdziwe]] obrażeń za każdy nadliczbowy punkt Szaleństwa. Jeśli nie zdasz natomiast tego testu, szansa na sukces wszystkich akcji do końca dnia spada o 5 [kumuluje się].",
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 14,
        },
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:14:wzmocnienie_pustki",
          kind: "pathOption",
          name: "Wzmocnienie Pustki",
          page: 157,
          text: "obrażenia Wędrowca Pustki wzrastają o 1/20 twojego [[Szaleństwa|keyword:szalenstwo]]. Obrażenia Pomiotów Pustki wzrastają o 1/33 twojego szaleństwa.",
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 14,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:czarownik_pustki:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 157,
        text: "",
        classPathId: "classPath:czarnoksieznik:czarownik_pustki",
        level: 18,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:18:koszmary_z_pustki",
          kind: "pathOption",
          name: "Koszmary z Pustki",
          page: 157,
          text: "wydłuża czas [[przywołania|keyword:przywolanie]] Pomiotów Pustki o 1 turę. Raz na dzień zyskujesz możliwość przywołania potężnego Ogara Pustki. Jest to pewna akcja o czasie rzucania 1 tury. Utrzymuje się maksymalnie 10 tur.",
          summons: [
            { text: "Ogara Pustki", creatures: ["creature:ogar_pustki"] },
          ],
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 18,
        },
        {
          id: "pathOption:czarnoksieznik:czarownik_pustki:18:swiadek_nienazwanego",
          kind: "pathOption",
          name: "Świadek Nienazwanego",
          page: 157,
          text: "zyskujesz dostęp do zdolności 3-ciego Kręgu z Księgi Cienia Kapłana. Zyskujesz zdolność „Forma Cieni” wraz z efektami wszystkich „Awansów”.",
          classPathId: "classPath:czarnoksieznik:czarownik_pustki",
          level: 18,
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:cien",
              circle: 3,
            },
            {
              kind: "ability",
              abilityId: "ability:cien:forma_cienia",
              advancesFrom: "all",
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
