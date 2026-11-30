import { Dialog, IconButton, PlainButton } from "@/ui";
/**
 * Why: shows the artwork extracted from the source handbook (`entry.images`) as a framed plate:
 * one large illustration, a thumbnail strip when the entry has several, and a full-size lightbox.
 * Use in: wiki entry page infobox, finder detail pane, table pages. Lists use `EntryThumb` instead.
 * Keep out: alchemy icons (`alchemyImages.ts`) — those are sheet assets, not handbook art.
 */
import type { HandbookImage } from "@wrpg/handbook";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useEffect, useState } from "react";
import s from "./EntryIllustrations.module.css";

export function EntryIllustrations({
  images,
  name,
  compact,
  className,
}: {
  images: readonly HandbookImage[];
  /** Entry title: alt text and lightbox title. */
  name: string;
  /** Lower plate (finder pane, narrow contexts). */
  compact?: boolean;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  // A new entry (same component instance under a route change) starts at its first image.
  const first = images[0]?.src;
  useEffect(() => {
    if (first) setIndex(0);
  }, [first]);
  // Arrow keys page through the lightbox, mirroring its prev/next buttons.
  useEffect(() => {
    if (!open || images.length < 2) return;
    const onKey = (e: KeyboardEvent) => {
      const d = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
      if (d) setIndex((i) => (i + d + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);
  const current = images[Math.min(index, images.length - 1)];
  if (!current) return null;
  const many = images.length > 1;
  const alt = (i: number) => (many ? `${name} — ilustracja ${i + 1}` : name);
  const step = (d: number) =>
    setIndex((i) => (i + d + images.length) % images.length);

  return (
    <figure
      className={[s.figure, compact && s.compact, className]
        .filter(Boolean)
        .join(" ")}
    >
      <PlainButton
        className={s.plate}
        onClick={() => setOpen(true)}
        aria-label={`Powiększ: ${alt(index)}`}
      >
        <img
          key={current.src}
          src={current.src}
          width={current.width}
          height={current.height}
          alt={alt(index)}
          decoding="async"
          className={s.image}
        />
        <span className={s.zoom} aria-hidden>
          <Maximize2 size={14} />
        </span>
      </PlainButton>
      {many ? (
        <fieldset className={s.strip} aria-label="Ilustracje">
          {images.map((img, i) => (
            <PlainButton
              key={img.src}
              className={s.thumb}
              aria-pressed={i === index}
              aria-label={alt(i)}
              onClick={() => setIndex(i)}
            >
              <img src={img.src} alt="" loading="lazy" decoding="async" />
            </PlainButton>
          ))}
        </fieldset>
      ) : null}
      <figcaption className={s.caption}>
        {many ? (
          <span>
            {index + 1} / {images.length}
          </span>
        ) : null}
        <span>Podręcznik, s. {current.page}</span>
      </figcaption>
      <Dialog
        opened={open}
        onClose={() => setOpen(false)}
        title={name}
        size="lg"
        headerAside={
          many ? (
            <span className={s.counter}>
              {index + 1} / {images.length}
            </span>
          ) : null
        }
      >
        <div className={s.lightbox}>
          {many ? (
            <IconButton tooltip="Poprzednia" onClick={() => step(-1)}>
              <ChevronLeft size={20} />
            </IconButton>
          ) : null}
          <img
            key={current.src}
            src={current.src}
            width={current.width}
            height={current.height}
            alt={alt(index)}
            className={s.full}
          />
          {many ? (
            <IconButton tooltip="Następna" onClick={() => step(1)}>
              <ChevronRight size={20} />
            </IconButton>
          ) : null}
        </div>
      </Dialog>
    </figure>
  );
}
