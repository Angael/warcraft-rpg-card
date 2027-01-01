/**
 * Why: Umiejętności Magiczne (UM), the number most spells are rolled against, as a counter in the header of the
 * abilities it belongs to: label and percentage only. Clicking it opens how it adds up, including bonuses from
 * the backpack and weapons.
 * A narrow tile (the parent sets `container: tile / inline-size`) gets one line, "UM 22%", in the display face.
 * Use in: the "Zdolności" tile header on AbilitiesTab and BattleTab.
 * Keep out: the UM maths (lib/calculations).
 */
import { sourceLabel } from "@/domain/engine/characterDerived";
import { CLASS_BUM_FORMULA_BY_CLASS_ID } from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";

import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { isClassId } from "@/types/enums";
import { PlainButton, Popover, Readout, Tooltip } from "@/ui";
import { ChevronDown, Info } from "lucide-react";
import { EquipmentSources } from "./EquipmentSources";
import s from "./MagicSkillStat.module.css";
import ed from "./statEditor.module.css";

export function MagicSkillStat() {
  const classId = useCharacterStore((state) => state.character.classId);
  const { magicSkill, derivedStats, modifierLabels } = useDerivedCharacter();
  const { base, rank, total } = magicSkill;
  const { bonus } = derivedStats.magicSkills;
  const knownClassId = isClassId(classId) ? classId : null;
  return (
    <Popover
      width={340}
      placement="bottom-end"
      title={
        <>
          Umiejętności Magiczne
          <Tooltip content={GAME_TOOLTIPS.um}>
            <PlainButton className={ed.info} aria-label="Opis UM">
              <Info size={15} />
            </PlainButton>
          </Tooltip>
        </>
      }
      aside={<span className={ed.headTotal}>{total}%</span>}
      trigger={
        <PlainButton
          className={s.stat}
          aria-label={`Umiejętności Magiczne: ${total}%`}
        >
          <Readout
            className={s.readout}
            label={
              <>
                <span className={s.full}>Umiejętności Magiczne</span>
                <span className={s.short}>UM</span>
              </>
            }
            tone="accent"
            align="end"
            value={
              <span className={s.value}>
                {total}%
                <ChevronDown size={14} className={s.chevron} aria-hidden />
              </span>
            }
          />
        </PlainButton>
      }
    >
      <div className={ed.editor}>
        <div className={ed.line}>
          <span>
            Baza (BUM)
            <small>
              {knownClassId
                ? CLASS_BUM_FORMULA_BY_CLASS_ID[knownClassId]
                : "Brak wzoru dla tej klasy"}
            </small>
          </span>
          <b className={ed.fixed}>{base}</b>
        </div>
        <div className={ed.line}>
          <span>
            Sztuka Magiczna
            <small>Ranga {rank} × 10</small>
          </span>
          <b className={ed.fixed}>+{rank * 10}</b>
        </div>
        {bonus.parts.map(({ sourceId, amount }) => (
          <div key={sourceId} className={ed.line}>
            <span>{sourceLabel(sourceId, modifierLabels)}</span>
            <b className={ed.fixed}>+{amount}</b>
          </div>
        ))}
        <EquipmentSources stat="UM" />
      </div>
    </Popover>
  );
}
