/**
 * Why: the frame a picture is looked at through (map, portrait, artwork): it fills the space it gets and can be
 * zoomed, dragged and turned. ZoomControls are the same moves as buttons, for whoever does not know the gestures.
 * Use in: Lightbox (full screen) and pages that show a picture in place; both need one `useZoom`.
 * Keep out: paging, titles and actions on the picture (Lightbox or the page).
 */
import { Minus, Plus, RotateCw } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Tooltip, cx } from "../primitives";
import s from "./ZoomStage.module.css";
import type { Zoom } from "./useZoom";

export function ZoomStage({
  zoom,
  src,
  previewSrc,
  alt,
  onError,
  className,
  children,
}: {
  zoom: Zoom;
  src: string;
  /** A small version that is already here, shown until the picture arrives. */
  previewSrc?: string;
  alt: string;
  onError?: () => void;
  className?: string;
  /** Things lying over the picture; buttons and links in it keep their clicks. */
  children?: ReactNode;
}) {
  const { view, picture, quarterTurns, slide } = zoom;
  const [loadedSrc, setLoadedSrc] = useState<string>();
  return (
    <div
      ref={zoom.frameRef}
      className={cx(s.stage, className)}
      data-whole={zoom.isWhole || undefined}
    >
      <div
        key={src}
        className={s.picture}
        data-motion={zoom.motion}
        style={{
          width: picture.width,
          height: picture.height,
          visibility: zoom.isReady ? undefined : "hidden",
          transform: `translate(-50%, -50%) translate(${view.x + slide}px, ${view.y}px) rotate(${quarterTurns * 90}deg) scale(${view.scale})`,
        }}
      >
        {previewSrc && loadedSrc !== src ? (
          <img src={previewSrc} alt="" draggable={false} />
        ) : null}
        <img
          src={src}
          alt={alt}
          draggable={false}
          onLoad={() => setLoadedSrc(src)}
          onError={onError}
        />
      </div>
      {children}
    </div>
  );
}

export function ZoomControls({
  zoom,
  className,
  children,
}: {
  zoom: Zoom;
  className?: string;
  /** More `ZoomButton`s at the end. */
  children?: ReactNode;
}) {
  return (
    <div className={cx(s.controls, className)}>
      <div className={s.scale}>
        <ZoomButton
          label="Oddal"
          onClick={zoom.zoomOut}
          disabled={zoom.isWhole}
        >
          <Minus size={18} />
        </ZoomButton>
        <Tooltip label={zoom.isWhole ? "Przybliż" : "Pokaż cały obraz"}>
          <button
            type="button"
            className={s.percent}
            onClick={() => zoom.toggleCloseUp()}
          >
            {Math.round(zoom.view.scale * 100)}%
          </button>
        </Tooltip>
        <ZoomButton
          label="Przybliż"
          onClick={zoom.zoomIn}
          disabled={zoom.isClosest}
        >
          <Plus size={18} />
        </ZoomButton>
      </div>
      <ZoomButton label="Obróć" onClick={zoom.turn}>
        <RotateCw size={17} />
      </ZoomButton>
      {children}
    </div>
  );
}

/** A button on the dark bar over or beside a picture. */
export function ZoomButton({
  label,
  onClick,
  disabled,
  pressed,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  pressed?: boolean;
  children: ReactNode;
}) {
  return (
    <Tooltip label={label}>
      <button
        type="button"
        className={s.button}
        aria-label={label}
        aria-pressed={pressed}
        aria-disabled={disabled || undefined}
        onClick={disabled ? undefined : onClick}
      >
        {children}
      </button>
    </Tooltip>
  );
}
