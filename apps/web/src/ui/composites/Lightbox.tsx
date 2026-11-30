/**
 * Why: a full-screen, dark viewer for pictures: one image as large as the viewport allows, arrows /
 * keyboard / swipe to page through a set, a filmstrip to jump. Same dismissal rules as `Dialog` (Esc,
 * backdrop click, ✕), page scroll locked, focus moved in and back.
 * Use in: enlarging artwork (paired with `ImageMosaic`). Controlled: the caller owns `index`.
 * Keep out: anything that is not a picture (use `Dialog`).
 */
import {
  FloatingFocusManager,
  FloatingOverlay,
  FloatingPortal,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef } from "react";
import { cx } from "../primitives";
import s from "./Lightbox.module.css";

export type LightboxImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Line under the image (source, credit). */
  caption?: ReactNode;
};

export function Lightbox({
  images,
  index,
  onIndexChange,
  opened,
  onClose,
  title,
}: {
  images: readonly LightboxImage[];
  index: number;
  onIndexChange: (index: number) => void;
  opened: boolean;
  onClose: () => void;
  /** Shown top-left; the dialog's accessible name. */
  title: ReactNode;
}) {
  const titleId = useId();
  const { refs, context } = useFloating({
    open: opened,
    onOpenChange: (next) => {
      if (!next) onClose();
    },
  });
  const role = useRole(context, { role: "dialog" });
  const { getFloatingProps } = useInteractions([role]);
  const count = images.length;
  const many = count > 1;
  const current = images[Math.min(Math.max(index, 0), count - 1)];
  const go = (d: number) => onIndexChange((index + d + count) % count);
  const goRef = useRef(go);
  goRef.current = go;

  // Arrow keys page anywhere while open (focus may sit on a filmstrip button).
  useEffect(() => {
    if (!opened || !many) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goRef.current(-1);
      else if (e.key === "ArrowRight") goRef.current(1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [opened, many]);

  // Keep the active filmstrip thumb in view.
  const stripRef = useRef<HTMLDivElement>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: index change is the trigger
  useEffect(() => {
    if (!opened) return;
    stripRef.current
      ?.querySelector<HTMLElement>('[aria-current="true"]')
      ?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [opened, index]);

  // Horizontal swipe pages on touch; a tap (no travel) on the backdrop still closes.
  const swipe = useRef<{ x: number; y: number } | null>(null);

  if (!opened || !current) return null;

  return (
    <FloatingPortal>
      <FloatingOverlay lockScroll className={s.overlay}>
        <FloatingFocusManager context={context} modal={false}>
          <div
            ref={refs.setFloating}
            aria-modal="true"
            aria-labelledby={titleId}
            {...getFloatingProps({
              className: s.viewer,
              onKeyDown: (e) => {
                if (e.key === "Escape" && !e.defaultPrevented) {
                  e.stopPropagation();
                  onClose();
                }
              },
            })}
          >
            <header className={s.bar}>
              <div className={s.heading}>
                <h2 id={titleId} className={s.title}>
                  {title}
                </h2>
                {many ? (
                  <span className={s.counter}>
                    {index + 1} / {count}
                  </span>
                ) : null}
              </div>
              <button
                type="button"
                className={s.round}
                onClick={onClose}
                aria-label="Zamknij"
              >
                <X size={20} />
              </button>
            </header>

            <div
              className={s.stage}
              onPointerDown={(e) => {
                swipe.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerUp={(e) => {
                const start = swipe.current;
                swipe.current = null;
                if (!start) return;
                const dx = e.clientX - start.x;
                const dy = e.clientY - start.y;
                if (many && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy))
                  go(dx < 0 ? 1 : -1);
                else if (
                  Math.abs(dx) < 6 &&
                  Math.abs(dy) < 6 &&
                  e.target === e.currentTarget
                )
                  onClose();
              }}
            >
              <img
                key={current.src}
                src={current.src}
                width={current.width}
                height={current.height}
                alt={current.alt}
                className={s.image}
                // Fill the screen, but upscale small handbook art at most 2× before it turns to mush.
                style={{
                  maxWidth: current.width * 2,
                  maxHeight: current.height * 2,
                }}
                draggable={false}
              />
              {many ? (
                <>
                  <button
                    type="button"
                    className={cx(s.round, s.nav, s.prev)}
                    onClick={() => go(-1)}
                    aria-label="Poprzednia"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    type="button"
                    className={cx(s.round, s.nav, s.next)}
                    onClick={() => go(1)}
                    aria-label="Następna"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              ) : null}
            </div>

            <footer className={s.foot}>
              {current.caption ? (
                <p className={s.caption}>{current.caption}</p>
              ) : null}
              {many ? (
                <div className={s.strip} ref={stripRef}>
                  {images.map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      className={s.thumb}
                      aria-current={i === index}
                      aria-label={img.alt}
                      onClick={() => onIndexChange(i)}
                    >
                      <img src={img.src} alt="" decoding="async" />
                    </button>
                  ))}
                </div>
              ) : null}
            </footer>
            {/* Warm the neighbours so paging is instant. */}
            {many ? (
              <div hidden>
                {[
                  ...new Set([
                    images[(index + 1) % count].src,
                    images[(index - 1 + count) % count].src,
                  ]),
                ].map((src) => (
                  <img key={src} src={src} alt="" />
                ))}
              </div>
            ) : null}
          </div>
        </FloatingFocusManager>
      </FloatingOverlay>
    </FloatingPortal>
  );
}
