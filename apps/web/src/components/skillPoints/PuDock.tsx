/**
 * Why: unspent (or overspent) PU are only relevant right after a level-up, so instead of a PU tile on every
 * sheet tab there is one small floating card, visible on every sheet tab only while there is something to
 * settle. It links straight to the tabs where PU are spent (Statystyki, Zdolności, and Klasa while a class
 * choice is open). Desktop: bottom-left corner (under the sidebar column). Tablets/phones: bottom-left above
 * the bottom tab bar, and above the fight's TurnDock while there is one.
 * The player can put it away into a small round mark; it comes back in full with the next level.
 * While shown it publishes `--pu-dock-space` on <html> so the sticky sidebar can keep its last item clear.
 * Use in: SheetView only. Keep out: PU maths (calculatePuPools), the breakdown itself (SkillPointsPanel).
 */
import { openDecisions } from "@/domain/character/grantPicks";
import { calculateAbilityPuPools, calculatePuPools } from "@/lib/puSpending";
import { useCharacterStore } from "@/store/characterStore";
import { useEffect, useMemo, useState } from "react";
import s from "./PuDock.module.css";
import { PuDockView } from "./PuDockView";
import { readPutAway, savePutAway } from "./puDockPreference";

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
  const open = useMemo(() => openDecisions(character), [character]);
  const pendingClassChoices = open.path + open.talent + open.starting;
  // Put away for this level only: the next level-up brings new PU, so the card comes back by itself.
  const level = `${character.name}:${character.experience.level}`;
  const [putAway, setPutAway] = useState(readPutAway);
  const collapsed = putAway === level;
  const visible = general !== 0 || basic !== 0 || abilities !== 0;

  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    root.style.setProperty("--pu-dock-space", collapsed ? "68px" : "96px");
    return () => {
      root.style.removeProperty("--pu-dock-space");
    };
  }, [visible, collapsed]);

  if (!visible) return null;
  return (
    <div className={s.anchor}>
      <PuDockView
        general={general}
        basic={basic}
        abilities={abilities}
        pendingClassChoices={pendingClassChoices}
        collapsed={collapsed}
        onCollapsedChange={(next) => {
          const now = next ? level : null;
          setPutAway(now);
          savePutAway(now);
        }}
      />
    </div>
  );
}
