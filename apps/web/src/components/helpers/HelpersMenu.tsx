/**
 * Why: the table-side calculators (success levels, quick sum, scratch notes) behind one top-bar button, so they
 * are one tap away on every sheet tab without a floating button covering the sheet.
 * Use in: AppTopBar, on sheet routes only.
 * Keep out: the tools' own logic (each lives in its own file next to this one).
 */
import { Chip, ChipGroup, IconButton, Popover } from "@/ui";
import { Calculator } from "lucide-react";
import { useState } from "react";
import s from "./Helpers.module.css";
import { QuickSumHelper } from "./QuickSumHelper";
import { ScratchNotesHelper } from "./ScratchNotesHelper";
import { SuccessLevelsHelper } from "./SuccessLevelsHelper";

const TOOLS = [
  { id: "success", label: "Poziomy sukcesu" },
  { id: "sum", label: "Sumowanie" },
  { id: "notes", label: "Notatki" },
] as const;

type ToolId = (typeof TOOLS)[number]["id"];

export function HelpersMenu({ className }: { className?: string }) {
  // Kept outside the popover so it reopens on the tool last used.
  const [tool, setTool] = useState<ToolId>("success");
  return (
    <Popover
      title="Pomocnicy"
      width={360}
      placement="bottom-end"
      trigger={
        <IconButton
          tooltip="Pomocnicy: poziomy sukcesu, sumowanie, notatki"
          aria-label="Pomocnicy"
          variant="default"
          className={className}
        >
          <Calculator size={17} />
        </IconButton>
      }
    >
      <div className={s.menu}>
        <ChipGroup>
          {TOOLS.map((t) => (
            <Chip
              key={t.id}
              active={tool === t.id}
              onClick={() => setTool(t.id)}
            >
              {t.label}
            </Chip>
          ))}
        </ChipGroup>
        {tool === "success" ? <SuccessLevelsHelper /> : null}
        {tool === "sum" ? <QuickSumHelper /> : null}
        {tool === "notes" ? <ScratchNotesHelper /> : null}
      </div>
    </Popover>
  );
}
