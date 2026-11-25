import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_ZAKLINANIA = {
  id: ABILITY_SCHOOL_ID.ksiega_zaklinania,
  name: "Księga Zaklinania",
  abilities: {
    ksiega_zaklinania_odczarowanie: {
      id: "school:ksiega_zaklinania:ksiega_zaklinania_odczarowanie",
      name: "Odczarowanie",
      description:
        "Umożliwia niszczenie przedmiotów przenikniętych Energią magiczną. W wyniku odczarowania powstaje: z Przedmiotu magicznego – 1d4 Magicznego Pyłu; z Artefaktu – 1d4 Magicznych Kryształów; z Relikwii – 1 Serce Magii, 1d4 Magicznych Kryształów. Odczarowanie 1 przedmiotu zajmuje 0,5 godziny. Zaklęcie: Rozwój",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
  },
} satisfies AbilitySchoolDefinition;
