/**
 * Why: one icon for each kind of weather, part of the day and event, so they are the same in the strip, the calendar and the editors.
 * Use in: campaign/world. Keep out: the names (worldText).
 */
import type { WeatherKind, WorldEventKind } from "@wrpg/campaign";
import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  Flag,
  Handshake,
  type LucideIcon,
  Moon,
  MoonStar,
  Star,
  Sun,
  SunMedium,
  Sunrise,
  Sunset,
  ThermometerSnowflake,
  ThermometerSun,
  Tornado,
  Wind,
} from "lucide-react";
import type { PartOfDay } from "../worldText";

const WEATHER: Record<WeatherKind, LucideIcon> = {
  clear: Sun,
  clouds: Cloud,
  fog: CloudFog,
  rain: CloudRain,
  storm: CloudLightning,
  wind: Wind,
  snow: CloudSnow,
  frost: ThermometerSnowflake,
  heat: ThermometerSun,
  sandstorm: Tornado,
};
const PARTS: Record<PartOfDay, LucideIcon> = {
  dawn: Sunrise,
  morning: SunMedium,
  afternoon: Sun,
  evening: Sunset,
  night: MoonStar,
};
const EVENTS: Record<WorldEventKind, LucideIcon> = {
  meeting: Handshake,
  deadline: Flag,
  other: Star,
};

export function WeatherIcon({
  kind,
  isNight = false,
  size = 18,
}: { kind: WeatherKind; isNight?: boolean; size?: number }) {
  const Icon = isNight && kind === "clear" ? Moon : WEATHER[kind];
  return <Icon size={size} aria-hidden />;
}
export function PartOfDayIcon({
  part,
  size = 18,
}: { part: PartOfDay; size?: number }) {
  const Icon = PARTS[part];
  return <Icon size={size} aria-hidden />;
}
export function EventIcon({
  kind,
  size = 15,
}: { kind: WorldEventKind; size?: number }) {
  const Icon = EVENTS[kind];
  return <Icon size={size} aria-hidden />;
}
