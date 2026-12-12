/**
 * Why: the basic combat actions (attack, shot, Ruch, Szarża, Bieg, Skok) as one calm list with a "Użyj" button
 * each, so the turn time and Kondycja they take are counted like an ability's (`useAbilityUse`). Each row reads
 * like the ability card's stat strip: time, cost, this character's distance; the rule is on the name's hover.
 * Use in: BattleTab. `BasicActions` is the list without the tile (stories pass `distances`).
 * Attack and shot rows also show the hit chance with the combat bonuses that match (info tone when one
 * counts, the not-counted notes beside it); with more than one fitting weapon the player picks which
 * one the attack uses, so weapon-scoped bonuses match.
 * Keep out: the "Inne" actions and reactions (OtherActionsTile), numbers (lib/basicActions,
 * domain/combat/combatChance).
 */
import { AbilityUse } from "@/components/abilities/AbilityUseButton";
import { turnsText } from "@/components/abilities/abilityUse";
import { NotCounted } from "@/components/shared/NotCounted";
import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import {
  attackWeapons,
  basicAttackChance,
  weaponFilters,
} from "@/domain/combat/combatChance";
import { BASIC_ACTIONS, type BasicAction } from "@/lib/basicActions";
import { ruleExcerpt } from "@/lib/handbookRules";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { Breakdown, Select, Tooltip, UiTile } from "@/ui";
import { Crosshair, Footprints, Hourglass, Swords } from "lucide-react";
import { useState } from "react";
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

const ATTACK_KIND = {
  "action:atak": "basicAttack",
  "action:strzal": "basicShot",
} as const;

/** Hit chance of a basic attack or shot, and the weapon pick when more than one weapon fits. */
function AttackChance({ kind }: { kind: "basicAttack" | "basicShot" }) {
  const derived = useDerivedCharacter();
  const allWeapons = useCharacterStore((st) => st.character.weapons);
  const weapons = attackWeapons(allWeapons, kind);
  const [picked, setPicked] = useState(0);
  const weapon = weapons[Math.min(picked, weapons.length - 1)];
  const withShield = allWeapons.some((item) =>
    weaponFilters(item).includes("shield"),
  );
  const chance = basicAttackChance(derived, kind, weapon, withShield);
  return (
    <>
      <span className={s.fact} data-tone={chance.combat ? "info" : "accent"}>
        <Crosshair size={13} aria-hidden />
        <Tooltip
          content={
            <Breakdown
              title="Szansa trafienia"
              rows={chance.rows.map((row) => ({
                label: row.combat ? (
                  <span className={s.combat}>{row.label}</span>
                ) : (
                  row.label
                ),
                value: row.combat ? (
                  <span className={s.combat}>{row.value}</span>
                ) : (
                  row.value
                ),
              }))}
              total={{ label: "Razem", value: `${chance.total}%` }}
            />
          }
        >
          {/* biome-ignore lint/a11y/noNoninteractiveTabindex: opens the calculation from the keyboard */}
          <span className={s.chance} tabIndex={0}>
            {chance.total}%
          </span>
        </Tooltip>
        <NotCounted notes={chance.notCounted} />
      </span>
      {weapons.length > 1 ? (
        <Select
          size="sm"
          aria-label="Broń"
          className={s.weapon}
          value={String(weapons.indexOf(weapon!))}
          onChange={(value) => setPicked(Number(value))}
          options={weapons.map((item, index) => ({
            value: String(index),
            label: item.name || "Broń bez nazwy",
          }))}
        />
      ) : weapon ? (
        <span className={s.fact}>{weapon.name}</span>
      ) : null}
    </>
  );
}

function ActionRow({
  action,
  distance,
}: {
  action: BasicAction;
  distance?: number;
}) {
  const stamina = action.cost.find((part) => part.resource === "stamina");
  const StaminaIcon = RESOURCE_VISUALS.stamina.icon;
  const attackKind =
    action.key in ATTACK_KIND
      ? ATTACK_KIND[action.key as keyof typeof ATTACK_KIND]
      : undefined;
  return (
    <li className={s.row}>
      <Tooltip title={action.name} label={RULES.get(action.key)} size="lg">
        {/* biome-ignore lint/a11y/noNoninteractiveTabindex: opens the rule from the keyboard */}
        <span className={s.name} tabIndex={0}>
          {action.name}
        </span>
      </Tooltip>
      <span className={s.facts}>
        {attackKind ? <AttackChance kind={attackKind} /> : null}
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
