import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:hozeni",
    kind: "race",
    name: "Hozeni",
    page: 43,
    images: [
      {
        src: "/wiki/images/race/hozeni.avif",
        page: 43,
        width: 604,
        height: 698,
      },
    ],
    text: "### Prości Mieszkańcy Lasów\n\nHozeni to lud podobny do małp, dysponujący jednak większą od nich inteligencją. Rasa ta zamieszkuje Pandarię, z głównymi siedzibami obecnymi w Jadeitowym Lesie na wschodzie kontynentu, jednak osady Hozenów można spotkać na wielu wyspach Wielkiego Morza. Przedstawiciele tej rasy słyną z „niedojrzałego” zachowania, płatania dowcipów i wprowadzania zamętu, jednak też z poszukiwania radości w życiu. Przedstawiciele innych ras, którzy napotkali Hozenów opisują ich jako „Grupę 14-latków biegających i bawiących się w lasach”.\n\nHozeni byli niegdyś jedną z ras podporządkowanych przez straszliwych i brutalnych Mogu. Zbuntowali się oni jednak razem z Pandarenami i uwolnili się z niewoli rasy olbrzymów. Hozeni bardzo cenią sobie swobodę, jednak podchodzą z ciekawością do wszelkich obcych.",
    fields: {
      Rozmiar: "średni [1,2-1,6 m]",
      Języki: "wspólny, hozen, pandareński lub mogu",
      Przynależność: "Neutralne, Horda",
      "Cechy rasowe": "+3 AGY, +2 CHA, +2 PER, -2 INT",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "CHA",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "PER",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: -2,
      },
      {
        kind: "ability",
        abilityId: "ability:hozeni:zycie_na_drzewach",
      },
      {
        kind: "ability",
        abilityId: "ability:hozeni:malpia_ucieczka",
      },
      {
        kind: "ability",
        abilityId: "ability:hozeni:gibka_malpa",
      },
    ],
  },
  abilities: [
    {
      id: "ability:hozeni:zycie_na_drzewach",
      kind: "ability",
      name: "Życie na drzewach",
      page: 43,
      text: "kiedy istota wspina się, jej prędkość jest jednakowa z prędkością ruchu. Kiedy wykonujesz test na „Akrobatykę”, wykonujesz 2 rzuty i wybierasz korzystniejszy,",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Podczas wspinaczki poruszasz się z normalną prędkością ruchu.",
          },
        ],
        pending: [
          {
            need: "custom",
            note: "W teście Akrobatyki wybierasz korzystniejszy z 2 rzutów.",
          },
        ],
      },
    },
    {
      id: "ability:hozeni:malpia_ucieczka",
      kind: "ability",
      name: "Małpia Ucieczka",
      page: 43,
      text: "możesz wykonać specjalną akcję „Bieg” za 0,5 tury mniej. Jeśli wykorzystasz tą akcję, nie wywołasz ataków okazji, a wszystkie istoty na obszarze rozbłysku wokół punktu początkowego zostają spowolnione (2,1). Małpią Ucieczkę możesz wykonać jedynie jednokrotnie – potem, musisz zjeść 1 porcję dziennego prowiantu, by efektu można było użyć ponownie.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Specjalny Bieg skraca akcję o 0,5 tury, nie wywołuje ataków okazji i spowalnia (2,1) istoty w rozbłysku wokół punktu startu.",
          },
        ],
        pending: [
          {
            need: "counter",
            note: "Po 1 użyciu trzeba zjeść 1 porcję dziennego prowiantu, aby odnowić efekt.",
          },
        ],
      },
    },
    {
      id: "ability:hozeni:gibka_malpa",
      kind: "ability",
      name: "Gibka Małpa",
      page: 43,
      text: "rozpoczyna z umiejętnością „Unik (1)”. Zwiększa szansę na sukces „Uniku” o 3.",
      combat: {},
      grants: [
        {
          kind: "skillRank",
          skillId: "skill:unik",
          rank: 1,
        },
        {
          kind: "skillChance",
          skillId: "skill:unik",
          amount: 3,
        },
      ],
    },
  ],
  origins: [],
};

export default data;
