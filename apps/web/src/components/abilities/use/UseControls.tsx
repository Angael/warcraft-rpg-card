/**
 * Prototype for #164, stories only: three designs of one "use" control for every ability. All three speak the same
 * three steps: what is chosen before (variant, number), what came of it (with its price), what stays after (lasts,
 * comes back in N turns, undo). They differ in where it sits and how many clicks it takes.
 */
import {
  RESOURCE_VISUALS,
  type ResourceKey,
} from "@/components/shared/resourceVisuals";
import { plural } from "@/lib/plural";
import {
  Button,
  IconButton,
  NumberStepper,
  PlainButton,
  Segmented,
  toneVar,
} from "@/ui";
import { Check, Hand, Hourglass, Sparkles, Undo2, X } from "lucide-react";
import { type CSSProperties, type ReactNode, useState } from "react";
import s from "./UseControls.module.css";
import {
  type Act,
  type DemoTable,
  RESULT_LABEL,
  type Used,
  priceOf,
} from "./demoTable";

export interface UseProps {
  act: Act;
  table: DemoTable;
  /** Success chance now; undefined when certain. */
  chance?: number;
  /** Part of the chance a temporary bonus gives. */
  boost?: number;
}

const turns = (n: number) => `${n} ${plural(n, "turę", "tury", "tur")}`;

function Price({
  resource,
  amount,
}: { resource: ResourceKey; amount: number }) {
  const { icon: Icon, tone } = RESOURCE_VISUALS[resource];
  if (!amount) return <span className={s.free}>za darmo</span>;
  return (
    <span
      className={s.price}
      style={{ "--tone": toneVar(tone) } as CSSProperties}
    >
      −{amount}
      <Icon size={14} aria-hidden />
    </span>
  );
}

/** The choice before the use: a variant, how many targets, or the price itself. */
function useChoice(act: Act) {
  const [option, setOption] = useState(0);
  const [count, setCount] = useState(1);
  const [asked, setAsked] = useState(2);
  const price =
    act.options?.[option]?.cost ??
    (act.cost === null ? asked : act.cost * (act.per ? count : 1));
  let control: ReactNode = null;
  if (act.options)
    control = (
      <Segmented
        aria-label="Wariant"
        size="sm"
        value={String(option)}
        onChange={(value) => setOption(Number(value))}
        options={act.options.map(({ label }, i) => ({
          value: String(i),
          label,
        }))}
      />
    );
  else if (act.per || act.cost === null) {
    const label = act.per?.label ?? "Koszt";
    control = (
      <span className={s.count}>
        {label}
        <NumberStepper
          label={label}
          min={act.per ? 1 : 0}
          max={act.per?.max ?? 30}
          value={act.per ? count : asked}
          onChange={act.per ? setCount : setAsked}
        />
      </span>
    );
  }
  return { price, control };
}

/** The result as the die itself: click the side the roll fell on. A certain use is one side. */
function ResultTrack({
  act,
  table,
  chance,
  boost = 0,
  price,
  onUse,
}: UseProps & { price: number; onUse: (result: Used["result"]) => void }) {
  const missing = price - (table.pools[act.resource] ?? 0);
  const hit = Math.min(chance ?? 100, 99);
  return (
    <>
      <div className={s.track}>
        {chance === undefined ? (
          <PlainButton
            className={s.zone}
            data-kind="certain"
            disabled={missing > 0}
            onClick={() => onUse("certain")}
          >
            <strong>{act.verb ?? "Użyj"}</strong>
            {price ? <Price resource={act.resource} amount={price} /> : null}
          </PlainButton>
        ) : (
          <>
            <PlainButton
              className={s.zone}
              data-kind="success"
              style={{ flexGrow: hit }}
              disabled={missing > 0}
              onClick={() => onUse("success")}
            >
              {boost ? (
                <i
                  className={s.boost}
                  style={{ width: `${(boost / hit) * 100}%` }}
                />
              ) : null}
              <span>
                <strong>Udane</strong>
                <small>rzut 1–{hit}</small>
              </span>
              <Price resource={act.resource} amount={price} />
            </PlainButton>
            <PlainButton
              className={s.zone}
              data-kind="failure"
              style={{ flexGrow: 100 - hit }}
              disabled={missing > 0}
              onClick={() => onUse("failure")}
            >
              <span>
                <strong>Nieudane</strong>
                <small>{hit + 1}–100</small>
              </span>
              <Price
                resource={act.resource}
                amount={priceOf(act, price, "failure")}
              />
            </PlainButton>
          </>
        )}
      </div>
      {missing > 0 ? (
        <span className={s.quiet}>Brakuje {missing} do pełnego kosztu.</span>
      ) : null}
    </>
  );
}

