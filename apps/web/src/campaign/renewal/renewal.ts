/**
 * Why: says what a renewal of the open character's resources was (which pools, from what to what) and why
 * ("Twoja tura", "Minęła 1 godz."), so the sheet can show it as it happens. Renewals that come close together
 * merge into one, so a burst of server updates reads as one moment.
 * The sources: a live save from the server (OwnCampaignSync: turn start, the GM passing time, a fight's end, a GM
 * edit) and the player's own time-passed picker.
 * Use in: renewalStore, OwnCampaignSync, localTime. Keep out: drawing (renewalScene) and React.
 */
import { plural } from "@/lib/plural";
import type { CampaignState, CustomField, Elapsed } from "@wrpg/campaign";
import { customIdOf, startedTurn } from "@wrpg/campaign";

export const POOLS = [
  "health",
  "energy",
  "rage",
  "stamina",
  "triumph",
  "runicPower",
  "preparationPoints",
  "alchemyPreparationPoints",
  "destinyPoints",
] as const;
type KnownPool = (typeof POOLS)[number];
/** A charge, or a resource of the player's own. */
export type Pool = KnownPool | CustomField;

export interface PoolValue {
  current: number;
  max: number;
}
/** The pools as the sheet shows them; a pool the character lacks is absent. */
export type ResourceSnapshot = Partial<Record<Pool, PoolValue>>;

export interface PoolChange {
  pool: Pool;
  from: number;
  to: number;
  max: number;
}

export type RenewalReason =
  | { kind: "fightStart" }
  | { kind: "turn" }
  | { kind: "turnEnd" }
  /** The player answered a question: the turn got what it was owed. */
  | { kind: "answer" }
  | ({ kind: "time" } & Elapsed)
  | { kind: "fightEnd" }
  | { kind: "gm" }
  /** An ability or an attack gave a charge. */
  | { kind: "use"; name: string };

export interface Renewal {
  /** In the order of POOLS, the player's own last. */
  changes: PoolChange[];
  /** Unique, oldest first. Empty: unknown. */
  reasons: RenewalReason[];
}

/** The known pools in their order, then the player's own among `pools`. */
const inOrder = (pools: readonly string[]): Pool[] => [
  ...POOLS,
  ...new Set(pools.filter((pool): pool is CustomField => !!customIdOf(pool))),
];

/** What changed between two snapshots; null when nothing did. */
export const renewalOf = (
  before: ResourceSnapshot,
  after: ResourceSnapshot,
  reasons: readonly RenewalReason[] = [],
): Renewal | null => {
  const changes: PoolChange[] = [];
  for (const pool of inOrder(Object.keys(after))) {
    const from = before[pool];
    const to = after[pool];
    if (from && to && from.current !== to.current)
      changes.push({ pool, from: from.current, to: to.current, max: to.max });
  }
  return changes.length ? { changes, reasons: unique(reasons) } : null;
};

const sameReason = (a: RenewalReason, b: RenewalReason) =>
  JSON.stringify(a) === JSON.stringify(b);
const unique = (reasons: readonly RenewalReason[]) =>
  reasons.filter(
    (reason, index) =>
      reasons.findIndex((other) => sameReason(other, reason)) === index,
  );

/**
 * One renewal out of two that came close together: each pool goes from where the first found it to where the
 * second left it, and a pool back where it started drops out. Null when nothing is left.
 */
export const mergeRenewals = (
  first: Renewal,
  next: Renewal,
): Renewal | null => {
  const changes: PoolChange[] = [];
  const pools = [...first.changes, ...next.changes].map(({ pool }) => pool);
  for (const pool of inOrder(pools)) {
    const a = first.changes.find((change) => change.pool === pool);
    const b = next.changes.find((change) => change.pool === pool);
    const from = a?.from ?? b?.from;
    const last = b ?? a;
    if (from === undefined || !last || from === last.to) continue;
    changes.push({ pool, from, to: last.to, max: last.max });
  }
  return changes.length
    ? { changes, reasons: unique([...first.reasons, ...next.reasons]) }
    : null;
};

/** Gain: every pool went up. Drop: every pool went down. */
export const renewalDirection = ({
  changes,
}: Renewal): "gain" | "drop" | "mixed" =>
  changes.every(({ from, to }) => to > from)
    ? "gain"
    : changes.every(({ from, to }) => to < from)
      ? "drop"
      : "mixed";

/** A question that waited is gone: its points come with the next save. */
const hasAnswered = (
  previous: CampaignState,
  next: CampaignState,
  participantId: string,
) => {
  const owedIn = ({ participants }: CampaignState) =>
    participants.find(({ id }) => id === participantId)?.renewal?.owed ?? {};
  const left = owedIn(next);
  return Object.keys(owedIn(previous)).some((ruleId) => !left[ruleId]);
};

/** Why the live campaign changed for this character; empty when nothing in it explains a renewal. */
export const renewalReasonsOf = (
  previous: CampaignState | null,
  next: CampaignState,
  participantId: string,
): RenewalReason[] => {
  if (!previous) return [];
  const passed = next.lastTimePassed;
  if (passed && passed.at !== previous.lastTimePassed?.at)
    return [
      {
        kind: "time",
        minutes: passed.minutes,
        newDay: passed.newDay,
        ...(passed.newSession ? { newSession: true } : {}),
      },
    ];
  if (previous.combat && !next.combat) return [{ kind: "fightEnd" }];
  const reasons: RenewalReason[] = [];
  if (!previous.combat && next.combat) reasons.push({ kind: "fightStart" });
  if (
    previous.combat?.activeId === participantId &&
    next.combat?.activeId !== participantId
  )
    reasons.push({ kind: "turnEnd" });
  if (startedTurn(previous, next) === participantId)
    reasons.push({ kind: "turn" });
  if (hasAnswered(previous, next, participantId))
    reasons.push({ kind: "answer" });
  return reasons;
};

