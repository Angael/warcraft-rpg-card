/**
 * Why: the words and icons of a support mark. Each level has its own icon shape and name, so the
 * meaning never rests on the colour.
 * Use in: components/support. Keep out: how a level is worked out (domain/support/support.ts).
 */
import type { SupportedId } from "@/data/support/types";
import type { Support, SupportLevel } from "@/domain/support/support";
import { isClassId, isClassPathId, isOriginId, isRaceId } from "@/types/enums";
import type { Tone } from "@/ui";
import {
  Check,
  CircleDashed,
  Contrast,
  Hand,
  type LucideIcon,
  TriangleAlert,
  X,
} from "lucide-react";

export const SUPPORT_LEVELS: Record<
  SupportLevel,
  { label: string; icon: LucideIcon; tone: Tone }
> = {
  untested: {
    label: "Nietestowane w aplikacji",
    icon: CircleDashed,
    tone: "neutral",
  },
  started: {
    label: "Częściowo sprawdzone w aplikacji",
    icon: Contrast,
    tone: "info",
  },
  works: { label: "Wszystko działa w aplikacji", icon: Check, tone: "success" },
  notes: {
    label: "Działa w aplikacji, są uwagi",
    icon: TriangleAlert,
    tone: "warning",
  },
  broken: { label: "Ma znane błędy w aplikacji", icon: X, tone: "danger" },
};

export const KNOWN_GROUPS = [
  { kind: "error", title: "Błędy", icon: X, tone: "danger" },
  { kind: "note", title: "Uwagi", icon: TriangleAlert, tone: "warning" },
  { kind: "manual", title: "Liczysz samodzielnie", icon: Hand, tone: "info" },
] as const;

const problemsOf = ({ known }: Support) =>
  known.filter(({ kind }) => kind !== "manual").length;

/** The level's name; an untested option with a known problem says so. */
export const supportLabel = (support: Support): string =>
  SUPPORT_LEVELS[support.level].label +
  (support.level === "untested" && problemsOf(support)
    ? ", są znane problemy"
    : "");

const THIS: Partial<Record<string, string>> = {
  race: "tę rasę",
  origin: "to pochodzenie",
  class: "tę klasę",
  classPath: "tę ścieżkę",
};

const playedOf = (
  id: SupportedId,
  { tested, parts }: Support,
  nameOf: (id: string) => string,
): string => {
  const names = tested.map(nameOf).join(", ");
  if (isClassId(id))
    return `Rozegrane ścieżki: ${tested.length} z ${parts} (${names}).`;
  return tested.some(isOriginId)
    ? `Rozegrane pochodzenia: ${tested.length} z ${parts} (${names}).`
    : `Rozegrane tylko z jedną klasą (${names}).`;
};

/** A sentence or two: what was checked and how it went. */
export const supportSummary = (
  id: SupportedId,
  support: Support,
  nameOf: (id: string) => string,
): string => {
  const { level, complete } = support;
  if (level === "untested")
    return `Nie sprawdziliśmy jeszcze, jak ta aplikacja obsługuje ${THIS[id.split(":")[0]!]}. Zasady są z podręcznika, ale karta może coś źle policzyć.`;
  const played = complete ? "" : `${playedOf(id, support, nameOf)} `;
  switch (level) {
    case "started":
      return `${played}Reszta czeka na sprawdzenie.`;
    case "works":
      return isRaceId(id) || isOriginId(id)
        ? "Rozegrane z różnymi klasami. Wszystko działa."
        : isClassPathId(id)
          ? "Rozegrana od 1 do 25 poziomu. Wszystko działa."
          : "Rozegrane wszystkie ścieżki. Wszystko działa.";
    case "notes":
      return `${played}Da się wygodnie grać, ale o kilku rzeczach karta nie przypomni.`;
    case "broken":
      return `${played}Da się grać, ale karta podaje coś źle albo czegoś jej brakuje.`;
  }
};
