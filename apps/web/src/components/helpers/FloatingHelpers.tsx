/**
 * Why: the table-side tools (success levels, quick sum, scratch notes) one tap away on every sheet tab, behind the
 * floating "Helpery" button in the bottom-right corner. Hover previews the panel; a click on the button or
 * anywhere in the panel keeps it open until a press outside, Esc, or the button again.
 * Use in: App, on sheet routes of a created character.
 * Keep out: the tools' own logic (each lives in its own file next to this one).
 */
import { Button, Card, Segmented } from "@/ui";
import { useEffect, useRef, useState } from "react";
import s from "./Helpers.module.css";
import { QuickSumHelper } from "./QuickSumHelper";
import { ScratchNotesHelper } from "./ScratchNotesHelper";
import { SuccessLevelsHelper } from "./SuccessLevelsHelper";

const TOOLS = [
  { value: "success", label: "Poziomy sukcesu" },
  { value: "sum", label: "Sumowanie" },
  { value: "notes", label: "Notatki" },
] as const;

type ToolId = (typeof TOOLS)[number]["value"];

const HOVER_CLOSE_MS = 120;

export function FloatingHelpers() {
  const [tool, setTool] = useState<ToolId>("success");
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const open = pinned || hovered;

  const close = () => {
    window.clearTimeout(hoverTimer.current);
    setPinned(false);
    setHovered(false);
  };

  useEffect(() => {
    if (!pinned) return;
    const onPointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        rootRef.current?.contains(event.target)
      )
        return;
      setPinned(false);
      setHovered(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [pinned]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  return (
    <div
      ref={rootRef}
      className={s.root}
      // Touch fires no real hover: a tap must only pin, or the second tap could not close it.
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        window.clearTimeout(hoverTimer.current);
        setHovered(true);
      }}
      onPointerLeave={() => {
        hoverTimer.current = window.setTimeout(
          () => setHovered(false),
          HOVER_CLOSE_MS,
        );
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
    >
      <div
        className={s.panelWrap}
        data-open={open}
        inert={!open}
        onPointerDown={() => setPinned(true)}
      >
        <Card surface="float" padding="md" className={s.panel}>
          <Segmented
            aria-label="Helper"
            size="sm"
            fullWidth
            value={tool}
            onChange={setTool}
            options={TOOLS}
          />
          {tool === "success" ? <SuccessLevelsHelper /> : null}
          {tool === "sum" ? <QuickSumHelper /> : null}
          {tool === "notes" ? <ScratchNotesHelper /> : null}
        </Card>
      </div>

      <Button
        className={s.fab}
        size="md"
        onClick={() => (pinned ? close() : setPinned(true))}
        aria-expanded={open}
      >
        Helpery
      </Button>
    </div>
  );
}
