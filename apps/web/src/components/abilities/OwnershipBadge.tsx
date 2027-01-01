/**
 * Why: one look for "how do I have this ability" in the editor: a mark for list rows and a badge for
 * the detail pane (bought, granted, custom, kept from an old save; not owned: open, or closed by the rules and why).
 * What grants an ability is the badge's hint.
 * Use in: AbilityEditorModal, AbilityDetail.
 */
import type {
  EditorEntry,
  Ownership,
} from "@/components/abilities/abilityEditorEntries";
import { Badge, Tooltip } from "@/ui";
import {
  Circle,
  CircleCheck,
  Gift,
  History,
  type LucideIcon,
  Pencil,
  TriangleAlert,
} from "lucide-react";
import s from "./OwnershipBadge.module.css";

type BadgeTone = "success" | "info" | "magic" | "warning";

export const OWNERSHIP: Record<
  Ownership,
  { label: string; tone: BadgeTone; icon: LucideIcon }
> = {
  bought: { label: "Wykupiona", tone: "success", icon: CircleCheck },
  granted: { label: "Przyznana", tone: "info", icon: Gift },
  custom: { label: "Własna", tone: "magic", icon: Pencil },
  legacy: { label: "Z dawnego zapisu", tone: "warning", icon: History },
};

export function OwnershipMark({ entry }: { entry: EditorEntry }) {
  if (entry.ownership) {
    const { icon: Icon, tone } = OWNERSHIP[entry.ownership];
    return (
      <Icon size={18} aria-hidden style={{ color: `var(--tone-${tone})` }} />
    );
  }
  return (
    <Circle size={18} aria-hidden style={{ color: "var(--text-faint)" }} />
  );
}

export function OwnershipBadge({ entry }: { entry: EditorEntry }) {
  if (entry.ownership) {
    const { icon: Icon, tone, label } = OWNERSHIP[entry.ownership];
    const badge = (
      <Badge variant="light" tone={tone} leftSection={<Icon size={12} />}>
        {label}
      </Badge>
    );
    if (!entry.grantedBy.length) return badge;
    return (
      <Tooltip label={`Za darmo: ${entry.grantedBy.join(", ")}`}>
        {/* biome-ignore lint/a11y/noNoninteractiveTabindex: the hint must open from the keyboard too */}
        <span className={s.hinted} tabIndex={0}>
          {badge}
        </span>
      </Tooltip>
    );
  }
  if (entry.offer?.state.kind === "locked")
    return (
      <Badge
        variant="light"
        tone="warning"
        leftSection={<TriangleAlert size={12} />}
      >
        {entry.offer.state.reason}
      </Badge>
    );
  return null;
}
