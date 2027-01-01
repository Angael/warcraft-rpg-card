/**
 * Why: shows a handful of illustrations at once, each at its own aspect ratio, as justified rows that fill
 * the available width (no thumbnails, no paging). One image is the same thing with one tile. The stage
 * behind the tiles is a blurred copy of the lead image, so a capped or narrow row never sits in a blank box.
 * Below `stripBelow` container width (phones) the set becomes a low, swipeable strip instead: pictures are
 * secondary there and must not push the text down.
 * Use in: any small set of pictures (≈1–8) that should all be visible, opening a `Lightbox` on click.
 * Keep out: large photo grids (the row partition is exhaustive, fine for a few images only) and data.
 */
import {
  type CSSProperties,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cx } from "../primitives";
import { Carousel, useCarousel } from "./Carousel";
import s from "./ImageMosaic.module.css";
import { MOSAIC_GAP as GAP, partitionRows } from "./mosaicRows";

export type MosaicImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export function ImageMosaic({
  images,
  onOpen,
  minHeight = 170,
  maxHeight = 260,
  openLabel = (img) => img.alt,
  stripBelow = 560,
  stripHeight = 128,
  className,
}: {
  images: readonly MosaicImage[];
  /** Tile click; usually opens a Lightbox at that index. Without it tiles are plain images. */
  onOpen?: (index: number) => void;
  /** Rows lower than this (px) get split further; re-evaluated per container width. */
  minHeight?: number;
  /** A row never grows taller than this; a capped row is centered on the stage. */
  maxHeight?: number;
  /** Accessible name of a tile button. */
  openLabel?: (img: MosaicImage, index: number) => string;
  /** Container width (px) under which the mosaic turns into a horizontal swipe strip; 0 = never. */
  stripBelow?: number;
  /** Picture height (px) in strip mode. */
  stripHeight?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const mounted = images.length > 0;
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-attach once the stage renders (null without images)
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.clientWidth);
    const ro = new ResizeObserver(([e]) =>
      setWidth(Math.round(e.contentRect.width)),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, [mounted]);

  const lead = images[0];
  if (!lead) return null;
  const aspects = images.map((i) => i.width / i.height);
  const tile = (i: number, extra: CSSProperties) => {
    const img = images[i];
    const style = { ...extra, aspectRatio: `${img.width} / ${img.height}` };
    const pic = (
      <img
        key="img"
        src={img.src}
        width={img.width}
        height={img.height}
        alt={onOpen ? "" : img.alt}
        loading="eager"
        decoding="async"
        className={s.image}
      />
    );
    return onOpen ? (
      <button
        key={img.src}
        type="button"
        className={cx(s.tile, s.clickable)}
        style={style}
        onClick={() => onOpen(i)}
        aria-label={openLabel(img, i)}
      >
        {pic}
      </button>
    ) : (
      <div key={img.src} className={s.tile} style={style}>
        {pic}
      </div>
    );
  };

  // The measured element is the outer wrapper in both modes, so switching never feeds back into the width.
  const vars = { "--mosaic-gap": `${GAP}px` } as CSSProperties;
  if (width > 0 && width < stripBelow) {
    return (
      <div ref={ref} className={className} style={vars}>
        <Strip>{images.map((_, i) => tile(i, { height: stripHeight }))}</Strip>
      </div>
    );
  }

  // Inner width of the stage (padding + 1px border each side). Narrow containers (side columns) accept
  // lower rows rather than one picture per row.
  const w = width ? width - 2 * GAP - 2 : 800;
  const rows = partitionRows(
    aspects,
    w,
    Math.min(minHeight, w * 0.32),
    maxHeight,
  );

  return (
    <div ref={ref} className={className} style={vars}>
      <div className={s.stage}>
        <img src={lead.src} alt="" aria-hidden className={s.backdrop} />
        {rows.map((row) => {
          const sum = row.reduce((a, i) => a + aspects[i], 0);
          return (
            <div
              key={row[0]}
              className={s.row}
              style={{
                maxWidth: `calc(${sum * maxHeight}px + ${GAP * (row.length - 1)}px)`,
              }}
            >
              {row.map((i) => tile(i, { flex: `${aspects[i]} 1 0%` }))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Strip({ children }: { children: ReactNode }) {
  const carousel = useCarousel();
  return (
    <Carousel carousel={carousel} as="div" rowClassName={s.strip}>
      {children}
    </Carousel>
  );
}
