/**
 * Frozen v1 data for the save migrator only. Never regenerate; never import
 * from sheet code.
 * v1 class choice labels to handbook option slugs.
 */
import type { ClassId } from "@/types/enums";

type LabelMap = Readonly<Partial<Record<string, string>>>;

export const V1_CLASS_CHOICE_LABELS: Readonly<
  Partial<
    Record<ClassId, { starterAbility: LabelMap; advancedSkill: LabelMap }>
  >
> = {
  "class:czarnoksieznik": {
    starterAbility: {
      "Demoniczny Pocisk": "demoniczny_pocisk",
      "Pocisk Chaosu": "pocisk_chaosu",
    },
    advancedSkill: {},
  },
  "class:druid": {
    starterAbility: {},
    advancedSkill: {},
  },
  "class:kaplan": {
    starterAbility: {
      "Uderzenie umysłu": "uderzenie_umyslu",
      Uzdrowienie: "uzdrowienie",
    },
    advancedSkill: {},
  },
  "class:lotr": {
    starterAbility: {},
    advancedSkill: {
      "Mistrzostwo Broni Białej (MBB) (1)": "mistrzostwo_broni_bialej",
      "Mistrzostwo Broni Strzeleckiej (MBS) (1)":
        "mistrzostwo_broni_strzeleckiej",
      "Sztuka Magiczna (SM) (1)": "sztuka_magiczna",
    },
  },
  "class:lowca": {
    starterAbility: {
      "Cios Mangusty": "cios_mangusty",
      "Duchowy strzał": "duchowy_strzal",
    },
    advancedSkill: {
      "Mistrzostwo Broni Białej (MBB) (2)": "mistrzostwo_broni_bialej",
      "Mistrzostwo Broni Strzeleckiej (MBS) (2)":
        "mistrzostwo_broni_strzeleckiej",
    },
  },
  "class:mag": {
    starterAbility: {
      "Kula Ognia": "kula_ognia",
      "Lodowy Pocisk": "lodowy_pocisk",
    },
    advancedSkill: {},
  },
  "class:majster": {
    starterAbility: {
      "Cios Techniczny": "cios_techniczny",
      "Genialny Strzał": "genialny_strzal",
    },
    advancedSkill: {},
  },
  "class:mnich": {
    starterAbility: {
      "Cios „Gasimy Światło”": "cios_gasimy_swiatlo",
      Detoks: "detoks",
      "Ognista Pięść": "ognista_piesc",
    },
    advancedSkill: {},
  },
  "class:paladyn": {
    starterAbility: {
      "Cios Krzyżowca": "cios_krzyzowca",
      "Święte Światło": "swiete_swiatlo",
    },
    advancedSkill: {},
  },
  "class:szaman": {
    starterAbility: {},
    advancedSkill: {},
  },
  "class:wojownik": {
    starterAbility: {},
    advancedSkill: {},
  },
};
