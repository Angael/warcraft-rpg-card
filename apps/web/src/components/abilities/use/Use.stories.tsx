/**
 * #164: one button for using any ability, in two designs that differ in where its question shows. Both places where
 * a player has abilities (Walka, Zdolności) are here at once on the same state; on a narrow screen they are tabs.
 * Click through a whole turn: use, undo, "Następna tura".
 */
import {
  AbilityList,
  type AbilityListItem,
} from "@/components/abilities/AbilityList";
import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import type { ResourceKey } from "@/components/shared/resourceVisuals";
import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import { lessMotion } from "@/lib/lessMotion";
import { Button, Segmented, toneVar } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import s from "./Use.module.css";
import { type Place, Swap, UseButton } from "./UseButton";
import {
  ACTS,
  type Act,
  type DemoTable,
  type Status,
  useDemoTable,
} from "./demoTable";
import { FLIGHT } from "./flights";

const VALUES = {
  WS: 51,
  STR: 52,
  AGY: 38,
  STA: 40,
  INT: 44,
  SPT: 45,
  CHA: 40,
  PER: 38,
  UM: 58,
  MBB: 20,
};
const STANCE = ACTS.find(({ stays }) => stays?.isStance)?.id ?? "";
const abilityIds = [...new Set(ACTS.map(({ abilityId }) => abilityId))];
const POOLS = ["health", "energy", "rage", "preparation", "other"] as const;

const itemsFor = (table: DemoTable): AbilityListItem[] =>
  abilityIds.map((abilityId, index) => {
    const isBoosted =
      table.statusOf(STANCE).kind === "on" &&
      abilityId === "ability:orez:heroiczny_cios";
    return {
      key: abilityId,
      index,
      ability: resolveAbility({ abilityId }),
      derived: {
        stats: [],
        modifications: [],
        legacy: false,
        chanceBonuses: isBoosted ? [{ label: "Stan bitewny", amount: 5 }] : [],
        chanceChanged: isBoosted,
      },
    };
  });

/** Waits for the price in flight, then takes it with a bump. */
function PoolCount({ name, value }: { name: ResourceKey; value: number }) {
  const { icon: Icon, tone } = RESOURCE_VISUALS[name];
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (shown === value) return;
    const isLess = value < shown;
    const timer = setTimeout(
      () => {
        setShown(value);
        if (!lessMotion())
          ref.current?.animate(
            [
              { scale: 1 },
              { scale: isLess ? 0.86 : 1.2, offset: 0.3 },
              { scale: 1.06, offset: 0.65 },
              { scale: 1 },
            ],
            { duration: 380, easing: "ease-out" },
          );
      },
      isLess && !lessMotion() ? FLIGHT - 60 : 0,
    );
    return () => clearTimeout(timer);
  }, [value, shown]);
  return (
    <span
      ref={ref}
      className={s.pool}
      data-pool={name}
      style={{ "--tone": toneVar(tone) } as CSSProperties}
    >
      <Icon size={18} aria-hidden />
      <Swap id={String(shown)}>{shown}</Swap>
    </span>
  );
}

function Page({ place }: { place: Place }) {
  const table = useDemoTable();
  const [view, setView] = useState("battle");
  const items = itemsFor(table);
  const list = (mode: "battle" | "manage"): ReactNode => (
    <AbilityList
      groups={[{ key: "all", items }]}
      mode={mode}
      packed={mode === "manage"}
      values={VALUES}
      renderUse={({ ability }) => {
        const acts = ACTS.filter(
          ({ abilityId }) => abilityId === ability.abilityId,
        );
        const button = (act: Act) => (
          <UseButton
            name={act.at ?? ability.name}
            act={act}
            table={table}
            place={place}
          />
        );
        const [only] = acts;
        return acts.length === 1 && only
          ? { use: button(only) }
          : {
              useActions: acts.map((act) => ({
                at: act.at ?? "",
                button: button(act),
              })),
            };
      }}
    />
  );
  return (
    <div className={s.page}>
      <div className={s.bar}>
        <strong>Tura {table.turn}</strong>
        {POOLS.map((key) => (
          <PoolCount key={key} name={key} value={table.pools[key] ?? 0} />
        ))}
        <Button size="sm" variant="light" onClick={table.nextTurn}>
          Następna tura
        </Button>
      </div>
      <div className={s.tabs}>
        <Segmented
          aria-label="Widok"
          fullWidth
          value={view}
          onChange={setView}
          options={[
            { value: "battle", label: "Walka" },
            { value: "manage", label: "Zdolności" },
          ]}
        />
      </div>
      <div className={s.views}>
        <section
          className={s.view}
          data-current={view === "battle" || undefined}
        >
          <h3>Zakładka Walka</h3>
          {list("battle")}
        </section>
        <section
          className={s.view}
          data-current={view === "manage" || undefined}
        >
          <h3>Zakładka Zdolności</h3>
          {list("manage")}
        </section>
      </div>
    </div>
  );
}

const meta = {
  title: "Sheet/Abilities/Use (#164)",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;

/** The button parts into the two results in its own row. Nothing opens, nothing covers the text. */
export const A_Rozdzielenie: StoryObj = {
  name: "A · Guzik się dzieli",
  render: () => <Page place="split" />,
};

/** A bubble grows out of the button over the text: more room for fingers. */
export const B_Dymek: StoryObj = {
  name: "B · Dymek z guzika",
  render: () => <Page place="bubble" />,
};

const HIT = ACTS[0]!;
const STORM = ACTS.find(({ stays }) => stays?.upkeep)!;
const DRINK = ACTS.find(({ cooldown }) => cooldown)!;
const FACES: [string, (typeof ACTS)[number], Status, boolean?][] = [
  ["Gotowa", HIT, { kind: "ready" }],
  ["Właśnie użyta", HIT, { kind: "ready" }, true],
  ["Stan gotowy", ACTS[1]!, { kind: "ready" }],
  ["Stan włączony", ACTS[1]!, { kind: "on" }],
  ["Stan właśnie włączony", ACTS[1]!, { kind: "on" }, true],
  ["Trwa 3 tury z 4", STORM, { kind: "on", left: 3, of: 4 }],
  ["Do podtrzymania", STORM, { kind: "on", left: 3, of: 4, isDue: true }],
  ["Odnawia się", DRINK, { kind: "rest", left: 3, of: 4 }],
  ["Odnawia się poza turami", DRINK, { kind: "rest", until: "Za godzinę" }],
];

/** Every state of the one button, in its one size. */
export const Stany: StoryObj = {
  name: "Stany guzika",
  render: function Render() {
    const table = useDemoTable();
    return (
      <div className={s.faces}>
        {FACES.map(([label, act, status, isLast]) => (
          <div key={label}>
            {label}
            <UseButton
              name={label}
              act={act}
              place="split"
              table={{
                ...table,
                statusOf: () => status,
                last: isLast
                  ? {
                      key: 1,
                      act,
                      result: "certain",
                      paid: 0,
                      before: { pools: {}, statuses: {} },
                    }
                  : undefined,
              }}
            />
          </div>
        ))}
      </div>
    );
  },
};
