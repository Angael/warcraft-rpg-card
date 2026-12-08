/**
 * Why: constant-width kind marker for result lists (colored icon + tiny label), so names in mixed-kind lists
 * start at the same x. Colors are per kind group (character, powers, rules, equipment, crafting, creatures).
 * Use in: quick find results and any wiki list that mixes kinds.
 * Keep out: entry content rendering (Entry.tsx).
 */
import type { EntryKind } from "@wrpg/handbook";
import {
  AppWindow,
  BookPlus,
  Bookmark,
  Compass,
  Crown,
  FlaskConical,
  GraduationCap,
  Layers,
  Leaf,
  type LucideIcon,
  PawPrint,
  Route,
  ScrollText,
  Shield,
  Sparkles,
  Star,
  Sword,
  Table2,
  Tag,
  Target,
  Users,
} from "lucide-react";
import { KIND_SINGULAR } from "../lib/kinds";
import s from "./KindMarker.module.css";

export type KindGroup =
  | "character"
  | "power"
  | "rule"
  | "equipment"
  | "crafting"
  | "creature"
  | "misc";

const KIND_META: Record<
  EntryKind,
  { icon: LucideIcon; group: KindGroup; short: string }
> = {
  race: { icon: Users, group: "character", short: "Rasa" },
  origin: { icon: Compass, group: "character", short: "Pochodz." },
  class: { icon: Crown, group: "character", short: "Klasa" },
  classPath: { icon: Route, group: "character", short: "Ścieżka" },
  pathLevel: { icon: Layers, group: "character", short: "Poziom" },
  pathOption: { icon: Bookmark, group: "character", short: "Opcja" },
  abilitySchool: { icon: GraduationCap, group: "power", short: "Szkoła" },
  ability: { icon: Sparkles, group: "power", short: "Zdolność" },
  talentTier: { icon: Layers, group: "power", short: "Próg" },
  talent: { icon: Star, group: "power", short: "Talent" },
  rule: { icon: ScrollText, group: "rule", short: "Zasada" },
  keyword: { icon: Tag, group: "rule", short: "Termin" },
  skill: { icon: Target, group: "rule", short: "Umiejęt." },
  table: { icon: Table2, group: "equipment", short: "Tabela" },
  item: { icon: Sword, group: "equipment", short: "Przedmiot" },
  recipe: { icon: FlaskConical, group: "crafting", short: "Receptura" },
  ingredient: { icon: Leaf, group: "crafting", short: "Składnik" },
  creature: { icon: PawPrint, group: "creature", short: "Istota" },
  supplement: { icon: BookPlus, group: "misc", short: "Dodatek" },
};

/** Accent group of a kind; set as `data-kind-group` to get `--ka` / `--ka-bg` / `--ka-line` (index.css). */
export const kindGroup = (kind: EntryKind): KindGroup =>
  KIND_META[kind]?.group ?? "misc";

/** Kind icon in a tinted square, colored by its accent group. */
export function KindIcon({
  kind,
  size = 15,
  className,
}: {
  kind: EntryKind;
  size?: number;
  className?: string;
}) {
  const Icon = KIND_META[kind]?.icon ?? Shield;
  return (
    <span
      className={className ? `${s.kindIcon} ${className}` : s.kindIcon}
      data-kind-group={kindGroup(kind)}
      aria-hidden="true"
    >
      <Icon size={size} strokeWidth={2.1} />
    </span>
  );
}

export function KindMarker({ kind }: { kind: EntryKind }) {
  const meta = KIND_META[kind];
  const Icon = meta?.icon ?? Shield;
  return (
    <span
      className={s.marker}
      data-kind-group={kindGroup(kind)}
      title={KIND_SINGULAR[kind]}
      aria-label={KIND_SINGULAR[kind]}
    >
      <span className={s.icon} aria-hidden="true">
        <Icon size={14} strokeWidth={2.2} />
      </span>
      <span className={s.label} aria-hidden="true">
        {meta?.short ?? KIND_SINGULAR[kind]}
      </span>
    </span>
  );
}

/** Same footprint as KindMarker, for quick-find app page rows (sheet tabs, home, creator). */
export function PageMarker() {
  return (
    <span
      className={s.marker}
      data-kind-group="misc"
      title="Strona"
      aria-label="Strona"
    >
      <span className={s.icon} aria-hidden="true">
        <AppWindow size={14} strokeWidth={2.2} />
      </span>
      <span className={s.label} aria-hidden="true">
        Strona
      </span>
    </span>
  );
}
