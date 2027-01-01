import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:druid:mowca_lasu",
    kind: "classPath",
    name: "Mówca Lasu",
    page: 129,
    images: [
      {
        src: "/wiki/images/classPath/druid_mowca_lasu.avif",
        page: 129,
        width: 560,
        height: 730,
      },
    ],
    text: "",
    classId: "class:druid",
  },
  levels: [
    {
      level: {
        id: "pathLevel:druid:mowca_lasu:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 129,
        text: "",
        classPathId: "classPath:druid:mowca_lasu",
        level: 1,
      },
      options: [
        {
          id: "pathOption:druid:mowca_lasu:1:wyparcie_dzikosci",
          kind: "pathOption",
          name: "Wyparcie Dzikości",
          page: 129,
          text: "tracisz dostęp do zdolności z Księgi Dzikości Druida.",
          classPathId: "classPath:druid:mowca_lasu",
          level: 1,
          grants: [
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:dzikosc",
            },
          ],
        },
        {
          id: "pathOption:druid:mowca_lasu:1:forma_drzewca",
          kind: "pathOption",
          name: "Forma Drzewca",
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 2,
              when: { active: "pathOption:druid:mowca_lasu:1:forma_drzewca" },
            },
            {
              kind: "armor",
              amount: 1,
              when: { active: "pathOption:druid:mowca_lasu:1:forma_drzewca" },
            },
            {
              kind: "movement",
              movement: -1,
              charge: -1,
              run: -1,
              when: { active: "pathOption:druid:mowca_lasu:1:forma_drzewca" },
            },
          ],
          page: 129,
          text: "możesz przemienić się w formę Drzewca. Powrót do postaci bazowej podstawowej zabiera 1 turę.",
          classPathId: "classPath:druid:mowca_lasu",
          level: 1,
          fields: {
            Typ: "transformacja",
            "Czas rzucania": "1 tura",
            Szansa: "pewne",
          },
          mechanics: {
            castTime: {
              turns: 1,
            },
          },
        },
        {
          id: "pathOption:druid:mowca_lasu:1:jednosc_z_lasem",
          kind: "pathOption",
          name: "Jedność z Lasem",
          page: 129,
          text: "twoje Sadzonki mają +15 do szansy na obudzenie się.",
          classPathId: "classPath:druid:mowca_lasu",
          level: 1,
        },
        {
          id: "pathOption:druid:mowca_lasu:1:3_spt_2_sta",
          kind: "pathOption",
          name: "+3 SPT, +2 STA",
          page: 129,
          text: "+3 SPT, +2 STA",
          classPathId: "classPath:druid:mowca_lasu",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:mowca_lasu:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 129,
        text: "",
        classPathId: "classPath:druid:mowca_lasu",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:mowca_lasu:4:tarcza_cierni",
          kind: "pathOption",
          name: "Tarcza cierni",
          page: 129,
          text: "[[Osłona|keyword:oslona]] zapewniana przez „Gniew” obejmuje dodatkowo do 3 twoich Sadzonek lub Drzewców w zasięgu. Jeśli osłona zapewniana przez „Gniew” zostanie zniszczona przez wroga, wystrzeliwuje pocisk zadający 1d4+1 obrażeń [[prawdziwych|keyword:prawdziwe]] najbliższemu wrogowi (do 3 j.).",
          classPathId: "classPath:druid:mowca_lasu",
          level: 4,
        },
        {
          id: "pathOption:druid:mowca_lasu:4:kora_z_zelaza",
          kind: "pathOption",
          name: "Kora z Żelaza",
          page: 129,
          text: "zyskujesz zdolności „Żelaznokora Skóra” z księgi Dzikości. Obejmuje ona formę Drzewca. Zwiększa ona wraz z pancerzem również [[Odporność na Magię|keyword:odpornosc_na_magie]], o tę samą wartość.",
          classPathId: "classPath:druid:mowca_lasu",
          level: 4,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:dzikosc:zelaznokora_skora",
            },
          ],
        },
        {
          id: "pathOption:druid:mowca_lasu:4:pobudzenie_do_zycia",
          kind: "pathOption",
          name: "Pobudzenie do życia",
          page: 129,
          text: "rzut na sukces zdolności lub ataku podstawowego w zakresie krytycznym skróci czas rzucania kolejnego „Gwałtownego Wzrostu” o 0,5 tury. Zwiększa szansę na trafienie krytyczne o 3%.",
          classPathId: "classPath:druid:mowca_lasu",
          level: 4,
          grants: [{ kind: "derivedStat", stat: "criticalChance", amount: 3 }],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:mowca_lasu:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 129,
        text: "",
        classPathId: "classPath:druid:mowca_lasu",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:mowca_lasu:8:zalesianie",
          kind: "pathOption",
          name: "Zalesianie",
          page: 129,
          text: "na początku każdej tury na wybranym polu w zasięgu do 3 j. od Druida może wyrosnąć nieaktywna Sadzonka. Efekt ten trwa 5 tur. Można użyć go raz na godzinę jako darmowej akcji typu „Inne”. Rzut na obudzenie Sadzonki w zakresie trafienia krytycznego daje jej dodatkowo 0,5 tury w najbliższej turze.",
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Zasięg: "3 j.",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:druid:mowca_lasu",
          level: 8,
          mechanics: {
            range: {
              base: 3,
            },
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
          id: "pathOption:druid:mowca_lasu:8:szybkie_ukorzenienie",
          kind: "pathOption",
          name: "Szybkie ukorzenienie",
          page: 129,
          text: "usuwa karę do zasięgu ruchów formy Drzewca. Przejście w formę Drzewca oraz powrót do postaci bazowej zajmują jedynie 0,5 tury.",
          classPathId: "classPath:druid:mowca_lasu",
          level: 8,
        },
        {
          id: "pathOption:druid:mowca_lasu:8:wladca_drzew",
          kind: "pathOption",
          name: "Władca Drzew",
          page: 129,
          text: "możesz zwiększyć koszt „Rzutu Sadzonką” do 3 Energii, by mogła ona objąć dodatkowo 1 cel w zasięgu. Rzut na sukces odbywa się osobno dla każdego celu.",
          classPathId: "classPath:druid:mowca_lasu",
          level: 8,
        },
        {
          id: "pathOption:druid:mowca_lasu:8:rozkwit",
          kind: "pathOption",
          name: "Rozkwit",
          page: 129,
          text: "jeśli posiadasz co najmniej 5 Sadzonek (obudzonych lub nie), twoje zdolności leczące leczą o 1 punkt Życia więcej, a ich koszt Energii jest zmniejszony o 1.",
          classPathId: "classPath:druid:mowca_lasu",
          level: 8,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:mowca_lasu:15",
        kind: "pathLevel",
        name: "Poziom 15",
        page: 129,
        text: "",
        classPathId: "classPath:druid:mowca_lasu",
        level: 15,
      },
      options: [
        {
          id: "pathOption:druid:mowca_lasu:15:przyjaciel_zieleni",
          kind: "pathOption",
          name: "Przyjaciel Zieleni",
          page: 129,
          text: "zyskujesz talent „Drzewiec” 15tego poziomu Druida. Możesz zamienić jedną obudzoną Sadzonkę w Drzewca (zamiast używać okolicznego drzewa).",
          classPathId: "classPath:druid:mowca_lasu",
          level: 15,
        },
        {
          id: "pathOption:druid:mowca_lasu:15:lesna_armia",
          kind: "pathOption",
          name: "Leśna Armia",
          page: 129,
          text: "twoje Sadzonki i Drzewce trwają 1 turę dłużej, mają +10 szansy na trafienie oraz ich obrażenia od ataku podstawowego zwiększają się o 2. Bonusy te są podwajane, jeśli walczysz w środowisku roślinnym.",
          classPathId: "classPath:druid:mowca_lasu",
          level: 15,
        },
        {
          id: "pathOption:druid:mowca_lasu:15:2_spt_2_sta",
          kind: "pathOption",
          name: "+2 SPT, +2 STA",
          page: 129,
          text: "+2 SPT, +2 STA",
          classPathId: "classPath:druid:mowca_lasu",
          level: 15,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:mowca_lasu:19",
        kind: "pathLevel",
        name: "Poziom 19",
        page: 129,
        text: "",
        classPathId: "classPath:druid:mowca_lasu",
        level: 19,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:mowca_lasu:19:rozsiewanie",
          kind: "pathOption",
          name: "Rozsiewanie",
          page: 129,
          text: "otrzymujesz zdolność „Nasionka”. „Rzut Sadzonką”, ataki podstawowe Sadzonek i Drzewców nakładają na cel ładunek „Nasionek”. Ataki podstawowe Druida nakładają 2 ładunki „Nasionek” przy zadaniu obrażeń celowi (wykonano rzut na obrażenia).\n\nRaz na 4 tury, jako akcje darmową, możesz zniszczyć obudzoną Sadzonkę (która nie wykonała jeszcze akcji w tej turze), by nałożyć po 4 ładunki „Nasionek” na wszystkie istoty na obszarze [[rozbłysku|keyword:rozblysk]] wokół niej.",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na 4 tury",
          },
          classPathId: "classPath:druid:mowca_lasu",
          level: 19,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:odnowienie:nasionka",
            },
          ],
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:druid:mowca_lasu:19:namaszczenie_matecznika",
          kind: "pathOption",
          name: "Namaszczenie Matecznika",
          page: 129,
          text: "przy użyciu „Daru Dzikich Ostępów”, jego efekt obejmuje również Druida. W czasie trwania tej zdolności, obrażenia „Drewnianego Młota” zwiększają się do 3+1/10 SPT, jak również przy zadaniu obrażeń (wykonano rzut na obrażenia) przywołują 1 Sadzonkę w zasięgu do 5j.\n\nRaz na 4 tury, możesz zniszczyć obudzoną Sadzonkę (która nie wykonała jeszcze akcji w tej turze), by móc wykonać nadliczbową akcję reakcji w tej turze.",
          summons: [{ text: "1 Sadzonkę", creatures: ["creature:sadzonka"] }],
          fields: {
            Odnowienie: "raz na 4 tury",
          },
          classPathId: "classPath:druid:mowca_lasu",
          level: 19,
          mechanics: {
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:druid:mowca_lasu:19:forma_pradrzewca",
          kind: "pathOption",
          name: "Forma Pradrzewca",
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 10,
              when: { active: "pathOption:druid:mowca_lasu:1:forma_drzewca" },
            },
            {
              kind: "movement",
              movement: 2,
              charge: 4,
              run: 6,
              fixed: true,
              when: { active: "pathOption:druid:mowca_lasu:1:forma_drzewca" },
            },
          ],
          page: 129,
          text: "w formie Drzewca przyjmujesz rozmiar duży, zwiększa bonus do Życia do +12, a zasięg ruchów wynosi stałe, niemodyfikowalne 2/4/6. Obrażenia zwiększają się do 1d8+1/15 SPT, a „Drewniany Młot” sprawia, że atak nim wzmocniony w zakresie trafienia krytycznego powoduje [[Ogłuszenie|keyword:ogluszenie_x]] (0).\n\nPonadto, raz na 4 tury (jako akcja darmowa) możesz zniszczyć obudzoną Sadzonkę (która nie wykonała jeszcze akcji w tej turze), by odzyskać 2d4+1/10 STA Życia.",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na 4 tury",
          },
          classPathId: "classPath:druid:mowca_lasu",
          level: 19,
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
