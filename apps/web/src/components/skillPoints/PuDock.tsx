/**
 * Why: unspent (or overspent) PU are only relevant right after a level-up, so instead of a PU tile on every
 * sheet tab there is one small floating pill, visible on every sheet tab only while there is something to
 * settle. Desktop: bottom-left corner (under the sidebar column, mirroring the Helpery FAB on the right).
 * Tablets/phones: bottom-left above the bottom tab bar. Tapping it opens the "Rozliczenie PU" dialog.
 * While shown it publishes `--pu-dock-space` on <html> so the sticky sidebar can keep its last item clear.
 * Use in: SheetView only. Keep out: PU maths (calculatePuPools), the breakdown itself (SkillPointsPanel).
 */
import { calculatePuPools } from "@/lib/puSpending";
import { useCharacterStore } from "@/store/characterStore";
import { useEffect, useMemo, useState } from "react";
import { PuBreakdownDialog } from "./PuBreakdownDialog";
import s from "./PuDock.module.css";
import { PuDockView } from "./PuDockView";

export function PuDock() {
  const character = useCharacterStore((state) => state.character);
  const [open, setOpen] = useState(false);
  const pools = useMemo(() => calculatePuPools(character), [character]);
  const general = pools.general.remaining;
  const basic = pools.basic.remaining;
  const visible = general !== 0 || basic !== 0;

  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    root.style.setProperty("--pu-dock-space", "72px");
    return () => {
      root.style.removeProperty("--pu-dock-space");
    };
  }, [visible]);

  return (
    <>
      {visible ? (
        <div className={s.anchor}>
          <PuDockView
            general={general}
            basic={basic}
            onOpen={() => setOpen(true)}
          />
        </div>
      ) : null}
      <PuBreakdownDialog opened={open} onClose={() => setOpen(false)} />
    </>
  );
}
