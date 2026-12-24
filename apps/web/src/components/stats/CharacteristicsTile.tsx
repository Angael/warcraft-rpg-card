/**
 * Why: the nine characteristics as totals only ("WS 41"). How a total is made (base, bonus, development, EQ,
 * temporary) matters a few times per campaign, so it lives one click away: a plate opens an editor for that
 * one characteristic, without moving the page.
 * Under each total: development upgrades as pips, or the temporary change while one is active, because that is
 * the part a player must not forget to take off.
 * Use in: StatsTab, BattleTab. `CharacteristicPlates` is the same block to read only, for any character
 * (PartySheetDialog).
 */
import { deriveCharacter, sourceLabel } from "@/domain/engine/characterDerived";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { CHARACTERISTIC_UPGRADE_COSTS } from "@/lib/puSpending";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import type { Character } from "@/types/character";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type Characteristic,
} from "@/types/enums";
import {
  NumberStepper,
  Pips,
  PlainButton,
  Popover,
  Tooltip,
  UiTile,
} from "@/ui";
import { LockKeyhole, Target } from "lucide-react";
import { Info } from "lucide-react";
import { useState } from "react";
import s from "./CharacteristicsTile.module.css";
import { EquipmentSources } from "./EquipmentSources";
import ed from "./statEditor.module.css";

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
  const [editingBase, setEditingBase] = useState(false);
  const values = useCharacterStore(
    (state) => state.character.characteristics[stat],
  );
  const updateCharacteristic = useCharacterStore(
    (state) => state.updateCharacteristic,
  );
  const derived = useDerivedCharacter();
  const { total, grants } = derived.characteristics[stat];
  // Grants plus any hand-edited part of an old save's bonus, so the lines always add up to the total.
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
    <div className={ed.editor}>
      <div className={ed.line}>
        <span>
          Baza<small>Wartość z tworzenia postaci</small>
        </span>
        {editingBase ? (
          <NumberStepper
            label={`${stat} baza`}
            value={values.base}
            onChange={(base) => updateCharacteristic(stat, { base })}
          />
        ) : (
          <PlainButton
            className={s.correctBase}
            aria-label={`Popraw bazę ${stat}: ${values.base}`}
            onClick={() => setEditingBase(true)}
          >
            <LockKeyhole size={13} aria-hidden />
            <b>{values.base}</b>
            <small>Popraw</small>
          </PlainButton>
        )}
      </div>

      <div className={ed.line}>
        <span>
          Bonus
          {grants.parts.map((part, index) => (
            <small key={`${part.sourceId}-${index}`}>
              {sourceLabel(part.sourceId, derived.modifierLabels)}{" "}
              {signed(part.amount)}
            </small>
          ))}
        </span>
        <b className={ed.fixed}>{signed(bonus)}</b>
      </div>

      <div className={ed.line}>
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

      <EquipmentSources stat={stat} />
      <div className={ed.line}>
        <span>Tymczasowo</span>
        <NumberStepper
          label={`${stat} tymczasowe`}
          value={values.temporary}
          onChange={(temporary) => updateCharacteristic(stat, { temporary })}
          tone={values.temporary !== 0 ? "magic" : undefined}
        />
      </div>
    </div>
  );
}

function PlateBody({
  stat,
  total,
  development,
  temporary,
}: {
  stat: Characteristic;
  total: number;
  development: number;
  temporary: number;
}) {
  return (
    <>
      <span className={s.code}>{stat}</span>
      <span className={s.total}>{total}</span>
      <span className={s.name}>{CHARACTERISTIC_NAMES[stat]}</span>
      <span className={s.foot}>
        {temporary !== 0 ? (
          <span className={s.temporary}>{signed(temporary)} tymcz.</span>
        ) : (
          <Pips
            label="Rozwój"
            value={Math.floor(development / UPGRADE_STEP)}
            max={UPGRADES}
          />
        )}
      </span>
    </>
  );
}

export function CharacteristicPlates({ character }: { character: Character }) {
  const { characteristics } = deriveCharacter(character);
  return (
    <div className={s.tile}>
      <div className={s.plates}>
        {CHARACTERISTICS.map((stat) => (
          <div key={stat} className={s.plate}>
            <PlateBody
              stat={stat}
              total={Math.round(characteristics[stat].total)}
              development={character.characteristics[stat].development}
              temporary={character.characteristics[stat].temporary}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CharacteristicsTile() {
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
              title={
                <>
                  {CHARACTERISTIC_NAMES[stat]}
                  <Tooltip content={TOOLTIPS[stat]}>
                    <PlainButton
                      className={ed.info}
                      aria-label={`Opis ${stat}`}
                    >
                      <Info size={15} />
                    </PlainButton>
                  </Tooltip>
                </>
              }
              aside={<span className={ed.headTotal}>{total}</span>}
              trigger={
                <PlainButton
                  className={s.plate}
                  aria-label={`${CHARACTERISTIC_NAMES[stat]} (${stat}): ${total}`}
                >
                  <PlateBody
                    stat={stat}
                    total={total}
                    development={development}
                    temporary={temporary}
                  />
                </PlainButton>
              }
            >
              <CharacteristicEditor stat={stat} />
            </Popover>
          );
        })}
      </div>
    </UiTile>
  );
}
