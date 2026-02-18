import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_FURBOLGI_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Życie na drzewach",
        description:
          "kiedy istota wspina się, jej prędkość jest jednakowa z prędkością ruchu. Kiedy wykonujesz test na „Akrobatykę”, wykonujesz 2 rzuty i wybierasz korzystniejszy,",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Małpia Ucieczka",
        description:
          "możesz wykonać specjalną akcję „Bieg” za 0,5 tury mniej. Jeśli wykorzystasz tą akcję, nie wywołasz ataków okazji, a wszystkie istoty na obszarze rozbłysku wokół punktu początkowego zostają spowolnione (2,1). Małpią Ucieczkę możesz wykonać jedynie jednokrotnie – potem, musisz zjeść 1 porcję dziennego prowiantu, by efektu można było użyć ponownie.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Gibka Małpa",
        description:
          "rozpoczyna z umiejętnością „Unik (1)”. Zwiększa szansę na sukces „Uniku” o 3.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dar Ursola",
        description:
          "zyskujesz 2 PU do wydania na zdolności 1-wszego Kręgu z jednej z poniższych Ksiąg: „Ziemi” Szamana, „Odnowienia” Druida lub „Cienia” Kapłana. Na poziomie 10-tym, możesz otrzymać jedną zdolność aktywną 2-giego Kręgu z tej samej Księgi. Jeśli nie masz dostępu do zasobów Energii, twoja Energia równa jest 6+1/5 poziomu.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dar Ursoca",
        description:
          "jeśli w ciągu tury zużyłeś przynajmniej 3 Energii / Gniewu, zyskujesz na jej koniec 1 Odporności na Magię do końca swojej następnej tury. Raz na dzień, może wyzwolić z siebie okrzyk, który zwiększy Pancerz wszystkich twoich sojuszników [nie twój] o +1 do początku twojej kolejnej tury.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  };
