/**
 * Why: a full-screen, dark viewer for pictures: one image as large as the viewport allows, to zoom, drag and turn
 * (useZoom), arrows / keyboard / swipe to page through a set, a filmstrip to jump. Keys: + − 0 1 R F, and arrows that
 * move a zoomed picture or else page. Same dismissal rules as `Dialog` (Esc, click beside the picture, ✕), page
 * scroll locked, focus moved in and back.
 * Use in: enlarging artwork (paired with `ImageMosaic`), maps and portraits. Controlled: the caller owns `index`.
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
import { ChevronLeft, ChevronRight, Maximize, Minimize, X } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { cx } from "../primitives";
import { OutsidePressMark } from "../primitives/OutsidePressMark";
import { Carousel, useCarousel } from "./Carousel";
import s from "./Lightbox.module.css";
import { ZoomButton, ZoomControls, ZoomStage } from "./ZoomStage";
import { type Zoom, useZoom } from "./useZoom";

export type LightboxImage = {
  src: string;
  /** A small version for the filmstrip, also shown until the picture arrives. */
  previewSrc?: string;
  width: number;
  height: number;
  alt: string;
  /** Line under the image (source, credit). */
  caption?: ReactNode;
};

const toggleFullscreen = () =>
  // The whole page, not the viewer: tooltips and toasts live outside of it.
  void (
    document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen()
  ).catch(() => {});

function useIsFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  useEffect(() => {
    const read = () => setIsFullscreen(document.fullscreenElement !== null);
    read();
    document.addEventListener("fullscreenchange", read);
    return () => document.removeEventListener("fullscreenchange", read);
  }, []);
  return isFullscreen;
}

export type LightboxProps = {
  images: readonly LightboxImage[];
  index: number;
  onIndexChange: (index: number) => void;
  opened: boolean;
  onClose: () => void;
  /** Shown top-left; the dialog's accessible name. */
  title: ReactNode;
  /** What can be done with the picture on screen: `ZoomButton`s beside the zoom controls. */
  actions?: ReactNode;
  /** Drawn over the picture on screen, in its pixels (ZoomStage `overlay`). */
  overlay?: (scale: number, quarterTurns: number) => ReactNode;
  /** Lies over the frame, not zoomed (a map's scale, a hint). */
  cover?: (zoom: Zoom) => ReactNode;
  /** A bar of tools under the picture. */
  toolbar?: (zoom: Zoom) => ReactNode;
  /** The pointer works on the picture (drawing): no paging, and a click beside it does not close. */
  isBusy?: boolean;
  /** Gets every key first; true = handled. */
  onKey?: (event: KeyboardEvent) => boolean;
};

export function Lightbox({ opened, ...props }: LightboxProps) {
  const current =
    props.images[Math.min(Math.max(props.index, 0), props.images.length - 1)];
  return opened && current ? <Viewer {...props} current={current} /> : null;
}

function Viewer({
  images,
  index,
  onIndexChange,
  onClose,
  title,
  actions,
  overlay,
  cover,
  toolbar,
  isBusy = false,
  onKey: onOwnKey,
  current,
}: Omit<LightboxProps, "opened"> & { current: LightboxImage }) {
  const titleId = useId();
  const { refs, context } = useFloating({
    open: true,
    onOpenChange: (next) => {
      if (!next) onClose();
    },
  });
  const role = useRole(context, { role: "dialog" });
  const { getFloatingProps } = useInteractions([role]);
  const count = images.length;
  const many = count > 1;
  const canPage = many && !isBusy;
  const go = (d: number) => onIndexChange((index + d + count) % count);
  const zoom = useZoom({
    pictureKey: current.src,
    picture: current,
    onSwipe: canPage ? go : undefined,
    onClickBeside: isBusy ? undefined : onClose,
  });

  const isFullscreen = useIsFullscreen();
  useEffect(
    () => () => {
      if (document.fullscreenElement) void document.exitFullscreen();
    },
    [],
  );

  // Keys work anywhere while open (focus may sit on a filmstrip button).
  const onKey = useRef<(event: KeyboardEvent) => boolean>(() => false);
  onKey.current = (event) => {
    if (onOwnKey?.(event)) return true;
    // Typed into a field over the picture or in a popover.
    if ((event.target as Element).closest?.("input, textarea, select"))
      return false;
    if (zoom.onKey(event)) return true;
    if (event.ctrlKey || event.metaKey || event.altKey) return false;
    if (canPage && event.key === "ArrowLeft") go(-1);
    else if (canPage && event.key === "ArrowRight") go(1);
    else if (event.key.toLowerCase() === "f" && document.fullscreenEnabled)
      toggleFullscreen();
    else return false;
    return true;
  };
  useEffect(() => {
    const listen = (event: KeyboardEvent) => {
      if (onKey.current(event)) event.preventDefault();
    };
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);

  return (
    <FloatingPortal>
      <OutsidePressMark />
      <FloatingOverlay lockScroll className={s.overlay}>
        <FloatingFocusManager context={context} modal={false}>
          <div
            ref={refs.setFloating}
            aria-modal="true"
            aria-labelledby={titleId}
            {...getFloatingProps({
              className: s.viewer,
              onKeyDown: (e) => {
                // A popover opened from here closes itself first.
                const isInside = e.currentTarget.contains(e.target as Node);
                if (e.key !== "Escape" || e.defaultPrevented || !isInside)
                  return;
                e.stopPropagation();
                if (!onOwnKey?.(e.nativeEvent)) onClose();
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
              <ZoomControls zoom={zoom} className={s.controls}>
                {document.fullscreenEnabled ? (
                  <ZoomButton
                    label={isFullscreen ? "Zamknij pełny ekran" : "Pełny ekran"}
                    onClick={toggleFullscreen}
                  >
                    {isFullscreen ? (
                      <Minimize size={17} />
                    ) : (
                      <Maximize size={17} />
                    )}
                  </ZoomButton>
                ) : null}
                {actions}
              </ZoomControls>
              <button
                type="button"
                className={s.round}
                onClick={onClose}
                aria-label="Zamknij"
              >
                <X size={20} />
              </button>
            </header>

            <ZoomStage
              zoom={zoom}
              src={current.src}
              previewSrc={current.previewSrc}
              alt={current.alt}
              overlay={overlay}
            >
              {cover?.(zoom)}
              {canPage ? (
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
            </ZoomStage>

            <footer className={s.foot}>
              {toolbar ? (
                <div className={s.toolbar}>{toolbar(zoom)}</div>
              ) : null}
              {current.caption ? (
                <p className={s.caption}>{current.caption}</p>
              ) : null}
              {many ? (
                <Filmstrip
                  images={images}
                  index={index}
                  onIndexChange={onIndexChange}
                />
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

function Filmstrip({
  images,
  index,
  onIndexChange,
}: Pick<LightboxProps, "images" | "index" | "onIndexChange">) {
  // One thumb a step, so the shown one can stand in the middle.
  const carousel = useCarousel({ align: "center", slidesToScroll: 1 });
  const { api } = carousel;
  useEffect(() => api?.scrollTo(index), [api, index]);
  return (
    <Carousel
      carousel={carousel}
      as="div"
      className={s.strip}
      rowClassName={s.stripRow}
    >
      {images.map((img, i) => (
        <button
          key={img.src}
          type="button"
          className={s.thumb}
          aria-current={i === index}
          aria-label={img.alt}
          onClick={() => onIndexChange(i)}
        >
          <img src={img.previewSrc ?? img.src} alt="" decoding="async" />
        </button>
      ))}
    </Carousel>
  );
}