/** A reason seen in the campaign waits this long for the save it explains (they arrive in separate updates). */
export const REASON_WAIT_MS = 5_000;

export interface NotedReason {
  reason: RenewalReason;
  at: number;
}

/** The noted reasons still fresh at `now`. */
export const takeReasons = (
  log: readonly NotedReason[],
  now: number,
): RenewalReason[] =>
  log
    .filter(({ at }) => now - at <= REASON_WAIT_MS)
    .map(({ reason }) => reason);

/** "1 godz. 30 min", "2 doby", "10 min". */
export const formatDuration = (minutes: number): string => {
  const days = Math.floor(minutes / (24 * 60));
  const hours = Math.floor((minutes % (24 * 60)) / 60);
  const rest = minutes % 60;
  const parts = [
    days ? `${days} ${plural(days, "doba", "doby", "dób")}` : "",
    hours ? `${hours} godz.` : "",
    rest ? `${rest} min` : "",
  ];
  return parts.filter(Boolean).join(" ") || "0 min";
};

/** "Minęła 1 godz.", "Minęły 2 godz.", "Minęło 10 min": the verb agrees with the first number. */
export const formatTimePassed = ({
  minutes,
}: Pick<Elapsed, "minutes">): string => {
  const first =
    Math.floor(minutes / (24 * 60)) ||
    Math.floor((minutes % (24 * 60)) / 60) ||
    minutes % 60;
  const verb = plural(first, "Minęła", "Minęły", "Minęło");
  return `${verb} ${formatDuration(minutes)}`;
};

/** "Nowa sesja", "Nowy dzień" or how long it was: the biggest thing that passed. */
export const elapsedLabel = (elapsed: Elapsed): string =>
  elapsed.newSession
    ? "Nowa sesja"
    : elapsed.newDay
      ? "Nowy dzień"
      : formatTimePassed(elapsed);

/** Everything that passed: "Minęło 8 godz. · nowy dzień · nowa sesja". */
export const elapsedTitle = (
  elapsed: Elapsed,
  time = formatTimePassed(elapsed),
): string => {
  const text = [
    elapsed.minutes ? time : "",
    elapsed.newDay ? "nowy dzień" : "",
    elapsed.newSession ? "nowa sesja" : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return text.charAt(0).toLocaleUpperCase("pl-PL") + text.slice(1);
};

export const reasonLabel = (reason: RenewalReason): string => {
  switch (reason.kind) {
    case "fightStart":
      return "Początek walki";
    case "turn":
      return "Twoja tura";
    case "turnEnd":
      return "Koniec twojej tury";
    case "answer":
      return "Twoja odpowiedź";
    case "time":
      return elapsedLabel(reason);
    case "fightEnd":
      return "Koniec walki";
    case "gm":
      return "Mistrz gry";
    case "use":
      return reason.name;
  }
};

/** The renewal's reasons in one line, or a plain one when none is known. */
export const renewalLabel = ({ reasons }: Renewal): string =>
  reasons.length ? reasons.map(reasonLabel).join(" · ") : "Zasoby się zmieniły";

/** "+12", "−3": a true minus sign. */
export const signedDelta = ({ from, to }: Pick<PoolChange, "from" | "to">) =>
  to > from ? `+${to - from}` : `−${from - to}`;

export const POOL_NAMES: Record<KnownPool, string> = {
  health: "Zdrowie",
  energy: "Energia",
  rage: "Gniew",
  stamina: "Kondycja",
  triumph: "Triumf",
  runicPower: "Moc Runiczna",
  preparationPoints: "Przygotowanie",
  alchemyPreparationPoints: "Przygotowanie (Alchemia)",
  destinyPoints: "Przeznaczenie",
};

/** For screen readers: "Minęła 1 godz.: Energia +12, Kondycja +60." */
export const renewalSentence = (
  renewal: Renewal,
  names: Partial<Record<Pool, string>> = {},
): string =>
  `${renewalLabel(renewal)}: ${renewal.changes
    .map(
      (change) =>
        `${names[change.pool] ?? POOL_NAMES[change.pool as KnownPool] ?? "Własny zasób"} ${signedDelta(change)}`,
    )
    .join(", ")}.`;

/** What passing this much time renews, by the rules (renewal.ts › timePassedValues), for the GM's summary. */
export const timePassedRules = ({
  minutes,
  newDay,
  newSession,
}: Elapsed): string[] => {
  const health = Math.floor(minutes / (8 * 60));
  return [
    ...(minutes ? [`Energia +${minutes * 10}`, `Kondycja +${minutes}`] : []),
    ...(health ? [`Zdrowie +${health}`] : []),
    ...(newDay ? ["Przygotowanie do pełna"] : []),
    ...(newSession ? ["Przeznaczenie do pełna"] : []),
    "Gniew wygasa",
  ];
};
