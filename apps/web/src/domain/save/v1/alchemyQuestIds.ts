/** Frozen quest ID translations for saves written before v7. */
export const V1_ALCHEMY_EXPERT_QUEST_ID = "alchemy:quest:zielarz_ekspert";

const QUEST_IDS: Readonly<Partial<Record<string, string>>> = Object.freeze({
  "alchemy:quest:zielarz_adept":
    "ability:ksiega_tajemnic_alchemicznych:zielarz_adept",
  [V1_ALCHEMY_EXPERT_QUEST_ID]:
    "ability:ksiega_tajemnic_alchemicznych:zielarz_ekspert",
  "alchemy:quest:zielarz_mistrz":
    "ability:ksiega_tajemnic_alchemicznych:zielarz_mistrz",
  "alchemy:quest:zielarz_legenda":
    "ability:ksiega_tajemnic_alchemicznych:zielarz_legenda",
});

export const handbookAlchemyQuestIdFromV1 = (id: string): string | undefined =>
  Object.hasOwn(QUEST_IDS, id) ? QUEST_IDS[id] : undefined;
