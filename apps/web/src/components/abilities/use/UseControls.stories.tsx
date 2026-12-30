/**
 * #164: three designs of using an ability, to choose one. The same eight abilities and the same small table in each,
 * so click through a whole turn: use, undo, "Następna tura".
 */
import { AbilityCard } from "@/components/abilities/AbilityCard";
import { splitSpellStats } from "@/components/abilities/abilitySpellStats";
import { abilityTextView } from "@/components/abilities/abilityText";
import type { DerivedAbilityView } from "@/components/abilities/derivedAbilityView";
import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import { type ChanceBonus, resolveChance } from "@/lib/formula";
import { Button, cx, toneVar } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type CSSProperties, type ReactNode, useState } from "react";
import {
  DiceTrack,
  PickUp,
  StripUse,
  type UseProps,
  UseTray,
} from "./UseControls";
import s from "./UseControls.module.css";
import { ACTS, type Act, type DemoTable, useDemoTable } from "./demoTable";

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
const acts = Object.values(ACTS);
const STANCE = acts.find(({ stays }) => stays?.isStance)!.id;
const abilityIds = [...new Set(acts.map(({ abilityId }) => abilityId))];
const abilityName = (abilityId: string) => resolveAbility({ abilityId }).name;
const nameOf = ({ abilityId, verb }: Act) =>
  acts.filter((act) => act.abilityId === abilityId).length > 1
    ? (verb ?? abilityName(abilityId))
    : abilityName(abilityId);

const chanceOf = (id: string, bonuses: readonly ChanceBonus[]) => {
  const { description } = resolveAbility({ abilityId: id });
  const raw =
    splitSpellStats(abilityTextView(description).stats).chance?.value ?? "";
  const formula = resolveChance(raw, VALUES, bonuses).find(
    (part) => part.type === "formula",
  );
  const chance = Number(formula?.result);
  return Number.isFinite(chance) ? chance : undefined;
};

function Table({
  slots,
  tray,
}: {
  slots: (all: UseProps[]) => {
    strip?: ReactNode;
    head?: ReactNode;
    foot?: ReactNode;
  };
  tray?: (table: DemoTable, propsOf: (id: string) => UseProps) => ReactNode;
}) {
  const table = useDemoTable();
  const inStance = table.statusOf(STANCE).kind === "on";
  const viewOf = (id: string): DerivedAbilityView => {
    const isBoosted = inStance && id === "ability:orez:heroiczny_cios";
    return {
      stats: [],
      modifications: [],
      legacy: false,
      chanceBonuses: isBoosted ? [{ label: "Stan bitewny", amount: 5 }] : [],
      chanceChanged: isBoosted,
    };
  };
  const propsOf = (id: string): UseProps => {
    const { abilityId } = ACTS[id]!;
    const { chanceBonuses } = viewOf(abilityId);
    return {
      act: ACTS[id]!,
      table,
      chance: ACTS[id]!.isCertain
        ? undefined
        : (chanceOf(abilityId, chanceBonuses) ?? 63),
      boost: chanceBonuses[0]?.amount,
    };
  };
  return (
    <div className={cx(s.table, !!tray && s.withTray)}>
      <div className={s.bar}>
        <strong>Tura {table.turn}</strong>
        {(["energy", "rage", "preparation"] as const).map((key) => {
          const { icon: Icon, tone } = RESOURCE_VISUALS[key];
          return (
            <span
              key={key}
              className={s.pool}
              style={{ "--tone": toneVar(tone) } as CSSProperties}
            >
              <Icon size={18} aria-hidden /> {table.pools[key]}
            </span>
          );
        })}
        <Button size="sm" variant="light" onClick={table.nextTurn}>
          Następna tura
        </Button>
      </div>
      <div className={s.cards}>
        {abilityIds.map((abilityId) => (
          <AbilityCard
            key={abilityId}
            abilityIndex={0}
            ability={resolveAbility({ abilityId })}
            derived={viewOf(abilityId)}
            values={VALUES}
            variant="battle"
            readOnly
            useSlots={slots(
              acts
                .filter((act) => act.abilityId === abilityId)
                .map(({ id }) => propsOf(id)),
            )}
          />
        ))}
      </div>
      {tray?.(table, propsOf)}
    </div>
  );
}

function TrayTable() {
  const [picked, pick] = useState<string>();
  return (
    <Table
      slots={(all) => ({
        head: all.map((props) => (
          <PickUp
            key={props.act.id}
            {...props}
            isPicked={picked === props.act.id}
            onPick={() =>
              pick(picked === props.act.id ? undefined : props.act.id)
            }
          />
        )),
      })}
      tray={(table, propsOf) => (
        <UseTray
          table={table}
          acts={acts}
          nameOf={nameOf}
          picked={picked ? propsOf(picked) : undefined}
          onDone={() => pick(undefined)}
        />
      )}
    />
  );
}

const meta = {
  title: "Sheet/Abilities/Use (#164)",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;

/** One click: the button is the die. Its two sides are as wide as the chance, blue is what a stance adds. */
export const A_TorKosci: StoryObj = {
  name: "A · Tor kości",
  render: () => (
    <Table
      slots={(all) => ({
        foot: all.map((props) => <DiceTrack key={props.act.id} {...props} />),
      })}
    />
  ),
};

/** Quiet cards: "Użyj" beside the price, and the result is asked in the same strip. */
export const B_WPasku: StoryObj = {
  name: "B · W pasku ceny",
  render: () => (
    <Table
      slots={(all) => ({
        strip: all.map((props) => <StripUse key={props.act.id} {...props} />),
      })}
    />
  ),
};

/** The card only hands the ability over; choosing, results, what lasts and undo live in one tray. */
export const C_Tacka: StoryObj = {
  name: "C · Tacka",
  render: () => <TrayTable />,
};
