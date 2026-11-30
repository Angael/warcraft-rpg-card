/**
 * Why: shows the artwork extracted from the source handbook (`entry.images`): every illustration at once as
 * a justified mosaic (natural aspect ratios, full width), opening a full-screen lightbox on click.
 * A lone, non-panoramic illustration is instead the entry's header portrait (`EntryPortrait`).
 * Use in: wiki entry page and finder pane (band under the header / header portrait), table side column.
 * Lists use `EntryThumb` instead.
 * Keep out: alchemy icons (`alchemyImages.ts`) — those are sheet assets, not handbook art.
 */
import { ImageMosaic, Lightbox, PlainButton, cx } from "@/ui";
import type { HandbookImage } from "@wrpg/handbook";
import { Maximize2 } from "lucide-react";
import { useState } from "react";
import s from "./EntryIllustrations.module.css";

/** Row heights per placement: a hero band under the title, a pane, or a narrow side column. */
const SIZES = {
  band: { minHeight: 170, maxHeight: 260 },
  pane: { minHeight: 150, maxHeight: 210 },
  aside: { minHeight: 110, maxHeight: 360 },
} as const;

/**
 * The lone, non-panoramic illustration that becomes the header portrait beside the title; undefined when
 * the entry has several images or a wide banner (those get the full-width band instead).
 */
export function portraitImage(
  images: readonly HandbookImage[] | undefined,
): HandbookImage | undefined {
  const only = images?.length === 1 ? images[0] : undefined;
  return only && only.width / only.height < 1.6 ? only : undefined;
}

export function EntryIllustrations({
  images,
  name,
  placement = "band",
  className,
}: {
  images: readonly HandbookImage[];
  /** Entry title: alt text and lightbox title. */
  name: string;
  placement?: keyof typeof SIZES;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  if (!images.length) return null;
  const items = lightboxItems(images, name);
  return (
    <>
      <ImageMosaic
        images={items}
        onOpen={setOpen}
        openLabel={(img) => `Powiększ: ${img.alt}`}
        className={className}
        {...SIZES[placement]}
      />
      <Lightbox
        images={items}
        index={open ?? 0}
        onIndexChange={setOpen}
        opened={open !== null}
        onClose={() => setOpen(null)}
        title={name}
      />
    </>
  );
}

function lightboxItems(images: readonly HandbookImage[], name: string) {
  const many = images.length > 1;
  return images.map((img, i) => ({
    ...img,
    alt: many ? `${name} — ilustracja ${i + 1}` : name,
    caption: `Podręcznik, s. ${img.page}`,
  }));
}

/** The entry's only illustration, large, in place of the kind icon in the title row; opens the lightbox. */
export function EntryPortrait({
  image,
  name,
  className,
}: {
  image: HandbookImage;
  name: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const items = lightboxItems([image], name);
  return (
    <>
      <PlainButton
        className={cx(s.portrait, className)}
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
        onClick={() => setOpen(true)}
        aria-label={`Powiększ: ${name}`}
      >
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt=""
          decoding="async"
        />
        <span className={s.zoom} aria-hidden>
          <Maximize2 size={13} />
        </span>
      </PlainButton>
      <Lightbox
        images={items}
        index={0}
        onIndexChange={() => {}}
        opened={open}
        onClose={() => setOpen(false)}
        title={name}
      />
    </>
  );
}
