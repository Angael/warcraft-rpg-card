import type { PathDecisionOption } from "@/types/classProgression";

export interface ClassPathDecisionDefinition {
  level: number;
  chooseCount: number;
  prompt: string;
  options: PathDecisionOption[];
}

export interface ClassPathDefinition {
  id: string;
  className: string;
  pathName: string;
  decisions: ClassPathDecisionDefinition[];
}
