import { SCHOOL_PRAWA_MIKSTUR } from "@/data/abilities/classes/schools/prawa_mikstur";
import { SCHOOL_ZABOJSTWO } from "@/data/abilities/classes/schools/zabojstwo";
import type { ClassPathDefinition } from "@/data/paths/types";
import { ABILITY_SCHOOL_ID, CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

export const PATH_LOTR_TRUCICIEL: ClassPathDefinition = {
  classId: CLASS_ID.lotr,
  pathId: CLASS_PATH_ID.lotr_truciciel,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz:",
      options: [
        {
          optionId: "truciciel-podstawy",
          title: "Podstawy Truciciela",
          description:
            "Podstawy Alchemii (dostęp do Księgi Tajemnic Alchemicznych, „Herbalizm”, „Specyficzne Wywary” i 2 wybrane mikstury 1. Kręgu), „Trucizny na Bronie”, Trwałe Trucizny (trucizny utrzymują się przez godzinę, limit ataków/strzałów bez zmian), +3 AGY i +4 INT.",
          grants: {
            statBonuses: { AGY: 3, INT: 4 },
            abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.prawa_mikstur],
            abilities: [
              {
                ability: SCHOOL_PRAWA_MIKSTUR.abilities.herbalizm,
              },
              {
                ability: SCHOOL_ZABOJSTWO.abilities.trucizny_na_bronie,
              },
              {
                ability: SCHOOL_PRAWA_MIKSTUR.abilities.specyficzne_wywary,
              },
              {
                name: "Trwałe Trucizny",
                description:
                  "Trucizny wyprodukowane przez „Trucizny na Bronie” nie przestają działać już po okresie 1 minuty, a zamiast tego utrzymują się przez godzinę – limit ataków/strzałów nie zmienia się.",
                isPassive: true,
              },
            ],
          },
        },
      ],
    },
    {
      level: 4,
      chooseCount: 1,
      prompt: "Poziom 4: Otrzymujesz:",
      options: [
        {
          optionId: "truciciel-zestaw-malego-alchemika",
          title: "Zestaw Małego Alchemika",
          description:
            "Otrzymujesz dodatkową pulę Punktów Przygotowania o wartości 1+1/20 INT (tylko na wytwarzanie trucizn i w ramach „Herbalizmu”) oraz +2 wybrane mikstury pierwszego poziomu.",
          grants: {
            abilities: [
              {
                name: "Zestaw Małego Alchemika",
                description:
                  "Otrzymujesz dodatkową pulę Punktów Przygotowania o wartości 1+1/20 INT. Pula ta może być wykorzystana jedynie na wytwarzanie trucizn i w ramach „Herbalizmu”.",
                isPassive: true,
              },
              {
                name: "Dodatkowe mikstury (1. poziom)",
                description:
                  "Otrzymujesz +2 wybrane mikstury pierwszego poziomu.",
                isPassive: true,
              },
            ],
          },
        },
      ],
    },
    {
      level: 9,
      chooseCount: 1,
      prompt: "Poziom 9: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "truciciel-dlugotrwale-trucizny",
          title: "Długotrwałe Trucizny",
          description:
            "Od teraz efekt „Trucizny na Bronie” obejmuje 10 ataków podstawowych bronią do walki wręcz lub 10 sztuk amunicji.",
          grants: {
            abilities: [
              {
                name: "Długotrwałe Trucizny",
                description:
                  "Od teraz efekt „Trucizny na Bronie” obejmuje 10 ataków podstawowych bronią do walki wręcz lub 10 sztuk amunicji.",
                isPassive: true,
              },
            ],
          },
        },
        {
          optionId: "truciciel-wytrwaly-zielarz",
          title: "Wytrwały Zielarz",
          description:
            "Otrzymujesz +3 INT. Dodatkowo możesz poznać 1 wybraną miksturę 1-wszego poziomu i 1 miksturę 2-giego poziomu.",
          grants: {
            statBonuses: { INT: 3 },
            abilities: [
              {
                name: "Wytrwały Zielarz",
                description:
                  "Dodatkowo możesz poznać 1 wybraną miksturę 1-wszego poziomu i 1 miksturę 2-giego poziomu.",
                isPassive: true,
              },
            ],
          },
        },
      ],
    },
    {
      level: 13,
      chooseCount: 1,
      prompt: "Poziom 13: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "truciciel-lepsze-trucizny",
          title: "Lepsze Trucizny",
          description:
            "Wzmacnia wykonane trucizny: Przeciwkrzepliwa obniża dodatkowo Odporność na Magię celu o 1/20 INT; Dezorientacji obniża szansę na sukces akcji i reakcji celu o 5+1/10 INT (zamiast 5); Martwicza zwiększa obrażenia do 1+1/15 INT; Niestabilnej Magii po 2 trafieniach/strzałach w 1 turze zadaje dodatkowo 1d4 obrażeń prawdziwych [Magia Tajemna].",
          grants: {
            abilities: [
              {
                name: "Lepsze Trucizny",
                description:
                  "Trucizny jakie wykonujesz są potężniejsze. Ich siła rośnie: Przeciwkrzepliwa obniża dodatkowo Odporność na Magię celu o 1/20 INT; Dezorientacji obniża szansę na sukces akcji i reakcji celu o 5+1/10 INT (zamiast 5); Martwicza obrażenia rosną do 1+1/15 INT; Niestabilnej Magii: jeśli cel otrzymał w czasie 1 tury 2 ataki/strzały podstawowe z broni wzmocnionej tą trucizną, cel otrzyma dodatkowo 1d4 obrażeń prawdziwych [Magia Tajemna].",
                isPassive: true,
              },
            ],
          },
        },
        {
          optionId: "truciciel-prawdziwy-alchemik",
          title: "Prawdziwy Alchemik",
          description:
            "Otrzymujesz dostęp do 3-ciego Kręgu Księgi Tajemnic Alchemicznych i 3 PU do wydania na zawartość tej Księgi.",
          grants: {
            abilities: [
              {
                name: "Prawdziwy Alchemik",
                description:
                  "Otrzymujesz dostęp do 3-ciego Kręgu Księgi Tajemnic Alchemicznych. Otrzymujesz 3 PU do wydania na zawartość tejże Księgi.",
                isPassive: true,
              },
            ],
          },
        },
      ],
    },
    {
      level: 16,
      chooseCount: 1,
      prompt: "Poziom 16: Otrzymujesz:",
      options: [
        {
          optionId: "truciciel-zatruta-precyzja-i-premie",
          title: "Zatruta Precyzja i premie alchemiczne",
          description:
            "Zatruta Precyzja: ataki i strzały podstawowe objęte efektem jednej z trucizn zyskują +2% szansy na trafienie krytyczne. Dodatkowo: +2 do trzech wybranych Cech, +2 wybrane mikstury drugiego poziomu i +1 wybrana mikstura trzeciego poziomu (nawet jeśli nie wybrano „Prawdziwy Alchemik”).",
          parameters: [
            {
              parameterId: "selectedCharacteristicA",
              label: "Wybierz cechę (+2, wybór 1/3)",
              kind: "characteristic",
            },
            {
              parameterId: "selectedCharacteristicB",
              label: "Wybierz cechę (+2, wybór 2/3)",
              kind: "characteristic",
            },
            {
              parameterId: "selectedCharacteristicC",
              label: "Wybierz cechę (+2, wybór 3/3)",
              kind: "characteristic",
            },
          ],
          grants: {
            selectedCharacteristicBonuses: [
              { parameterId: "selectedCharacteristicA", amount: 2 },
              { parameterId: "selectedCharacteristicB", amount: 2 },
              { parameterId: "selectedCharacteristicC", amount: 2 },
            ],
            abilities: [
              {
                name: "Zatruta Precyzja",
                description:
                  "Ataki i strzały podstawowe, które objęte są efektem jednej z trucizn, zyskują +2% szansy na trafienie krytyczne.",
                isPassive: true,
              },
              {
                name: "Dodatkowe mikstury (2. i 3. poziom)",
                description:
                  "Otrzymujesz +2 wybrane mikstury drugiego poziomu oraz +1 wybraną miksturę trzeciego poziomu (nawet jeśli nie wybrano „Prawdziwy Alchemik”).",
                isPassive: true,
              },
            ],
          },
        },
      ],
    },
    {
      level: 21,
      chooseCount: 1,
      prompt: "Poziom 21: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "truciciel-przygotowany-truciciel",
          title: "Przygotowany Truciciel",
          description:
            "Podwaja pulę Punktów Przygotowania z „Zestawu Małego Alchemika”. Na początku walki możesz zużyć 1 Punkt Przygotowania, by zatruć do 4 broni (swoich lub sojuszników do 10 j.) dowolnymi truciznami bez pobierania ich z ekwipunku. Raz na dzień.",
          grants: {
            abilities: [
              {
                name: "Przygotowany Truciciel",
                description:
                  "Podwaja pulę Punktów Przygotowania zapewnianą przez „Zestaw Małego Alchemika”. Na początku walki możesz zużyć 1 Punkt Przygotowania, by zatruć do 4 broni (swoich lub sojuszników w zasięgu do 10 j.) dowolnymi truciznami. Zdolność ta nie pobiera trucizn z twojego ekwipunku. Zdolności można użyć raz na dzień.",
                isPassive: true,
              },
            ],
          },
        },
        {
          optionId: "truciciel-niesamowity-konsument",
          title: "Niesamowity Konsument",
          description:
            "Otrzymujesz talent „Częsty Konsument” (albo +2 PU, jeśli już go posiadasz). Bonus 50% do skuteczności przywracania Życia i Energii obejmuje także każdą istotę pijącą stworzone przez ciebie mikstury.",
          grants: {
            abilities: [
              {
                name: "Niesamowity Konsument",
                description:
                  "Otrzymujesz talent „Częsty Konsument” (jeśli już go posiadasz, otrzymujesz zamiast tego +2 PU). Bonus 50% do skuteczności przywracania Życia i Energii obejmuje też każdą istotę, która pije stworzone przez Ciebie Mikstury.",
                isPassive: true,
              },
            ],
          },
        },
      ],
    },
  ],
};
