/**
 * Why: one status on a participant, the same everywhere: name, turns left, and on hover the GM's note and
 * the handbook rule, so nobody has to look up what a stun does.
 * Use in: ParticipantRow and CombatStrip. `onClick` (GM) opens its editor.
 */
import { Chip, Tooltip } from "@/ui";
import type { CampaignStatus } from "@wrpg/campaign";
import { statusRule, turnsLabel } from "../statuses";

export function StatusChip({
  status,
  onClick,
}: {
  status: CampaignStatus;
  onClick?: () => void;
}) {
  const rule = statusRule(status);
  const left = status.turns === null ? undefined : turnsLabel(status.turns);
  const chip = onClick ? (
    <Chip
      tone={status.tone}
      rightSection={left}
      onClick={onClick}
      aria-label={`${status.name}: zmień`}
    >
      {status.name}
    </Chip>
  ) : (
    <Chip tone={status.tone} rightSection={left} tabIndex={0}>
      {status.name}
    </Chip>
  );
  return (
    <Tooltip
      title={status.name}
      aside={left ?? "do odwołania"}
      label={status.note || rule}
      footer={status.note ? rule : undefined}
    >
      {chip}
    </Tooltip>
  );
}

/** Statuses that ran out at the end of the holder's last turn. */
export function EndedStatuses({ names }: { names: readonly string[] }) {
  return names.map((name) => (
    <Chip key={name} style={{ opacity: 0.75 }}>
      Minęło: {name}
    </Chip>
  ));
}
