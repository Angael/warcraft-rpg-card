/**
 * Why: the pure view of the PU settlement ("Rozliczenie PU"): the general, basic and ability pools
 * (remaining / total, usage bar) and
 * the PU from play (`extra`, ExtraPuList), the lists of what costs PU and what came free. Props only, so every state (fresh, unspent, overspent, long
 * lists) is reproducible in Storybook.
 * Use in: SkillPointsPanel (connected wrapper), shown inside PuBreakdownDialog. Keep out: store access, PU maths.
 */
import { formatPu } from "@/lib/formatPu";
import {
  Badge,
  Progress,
  SimpleGrid,
  Stack,
  Text,
  type Tone,
  Tooltip,
} from "@/ui";
import type { ReactNode } from "react";
import s from "./PuBreakdownView.module.css";

export type PuPoolView = { total: number; spent: number; remaining: number };

export type PuLineView = {
  key: string;
  /** Short category label: Cecha, Umiejętność, Zdolność, Receptura. */
  kind: string;
  name: string;
  /** Badge text, e.g. "2 PU", "1 podst. + 1 PU", "1 z puli + 1 PU", "darmowe". */
  cost: string;
  tone?: Tone;
};

export type PuBreakdownViewProps = {
  general: PuPoolView;
  basic: PuPoolView;
  /** Pools for some abilities only, by what they pay for ("zdolności aktywne"). */
  abilityPools?: (PuPoolView & { label: string })[];
  generalHint?: string;
  basicHint?: string;
  paid: PuLineView[];
  free: PuLineView[];
  /** The editable list of PU from play. */
  extra?: ReactNode;
};

function Pool({
  label,
  hint,
  pool,
  tone,
}: {
  label: string;
  hint?: string;
  pool: PuPoolView;
  tone: Tone;
}) {
  const over = pool.remaining < 0;
  const pct = pool.total > 0 ? (pool.spent / pool.total) * 100 : 0;
  const labelNode = (
    <Text
      as="span"
      size="xs"
      weight="bold"
      color="muted"
      className={hint ? s.hinted : undefined}
      tabIndex={hint ? 0 : undefined}
    >
      {label}
    </Text>
  );
  return (
    <div className={s.pool} data-over={over || undefined}>
      <div className={s.poolHead}>
        {hint ? (
          <Tooltip label={hint} width={420}>
            {labelNode}
          </Tooltip>
        ) : (
          labelNode
        )}
        <span className={s.poolValue}>
          <span className={s.poolRemaining}>{formatPu(pool.remaining)}</span>
          <span className={s.poolTotal}>
            {over ? "ponad pulę" : "do rozdania"} · pula {formatPu(pool.total)}
          </span>
        </span>
      </div>
      <Progress
        size="xs"
        value={pct}
        tone={over ? "danger" : tone}
        aria-label={`${label}: wydano ${pool.spent} z ${pool.total}`}
      />
    </div>
  );
}

function Lines({
  title,
  empty,
  lines,
}: {
  title: string;
  empty: string;
  lines: PuLineView[];
}) {
  return (
    <Stack gap={6}>
      <Text size="sm" weight="bold">
        {title}
      </Text>
      {lines.length === 0 ? (
        <Text size="sm" color="muted">
          {empty}
        </Text>
      ) : (
        <ul className={s.list}>
          {lines.map((line) => (
            <li key={line.key} className={s.row}>
              <span className={s.rowText}>
                <span className={s.kind}>{line.kind}</span>
                <span className={s.name}>{line.name}</span>
              </span>
              <Badge size="sm" variant="light" tone={line.tone ?? "info"}>
                {line.cost}
              </Badge>
            </li>
          ))}
        </ul>
      )}
    </Stack>
  );
}

export function PuBreakdownView({
  general,
  basic,
  abilityPools = [],
  generalHint,
  basicHint,
  paid,
  free,
  extra,
}: PuBreakdownViewProps) {
  return (
    <Stack gap="lg">
      <SimpleGrid minColWidth={220} spacing="sm">
        <Pool label="PU ogólne" hint={generalHint} pool={general} tone="info" />
        <Pool
          label="PU podstawowe"
          hint={basicHint}
          pool={basic}
          tone="success"
        />
        {abilityPools.map(({ label, ...pool }) => (
          <Pool key={label} label={`Pula: ${label}`} pool={pool} tone="magic" />
        ))}
      </SimpleGrid>
      {extra}
      <SimpleGrid minColWidth={280} spacing="lg">
        <Lines
          title="Co zużywa PU"
          empty="Brak wydanych punktów."
          lines={paid}
        />
        <Lines
          title="Co jest darmowe"
          empty="Brak darmowych elementów."
          lines={free}
        />
      </SimpleGrid>
    </Stack>
  );
}