function Undo({ onUndo }: { onUndo: () => void }) {
  return (
    <IconButton
      size="sm"
      variant="subtle"
      tone="neutral"
      tooltip="Cofnij"
      onClick={onUndo}
    >
      <Undo2 size={14} />
    </IconButton>
  );
}

/** One use of this turn: its result, what it cost, undo and what may follow. */
function Trace({
  entry,
  act,
  table,
}: { entry: Used; act: Act; table: DemoTable }) {
  const failed = entry.result === "failure";
  return (
    <span className={s.trace} data-failed={failed || undefined}>
      {failed ? <X size={14} aria-hidden /> : <Check size={14} aria-hidden />}
      {RESULT_LABEL[entry.result]}
      {entry.paid ? (
        <Price resource={entry.resource} amount={entry.paid} />
      ) : null}
      <Undo onUndo={() => table.undo(entry)} />
      {act.after && !failed ? (
        <Button
          size="compact-xs"
          variant="light"
          leftSection={<Sparkles size={12} />}
        >
          {act.after}
        </Button>
      ) : null}
    </span>
  );
}

/** This turn's last use. A free one that lasts says it by lasting: ending it is its undo. */
const lastUse = ({ table, act }: UseProps) =>
  table.used
    .filter(({ actId, paid }) => actId === act.id && (paid || !act.stays))
    .at(-1);

/** What an ability that is on, or is coming back, offers instead of a use. */
function AfterUse({ act, table }: UseProps) {
  const status = table.statusOf(act.id);
  const upkeep = act.stays?.upkeep ?? 0;
  if (status.kind === "rest")
    return (
      <span className={s.resting}>
        <Hourglass size={13} aria-hidden /> za {turns(status.left)}
      </span>
    );
  if (status.kind !== "on") return null;
  return (
    <>
      {status.isDue ? (
        <Button
          size="compact-sm"
          tone="info"
          onClick={() => table.use(act, "upkeep", upkeep)}
        >
          Podtrzymaj −{upkeep}
        </Button>
      ) : (
        <span className={s.on}>
          {status.left ? `Trwa jeszcze ${turns(status.left)}` : "Aktywne"}
        </span>
      )}
      <Button
        size="compact-sm"
        variant="subtle"
        tone="neutral"
        onClick={() => table.end(act.id)}
      >
        Zakończ
      </Button>
    </>
  );
}

/* ---------- A. The track is always on the card: one click ---------- */

export function DiceTrack(props: UseProps) {
  const { act, table } = props;
  const { price, control } = useChoice(act);
  const last = lastUse(props);
  return (
    <footer className={s.foot}>
      {table.statusOf(act.id).kind === "ready" ? (
        <>
          {control}
          <ResultTrack
            {...props}
            price={price}
            onUse={(result) => table.use(act, result, price)}
          />
          {last ? <Trace entry={last} act={act} table={table} /> : null}
        </>
      ) : (
        <div className={s.after}>
          {last ? <Trace entry={last} act={act} table={table} /> : null}
          <span className={s.end}>
            <AfterUse {...props} />
          </span>
        </div>
      )}
    </footer>
  );
}

/* ---------- B. In the price strip: "Użyj", then the track unfolds in the same place ---------- */

