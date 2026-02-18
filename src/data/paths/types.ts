import type { PathDecisionOption } from "@/types/classProgression";
import type { ClassId, ClassPathId } from "@/types/enums";

export interface ClassPathDecisionDefinition {
  level: number;
  chooseCount: number;
  prompt: string;
  options: PathDecisionOption[];
}

export interface ClassPathDefinition {
  classId: ClassId;
  pathId: ClassPathId;
  decisions: ClassPathDecisionDefinition[];
}
