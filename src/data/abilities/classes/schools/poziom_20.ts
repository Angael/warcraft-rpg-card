import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_POZIOM_20 = {
  id: ABILITY_SCHOOL_ID.poziom_20,
  name: "Poziom 20",
  abilities: {
    "3_aspekt_dziczy": {
      id: "school:poziom_20:3_aspekt_dziczy",
      name: "3. „Aspekt Dziczy”",
      description:
        "Zadanie (!): Wykup co najmniej 3 zdolności typu „Aspekt” i wypróbuj je w walce. Nagroda (?): Zmiana Aspektu staje się akcją darmową, lecz możesz ją wykonać jedynie raz na turę. Zwiększa UM o 5. 4. „Koordynacja Ruchów” (pasywna) – po wyprowadzeniu ataku podstawowego lub strzału podstawowego, Łowca ma możliwość przemieszczenia się za darmo na dystans 1/20 AGY w dowolnym kierunku. Zwiększa szansę na „Unik” i „Paradę” o 3.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    trujacy_jak_muchomor: {
      id: "school:poziom_20:trujacy_jak_muchomor",
      name: "Trujący jak Muchomor",
      description:
        "Efekt pasywny: ataki podstawowe i zdolności typu „Uderzenie”, które zadają obrażenia Grzybomancie [wykonano rzut na obrażenia], nakładają na istotę je wyprowadzającą klątwę, która zadaje na koniec jej 2 najbliższych tur 1 punkt obrażeń prawdziwych. Efekt aktywny: postać może zebrać esencję swojej trucizny i wzmocnić najbliższą zdolność typu pocisk, jaką uda mu się z sukcesem rzucić w tej lub następnej turze [nie obszarowa, nie grad]. Zdolność ta zada dodatkowo 2d4 punkty obrażeń prawdziwych natychmiastowo w momencie trafienia, jak również na koniec dwóch najbliższych tur celu. Cel może próbować wykonać (za koszt swojej reakcji) test na „Wytrzymałość”, by skrócić czas działania efektu o 1 turę. Oczyszczenie efektu skraca czas działania efektu o 1 turę. [Typ: wzmocnienie; Czas rzucania: darmowe; Koszt: brak; Szansa: pewne. Efektu można użyć nie częściej niż raz na minutę]",
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
