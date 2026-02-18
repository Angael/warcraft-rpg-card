import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_WZMOCNIENIA_PRZEDMIOTOW_KLERYKA_KUZNI = {
  id: ABILITY_SCHOOL_ID.wzmocnienia_przedmiotow_kleryka_kuzni,
  name: "Wzmocnienia Przedmiotów Kleryka Kuźni",
  abilities: {
    nazwa_kowal: {
      id: "school:wzmocnienia_przedmiotow_kleryka_kuzni:nazwa_kowal",
      name: "Nazwa: Kowal",
      description: "",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    nazwa_zaklinanie: {
      id: "school:wzmocnienia_przedmiotow_kleryka_kuzni:nazwa_zaklinanie",
      name: "Nazwa: Zaklinanie",
      description: "",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
