/**
 * Why: one icon for each part of the day and each mark (the picture and colour an event or the GM's own weather was given), so they
 * are the same in the strip, the calendar and the editors; and the eye that says whether players see an event.
 * Use in: campaign/world. Keep out: the names (worldText) and the pictures of the weather (WeatherScene).
 */
import type { Mark, MarkColor, MarkIcon } from "@wrpg/campaign";
import {
  AlignLeft,
  Anchor,
  Beer,
  Bell,
  Bug,
  Castle,
  Coins,
  Compass,
  Crown,
  Droplets,
  Eclipse,
  Eye,
  EyeOff,
  Flag,
  Flame,
  Gem,
  Gift,
  Hammer,
  Handshake,
  Heart,
  Hourglass,
  Key,
  Landmark,
  Leaf,
  type LucideIcon,
  Map as MapIcon,
  Moon,
  MoonStar,
  Music,
  Orbit,
  PawPrint,
  Rainbow,
  Scroll,
  Shield,
  Ship,
  Skull,
  Snowflake,
  Sparkles,
  Star,
  Sun,
  SunMedium,
  Sunrise,
  Sunset,
  Swords,
  Target,
  Tent,
  Tornado,
  Zap,
} from "lucide-react";
import type { PartOfDay } from "../worldText";

const PARTS: Record<PartOfDay, LucideIcon> = {
  dawn: Sunrise,
  morning: SunMedium,
  afternoon: Sun,
  evening: Sunset,
  night: MoonStar,
};
const MARKS: Record<MarkIcon, LucideIcon> = {
  star: Star,
  flag: Flag,
  handshake: Handshake,
  crown: Crown,
  swords: Swords,
  shield: Shield,
  skull: Skull,
  target: Target,
  compass: Compass,
  map: MapIcon,
  ship: Ship,
  anchor: Anchor,
  tent: Tent,
  castle: Castle,
  landmark: Landmark,
  scroll: Scroll,
  key: Key,
  coins: Coins,
  gem: Gem,
  hammer: Hammer,
  beer: Beer,
  music: Music,
  gift: Gift,
  heart: Heart,
  bell: Bell,
  hourglass: Hourglass,
  eye: Eye,
  moon: Moon,
  sparkles: Sparkles,
  orbit: Orbit,
  flame: Flame,
  zap: Zap,
  snowflake: Snowflake,
  droplets: Droplets,
  leaf: Leaf,
  paw: PawPrint,
  tornado: Tornado,
  rainbow: Rainbow,
  eclipse: Eclipse,
  bug: Bug,
};
/** The saved colour as the theme's own. */
export const MARK_TONES: Record<MarkColor, string> = {
  blue: "var(--tone-info)",
  indigo: "var(--tone-resource-indigo)",
  purple: "var(--tone-magic)",
  rose: "var(--tone-resource-rose)",
  red: "var(--tone-danger)",
  orange: "var(--tone-accent)",
  brown: "var(--tone-resource-umber)",
  green: "var(--tone-success)",
  teal: "var(--tone-resource-teal)",
  gray: "var(--tone-resource-slate)",
};

export function PartOfDayIcon({
  part,
  size = 18,
}: { part: PartOfDay; size?: number }) {
  const Icon = PARTS[part];
  return <Icon size={size} aria-hidden />;
}
/** The picture in the colour of the text around it. */
export function MarkPicture({
  icon,
  size = 18,
}: { icon: MarkIcon; size?: number }) {
  const Icon = MARKS[icon];
  return <Icon size={size} aria-hidden />;
}
export function MarkSign({
  mark: { icon, color },
  size = 15,
}: { mark: Mark; size?: number }) {
  // An event written before events had icons has none.
  const Icon = MARKS[icon] ?? Star;
  return <Icon size={size} style={{ color: MARK_TONES[color] }} aria-hidden />;
}
/** There is more to read inside. */
export function TextSign({ size = 15 }: { size?: number }) {
  return <AlignLeft size={size} role="img" aria-label="Ma opis" />;
}
/** Whether the players see the GM's event: an eye, or a crossed one. For the GM only. */
export function SeenSign({
  isSecret = false,
  size = 15,
}: { isSecret?: boolean; size?: number }) {
  const Icon = isSecret ? EyeOff : Eye;
  return (
    <Icon
      size={size}
      role="img"
      aria-label={isSecret ? "Niewidoczne dla graczy" : "Widoczne dla graczy"}
    />
  );
}
