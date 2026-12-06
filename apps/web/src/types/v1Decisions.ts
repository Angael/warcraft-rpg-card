// Why: the shape of path and talent decisions in v1 records and saves v2/v3 (v1 option ids),
// frozen for the save migrators (domain/save/v1Decisions.ts). Save v4 stores handbook ids
// (`pathOptionIds`, `talentIds`); nothing else reads these.

export interface V1PathDecisionRecord {
  decisionId: string;
  pathId: string;
  classId: string;
  level: number;
  selectedOptions: Array<{
    optionId: string;
    manualOnly?: boolean;
    /** "+N do wybranej Cechy" picks by v1 parameter id (`selectedCharacteristicA`…). */
    selectedParameters: Record<string, string>;
  }>;
  notes: string[];
}

export interface V1TalentDecisionRecord {
  decisionId: string;
  classId: string;
  tier: number;
  selectedOption: { optionId: string };
  notes: string[];
}
