/**
 * Why: one shared hover preview for every wiki cross-link instead of a popover per link (kind pages render
 * thousands of links). Listens for mouse hover on `a[data-entry-id]` and shows EntryPreview next to it.
 * The link element (not a rect snapshot) is the anchor: when the open delay ends we re-check that the
 * pointer is still over that exact link, then place the card from its live rect after the card is measured,
 * so a scroll or a fast pass over other links never opens a stale preview in the wrong spot.
 * Use in: WikiRoutes (once). Touch devices skip previews and just follow the link.
 * Entry details start loading after the hover delay.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router";
import { useEntry } from "../lib/contentFiles";
import { EntryPreview } from "./Entry";
import { EntryPending } from "./EntryLoading";
import s from "./HoverPreviewLayer.module.css";

const OPEN_DELAY_MS = 350;
const CLOSE_DELAY_MS = 180;
const WIDTH = 420;
const GAP = 8;
const MARGIN = 8;
const MAX_HEIGHT = 520;

interface Anchor {
  id: string;
  link: HTMLAnchorElement;
}

interface Placement {
  top: number;
  left: number;
  maxHeight: number;
}

export function HoverPreviewLayer() {
  const location = useLocation();
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [placement, setPlacement] = useState<Placement>();
  const result = useEntry(anchor?.id ?? "");

  // Navigating away closes the card.
  // biome-ignore lint/correctness/useExhaustiveDependencies: location change is the trigger
  useEffect(() => {
    window.clearTimeout(openTimer.current);
    setAnchor(null);
  }, [location.pathname, location.search, location.hash]);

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
      window.clearTimeout(openTimer.current);
      if (!link) return;
      window.clearTimeout(closeTimer.current);
      openTimer.current = window.setTimeout(() => {
        const id = link.dataset.entryId;
        // Only open for the link that is still under the pointer (not one scrolled under it meanwhile).
        if (!id || !link.isConnected || !link.matches(":hover")) return;
        // A link to the page already open (self-reference) previews nothing new.
        if (link.pathname === window.location.pathname) return;
        setAnchor((cur) =>
          cur?.link === link && cur.id === id ? cur : { id, link },
        );
      }, OPEN_DELAY_MS);
    };
    const onOut = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const fromCard = cardRef.current?.contains(event.target as Node);
      const link = linkOf(event.target);
      if (!fromCard && !link) return;
      // Moving between children of the same link is not leaving it.
      if (
        link &&
        event.relatedTarget instanceof Node &&
        link.contains(event.relatedTarget)
      )
        return;
      window.clearTimeout(openTimer.current);
      window.clearTimeout(closeTimer.current);
      closeTimer.current = window.setTimeout(
        () => setAnchor(null),
        CLOSE_DELAY_MS,
      );
    };
    const onScroll = () => {
      window.clearTimeout(openTimer.current);
      setAnchor(null);
    };
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(openTimer.current);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  // Measure the rendered card, then place it below the link, above it, or (neither fits) on the roomier
  // side with a capped height, so it never covers the hovered link.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the card contents change with the load state
  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!anchor || !card) {
      setPlacement(undefined);
      return;
    }
    const place = () => {
      const rect = anchor.link.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const width = Math.min(WIDTH, vw - MARGIN * 2);
      // scrollHeight excludes borders; with border-box sizing, a max-height of exactly scrollHeight overflows by
      // the border width and shows a needless scrollbar.
      const borders = card.offsetHeight - card.clientHeight;
      const natural = Math.min(card.scrollHeight + borders, MAX_HEIGHT);
      const spaceBelow = vh - rect.bottom - GAP - MARGIN;
      const spaceAbove = rect.top - GAP - MARGIN;
      let top: number;
      let maxHeight: number;
      if (natural <= spaceBelow) {
        top = rect.bottom + GAP;
        maxHeight = natural;
      } else if (natural <= spaceAbove) {
        top = rect.top - GAP - natural;
        maxHeight = natural;
      } else if (spaceBelow >= spaceAbove) {
        top = rect.bottom + GAP;
        maxHeight = spaceBelow;
      } else {
        maxHeight = spaceAbove;
        top = MARGIN;
      }
      const left = Math.max(MARGIN, Math.min(rect.left, vw - width - MARGIN));
      setPlacement({ top, left, maxHeight: Math.max(120, maxHeight) });
    };
    place();
    const observer = new ResizeObserver(place);
    if (card.firstElementChild) observer.observe(card.firstElementChild);
    return () => observer.disconnect();
  }, [anchor, result.status]);

  if (!anchor || result.status === "missing") return null;
  return createPortal(
    <div
      ref={cardRef}
      className={s.card}
      data-placed={placement ? "" : undefined}
      style={{
        top: placement?.top ?? 0,
        left: placement?.left ?? 0,
        width: Math.min(WIDTH, window.innerWidth - MARGIN * 2),
        maxHeight: placement?.maxHeight ?? MAX_HEIGHT,
      }}
    >
      {result.status === "ready" ? (
        <EntryPreview entry={result.entry} />
      ) : (
        <EntryPending id={anchor.id} result={result} />
      )}
    </div>,
    document.body,
  );
}
