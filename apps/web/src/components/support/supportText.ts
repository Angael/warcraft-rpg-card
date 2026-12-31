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
    label: "Działa w aplikacji z uwagami",
    icon: TriangleAlert,
    tone: "warning",
  },
  broken: { label: "Źle działa w aplikacji", icon: X, tone: "danger" },
};

export const KNOWN_GROUPS = [
  { works: "no", title: "Nie działa", icon: X, tone: "danger" },
  {
    works: "partly",
    title: "Działa częściowo",
    icon: TriangleAlert,
    tone: "warning",
  },
  { works: "manual", title: "Liczysz samodzielnie", icon: Hand, tone: "info" },
] as const;

const problemsOf = ({ known }: Support) =>
  known.filter(({ works }) => works !== "manual").length;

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

/** One sentence: what was checked and what was not. */
export const supportSummary = (
  id: SupportedId,
  support: Support,
  nameOf: (id: string) => string,
): string => {
  const { level, tested, parts } = support;
  const names = tested.map(nameOf).join(", ");
  switch (level) {
    case "untested":
      return `Nie sprawdziliśmy jeszcze, jak ta aplikacja obsługuje ${THIS[id.split(":")[0]!]}. Zasady są z podręcznika, ale karta może coś źle policzyć.`;
    case "started":
      if (isClassId(id))
        return `Rozegrane ścieżki: ${tested.length} z ${parts} (${names}). Pozostałe czekają na sprawdzenie.`;
      if (tested.some(isOriginId))
        return `Rozegrane pochodzenia: ${tested.length} z ${parts} (${names}). Całej rasy jeszcze nie sprawdziliśmy.`;
      return `Rozegrane tylko z jedną klasą (${names}). Z innymi klasami czeka na sprawdzenie.`;
    case "works":
      return isRaceId(id) || isOriginId(id)
        ? "Rozegrane z różnymi klasami. Wszystko działa."
        : isClassPathId(id)
          ? "Rozegrana od 1 do 25 poziomu. Wszystko działa."
          : "Rozegrane wszystkie ścieżki. Wszystko działa.";
    case "notes":
      return "Sprawdziliśmy to w aplikacji. Da się wygodnie grać, ale warto wiedzieć o kilku rzeczach.";
    case "broken":
      return "Sprawdziliśmy to w aplikacji. Ważna część tej postaci w niej nie działa.";
  }
};
