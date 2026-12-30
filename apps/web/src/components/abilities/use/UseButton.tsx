import { POOL_NAMES } from "@/campaign/renewal/renewal";
/**
 * Why: the one button by which any ability is used. It has one place (the end of the name's row) and one size in every
 * view and state: ready, on, resting, to be kept up. A click either does the thing or parts the button into the answers
 * to one question, in place. One button is one action: an ability with several has a button at the words about each.
 * It never rolls for the player and never tells them to roll.
 * Use in: AbilityCard, on the player's own sheet.
 * Keep out: prices, limits and time (domain/abilities/use) and saving (useTable.ts).
 */
import { BonesSelect } from "@/components/companions/IdentityFields";
import {
  RESOURCE_VISUALS,
  type ResourceKey,
  resourceVisual,
} from "@/components/shared/resourceVisuals";
import {
  askedAfterUse,
  isAttackCounted,
} from "@/domain/abilities/charges/charges";
import {
  COIN_NAMES,
  type Coin,
  type Pool,
  countOf,
  itemsOf,
  kindsOf,
  thingOf,
} from "@/domain/abilities/things/things";
import {
  type UseResult,
  fullPrice,
  isShortOf,
  priceAfter,
  shortagesOf,
  timesPrice,
} from "@/domain/abilities/use/applyUse";
import { type UseStatus, statusOf } from "@/domain/abilities/use/useStatus";
import {
  type OwnUse,
  type Price,
  chargeOf,
  inPool,
  withOption,
} from "@/domain/abilities/use/uses";
import { customPools } from "@/domain/character/extraPools";
import { UNDEAD_MOUNT_ID } from "@/domain/companions/creatureCatalog";
import { lessMotion } from "@/lib/lessMotion";
import { plural } from "@/lib/plural";
import type { Character } from "@/types/character";
import { PlainButton, Select, Tooltip, toneVar } from "@/ui";
import { CHARGE_RULES, THING_RULES, isThingId } from "@wrpg/handbook";
import {
  Check,
  Coins,
  Hourglass,
  Minus,
  Package,
  Plus,
  Undo2,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import s from "./Use.module.css";
import { flyBack, flyPrice } from "./flights";
import type { Called, UseTable } from "./useTable";

const CLOSING = 170;
const TOLD_FOR = 900;
/** More than any rule gives; a longer row of creatures is a slip of the finger. */
const MOST_CREATURES = 12;
const MOST_TIMES = 30;
const MOST_DAMAGE = 999;

interface Choice {
  key: string;
  label: string;
  tone: "success" | "danger" | "accent" | "info" | "neutral";
  prices?: Price[];
  isMissing?: boolean;
  /** Pale until the number is given. */
  isWaiting?: boolean;
  onPick: (from: Element) => void;
}

interface Stepper {
  label: string;
  /** null: not said yet, and nothing succeeds without it. */
  value: number | null;
  min: number;
  max: number;
  onChange: (value: number | null) => void;
}

const visualOf = (resource: Price["resource"]) => {
  if (isThingId(resource)) return { icon: Package, tone: "neutral" as const };
  if (isCoin(resource)) return { icon: Coins, tone: "warning" as const };
  const charge = chargeOf(resource);
  if (charge) return resourceVisual(CHARGE_RULES[charge]);
  return RESOURCE_VISUALS[
    Object.hasOwn(RESOURCE_VISUALS, resource)
      ? (resource as ResourceKey)
      : "other"
  ];
};

/** Its content rolls over when `id` changes; the box keeps its place. */
function Swap({ id, children }: { id: string; children: ReactNode }) {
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

function PriceTag({ resource, amount }: Price) {
  const visual = visualOf(resource);
  const { icon: Icon, tone } = visual;
  if (!amount) return null;
  return (
    <span
      className={s.price}
      style={
        {
          "--tone": ("color" in visual && visual.color) || toneVar(tone),
        } as CSSProperties
      }
    >
      <Swap id={String(amount)}>−{amount}</Swap>
      <Icon size={13} aria-hidden />
    </span>
  );
}

/** How many. It may start empty: then the first "+" or a typed number says it. */
function Count({ label, value, min, max, onChange }: Stepper) {
  const nudge = (by: number) =>
    onChange(
      value === null
        ? Math.max(1, min)
        : Math.min(max, Math.max(min, value + by)),
    );
  return (
    <span className={s.count} data-empty={value === null || undefined}>
      <PlainButton
        aria-label={`${label}: mniej`}
        disabled={value === null || value <= min}
        onClick={() => nudge(-1)}
      >
        <Minus size={15} />
      </PlainButton>
      <input
        aria-label={label}
        inputMode="numeric"
        placeholder="ile?"
        value={value ?? ""}
        onFocus={(event) => event.currentTarget.select()}
        onChange={(event) => {
          const digits = event.currentTarget.value.replace(/\D/g, "");
          onChange(
            digits ? Math.min(max, Math.max(min, Number(digits))) : null,
          );
        }}
      />
      <PlainButton
        aria-label={`${label}: więcej`}
        disabled={value !== null && value >= max}
        onClick={() => nudge(1)}
      >
        <Plus size={15} />
      </PlainButton>
    </span>
  );
}

/** The missing number asks for attention instead of the use. */
const askForCount = (from: Element) => {
  const field = from
    .closest("[data-ask]")
    ?.querySelector<HTMLElement>("[data-empty]");
  field?.querySelector("input")?.focus();
  if (!lessMotion())
    field?.animate?.(
      [0, -6, 5, -3, 2, 0].map((x) => ({ translate: `${x}px 0` })),
      { duration: 340, easing: "ease-out" },
    );
};

function Choices({ choices }: { choices: Choice[] }) {
  return (
    <span className={s.choices}>
      {choices.map((choice, i) => (
        <PlainButton
          key={choice.key}
          className={s.choice}
          data-tone={choice.tone}
          disabled={choice.isMissing}
          data-waiting={choice.isWaiting || undefined}
          style={{ "--i": i } as CSSProperties}
          onClick={(event) => choice.onPick(event.currentTarget)}
        >
          {choice.label}
          {choice.prices?.map((price) => (
            <PriceTag key={price.resource} {...price} />
          ))}
        </PlainButton>
      ))}
    </span>
  );
}

/** What makes the price other than usual: in a storm, under a roof. */
function Variants({
  options,
  picked,
  onPick,
}: {
  options: NonNullable<OwnUse["options"]>;
  picked: string | undefined;
  onPick: (id: string | undefined) => void;
}) {
  return (
    <span className={s.variants}>
      {options.map(({ id, label }) => (
        <PlainButton
          key={id}
          className={s.variant}
          aria-pressed={picked === id}
          onClick={() => onPick(picked === id ? undefined : id)}
        >
          {label}
        </PlainButton>
      ))}
    </span>
  );
}

/** What is asked for each phrase of the rule that calls creatures. */
interface Calling {
  creatureId: string;
  count: number | null;
  bones?: string;
}

/** The rule gives exactly one creature a use, so its number is no question. */
const isOnlyOne = ({ calls, per }: OwnUse) =>
  calls?.length === 1 && per?.max === 1;

/** Which creature, or whose bones, has to be said. */
const isWhoAsked = ({ calls = [] }: OwnUse) =>
  calls.some(
    ({ creatures }) =>
      creatures.length > 1 || creatures[0]?.id === UNDEAD_MOUNT_ID,
  );

const usualCalling = (use: OwnUse): Calling[] =>
  (use.calls ?? []).map(({ creatures, usual }, i) => ({
    creatureId: creatures[0]?.id ?? "",
    count: isOnlyOne(use) ? 1 : i && !use.isTogether ? 0 : usual,
  }));

/** One row a phrase: which creature, when there is a choice, and how many. */
function Callings({
  use,
  value,
  onChange,
}: { use: OwnUse; value: Calling[]; onChange: (value: Calling[]) => void }) {
  const { calls = [], per } = use;
  const isMany = calls.length > 1;
  return calls.map(({ creatures }, i) => {
    const now = value[i];
    if (!now) return null;
    const set = (change: Partial<Calling>) =>
      onChange(value.map((it, j) => (i === j ? { ...it, ...change } : it)));
    const [only] = creatures;
    return (
      <div key={i} className={s.calling}>
        {creatures.length > 1 ? (
          <Select
            size="sm"
            className={s.creature}
            aria-label="Kto ma przybyć"
            value={now.creatureId}
            onChange={(creatureId) => set({ creatureId })}
            options={creatures.map(({ id, name }) => ({
              value: id,
              label: name,
            }))}
          />
        ) : isMany ? (
          <span className={s.creature}>{only?.name}</span>
        ) : null}
        {now.creatureId === UNDEAD_MOUNT_ID ? (
          <BonesSelect value={now.bones} onChange={(bones) => set({ bones })} />
        ) : null}
        {isOnlyOne(use) ? null : (
          <Count
            label={isMany ? `Ile istot: ${only?.name}` : "Ile istot"}
            value={now.count}
            min={isMany ? 0 : 1}
            max={per?.max ?? MOST_CREATURES}
            onChange={(count) => set({ count })}
          />
        )}
      </div>
    );
  });
}

/** How much of what the action takes is in the backpack, or how many hits are left of what it put on. */
const stockOf = (use: OwnUse, hits: number | undefined, table: UseTable) => {
  if (hits)
    return (
      <span className={s.stock} data-hits>
        <span>
          Zostało <Swap id={String(hits)}>{hits}</Swap>
        </span>
        <Tooltip label="Trafienie zatrutą bronią">
          <PlainButton
            aria-label={`${use.name}: jedno trafienie mniej`}
            onClick={() => table.wear(use.key)}
          >
            <Minus size={14} />
          </PlainButton>
        </Tooltip>
      </span>
    );
  const things = thingsOf(use).filter(
    (thing) => THING_RULES[thing].isMade || countOf(table.character, thing),
  );
  if (!things.length) return null;
  return (
    <span className={s.stocks}>
      {things.map((thing) => {
        const count = countOf(table.character, thing);
        const names = itemsOf(table.character, thing)
          .map((item) => `${item.name} × ${item.count}`)
          .join(", ");
        const chip = (
          <span key={thing} className={s.stock} data-none={!count || undefined}>
            <span>
              {use.makes || things.length > 1
                ? THING_RULES[thing].name
                : "W plecaku"}{" "}
              <Swap id={String(count)}>{count}</Swap>
            </span>
          </span>
        );
        return names ? (
          <Tooltip key={thing} label={names}>
            {chip}
          </Tooltip>
        ) : (
          chip
        );
      })}
    </span>
  );
};

/** Things of the backpack the action takes. */
const thingsOf = ({ prices, once = [], options = [] }: OwnUse) => [
  ...new Set(
    [
      ...prices,
      ...once,
      ...options.flatMap((it) => [...it.prices, ...(it.once ?? [])]),
    ].flatMap(({ resource }) => (isThingId(resource) ? [resource] : [])),
  ),
];

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const inTurns = (turns: number) =>
  turns === 1
    ? "Za turę"
    : `Za ${turns} ${plural(turns, "turę", "tury", "tur")}`;

/** What the button says and how it looks when nothing is asked. */
const faceOf = (
  { verb = "Użyj", isStance }: OwnUse,
  status: UseStatus,
): { kind: string; label: string } => {
  switch (status.kind) {
    case "rest":
      return { kind: "rest", label: status.until ?? inTurns(status.left ?? 1) };
    case "casting":
      return {
        kind: "casting",
        label: status.left ? `Rzucasz ${status.left}` : "Rzucone",
      };
    case "on":
      if (status.isDue) return { kind: "due", label: "Podtrzymaj" };
      return {
        kind: "on",
        label: status.left
          ? `Trwa ${status.left}`
          : isStance
            ? "Aktywny"
            : "Działa",
      };
    case "ready":
      return {
        kind: "ready",
        label: status.of ? `${verb} ${status.left}/${status.of}` : verb,
      };
  }
};

const shareOf = (status: UseStatus): number | undefined => {
  if (status.kind === "ready" || !status.of) return undefined;
  const left = (status.left ?? 0) / status.of;
  return status.kind === "on" ? left : 1 - left;
};

export function UseButton({ use, table }: { use: OwnUse; table: UseTable }) {
  const { character, now } = table;
  const slot = useRef<HTMLDivElement>(null);
  const [isAsked, ask] = useState(false);
  const [option, pickOption] = useState<string>();
  const [times, setTimes] = useState<number | null>(1);
  /** What a charge has to know about a success: the damage dealt, the healed. */
  const [said, setSaid] = useState<number | null>(null);
  const [callings, setCallings] = useState(() => usualCalling(use));
  const [kindName, setKindName] = useState<string>();
  const [itemId, setItemId] = useState<string>();
  const [told, tell] = useState<{ label: string; isFailed: boolean }>();

  useEffect(() => {
    if (!told) return;
    const timer = setTimeout(() => tell(undefined), TOLD_FOR);
    return () => clearTimeout(timer);
  }, [told]);

  useEffect(() => {
    if (!isAsked) return;
    const onDown = (event: PointerEvent) => {
      if (!slot.current?.contains(event.target as Node)) ask(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") ask(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [isAsked]);

  const status = statusOf(
    use,
    character.uses?.[use.key],
    now,
    character.activeStanceId,
  );
  const { calls, per } = use;
  const { stays } = withOption(
    use,
    status.kind === "on" ? character.uses?.[use.key]?.on?.option : undefined,
  );
  const asked = use.attack
    ? isAttackCounted(character)
      ? "damage"
      : undefined
    : askedAfterUse(character, use.abilityId);
  const kinds = use.makes ? kindsOf(use.makes.thing) : [];
  const kind = kinds.find(({ name }) => name === kindName) ?? kinds[0];
  const [items] = thingsOf(use)
    .map((thing) => itemsOf(character, thing))
    .filter((all) => new Set(all.map(({ name }) => name)).size > 1);
  const item = items?.find(({ id }) => id === itemId) ?? items?.[0];
  const isWhichAsked = kinds.length > 1 || !!item;
  const verb = use.verb ?? (calls && use.certain ? "Przywołaj" : "Użyj");
  const creatures = callings.reduce((sum, { count }) => sum + (count ?? 0), 0);

  const press = (result: UseResult, prices: Price[], from: Element | null) => {
    const called =
      result === "success"
        ? callings.flatMap(({ creatureId, count, bones }, i): Called[] => {
            const creature = calls?.[i]?.creatures.find(
              ({ id }) => id === creatureId,
            );
            return creature && count
              ? [{ creature, count, ...(bones ? { bones } : {}) }]
              : [];
          })
        : [];
    const paid = priceAfter(use, prices, result).flatMap(({ pool, amount }) =>
      pool && amount ? [{ pool, amount }] : [],
    );
    const made =
      result === "success" && use.makes && kind
        ? {
            thing: use.makes.thing,
            name: kind.name,
            count: use.makes.count * (per ? each : 1),
          }
        : undefined;
    flyPrice(from, paid);
    ask(false);
    table.press({
      use: result === "success" ? withOption(use, picked?.id) : use,
      result,
      prices,
      called,
      said: {
        ...(item ? { itemId: item.id } : {}),
        ...(made ? { made } : {}),
        ...(result === "success" && asked && said !== null
          ? asked === "damage"
            ? { damage: said }
            : { times: said }
          : {}),
      },
      from,
    });
    // What stays on or rests says so by itself.
    if (result === "failure" || result === "dropped")
      tell({ label: "Nieudane", isFailed: true });
    else if (result === "success" && (made || !stays) && !use.isStance)
      tell({
        label: made
          ? `+${made.count} do plecaka`
          : called.length
            ? `+${creatures} ${plural(creatures, "istota", "istoty", "istot")}`
            : use.certain
              ? "Użyte"
              : "Udane",
        isFailed: false,
      });
  };

  const usual = use.options?.find((it) => it.usual);
  const picked = use.options?.find(({ id }) => id === option) ?? usual;
  // "za 1 ożywione zwłoki": what is paid for are the creatures that come.
  const each = (per && calls ? creatures : times) ?? 0;
  const prices = fullPrice(picked ?? use, per ? each : 1);

  /** Does it at once when there is nothing to ask. */
  const start = (from: Element | null) => {
    if (
      status.kind === "on" &&
      !status.isDue &&
      !status.isAgain &&
      !stays?.each
    )
      return press("ended", [], from);
    if (status.kind === "ready") {
      if (use.castTurns && now.fight !== undefined)
        return press("begun", [], from);
      const isPlain = calls ? isOnlyOne(use) && !isWhoAsked(use) : !per;
      if (use.certain && !use.options && isPlain && !asked && !isWhichAsked)
        return press("success", fullPrice(use, 1), from);
    }
    pickOption(undefined);
    setTimes(per?.min ?? 1);
    setSaid(null);
    setCallings(usualCalling(use));
    ask(true);
  };

  const one = (
    result: UseResult,
    label: string,
    tone: Choice["tone"],
    full: Price[] = [],
    extra?: Partial<Choice>,
  ): Choice => {
    const own = priceAfter(use, full, result);
    return {
      key: result,
      label,
      tone,
      prices: own,
      isMissing: isShortOf(character, own),
      onPick: (from) => press(result, full, from),
      ...extra,
    };
  };
  const end = one("ended", "Zakończ", "neutral");

  const choicesNow = (): Choice[] => {
    if (status.kind === "rest")
      return [one("rested", "Gotowa już teraz", "neutral")];
    if (status.kind === "on") {
      if (status.isDue) {
        if (stays?.rolled)
          return [
            one("upkeep", "Udane", "success", stays.upkeep),
            one("dropped", "Nieudane", "danger", stays.upkeep),
            end,
          ];
        return [one("upkeep", "Podtrzymaj", "info", stays?.upkeep), end];
      }
      if (stays?.each)
        return [
          one(
            "upkeep",
            "Zapłać",
            "info",
            timesPrice(stays.upkeep ?? [], each),
            {
              isWaiting: times === null,
              ...(times === null ? { onPick: askForCount } : {}),
            },
          ),
          end,
        ];
    }
    if (use.options && !picked)
      return use.options.map((it) => {
        const { id, label } = it;
        return one("success", capital(label), "accent", fullPrice(it, 1), {
          key: id,
          ...(use.certain && !per && !calls && !asked && !isWhichAsked
            ? {}
            : { onPick: () => pickOption(id) }),
        });
      });
    const isWaiting =
      (asked && said === null) ||
      (per && !calls && times === null) ||
      (calls && (!creatures || callings.some(({ count }) => count === null)));
    return [
      one("success", use.certain ? verb : "Udane", "success", prices, {
        isWaiting: Boolean(isWaiting),
        ...(isWaiting ? { onPick: askForCount } : {}),
      }),
      ...(use.certain ? [] : [one("failure", "Nieudane", "danger", prices)]),
      ...(status.kind === "on" ? [end] : []),
      ...(status.kind === "casting"
        ? [one("ended", "Przerwij", "neutral")]
        : []),
    ];
  };

  const isPaying = status.kind === "on" && !status.isDue && stays?.each;
  const isResult =
    (status.kind === "ready" ||
      status.kind === "casting" ||
      (status.kind === "on" && status.isAgain && !stays?.each)) &&
    (!use.options || picked);
  const counted = isPaying
    ? { label: stays?.each ?? "", min: undefined, max: MOST_TIMES }
    : isResult && per && !calls
      ? { label: per.label, min: per.min, max: per.max ?? MOST_TIMES }
      : undefined;
  const isAsking = Boolean(isResult && asked);
  const isCalling = Boolean(
    isResult && calls && (!isOnlyOne(use) || isWhoAsked(use)),
  );
  const variants = isResult && usual && use.options?.filter((it) => !it.usual);
  // On a phone these do not fit in the row of the name.
  const isWide = Boolean(
    counted ||
      isAsking ||
      isCalling ||
      (isResult && isWhichAsked) ||
      variants ||
      (use.options && !picked),
  );
  const isTall = Boolean(
    isCalling &&
      calls?.some((call) => calls.length > 1 || call.creatures.length > 1),
  );
  const question = isAsked ? (
    <>
      {variants ? (
        <Variants options={variants} picked={option} onPick={pickOption} />
      ) : null}
      {isResult && kinds.length > 1 && kind ? (
        <Select
          size="sm"
          className={s.which}
          aria-label="Co wytworzyć"
          value={kind.name}
          onChange={setKindName}
          options={kinds.map(({ name, label }) => ({ value: name, label }))}
        />
      ) : null}
      {isResult && item && items ? (
        <Select
          size="sm"
          className={s.which}
          aria-label="Co zużyć"
          value={item.id}
          onChange={setItemId}
          options={items.map(({ id, name, count }) => ({
            value: id,
            label: `${name} × ${count}`,
          }))}
        />
      ) : null}
      {counted ? (
        <span className={s.stepper}>
          <span>{counted.label}</span>
          <Count
            {...counted}
            min={counted.min ?? 1}
            value={times}
            onChange={setTimes}
          />
        </span>
      ) : null}
      {isCalling ? (
        <Callings use={use} value={callings} onChange={setCallings} />
      ) : null}
      {isAsking ? (
        <span className={s.stepper}>
          <span>{asked === "damage" ? "Obrażenia" : asked?.label}</span>
          <Count
            label={asked === "damage" ? "Obrażenia" : (asked?.label ?? "")}
            min={0}
            max={MOST_DAMAGE}
            value={said}
            onChange={setSaid}
          />
        </span>
      ) : null}
      <Choices key={usual ? undefined : option} choices={choicesNow()} />
    </>
  ) : null;

  // The way out shows what was asked, not what it would say now.
  const [kept, keep] = useState<ReactNode>(null);
  const leaving = useRef<ReactNode>(null);
  if (question) leaving.current = question;
  useEffect(() => {
    if (isAsked) {
      keep(true);
      return;
    }
    const timer = setTimeout(() => keep(null), CLOSING);
    return () => clearTimeout(timer);
  }, [isAsked]);
  const visible = question ?? (kept ? leaving.current : null);

  const face = faceOf({ ...use, verb }, status);
  const canUndo = table.last?.undo.key === use.key;
  const isShort =
    status.kind === "ready" &&
    // A counted thing may make it cheaper, so the fewest and the most of them are both tried.
    (use.options ?? [use]).every((it) =>
      [
        Math.max(1, per?.min ?? 1),
        ...(per?.min === 0 ? [0, per.max ?? MOST_TIMES] : []),
      ].every((many) => isShortOf(character, fullPrice(it, many))),
    );
  const isMuted = status.kind === "rest" || isShort;
  const endsAtOnce =
    face.kind === "on" &&
    status.kind === "on" &&
    !status.isAgain &&
    !stays?.each;
  const byHand = [
    ...(use.byHand ?? []),
    ...[use, ...(use.options ?? [])]
      .flatMap(({ prices: own, once = [] }) => [...own, ...once])
      .filter(({ pool, amount }) => !pool && amount)
      .map(({ resource, amount }) => `${amount} × ${unkeptName(resource)}`),
  ];
  const hint = isShort
    ? shortagesOf(
        character,
        fullPrice(usual ?? use.options?.[0] ?? use, Math.max(1, per?.min ?? 1)),
      )
        .map(
          ({ pool, amount }) =>
            `${poolName(character, pool)}: potrzeba ${amount}, masz ${inPool(character, pool)}`,
        )
        .join(", ") || "Za mało na koszt"
    : status.kind === "ready" && byHand.length
      ? `Odejmij sam(a): ${byHand.join(", ")}`
      : undefined;
  const share = shareOf(status);

  const undo = () => {
    if (!table.last) return;
    flyBack(slot.current, table.last.undo.paid);
    tell(undefined);
    ask(false);
    table.takeBack();
  };
  const main = (
    <PlainButton
      className={s.main}
      aria-pressed={face.kind === "on" || undefined}
      aria-expanded={isAsked || undefined}
      aria-label={`${face.label}: ${use.name}`}
      aria-disabled={isShort || undefined}
      onClick={() => {
        if (isShort) return;
        tell(undefined);
        if (isAsked) return ask(false);
        start(slot.current);
      }}
    >
      <Swap id={told ? `told-${told.label}` : `${face.kind}-${face.label}`}>
        <span className={s.face}>
          {told ? (
            told.isFailed ? (
              <X size={14} />
            ) : (
              <Check size={14} />
            )
          ) : face.kind === "rest" || face.kind === "casting" ? (
            <Hourglass size={13} className={s.wait} />
          ) : null}
          <span className={s.words}>{told?.label ?? face.label}</span>
        </span>
      </Swap>
      {endsAtOnce ? <span className={s.end}>Zakończ</span> : null}
    </PlainButton>
  );

  const button = (
    <div
      ref={slot}
      className={s.slot}
      data-face={told ? (told.isFailed ? "failed" : "done") : face.kind}
      data-open={isAsked || undefined}
      data-off={isMuted || undefined}
      data-ends={endsAtOnce || undefined}
    >
      <div className={s.button} data-undo={(canUndo && !told) || undefined}>
        {share === undefined ? null : (
          <i className={s.time} style={{ "--share": share } as CSSProperties} />
        )}
        {hint ? <Tooltip label={hint}>{main}</Tooltip> : main}
        <Tooltip label="Cofnij">
          <PlainButton
            className={s.undo}
            aria-label={`Cofnij: ${use.name}`}
            inert={!canUndo || !!told}
            onClick={undo}
          >
            <Undo2 size={15} />
          </PlainButton>
        </Tooltip>
      </div>
      {visible ? (
        <section
          className={s.split}
          data-leaving={!isAsked || undefined}
          data-tall={isTall || undefined}
          data-wide={isWide || undefined}
          data-ask
          aria-label={use.name}
        >
          {visible}
        </section>
      ) : null}
    </div>
  );
  const stock = stockOf(
    use,
    status.kind === "on" ? character.uses?.[use.key]?.on?.hits : undefined,
    table,
  );
  return stock ? (
    <div className={s.withStock}>
      {stock}
      {button}
    </div>
  ) : (
    button
  );
}

const isCoin = (resource: Price["resource"]): resource is Coin =>
  resource === "silver" || resource === "gold";

/** What the sheet cannot take because the character does not have it: „2 × Lodowe Sople”. */
const unkeptName = (resource: Price["resource"]) => {
  if (isThingId(resource)) return THING_RULES[resource].name;
  if (isCoin(resource)) return COIN_NAMES[resource];
  const charge = chargeOf(resource);
  if (charge) return CHARGE_RULES[charge].name;
  return resource in POOL_NAMES
    ? POOL_NAMES[resource as keyof typeof POOL_NAMES]
    : "zasób";
};

const poolName = (character: Character, pool: Pool) => {
  const thing = thingOf(pool);
  if (thing) return THING_RULES[thing].name;
  return (
    customPools(character).find(({ field }) => field === pool)?.label ??
    POOL_NAMES[pool as keyof typeof POOL_NAMES]
  );
};
