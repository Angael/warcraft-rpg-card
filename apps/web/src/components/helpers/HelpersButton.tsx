/**
 * Why: the table-side tools (success levels, quick sum, scratch notes) one click away on every sheet tab, behind
 * the "Helpery" button in the top bar. All tools show at once in one popover, so nothing to switch. The panel
 * unmounts when it closes; the scratch notes flush their debounced save on unmount.
 * Use in: AppTopBar, on sheet routes of a created character.
 * Keep out: the tools' own logic (each lives in its own file next to this one).
 */
import { IconButton, Popover } from "@/ui";
import { Calculator } from "lucide-react";
import s from "./Helpers.module.css";
import { QuickSumHelper } from "./QuickSumHelper";
import { ScratchNotesHelper } from "./ScratchNotesHelper";
import { SuccessLevelsHelper } from "./SuccessLevelsHelper";

export function HelpersButton({ className }: { className?: string }) {
  return (
    <Popover
      title="Helpery"
      width={360}
      placement="bottom-end"
      trigger={
        <IconButton size={40} tooltip="Helpery" className={className}>
          <Calculator size={18} />
        </IconButton>
      }
    >
      <div className={s.panel}>
        <SuccessLevelsHelper />
        <QuickSumHelper />
        <ScratchNotesHelper />
      </div>
    </Popover>
  );
}
