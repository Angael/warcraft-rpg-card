/**
 * Why: the nine characteristics as totals only ("WS 41"). How a total is made (base, bonus, development, EQ,
 * temporary) matters a few times per campaign, so it lives one click away: a plate opens an editor for that
 * one characteristic, the pencil opens the full grid. Neither moves the page.
 * Under each total: development upgrades as pips, or the temporary change while one is active, because that is
 * the part a player must not forget to take off.
 * Use in: StatsTab, BattleTab.
 */
import { CharacteristicsGrid } from "@/components/CharacteristicsGrid";
import { sourceLabel } from "@/domain/engine/characterDerived";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { CHARACTERISTIC_UPGRADE_COSTS } from "@/lib/puSpending";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type Characteristic,
} from "@/types/enums";
import {
  Dialog,
  IconButton,
  NumberStepper,
  Pips,
  PlainButton,
  Popover,
  Text,
  UiTile,
} from "@/ui";
import { Pencil, Target } from "lucide-react";
import { useState } from "react";
import s from "./CharacteristicsTile.module.css";

const UPGRADE_STEP = 5;
const UPGRADES = CHARACTERISTIC_UPGRADE_COSTS.length;

const TOOLTIPS: Record<Characteristic, string> = {
  WS: GAME_TOOLTIPS.ws,
  BS: GAME_TOOLTIPS.bs,
  STR: GAME_TOOLTIPS.str,
  AGY: GAME_TOOLTIPS.agy,
  STA: GAME_TOOLTIPS.sta,
  INT: GAME_TOOLTIPS.int,
  SPT: GAME_TOOLTIPS.spt,
  PER: GAME_TOOLTIPS.per,
  CHA: GAME_TOOLTIPS.cha,
};

const signed = (value: number) =>
  value < 0 ? `−${Math.abs(value)}` : `+${value}`;

function CharacteristicEditor({ stat }: { stat: Characteristic }) {
  const values = useCharacterStore(
    (state) => state.character.characteristics[stat],
  );
  const updateCharacteristic = useCharacterStore(
    (state) => state.updateCharacteristic,
  );
  const derived = useDerivedCharacter();
  const { total, grants } = derived.characteristics[stat];
  // Same definition as the full grid's "Bonus" column, so both always add up to the total.
  const bonus =
    total -
    values.base -
    values.development -
    values.equipment -
    values.temporary;
  const upgrades = Math.min(
    UPGRADES,
    Math.floor(values.development / UPGRADE_STEP),
  );

  return (
    <div className={s.editor}>
      <div className={s.line}>
        <span>Baza</span>
        <NumberStepper
          label={`${stat} baza`}
          value={values.base}
          onChange={(base) => updateCharacteristic(stat, { base })}
        />
      </div>

      <div className={s.line}>
        <span>
          Bonus
          {grants.parts.map((part, index) => (
            <small key={`${part.sourceId}-${index}`}>
              {sourceLabel(part.sourceId, derived.modifierLabels)}{" "}
              {signed(part.amount)}
            </small>
          ))}
        </span>
        <b className={s.fixed}>{signed(bonus)}</b>
      </div>

      <div className={s.line}>
        <span>Rozwój</span>
        <div className={s.upgrades}>
          {CHARACTERISTIC_UPGRADE_COSTS.map((cost, index) => {
            const level = index + 1;
            const owned = level <= upgrades;
            return (
              <PlainButton
                key={level}
                className={s.upgrade}
                data-owned={owned || undefined}
                aria-pressed={owned}
                aria-label={`Rozwój +${level * UPGRADE_STEP}, ${cost} PU`}
                onClick={() =>
                  updateCharacteristic(stat, {
                    // The last owned step is a toggle: pressing it again takes it back.
                    development:
                      (level === upgrades ? level - 1 : level) * UPGRADE_STEP,
                  })
                }
              >
                <b>+{level * UPGRADE_STEP}</b>
                <small>{cost} PU</small>
              </PlainButton>
            );
          })}
        </div>
      </div>

      <div className={s.line}>
        <span>Ekwipunek</span>
        <NumberStepper
          label={`${stat} ekwipunek`}
          value={values.equipment}
          onChange={(equipment) => updateCharacteristic(stat, { equipment })}
        />
      </div>

      <div className={s.line}>
        <span>Tymczasowo</span>
        <NumberStepper
          label={`${stat} tymczasowe`}
          value={values.temporary}
          onChange={(temporary) => updateCharacteristic(stat, { temporary })}
          tone={values.temporary !== 0 ? "magic" : undefined}
        />
      </div>

      <Text size="xs" color="muted" className={s.rule}>
        {TOOLTIPS[stat]}
      </Text>
    </div>
  );
}

export function CharacteristicsTile() {
  const [editingAll, setEditingAll] = useState(false);
  const characteristics = useCharacterStore(
    (state) => state.character.characteristics,
  );
  const derived = useDerivedCharacter();

  return (
    <UiTile
      title="Cechy"
      titleIcon={<Target size={18} />}
      collapsible={false}
      className={s.tile}
      rightSection={
        <IconButton
          tooltip="Edytuj wszystkie cechy"
          onClick={() => setEditingAll(true)}
        >
          <Pencil size={16} />
        </IconButton>
      }
    >
      <div className={s.plates}>
        {CHARACTERISTICS.map((stat) => {
          const { development, temporary } = characteristics[stat];
          const total = Math.round(derived.characteristics[stat].total);
          return (
            <Popover
              key={stat}
              width={330}
              placement="bottom-start"
              title={CHARACTERISTIC_NAMES[stat]}
              aside={<span className={s.headTotal}>{total}</span>}
              trigger={
                <PlainButton
                  className={s.plate}
                  aria-label={`${CHARACTERISTIC_NAMES[stat]} (${stat}): ${total}`}
                >
                  <span className={s.code}>{stat}</span>
                  <span className={s.total}>{total}</span>
                  <span className={s.name}>{CHARACTERISTIC_NAMES[stat]}</span>
                  <span className={s.foot}>
                    {temporary !== 0 ? (
                      <span className={s.temporary}>
                        {signed(temporary)} tymcz.
                      </span>
                    ) : (
                      <Pips
                        label="Rozwój"
                        value={Math.floor(development / UPGRADE_STEP)}
                        max={UPGRADES}
                      />
                    )}
                  </span>
                </PlainButton>
              }
            >
              <CharacteristicEditor stat={stat} />
            </Popover>
          );
        })}
      </div>

      <Dialog
        opened={editingAll}
        onClose={() => setEditingAll(false)}
        title="Edytuj cechy"
        size="md"
      >
        <CharacteristicsGrid />
      </Dialog>
    </UiTile>
  );
}
