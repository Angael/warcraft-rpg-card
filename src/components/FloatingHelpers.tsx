/**
 * Why: expose quick in-app utilities that stay reachable while browsing a created character.
 * Use from: top-level app shell when `character.isCreated` is true.
 * Keep out: character persistence, tab navigation, and large feature-specific tools.
 */
import { Accordion, Button, Paper } from "@mantine/core";
import { useEffect, useRef, useState } from "react";
import classes from "./FloatingHelpers.module.css";
import { QuickSumHelper } from "./QuickSumHelper";
import { ScratchNotesHelper } from "./ScratchNotesHelper";
import { SuccessLevelsHelper } from "./SuccessLevelsHelper";

export function FloatingHelpers() {
  const [isPinnedOpen, setIsPinnedOpen] = useState(false);
  const [isHoverOpen, setIsHoverOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const hoverTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPinnedOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (!(event.target instanceof Node)) return;
      if (rootRef.current?.contains(event.target)) return;
      setIsPinnedOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isPinnedOpen]);

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current !== null) {
        window.clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  const openHoverPanel = () => {
    if (hoverTimeoutRef.current !== null) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setIsHoverOpen(true);
  };

  const closeHoverPanel = () => {
    if (hoverTimeoutRef.current !== null) {
      window.clearTimeout(hoverTimeoutRef.current);
    }

    hoverTimeoutRef.current = window.setTimeout(() => {
      setIsHoverOpen(false);
      hoverTimeoutRef.current = null;
    }, 120);
  };

  const isOpen = isPinnedOpen || isHoverOpen;

  return (
    <div ref={rootRef} className={classes.root}>
      <div
        className={classes.panelWrap}
        data-open={isOpen}
        aria-hidden={!isOpen}
        onMouseEnter={openHoverPanel}
        onMouseLeave={closeHoverPanel}
      >
        <Paper
          withBorder
          shadow="xl"
          radius="xl"
          p="md"
          className={classes.panel}
        >
          <Accordion
            variant="separated"
            radius="lg"
            classNames={{ item: classes.accordionItem }}
            defaultValue="success-levels"
          >
            <Accordion.Item value="success-levels">
              <Accordion.Control>Poziomy sukcesu</Accordion.Control>
              <Accordion.Panel>
                <SuccessLevelsHelper />
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value="quick-sum">
              <Accordion.Control>Szybkie sumowanie</Accordion.Control>
              <Accordion.Panel>
                <QuickSumHelper />
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value="scratch-notes">
              <Accordion.Control>Krotkotrwale notatki</Accordion.Control>
              <Accordion.Panel>
                <ScratchNotesHelper />
              </Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </Paper>
      </div>

      <Button
        className={classes.fab}
        radius="xl"
        size="md"
        onMouseEnter={openHoverPanel}
        onMouseLeave={closeHoverPanel}
        onFocus={openHoverPanel}
        onBlur={closeHoverPanel}
        onClick={() => setIsPinnedOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label="Pokaz helpery"
      >
        Helpery
      </Button>
    </div>
  );
}