export function StripUse(props: UseProps) {
  const { act, table, chance } = props;
  const { price, control } = useChoice(act);
  const [isAsking, ask] = useState(false);
  const last = lastUse(props);
  if (isAsking)
    return (
      <div className={s.question}>
        {control}
        <div className={s.ask}>
          <ResultTrack
            {...props}
            price={price}
            onUse={(result) => {
              table.use(act, result, price);
              ask(false);
            }}
          />
          <IconButton
            size="sm"
            variant="subtle"
            tone="neutral"
            tooltip="Anuluj"
            onClick={() => ask(false)}
          >
            <X size={15} />
          </IconButton>
        </div>
      </div>
    );
  return (
    <span className={s.end}>
      {last ? <Trace entry={last} act={act} table={table} /> : null}
      {table.statusOf(act.id).kind !== "ready" ? (
        <AfterUse {...props} />
      ) : (
        <Button
          size="compact-sm"
          variant="light"
          onClick={() =>
            chance === undefined && !control
              ? table.use(act, "certain", price)
              : ask(true)
          }
        >
          {act.verb ?? "Użyj"}
        </Button>
      )}
    </span>
  );
}

/* ---------- C. One tray at the bottom of the screen ---------- */

export function PickUp({
  act,
  table,
  isPicked,
  onPick,
}: UseProps & { isPicked: boolean; onPick: () => void }) {
  const status = table.statusOf(act.id);
  if (status.kind === "rest")
    return (
      <span className={s.resting}>
        <Hourglass size={13} aria-hidden /> za {turns(status.left)}
      </span>
    );
  if (status.kind === "on") return <span className={s.on}>Trwa</span>;
  return (
    <Button
      size="compact-sm"
      variant={isPicked ? "filled" : "light"}
      leftSection={<Hand size={13} />}
      onClick={onPick}
    >
      {act.verb ?? "Użyj"}
    </Button>
  );
}

function TrayUse({
  name,
  onDone,
  ...props
}: UseProps & { name: string; onDone: () => void }) {
  const { price, control } = useChoice(props.act);
  return (
    <>
      <div className={s.after}>
        <strong className={s.trayName}>{name}</strong>
        <span className={s.end}>
          <IconButton
            size="sm"
            variant="subtle"
            tone="neutral"
            tooltip="Odłóż"
            onClick={onDone}
          >
            <X size={16} />
          </IconButton>
        </span>
      </div>
      {control}
      <ResultTrack
        {...props}
        price={price}
        onUse={(result) => {
          props.table.use(props.act, result, price);
          onDone();
        }}
      />
    </>
  );
}

export function UseTray({
  table,
  picked,
  nameOf,
  acts,
  onDone,
}: {
  table: DemoTable;
  picked?: UseProps;
  nameOf: (act: Act) => string;
  acts: Act[];
  onDone: () => void;
}) {
  const lasting = acts.filter(({ id }) => table.statusOf(id).kind === "on");
  if (!picked && !lasting.length && !table.used.length) return null;
  return (
    <aside className={s.tray} aria-label="Używanie zdolności">
      {picked ? (
        <TrayUse
          key={picked.act.id}
          {...picked}
          name={nameOf(picked.act)}
          onDone={onDone}
        />
      ) : null}
      {lasting.length ? <span className={s.trayHead}>Trwa</span> : null}
      {lasting.map((act) => (
        <div key={act.id} className={s.after}>
          <strong>{nameOf(act)}</strong>
          <span className={s.end}>
            <AfterUse act={act} table={table} />
          </span>
        </div>
      ))}
      {table.used.length ? <span className={s.trayHead}>Ta tura</span> : null}
      {table.used.map((entry) => {
        const act = acts.find(({ id }) => id === entry.actId);
        return act ? (
          <div key={entry.key} className={s.after}>
            <strong>{nameOf(act)}</strong>
            <span className={s.end}>
              <Trace entry={entry} act={act} table={table} />
            </span>
          </div>
        ) : null;
      })}
    </aside>
  );
}
