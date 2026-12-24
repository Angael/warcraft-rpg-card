/**
 * Why: Umiejętności Magiczne (UM), the number most spells are rolled against, as one line to read: name, what it
 * is made of, percentage. Like a characteristic or a skill on the stats tab, clicking it opens how it adds up,
 * including bonuses from the backpack and weapons.
 * Use in: AbilitiesTab, BattleTab.
 * Keep out: the UM maths (lib/calculations).
 */
import { sourceLabel } from "@/domain/engine/characterDerived";
import { CLASS_BUM_FORMULA_BY_CLASS_ID } from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";

import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { isClassId } from "@/types/enums";
import { IconMark, PlainButton, Popover, Tooltip } from "@/ui";
import { ChevronDown, WandSparkles } from "lucide-react";
import { Info } from "lucide-react";
import { EquipmentSources } from "./EquipmentSources";
import s from "./MagicSkillStat.module.css";
import ed from "./statEditor.module.css";

export function MagicSkillStat() {
  const classId = useCharacterStore((state) => state.character.classId);
  const { magicSkill, derivedStats, modifierLabels } = useDerivedCharacter();
  const { base, rank, equipment, total } = magicSkill;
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
          <IconMark tone="accent">
            <WandSparkles size={18} />
          </IconMark>
          <span className={s.main}>
            <span className={s.name}>Umiejętności Magiczne</span>
            <span className={s.parts}>
              <span>Baza {base}</span>
              {rank > 0 ? <span> + Sztuka Magiczna {rank * 10}</span> : null}
              {bonus.total ? <span> + zdolności {bonus.total}</span> : null}
              {equipment !== 0 ? (
                <span>
                  {" "}
                  {equipment < 0 ? "−" : "+"} ekwipunek {Math.abs(equipment)}
                </span>
              ) : null}
            </span>
          </span>
          <span className={s.total}>{total}%</span>
          <ChevronDown size={16} className={s.chevron} aria-hidden />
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
