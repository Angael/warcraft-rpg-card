import type { AlchemyQuestDefinition } from "@/types/alchemy";

export const ALCHEMY_QUESTS = {
  zielarz_adept: {
    id: "alchemy:quest:zielarz_adept",
    name: "Zielarz: Adept",
    requirementText: "Zużyj 10 Punktów Przygotowania w ramach Herbalizmu.",
    rewardText:
      "Możesz znaleźć rośliny o pospolitości o 5 niższej niż wynik testu. +3 PER.",
    reward: {
      perkId: "alchemy:perk:herbalism_commonness_minus_5",
      grantEffects: {
        statBonuses: { PER: 3 },
      },
    },
  },
  zielarz_ekspert: {
    id: "alchemy:quest:zielarz_ekspert",
    name: "Zielarz: Ekspert",
    requirementText: "Zużyj 20 Punktów Przygotowania w ramach Herbalizmu.",
    rewardText:
      "Możesz znaleźć rośliny o pospolitości o 10 niższej niż wynik testu. +1 STA.",
    reward: {
      perkId: "alchemy:perk:herbalism_commonness_minus_10",
      grantEffects: {
        statBonuses: { STA: 1 },
      },
    },
  },
  zielarz_mistrz: {
    id: "alchemy:quest:zielarz_mistrz",
    name: "Zielarz Mistrz",
    requirementText: "Zużyj 40 Punktów Przygotowania w ramach Herbalizmu.",
    rewardText:
      "Gdy znajdziesz rośliny, znajdujesz dodatkowo 1 sztukę (bez Czarnego Lotosu).",
    reward: {
      perkId: "alchemy:perk:extra_plant_except_black_lotus",
    },
  },
  zielarz_legenda: {
    id: "alchemy:quest:zielarz_legenda",
    name: "Zielarz Legenda",
    requirementText:
      "Wymagania: poziom 15. Zużyj 80 Punktów Przygotowania w ramach Herbalizmu.",
    rewardText:
      "Na pomyślność poszukiwań rzucasz 2 razy i wybierasz lepszy wynik. +3 PER.",
    reward: {
      perkId: "alchemy:perk:herbalism_advantage",
      grantEffects: {
        statBonuses: { PER: 3 },
      },
    },
  },
} satisfies Record<string, AlchemyQuestDefinition>;

export const ALCHEMY_QUESTS_BY_ID = Object.fromEntries(
  Object.values(ALCHEMY_QUESTS).map((quest) => [quest.id, quest]),
) as Record<string, AlchemyQuestDefinition>;
