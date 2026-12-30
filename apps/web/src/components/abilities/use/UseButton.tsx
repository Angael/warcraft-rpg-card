/**
 * Prototype for #164, stories only: the one button by which any ability is used. It has one place (the end of the
 * name's row) and one size in every view and state: ready, on, resting, to be kept up. A click either does the thing
 * or asks one question; the three designs differ only in where the question shows: the button parts in place, a
 * bubble grows out of it, or the turn dock asks.
 */
import {
  RESOURCE_VISUALS,
  type ResourceKey,
} from "@/components/shared/resourceVisuals";
import { plural } from "@/lib/plural";
import { NumberStepper, PlainButton, Tooltip, toneVar } from "@/ui";
import {
  FloatingPortal,
  autoUpdate,
  flip,
  offset,
  shift,
  useFloating,
} from "@floating-ui/react";
import { Check, Hourglass, Undo2, X } from "lucide-react";
import {
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import s from "./Use.module.css";
import {
  type Act,
  type DemoTable,
  type Result,
  type Status,
  priceOf,
} from "./demoTable";
import { flyBack, flyName, flyPrice } from "./flights";

export type Place = "split" | "bubble" | "dock";

const CLOSING = 170;
const TOLD_FOR = 900;

interface Choice {
  key: string;
  label: string;
  tone: "success" | "danger" | "accent" | "info" | "neutral";
  price?: { resource: ResourceKey; amount: number };
  /** Weight of the side: the chance. */
  share?: number;
  hint?: string;
  isMissing?: boolean;
  onPick: (from: Element) => void;
}

interface Question {
  key: string;
  title: string;
  stepper?: {
    label: string;
    value: number;
    min: number;
    max: number;
    onChange: (value: number) => void;
  };
  choices: Choice[];
}

export interface UseButtonProps {
  name: string;
  acts: readonly Act[];
  table: DemoTable;
  /** Success chance now; undefined when certain. */
  chance?: number;
  place: Place;
}

function Price({
  resource,
  amount,
}: { resource: ResourceKey; amount: number }) {
  const { icon: Icon, tone } = RESOURCE_VISUALS[resource];
  if (!amount) return null;
  return (
    <span
      className={s.price}
      style={{ "--tone": toneVar(tone) } as CSSProperties}
    >
      <Swap id={String(amount)}>−{amount}</Swap>
      <Icon size={13} aria-hidden />
    </span>
  );
}

/** Its content rolls over when `id` changes; the box keeps its place. */
export function Swap({ id, children }: { id: string; children: ReactNode }) {
  const [shown, setShown] = useState<{ id: string; children: ReactNode }>({
    id,
    children,
  });
  const [gone, setGone] = useState<typeof shown>();
  if (shown.id !== id) {
    setGone(shown);
    setShown({ id, children });
  }
  return (
    <span className={s.swap}>
      {gone ? (
        <span
          key={`gone-${gone.id}`}
          className={s.swapOut}
          aria-hidden
          onAnimationEnd={() => setGone(undefined)}
        >
          {gone.children}
        </span>
      ) : null}
      <span key={shown.id} className={gone ? s.swapIn : undefined}>
        {children}
      </span>
    </span>
  );
}

/** Keeps the last value for the time of its way out. */
function useLeaving<T>(value: T | undefined): [T | undefined, boolean] {
  const [kept, setKept] = useState(value);
  if (value !== undefined && value !== kept) setKept(value);
  const isLeaving = value === undefined && kept !== undefined;
  useEffect(() => {
    if (!isLeaving) return;
    const timer = setTimeout(() => setKept(undefined), CLOSING);
    return () => clearTimeout(timer);
  }, [isLeaving]);
  return [value ?? kept, isLeaving];
}

function Choices({
  question,
  isTrack,
}: { question: Question; isTrack?: boolean }) {
  const { stepper, choices } = question;
  return (
    <>
      {stepper ? (
        <span className={s.stepper}>
          {isTrack ? stepper.label : null}
          <NumberStepper {...stepper} />
        </span>
      ) : null}
      <span className={s.choices} data-track={isTrack || undefined}>
        {choices.map((choice, i) => (
          <PlainButton
            key={choice.key}
            className={s.choice}
            data-tone={choice.tone}
            disabled={choice.isMissing}
            style={
              {
                "--i": i,
                flexGrow: isTrack ? (choice.share ?? 1) : undefined,
              } as CSSProperties
            }
            onClick={(event) => choice.onPick(event.currentTarget)}
          >
            <span className={s.choiceText}>
              {choice.label}
              {isTrack && choice.hint ? <small>{choice.hint}</small> : null}
            </span>
            {choice.price ? <Price {...choice.price} /> : null}
          </PlainButton>
        ))}
      </span>
    </>
  );
}

interface AskProps {
  question: Question;
  isLeaving: boolean;
  slot: RefObject<HTMLElement | null>;
  panel: RefObject<HTMLDivElement | null>;
  onClose: () => void;
}

/** B: a bubble over the card. */
function Bubble({ question, isLeaving, slot, panel }: AskProps) {
  const { refs, floatingStyles, placement } = useFloating({
    placement: "bottom-end",
    whileElementsMounted: autoUpdate,
    elements: { reference: slot.current },
    middleware: [offset(8), flip({ padding: 8 }), shift({ padding: 8 })],
  });
  return (
    <FloatingPortal>
      <div
        ref={(el) => {
          refs.setFloating(el);
          panel.current = el;
        }}
        className={s.bubblePlace}
        style={floatingStyles}
      >
        <section
          className={s.bubble}
          data-leaving={isLeaving || undefined}
          data-side={placement.startsWith("top") ? "top" : "bottom"}
          data-ask
          aria-label={question.title}
        >
          <Choices question={question} isTrack />
        </section>
      </div>
    </FloatingPortal>
  );
}

/** C: the turn dock turns its bar over; the dock itself neither grows nor moves the page. */
function DockQuestion({ question, isLeaving, panel, onClose }: AskProps) {
  const dock = document.querySelector("[data-use-dock]");
  if (!dock) return null;
  return createPortal(
    <section
      ref={panel}
      className={s.dockAsk}
      data-counts={question.stepper ? true : undefined}
      data-leaving={isLeaving || undefined}
      data-ask
      aria-label={question.title}
    >
      <strong className={s.dockName}>{question.title}</strong>
      <Choices question={question} />
      <PlainButton
        className={s.dockClose}
        aria-label="Anuluj"
        onClick={onClose}
      >
        <X size={16} />
      </PlainButton>
    </section>,
    dock,
  );
}

/** What the button says and how it looks when nothing is asked. */
const faceOf = (act: Act, status: Status, verb: string) => {
  if (status.kind === "rest")
    return {
      kind: "rest",
      label:
        status.until ??
        (status.left === 1
          ? "Za turę"
          : `Za ${status.left} ${plural(status.left ?? 0, "turę", "tury", "tur")}`),
    };
  if (status.kind === "on")
    return status.isDue
      ? { kind: "due", label: "Podtrzymaj" }
      : {
          kind: "on",
          label: status.left
            ? `Trwa ${status.left}`
            : act.stays?.isStance
              ? "Aktywny"
              : "Działa",
        };
  return { kind: "ready", label: verb };
};

export function UseButton({
  name,
  acts,
  table,
  chance,
  place,
}: UseButtonProps) {
  const slot = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  /** The question is about this action, or about which one. */
  const [asked, ask] = useState<Act | "which">();
  const [count, setCount] = useState(1);
  const [told, tell] = useState<{ label: string; isFailed: boolean }>();
  const first = acts[0];
  const close = () => ask(undefined);

  useEffect(() => {
    if (!told) return;
    const timer = setTimeout(() => tell(undefined), TOLD_FOR);
    return () => clearTimeout(timer);
  }, [told]);

  useEffect(() => {
    if (!asked) return;
    const onDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!slot.current?.contains(target) && !panel.current?.contains(target))
        ask(undefined);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") ask(undefined);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [asked]);

  const use = (
    act: Act,
    result: Result,
    price: number,
    from: Element | null,
  ) => {
    const paid = table.use(act, result, price);
    flyPrice(from, act.resource, paid);
    close();
    setCount(1);
    // What stays on or rests says so by itself.
    if (result === "failure") tell({ label: "Nieudane", isFailed: true });
    else if (!act.stays && result !== "ended")
      tell({
        label: act.done ?? (result === "success" ? "Udane" : "Użyte"),
        isFailed: false,
      });
  };

  const missing = (act: Act, price: number) =>
    price > (table.pools[act.resource] ?? 0);

  /** Does it at once when there is nothing to ask. */
  const start = (act: Act, from: Element | null) => {
    const status = table.statusOf(act.id);
    if (status.kind === "on" && !status.isDue)
      return use(act, "ended", 0, from);
    const isPlain =
      status.kind === "ready" &&
      act.isCertain &&
      !act.options &&
      !act.per &&
      act.cost !== null;
    if (isPlain) return use(act, "certain", act.cost ?? 0, from);
    ask(act);
  };

  const questionAbout = (act: Act): Question => {
    const status = table.statusOf(act.id);
    const one = (
      result: Result,
      label: string,
      tone: Choice["tone"],
      price: number,
      extra?: Partial<Choice>,
    ): Choice => ({
      key: label,
      label,
      tone,
      price: { resource: act.resource, amount: priceOf(act, price, result) },
      isMissing: missing(act, price),
      onPick: (from) => use(act, result, price, from),
      ...extra,
    });
    if (status.kind === "on")
      return {
        key: "due",
        title: name,
        choices: [
          one("upkeep", "Podtrzymaj", "info", act.stays?.upkeep ?? 0),
          one("ended", "Zakończ", "neutral", 0),
        ],
      };
    if (act.options)
      return {
        key: "options",
        title: name,
        choices: act.options.map(({ label, cost }) =>
          one("certain", label, "accent", cost),
        ),
      };
    const price = act.cost === null ? count : act.cost * (act.per ? count : 1);
    const hit = Math.min(chance ?? 100, 99);
    return {
      key: "result",
      title: name,
      stepper:
        act.per || act.cost === null
          ? {
              label: act.per?.label ?? "Koszt",
              value: count,
              min: 1,
              max: act.per?.max ?? 30,
              onChange: setCount,
            }
          : undefined,
      choices: [
        one("success", "Udane", "success", price, {
          share: hit,
          hint: `rzut 1–${hit}`,
        }),
        one("failure", "Nieudane", "danger", price, {
          share: 100 - hit,
          hint: `${hit + 1}–100`,
        }),
      ],
    };
  };

  const which = (): Question => ({
    key: "which",
    title: name,
    choices: acts.map((act) => {
      const isOn = table.statusOf(act.id).kind === "on";
      return {
        key: act.id,
        label: isOn ? "Zakończ działanie" : (act.verb ?? "Użyj"),
        tone: isOn ? "neutral" : "accent",
        price: isOn
          ? undefined
          : { resource: act.resource, amount: act.cost ?? 0 },
        isMissing: !isOn && missing(act, act.cost ?? 0),
        onPick: (from) => start(act, from),
      };
    }),
  });

  const question =
    asked === undefined
      ? undefined
      : asked === "which"
        ? which()
        : questionAbout(asked);
  // The way out needs what was asked, not what it would say now.
  const lastQuestion = useRef<Question>(undefined);
  if (question) lastQuestion.current = question;
  const [isShown, isLeaving] = useLeaving(question ? true : undefined);
  const visible = question ?? (isShown ? lastQuestion.current : undefined);

  if (!first) return null;
  const busy =
    acts.find(({ id }) => table.statusOf(id).kind !== "ready") ?? first;
  const status = table.statusOf(busy.id);
  const face = faceOf(
    busy,
    status,
    acts.length > 1 ? "Użyj" : (first.verb ?? "Użyj"),
  );
  const canUndo = acts.some(({ id }) => id === table.last?.act.id);
  const cheapest =
    first.cost === null
      ? 1
      : Math.min(first.cost, ...(first.options ?? []).map(({ cost }) => cost));
  const isShort =
    face.kind === "ready" && acts.length === 1 && missing(first, cheapest);
  const isOff = status.kind === "rest" || isShort;
  const undo = () => {
    if (!table.last) return;
    flyBack(slot.current, table.last.act.resource, table.last.paid);
    tell(undefined);
    table.undo();
  };
  const askProps = visible && {
    question: visible,
    isLeaving,
    slot,
    panel,
    onClose: close,
  };
  const main = (
    <PlainButton
      className={s.main}
      aria-pressed={face.kind === "on" || undefined}
      aria-expanded={question ? true : undefined}
      aria-label={`${face.label}: ${name}`}
      aria-disabled={isOff || undefined}
      onClick={() => {
        if (isOff) return;
        tell(undefined);
        if (question) return close();
        if (place === "dock")
          flyName(
            slot.current,
            document.querySelector("[data-use-dock]"),
            name,
          );
        if (acts.length > 1) ask("which");
        else start(first, slot.current);
      }}
    >
      <Swap id={told ? `told-${told.label}` : `${face.kind}-${face.label}`}>
        {told ? (
          <span className={s.face}>
            {told.isFailed ? <X size={14} /> : <Check size={14} />}
            {told.label}
          </span>
        ) : (
          <span className={s.face}>
            {face.kind === "rest" ? <Hourglass size={13} /> : null}
            {face.label}
          </span>
        )}
      </Swap>
      {face.kind === "on" ? <span className={s.end}>Zakończ</span> : null}
    </PlainButton>
  );

  return (
    <div
      ref={slot}
      className={s.slot}
      data-face={told ? (told.isFailed ? "failed" : "done") : face.kind}
      data-open={question ? true : undefined}
      data-off={isOff || undefined}
    >
      <div className={s.button} data-undo={(canUndo && !told) || undefined}>
        {status.kind !== "ready" && status.of ? (
          <i
            className={s.time}
            style={
              {
                "--of": status.of,
                "--share":
                  status.kind === "rest"
                    ? (status.of - (status.left ?? 0)) / status.of
                    : (status.left ?? 0) / status.of,
              } as CSSProperties
            }
          />
        ) : null}
        {isShort ? <Tooltip label="Za mało na koszt">{main}</Tooltip> : main}
        <Tooltip label="Cofnij">
          <PlainButton
            className={s.undo}
            aria-label={`Cofnij: ${name}`}
            inert={!canUndo || !!told}
            onClick={undo}
          >
            <Undo2 size={15} />
          </PlainButton>
        </Tooltip>
      </div>
      {place === "split" && visible ? (
        <section
          ref={panel}
          key={visible.key}
          className={s.split}
          data-leaving={isLeaving || undefined}
          data-ask
          aria-label={visible.title}
        >
          <Choices question={visible} />
        </section>
      ) : null}
      {place === "bubble" && askProps ? <Bubble {...askProps} /> : null}
      {place === "dock" && askProps ? <DockQuestion {...askProps} /> : null}
    </div>
  );
}
