/**
 * Why: unspent (or overspent) PU are only relevant right after a level-up, so instead of a PU tile on every
 * sheet tab there is one small floating card, visible on every sheet tab only while there is something to
 * settle. It links straight to the tabs where PU are spent (Statystyki, Zdolności, and Klasa while a class
 * choice is open). Desktop: bottom-left corner (under the sidebar column, mirroring the Helpery FAB on the
 * right). Tablets/phones: bottom-left above the bottom tab bar.
 * While shown it publishes `--pu-dock-space` on <html> so the sticky sidebar can keep its last item clear.
 * Use in: SheetView only. Keep out: PU maths (calculatePuPools), the breakdown itself (SkillPointsPanel).
 */
import { progressionOf } from "@/domain/engine/progression";
import { calculateAbilityPuPools, calculatePuPools } from "@/lib/puSpending";
import { useCharacterStore } from "@/store/characterStore";
import { useEffect, useMemo } from "react";
import s from "./PuDock.module.css";
import { PuDockView } from "./PuDockView";

export function PuDock() {
  const character = useCharacterStore((state) => state.character);
  const pools = useMemo(() => calculatePuPools(character), [character]);
  const general = pools.general.remaining;
  const basic = pools.basic.remaining;
  const abilities = useMemo(
    () =>
      calculateAbilityPuPools(character).reduce(
        (sum, pool) => sum + pool.remaining,
        0,
      ),
    [character],
  );
  const progression = progressionOf(character);
  const pendingClassChoices =
    progression.pendingPathLevelIds.length +
    progression.pendingTalentLevels.length;
  const visible = general !== 0 || basic !== 0 || abilities !== 0;

  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    root.style.setProperty("--pu-dock-space", "96px");
    return () => {
      root.style.removeProperty("--pu-dock-space");
    };
  }, [visible]);

  if (!visible) return null;
  return (
    <div className={s.anchor}>
      <PuDockView
        general={general}
        basic={basic}
        abilities={abilities}
        pendingClassChoices={pendingClassChoices}
      />
    </div>
  );
}
