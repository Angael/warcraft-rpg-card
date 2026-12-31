/**
 * Why: shows how well the app supports a race, origin, class or path: an icon that opens a short note
 * with what works, what does not and what the player keeps count of.
 * Use in: the creation wizard; `compact` on a picture tile, the full one (icon and name) next to a heading.
 * Keep out: working out the level (domain/support) and the data (data/support).
 */
import { PLAYTESTS } from "@/data/support";
import type { SupportedId } from "@/data/support/types";
import { identityName } from "@/domain/character/creationOptions";
import { classPathName } from "@/domain/engine/progression";
import { type Support, supportOf } from "@/domain/support/support";
import { PlainButton, Popover, Stack, Text, cx, toneVar } from "@/ui";
import { ChevronDown } from "lucide-react";
import type { CSSProperties } from "react";
import s from "./SupportMark.module.css";
import {
  KNOWN_GROUPS,
  SUPPORT_LEVELS,
  supportLabel,
  supportSummary,
} from "./supportText";

const nameOf = (id: string) => classPathName(id) || identityName(id) || id;

const tint = (tone: Parameters<typeof toneVar>[0]) =>
  ({ "--mark": toneVar(tone) }) as CSSProperties;

export function SupportIcon({ support }: { support: Support }) {
  const { icon: Icon, tone } = SUPPORT_LEVELS[support.level];
  return (
    <span className={s.icon} data-level={support.level} style={tint(tone)}>
      <Icon size={14} strokeWidth={2.5} aria-hidden />
    </span>
  );
}

/** The note itself. */
export function SupportNote({
  id,
  support,
}: {
  id: SupportedId;
  support: Support;
}) {
  return (
    <Stack gap="sm">
      <Text size="sm">{supportSummary(id, support, nameOf)}</Text>
      {KNOWN_GROUPS.map(({ works, title, icon: Icon, tone }) => {
        const issues = support.known.filter((issue) => issue.works === works);
        return issues.length ? (
          <div key={works}>
            <p className={s.groupTitle} style={tint(tone)}>
              <Icon size={14} strokeWidth={2.5} aria-hidden /> {title}
            </p>
            <ul className={s.issues}>
              {issues.map(({ id: key, text }) => (
                <li key={key}>{text}</li>
              ))}
            </ul>
          </div>
        ) : null;
      })}
      {support.date ? (
        <Text size="xs" color="muted">
          Sprawdzone {support.date.split("-").reverse().join(".")}
        </Text>
      ) : null}
    </Stack>
  );
}

export function SupportMark({
  id,
  compact,
  support = supportOf(id, PLAYTESTS),
  className,
}: {
  id: SupportedId;
  /** Icon only, for a corner of a picture. */
  compact?: boolean;
  /** Stories: a level the real data does not have yet. */
  support?: Support;
  className?: string;
}) {
  const label = supportLabel(support);
  return (
    <Popover
      title={label}
      width={340}
      placement={compact ? "bottom-end" : "bottom-start"}
      trigger={
        <PlainButton
          className={cx(s.mark, compact ? s.compact : s.full, className)}
          aria-label={`Wsparcie w aplikacji, ${nameOf(id)}: ${label}`}
        >
          <SupportIcon support={support} />
          {compact ? null : (
            <>
              {label}
              <ChevronDown size={14} aria-hidden />
            </>
          )}
        </PlainButton>
      }
    >
      <SupportNote id={id} support={support} />
    </Popover>
  );
}
