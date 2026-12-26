import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:kaplan_banku_swiatowego",
    kind: "classPath",
    name: "Kapłan Banku Światowego",
    page: 113,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_kaplan_banku_swiatowego.avif",
        page: 113,
        width: 469,
        height: 469,
      },
      {
        src: "/wiki/images/classPath/kaplan_kaplan_banku_swiatowego_02.avif",
        page: 113,
        width: 523,
        height: 534,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:kaplan_banku_swiatowego:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 113,
        text: "",
        classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_banku_swiatowego:1:wyczucie_pieniadza",
          kind: "pathOption",
          name: "Wyczucie Pieniądza",
          page: 113,
          text: "zyskujesz „Wyczucie Aury (2)”. Możesz używać umiejętności „Wyczucie Aury”, by wyczuć przybliżoną wartość majątku, jaki posiada dana istota.",
          classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:wyczucie_aury",
              rank: 2,
              firstRank: 2,
            },
          ],
        },
        {
          id: "pathOption:kaplan:kaplan_banku_swiatowego:1:zasieg_pieniadza",
          kind: "pathOption",
          name: "Zasięg Pieniądza",
          page: 113,
          text: "jeśli posiadasz przy sobie przynajmniej 10 srebrnych monet, zasięg twoich zdolności wzrasta o +1 j. (jeśli posiadasz co najmniej 1 złotą monetę, bonus ten wzrasta do +2 j.).",
          classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
          level: 1,
        },
        {
          id: "pathOption:kaplan:kaplan_banku_swiatowego:1:targowanie",
          kind: "pathOption",
          name: "Targowanie",
          page: 113,
          text: "Otrzymujesz umiejętność „Targowanie (1 i 2)”.",
          classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:targowanie",
              rank: 2,
            },
          ],
        },
        {
          id: "pathOption:kaplan:kaplan_banku_swiatowego:1:2_cha_2_agy",
          kind: "pathOption",
          name: "+2 CHA, +2 AGY",
          page: 113,
          text: "+2 CHA, +2 AGY",
          classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_banku_swiatowego:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 113,
        text: "",
        classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
        level: 4,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_banku_swiatowego:4:slowo_mocy_inflacja",
          kind: "pathOption",
          name: "Słowo Mocy: Inflacja",
          page: 113,
          text: "postać może poświęcić 2 Punkty Przygotowania, by przeprowadzić 10 minutowe nabożeństwo z szansą na sukces 91% - jeśli zda, wytwarza ona ilość monet (według tabeli), która spełnia wszystykie wymogi autentyczności.",
          classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
          level: 4,
          refs: ["table:inflacji"],
        },
        {
          id: "pathOption:kaplan:kaplan_banku_swiatowego:4:slowo_mocy_deflacja",
          kind: "pathOption",
          name: "Słowo Mocy: Deflacja",
          page: 113,
          text: "postać poświęca 1 monetę, by zyskać bonus do końca obecnego dnia (bonus zależny od jakości poświęconej monety):\n- moneta miedziana - +1 do wszystkich Cech;\n- moneta srebra - +3 do wszystkich Cech;\n- moneta złota - +6 wszystkich Cech, +1 do Pancerza, +3 do Szybkości.\n\nJest to darmowa akcja pewna. Bonusy zapewniane przez „Słowo Mocy: Deflacja” nie kumulują się.",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "1 moneta",
            Szansa: "pewne",
          },
          classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
          level: 4,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_banku_swiatowego:10",
        kind: "pathLevel",
        name: "Poziom 10",
        page: 113,
        text: "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego]:",
        classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
        level: 10,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_banku_swiatowego:10:swiete_slowo_zwrot_podatku",
          kind: "pathOption",
          name: "Święte Słowo: Zwrot Podatku",
          page: 113,
          text: "[„Zawierzenie Światłu”] – postać przywraca wybranemu celowi połowę brakujących punktów Życia, Energii, Kondycji i Punktów Przygotowania. Jest to pewna akcja typu „natychmiastowe” o czasie rzucania 0,5 tury. Można użyć raz na godzinę.",
          classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
          level: 10,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
        {
          id: "pathOption:kaplan:kaplan_banku_swiatowego:10:slowo_mocy_lokata",
          kind: "pathOption",
          name: "Słowo Mocy: Lokata",
          page: 113,
          text: "[„Służba Dyscyplinarna”] – na początku walki możesz zaproponować chętnym istotom (nie sobie) w zasięgu do 10 j. poświęcenie punktów Energii lub Kondycji o wartości 1+1/10 CHA (Kapłana).\n\nPocząwszy od 8-1/15 CHA tury walki (min. tura 3) wszystkie istoty, które złożyły „lokatę” będą regenerować +1/20 CHA (Kapłana) punktów poświęconego zasobu na początku swojej tury. Efekt utrzymuje się do końca walki.",
          classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
          level: 10,
        },
        {
          id: "pathOption:kaplan:kaplan_banku_swiatowego:10:slowo_cienia_wyzysk",
          kind: "pathOption",
          name: "Słowo Cienia: Wyzysk",
          page: 113,
          text: "[„Objęcia Cieni”] – kiedy zadajesz obrażenia zdolnością z Księgi Cienia, generujesz 1 ładunek „Wyzysku” (zdolności typu obszarowe i grad mogą nałożyć maksymalnie 1 ładunek). Ładunki resetują się w ciągu 1 ładunek na minutę poza walką.\n\nPostać może użyć 4 ładunków, by (jako akcja natychmiastowa, pewna, darmowa, zasięg: 10 j.) zadać celowi 1d4+1/15 SPT obrażeń [[prawdziwych|keyword:prawdziwe]] i przywrócić sobie tyle samo punktów Życia (jeśli postać posiada maksymalną ilość punktów Życia, zamiast tego przywraca punkty Energii).\n\nPostać może poświęcić 6 ładunków, by przywrócić sobie 1 Punkt Przygotowania (nie więcej niż 1 na dzień).",
          classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
          level: 10,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_banku_swiatowego:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 113,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
        level: 14,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_banku_swiatowego:14:deszcz_monet",
          kind: "pathOption",
          name: "Deszcz Monet",
          page: 113,
          text: "zsyłasz na cel lawinę duchowych monet. Można użyć 1 raz na 4 tury. Jeśli zdolność zada obrażenia wszystkimi 4 instancjami obrażeń gradu, regenerujesz 1 Punkt Przygotowania sobie lub sojusznikowi w zasięgu do 10 j. – nie więcej niż 1 Punkt Przygotowania na istotę na dzień.",
          classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
          level: 14,
          fields: {
            Typ: "natychmiastowe, grad, przebijające",
            Obrażenia: "1d4+1/15 CHA",
            "Czas rzucania": "0,5 tury",
            Zasięg: "10 j.",
            Szansa: "UM",
          },
          mechanics: {
            range: {
              base: 10,
            },
            castTime: {
              turns: 0.5,
            },
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:kaplan:kaplan_banku_swiatowego:14:slowo_mocy_ubezpieczenie",
          kind: "pathOption",
          name: "Słowo Mocy: Ubezpieczenie",
          page: 113,
          text: "możesz wykonać nabożeństwo o czasie trwania 10 minut, w trakcie którego poświęcasz 10 srebrnych monet.\n\nKiedy masz umrzeć lub stracić przytomność, możesz zamiast tego aktywować efekt nabożeństwa, by otrzymać [[osłonę|keyword:oslona]] o wartości 10+1/5 CHA + 1/10 SPT, która utrzyma się do końca twojej najbliższej tury. Efekt nabożeństwa utrzymuje się do końca dnia lub użycia jego efektu. Jeśli postać nie aktywowała w ciągu dnia efektu osłony, koszt w kolejnym dniu zostaje obniżony o -1/20 CHA srebra.",
          classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
          level: 14,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_banku_swiatowego:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 113,
        text: "",
        classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
        level: 21,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_banku_swiatowego:21:zywiolak_pieniadza",
          kind: "pathOption",
          name: "Żywiołak Pieniądza",
          page: 113,
          text: "możesz przywołać potężnego Żywiołaka Pieniądza, który będzie walczył po twojej stronie przez najbliższą minutę. Moc Żywiołaka będzie zależna od twojej Charyzmy i posiadanego majątku. Można użyć raz na godzinę.",
          summons: [
            {
              text: "Żywiołaka Pieniądza",
              creatures: ["creature:zywiolak_pieniadza_przywolany"],
            },
          ],
          classPathId: "classPath:kaplan:kaplan_banku_swiatowego",
          level: 21,
          fields: {
            Typ: "przywołanie",
            Koszt: "10 Energii",
            "Czas rzucania": "0,5 tury",
            Zasięg: "5 j.",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 10,
              },
            ],
            range: {
              base: 5,
            },
            castTime: {
              turns: 0.5,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
