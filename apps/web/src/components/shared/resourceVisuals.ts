/**
 * Why: one icon and one colour per resource, so a cost on an ability card looks like the bar it is paid from.
 * Use in: resource bars (SidebarResourcesPanel, ResourceStrip) and ability costs (AbilityCard).
 * Keep out: resource values and rules.
 */
import type { Tone } from "@/ui";
import {
  ClipboardCheck,
  Cross,
  HandFist,
  type LucideIcon,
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
  /** Triumf, Moc Runiczna, a resource the player named… */
  other: { icon: Star, tone: "magic" },
};

const RESOURCE_MATCH: [ResourceKey, RegExp][] = [
  ["energy", /energi/i],
  ["stamina", /kondycj/i],
  ["preparation", /przygotowa/i],
  ["rage", /gniew/i],
  ["health", /życi|zdrow/i],
];

/** The resource a printed cost or a resource's name is about ("4 Energii", "Gniew"). */
export const resourceKeyOf = (text: string): ResourceKey =>
  RESOURCE_MATCH.find(([, re]) => re.test(text))?.[0] ?? "other";

/** The main pool is Energia unless it is named Gniew; any other name ("Mana") is still energy. */
export const mainPoolKey = (energyName: string): "energy" | "rage" =>
  resourceKeyOf(energyName) === "rage" ? "rage" : "energy";
