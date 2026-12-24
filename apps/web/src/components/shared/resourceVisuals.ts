/**
 * Why: one icon and one colour per resource, so a cost on an ability card looks like the bar it is paid from.
 * Use in: resource bars (SidebarResourcesPanel, ResourceStrip) and ability costs (AbilityCard).
 * Keep out: resource values and rules.
 */
import type { CustomResource } from "@/types/schemas/resources";
import type { Tone } from "@/ui";
import {
  ClipboardCheck,
  Cross,
  Droplet,
  Eye,
  Flame,
  FlaskRound,
  Gem,
  HandFist,
  Leaf,
  type LucideIcon,
  Moon,
  Shield,
  Skull,
  Snowflake,
  Star,
  Sword,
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

export type ResourceAppearance = Pick<CustomResource, "icon" | "color">;
export const CUSTOM_ICONS = {
  gem: [Gem, "Klejnot"],
  flame: [Flame, "Płomień"],
  moon: [Moon, "Księżyc"],
  skull: [Skull, "Czaszka"],
  leaf: [Leaf, "Liść"],
  shield: [Shield, "Tarcza"],
  sword: [Sword, "Miecz"],
  drop: [Droplet, "Kropla"],
  eye: [Eye, "Oko"],
  potion: [FlaskRound, "Mikstura"],
} satisfies Record<NonNullable<CustomResource["icon"]>, [LucideIcon, string]>;
export const CUSTOM_COLORS = {
  slate: "Grafitowy",
  teal: "Turkusowy",
  rose: "Malinowy",
  indigo: "Indygo",
  umber: "Brązowy",
} satisfies Record<NonNullable<CustomResource["color"]>, string>;
export const customVisual = ({ icon, color }: ResourceAppearance) => {
  const key = icon && Object.hasOwn(CUSTOM_ICONS, icon) ? icon : "gem";
  const shade = color && Object.hasOwn(CUSTOM_COLORS, color) ? color : "slate";
  return {
    icon: CUSTOM_ICONS[key][0],
    tone: "neutral" as const,
    iconId: key,
    colorId: shade,
    color: `var(--tone-resource-${shade})`,
  };
};
export const resourceVisual = (resource: ResourceKey | ResourceAppearance) =>
  typeof resource === "string"
    ? { ...RESOURCE_VISUALS[resource], color: undefined }
    : customVisual(resource);
