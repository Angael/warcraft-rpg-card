import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_TECHNOLOGII = {
  id: ABILITY_SCHOOL_ID.ksiega_technologii,
  name: "Księga Technologii",
  abilities: {
    majster: {
      id: "school:ksiega_technologii:majster",
      name: "Majster",
      description:
        "Umożliwia naprawę uszkodzonych mechanizmów (rzut na „Majsterkowanie”, które czerpie z INT (zamiast AGY) + odpowiedni modyfikator zależny od czasu i zaawansowania uszkodzonej maszynerii).",
      isPassive: true,
      puCost: 1,
      krag: null,
    },
    znawca_metali: {
      id: "school:ksiega_technologii:znawca_metali",
      name: "Znawca metali",
      description:
        "Umożliwia poszukiwanie metali (żelazo, miedź). Wykonujesz rzut na PER+20 lub STA+20 za każde 3 godzin poszukiwań i 1 Punkt Przygotowania. Za każdy stopień sukcesu znajdujesz jedną jednostkę miedzi, oraz dodatkowo 1 jednostkę żelaza za każde 2 osiągnięte stopnie sukcesu. Korzystanie z kopalni daje bonus +30 do tego testu.",
      isPassive: true,
      puCost: 1,
      krag: null,
    },
  },
} satisfies AbilitySchoolDefinition;
