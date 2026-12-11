/**
 * Why: the basic combat actions (attack, shot, Ruch, Szarża, Bieg, Skok) as one calm list with a "Użyj" button
 * each, so the turn time and Kondycja they take are counted like an ability's (`useAbilityUse`). Each row reads
 * like the ability card's stat strip: time, cost, this character's distance; the rule is on the name's hover.
 * Use in: BattleTab. `BasicActions` is the list without the tile (stories pass `distances`).
 * Keep out: the "Inne" actions and reactions (OtherActionsTile), numbers (lib/basicActions).
 */
import { AbilityUse } from "@/components/abilities/AbilityUseButton";
import { turnsText } from "@/components/abilities/abilityUse";
import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import { BASIC_ACTIONS, type BasicAction } from "@/lib/basicActions";
import { ruleExcerpt } from "@/lib/handbookRules";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { Tooltip, UiTile } from "@/ui";
import { Footprints, Hourglass, Swords } from "lucide-react";
import s from "./BasicActionsTile.module.css";

export type Distances = Partial<
  Record<NonNullable<BasicAction["distance"]>, number>
>;

const RULES = new Map(
  BASIC_ACTIONS.map((action) => [
    action.key,
    ruleExcerpt(action.ruleId, ...action.excerpt),
  ]),
);

const decimal = (n: number) => String(n).replace(".", ",");

function ActionRow({
  action,
  distance,
}: {
  action: BasicAction;
  distance?: number;
}) {
  const stamina = action.cost.find((part) => part.resource === "stamina");
  const StaminaIcon = RESOURCE_VISUALS.stamina.icon;
  return (
    <li className={s.row}>
      <Tooltip title={action.name} label={RULES.get(action.key)} size="lg">
        {/* biome-ignore lint/a11y/noNoninteractiveTabindex: opens the rule from the keyboard */}
        <span className={s.name} tabIndex={0}>
          {action.name}
        </span>
      </Tooltip>
      <span className={s.facts}>
        <span className={s.fact}>
          <Hourglass size={13} aria-hidden />
          {turnsText(action.turns)}
        </span>
        {stamina ? (
          <span className={s.fact} data-tone="warning">
            <StaminaIcon size={14} aria-hidden />
            {decimal(stamina.amount)} Kondycji
          </span>
        ) : null}
        {distance !== undefined ? (
          <span className={s.fact}>
            <Footprints size={13} aria-hidden />
            {decimal(distance)} j.
          </span>
        ) : null}
      </span>
      <AbilityUse
        className={s.use}
        spec={{
          key: action.key,
          name: action.name,
          cost: action.cost,
          castTime: { turns: action.turns },
        }}
      />
    </li>
  );
}

export function BasicActions({ distances }: { distances: Distances }) {
  return (
    <ul className={s.list}>
      {BASIC_ACTIONS.map((action) => (
        <ActionRow
          key={action.key}
          action={action}
          distance={action.distance ? distances[action.distance] : undefined}
        />
      ))}
    </ul>
  );
}

export function BasicActionsTile() {
  const { movement } = useDerivedCharacter();
  return (
    <UiTile
      title="Akcje podstawowe"
      titleIcon={<Swords size={18} />}
      collapsible={false}
    >
      <BasicActions
        distances={{
          movement: movement.movement,
          charge: movement.charge,
          run: movement.run,
        }}
      />
    </UiTile>
  );
}
