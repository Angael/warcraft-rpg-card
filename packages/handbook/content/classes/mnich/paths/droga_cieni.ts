import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mnich:droga_cieni",
    kind: "classPath",
    name: "Droga Cieni",
    page: 120,
    images: [
      {
        src: "/wiki/images/classPath/mnich_droga_cieni.avif",
        page: 120,
        width: 198,
        height: 200,
      },
      {
        src: "/wiki/images/classPath/mnich_droga_cieni_02.avif",
        page: 120,
        width: 557,
        height: 322,
      },
      {
        src: "/wiki/images/classPath/mnich_droga_cieni_03.avif",
        page: 120,
        width: 589,
        height: 721,
      },
    ],
    text: "",
    classId: "class:mnich",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mnich:droga_cieni:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 120,
        text: "",
        classPathId: "classPath:mnich:droga_cieni",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_cieni:1:wojownik_shado_pan",
          kind: "pathOption",
          name: "Wojownik Shado-Pan",
          page: 120,
          text: "Mnich zyskuje dostęp do zdolności 1-wszego i 2-giego Kręgu Księgi Mistrzostwa Cieni Łotra. Otrzymujesz zdolność „Szpon Ciemności” z tej Księgi.",
          classPathId: "classPath:mnich:droga_cieni",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:mistrzostwo_cieni:szpon_ciemnosci",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:mistrzostwo_cieni",
              maxCircle: 2,
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_cieni:1:opt_2",
          kind: "pathOption",
          name: "Morderczy Trening",
          page: 120,
          text: "Jeśli suma twojej Zręczności (AGY) i Żywotności (STA) wynosi co najmniej 70, możesz wykonywać w ciągu tury wiele akcji tego samego typu.",
          classPathId: "classPath:mnich:droga_cieni",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_cieni:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 120,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_cieni",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_cieni:4:opt_1",
          kind: "pathOption",
          name: "Wybierz 1 z poniższych:",
          page: 120,
          text: "Wybierz 1 z poniższych:",
          classPathId: "classPath:mnich:droga_cieni",
          level: 4,
        },
        {
          id: "pathOption:mnich:droga_cieni:4:wywazona_bron",
          kind: "pathOption",
          name: "Wyważona Broń",
          page: 120,
          text: "jeśli korzystasz z broni dwuręcznej, nadal możesz używasz zdolności, które wymagają posiadania przynajmniej 1 wolnej ręki. Kiedy spełnisz wymagania „Morderczego Treningu”, sukces akcji reakcji w zakresie 01-07 powoduje refundację akcji reakcji.",
          classPathId: "classPath:mnich:droga_cieni",
          level: 4,
        },
        {
          id: "pathOption:mnich:droga_cieni:4:szkolenie_w_walce_zasiegowej",
          kind: "pathOption",
          name: "Szkolenie w walce zasięgowej",
          page: 120,
          text: "Mnich zyskuje Mistrzostwo Broni Strzeleckiej (1 i 2). Zyskuje możliwość dokonania wymiany broni jako akcji darmowej [maksymalnie 3+1/5 poziomu razy dziennie]. Kiedy spełniasz wymagania „Morderczego Treningu”, możesz wykonać akcję „Celowanie” jako akcję darmową raz na turę.",
          classPathId: "classPath:mnich:droga_cieni",
          level: 4,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:mistrzostwo_broni_strzeleckiej",
              rank: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_cieni:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 120,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_cieni",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_cieni:7:opt_1",
          kind: "pathOption",
          name: "Wybierz 1 z poniższych:",
          page: 120,
          text: "Wybierz 1 z poniższych:",
          classPathId: "classPath:mnich:droga_cieni",
          level: 7,
        },
        {
          id: "pathOption:mnich:droga_cieni:7:przyczajony_tygrys",
          kind: "pathOption",
          name: "Przyczajony Tygrys",
          page: 120,
          text: "kiedy rozpoczynasz turę w [[ukryciu|skill:ukrycie]], zyskujesz bonus na sukces wszystkich akcji o wartości +5 do końca tury, a wszystkie obrażenia zadawane w tej turze rosną o 1.",
          classPathId: "classPath:mnich:droga_cieni",
          level: 7,
        },
        {
          id: "pathOption:mnich:droga_cieni:7:opt_3",
          kind: "pathOption",
          name: "Mistrzostwo w zabijaniu",
          page: 120,
          text: "Otrzymujesz dostęp do zdolności 1-wszego Kręgu z Księgi Zabójstwa Łotra. Otrzymujesz 2 PU do wydania na zdolności z tej Księgi.",
          classPathId: "classPath:mnich:droga_cieni",
          level: 7,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:zabojstwo",
              maxCircle: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_cieni:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 120,
        text: "",
        classPathId: "classPath:mnich:droga_cieni",
        level: 11,
      },
      options: [
        {
          id: "pathOption:mnich:droga_cieni:11:ruch_cieni",
          kind: "pathOption",
          name: "Ruch Cieni",
          page: 120,
          text: "zwiększa zasięg ruchów o +1/+1/+3. Możesz użyć 1 Punktu Przygotowania, by sprawić, że twój kolejny trafiony atak podstawowy lub strzał podstawowy zadał obrażenia [[przebijające|keyword:przebijajace]], jak również zyskać dodatkową 1 reakcję do początku kolejnej tury.",
          classPathId: "classPath:mnich:droga_cieni",
          level: 11,
          grants: [
            {
              kind: "movement",
              movement: 1,
              charge: 1,
              run: 3,
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_cieni:11:opt_2",
          kind: "pathOption",
          name: "+1 Punkt Przygotowania",
          page: 120,
          text: "+1 Punkt Przygotowania",
          classPathId: "classPath:mnich:droga_cieni",
          level: 11,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_cieni:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 120,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_cieni",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_cieni:16:zaslona_cieni",
          kind: "pathOption",
          name: "Zasłona Cieni",
          page: 120,
          text: "możesz użyć swojej bliskości z Cieniami, by wytworzyć na obszarze (3) z środkiem na twoim polu [jeśli jesteś istotą dużą, jest to obszar (4)] Strefę Mroku, która utrzymuje się 5 tur. Każda istota rozpoczynająca na niej turę, nie może wykonywać ataków okazji i zyskuje karę na sukces wszystkich akcji ofensywnych o wartości -15 [efekty utrzymują się do kolejnego początku jej tury]. Efekt to akcja darmowa o szansie na sukces równej UM+20 i koszcie 3 Energii. Można użyć zdolności raz na 5 tur [jeśli rzut na sukces zakończył się niepowodzeniem, możesz spróbować ponownie w następnej turze].",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "3 Energii",
            Szansa: "UM+20",
            Odnowienie: "raz na 5 tur",
          },
          classPathId: "classPath:mnich:droga_cieni",
          level: 16,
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
              every: 5,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:mnich:droga_cieni:16:skoczek",
          kind: "pathOption",
          name: "Skoczek",
          page: 120,
          text: "zyskujesz bonus do rzutów na „Akrobatykę” o wartości +10. Jeśli w czasie akcji „Szarża” przemieściłeś się przynajmniej 4 jednostki w linii prostej, zadaje ona dodatkowo 1d4+1 natychmiastowych obrażeń [[prawdziwych|keyword:prawdziwe]] [nie mnożą się przy trafieniu krytycznym].",
          classPathId: "classPath:mnich:droga_cieni",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_cieni:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 120,
        text: "",
        classPathId: "classPath:mnich:droga_cieni",
        level: 21,
      },
      options: [
        {
          id: "pathOption:mnich:droga_cieni:21:jednosc_z_cieniami",
          kind: "pathOption",
          name: "Jedność z Cieniami",
          page: 120,
          text: "zwiększa szansę na sukces „[[Ukrycia|skill:ukrycie]]” o 10. Jeśli posiadasz „Ukrycie (3)”, szansa na wykrycie Cię przy pomocy „Wyczucia Aury” spada do -50 [zamiast -20]. Wróg, który aktywnie próbuje Cię dostrzec „Spostrzegawczością”, otrzymuje karę o wartości -20.",
          classPathId: "classPath:mnich:droga_cieni",
          level: 21,
        },
        {
          id: "pathOption:mnich:droga_cieni:21:opt_2",
          kind: "pathOption",
          name: "+1 Punkt Przygotowania",
          page: 120,
          text: "+1 Punkt Przygotowania",
          classPathId: "classPath:mnich:droga_cieni",
          level: 21,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
