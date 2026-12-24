/**
 * Why: one icon and one colour per resource, so a cost on an ability card looks like the bar it is paid from.
 * Use in: resource bars (SidebarResourcesPanel, ResourceStrip) and ability costs (AbilityCard).
 * Keep out: resource values and rules.
 */
import type { Tone } from "@/ui";
import {
  ClipboardCheck,
  Cross,
  Gem,
  HandFist,
  type LucideIcon,
  Snowflake,
  Star,
  Zap,
} from "lucide-react";
import { RunnerIcon } from "./RunnerIcon";

export type ResourceKey =
  | "energy"
  | "stamina"
  | "preparation"
  | "rage"
  | "health"
  | "triumph"
  | "runicPower"
  | "other";

export const RESOURCE_VISUALS: Record<
  ResourceKey,
  { icon: LucideIcon; tone: Tone }
> = {
  health: { icon: Cross, tone: "danger" },
  energy: { icon: Zap, tone: "info" },
  rage: { icon: HandFist, tone: "accent" },
  stamina: { icon: RunnerIcon, tone: "warning" },
  preparation: { icon: ClipboardCheck, tone: "success" },
  triumph: { icon: Star, tone: "magic" },
  runicPower: { icon: Snowflake, tone: "magic" },
  /** A resource the player named, and those of the handbook the app does not keep. */
  other: { icon: Gem, tone: "neutral" },
};

/** The pools of a class, in the order of the bars; a character has one of them or both. */
export const CLASS_POOLS = [
  { key: "energy", label: "Energia" },
  { key: "rage", label: "Gniew" },
] as const;

const RESOURCE_MATCH: [ResourceKey, RegExp][] = [
  ["triumph", /triumf/i],
  // Before Energia: some texts call it "Energia Runiczna".
  ["runicPower", /runiczn|\bMR\b/],
  ["energy", /energi/i],
  ["stamina", /kondycj/i],
  ["preparation", /przygotowa/i],
  ["rage", /gniew/i],
  ["health", /życi|zdrow/i],
];

/** The resource a printed cost or a resource's name is about ("4 Energii", "Gniew"). */
export const resourceKeyOf = (text: string): ResourceKey =>
  RESOURCE_MATCH.find(([, re]) => re.test(text))?.[0] ?? "other";
