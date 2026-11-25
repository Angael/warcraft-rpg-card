/**
 * Why: one shared hover preview for every wiki cross-link instead of a popover per link (kind pages render
 * thousands of links). Listens for mouse hover on `a[data-entry-id]` and shows EntryPreview next to it.
 * Use in: WikiLayout (once). Touch devices skip previews and just follow the link.
 * Keep out: link rendering (EntryLink) and data loading.
 */
import { Paper, Portal } from "@mantine/core";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { useHandbook } from "../lib/loadHandbook";
import { EntryPreview } from "./Entry";
import s from "./HoverPreviewLayer.module.css";

const OPEN_DELAY_MS = 350;
const CLOSE_DELAY_MS = 180;
const WIDTH = 420;
const GAP = 8;

interface Anchor {
  id: string;
  rect: DOMRect;
}

export function HoverPreviewLayer() {
  const hb = useHandbook();
  const location = useLocation();
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [placement, setPlacement] = useState<{ top: number; left: number }>();

  // Navigating away closes the card.
  // biome-ignore lint/correctness/useExhaustiveDependencies: location change is the trigger
  useEffect(() => {
    window.clearTimeout(openTimer.current);
    setAnchor(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const linkOf = (target: EventTarget | null) =>
      target instanceof Element
        ? target.closest<HTMLAnchorElement>("a[data-entry-id]")
        : null;

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (cardRef.current?.contains(event.target as Node)) {
        window.clearTimeout(closeTimer.current);
        return;
      }
      const link = linkOf(event.target);
      if (!link) return;
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(openTimer.current);
      openTimer.current = window.setTimeout(() => {
        const id = link.dataset.entryId;
        if (id) setAnchor({ id, rect: link.getBoundingClientRect() });
      }, OPEN_DELAY_MS);
    };
    const onOut = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const fromCard = cardRef.current?.contains(event.target as Node);
      if (!fromCard && !linkOf(event.target)) return;
      window.clearTimeout(openTimer.current);
      window.clearTimeout(closeTimer.current);
      closeTimer.current = window.setTimeout(
        () => setAnchor(null),
        CLOSE_DELAY_MS,
      );
    };
    const onScroll = () => setAnchor(null);
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(openTimer.current);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  // Place below the link (or above when it does not fit), clamped to the viewport.
  useLayoutEffect(() => {
    if (!anchor) {
      setPlacement(undefined);
      return;
    }
    const card = cardRef.current;
    const height = card?.offsetHeight ?? 300;
    const width = Math.min(WIDTH, window.innerWidth - 16);
    const left = Math.max(
      8,
      Math.min(anchor.rect.left, window.innerWidth - width - 8),
    );
    const below = anchor.rect.bottom + GAP;
    const top =
      below + height > window.innerHeight - 8 &&
      anchor.rect.top - GAP - height > 8
        ? anchor.rect.top - GAP - height
        : below;
    setPlacement({ top, left });
  }, [anchor]);

  const entry = anchor ? hb?.byId.get(anchor.id) : undefined;
  if (!entry) return null;
  return (
    <Portal>
      <Paper
        ref={cardRef}
        withBorder
        shadow="xl"
        radius="lg"
        p="md"
        className={s.card}
        style={{
          top: placement?.top ?? -9999,
          left: placement?.left ?? -9999,
          width: Math.min(WIDTH, window.innerWidth - 16),
        }}
      >
        <EntryPreview entry={entry} />
      </Paper>
    </Portal>
  );
}
