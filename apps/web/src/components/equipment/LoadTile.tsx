/**
 * Why: how much the character carries against the limit, as one bar split by what weighs (weapons, armour,
 * other items, alchemy). All computed; the formula and the overload rule are in the tooltip.
 * Use in: EquipmentTab.
 */
import { FormulaBreakdown } from "@/components/shared/FormulaText";
import {
  characterLoad,
  characterMaxLoad,
} from "@/domain/character/combatSummary";
import { gearLoad, isOnCharacter, isWeapon } from "@/domain/character/gear";
import { calculateAlchemyStockWeight } from "@/lib/alchemy/engine";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { statBreakdowns } from "@/lib/statBreakdowns";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { Text, Tooltip, UiTile } from "@/ui";
import { Weight } from "lucide-react";
import s from "./LoadTile.module.css";

const oneDecimal = (value: number) => Math.round(value * 10) / 10;

export function LoadTile() {
  const owned = useCharacterStore((state) => state.character.gear);
  const gear = owned.filter(isOnCharacter);
  const alchemy = useCharacterStore((state) => state.character.alchemy);
  const character = useCharacterStore((state) => state.character);
  const derived = useDerivedCharacter();
  const limit = characterMaxLoad(character);
  const parts = [
    {
      key: "weapons",
      label: "Broń",
      load: gearLoad(gear.filter((item) => isWeapon(item.type))),
    },
    {
      key: "armor",
      label: "Pancerz",
      load: gearLoad(gear.filter((item) => item.type === "armor")),
    },
    {
      key: "notes",
      label: "Reszta plecaka",
      load: gearLoad(
        gear.filter((item) => !isWeapon(item.type) && item.type !== "armor"),
      ),
    },
    {
      key: "alchemy",
      label: "Alchemia",
      load: calculateAlchemyStockWeight(alchemy),
    },
  ].filter((part) => part.load > 0);
  const load = characterLoad(character);
  const over = oneDecimal(load - limit);
  const scale = Math.max(load, limit, 0.1);

  return (
    <UiTile
      title="Obciążenie"
      titleIcon={<Weight size={18} />}
      collapsible={false}
      rightSection={
        <Tooltip
          content={
            <FormulaBreakdown
              segment={statBreakdowns(character, derived).load}
              note={GAME_TOOLTIPS.obciazenie}
            />
          }
        >
          <Text as="span" tabIndex={0} className={s.total}>
            <b data-over={over > 0 || undefined}>{load.toFixed(1)}</b> / {limit}{" "}
            j
          </Text>
        </Tooltip>
      }
    >
      <div className={s.bar} aria-hidden>
        {parts.map((part) => (
          <i
            key={part.key}
            data-part={part.key}
            style={{ width: `${(part.load / scale) * 100}%` }}
          />
        ))}
      </div>
      <div className={s.legend}>
        {parts.length === 0 ? <span>Nic nie waży.</span> : null}
        {parts.map((part) => (
          <span key={part.key}>
            <i data-part={part.key} aria-hidden />
            {part.label} {part.load.toFixed(1)} j
          </span>
        ))}
        {over > 0 ? (
          <Text as="span" weight="bold" color="danger">
            {over.toFixed(1)} j ponad limit
          </Text>
        ) : null}
      </div>
    </UiTile>
  );
}
