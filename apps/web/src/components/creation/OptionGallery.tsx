/**
 * Why: picks a race, origin, class or path by its picture. One radio group: arrows move inside it, and
 * the support mark in the corner opens its note without picking the option.
 * Use in: the creation wizard (OptionStep). Keep out: details of the picked option (IdentityDetails).
 */
import { SupportMark } from "@/components/support/SupportMark";
import type { SupportedId } from "@/data/support/types";
import type { IdentityOption } from "@/domain/character/creationOptions";
import { PlainButton, cx } from "@/ui";
import { type KeyboardEvent, useRef } from "react";
import s from "./OptionGallery.module.css";
import { OptionPicture } from "./OptionPicture";
import { optionArt } from "./wizardArt";

interface OptionGalleryProps {
  label: string;
  options: readonly IdentityOption<SupportedId>[];
  value: string;
  /** The picked tile clicked again gives "": nothing picked. */
  onChange: (id: string) => void;
  /** `small`: many options (races); `wide`: landscape pictures (classes). */
  shape?: "small" | "tall" | "wide";
}

/** Up to this many options get big portraits. */
const FEW = 4;

/** How many tiles the first row holds now: ↑ and ↓ move by a row. */
const columnsOf = (tiles: HTMLElement[]) => {
  const top = tiles[0]?.getBoundingClientRect().top;
  const next = tiles.findIndex((t) => t.getBoundingClientRect().top !== top);
  return next < 1 ? tiles.length : next;
};

export function OptionGallery({
  label,
  options,
  value,
  onChange,
  shape = "tall",
}: OptionGalleryProps) {
  const group = useRef<HTMLDivElement>(null);
  const picked = options.findIndex(({ id }) => id === value);

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const tiles = [
      ...(group.current?.querySelectorAll<HTMLElement>("[role=radio]") ?? []),
    ];
    const step = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: columnsOf(tiles),
      ArrowUp: -columnsOf(tiles),
    }[event.key];
    if (!step) return;
    event.preventDefault();
    tiles[Math.min(Math.max(index + step, 0), tiles.length - 1)]?.focus();
  };

  return (
    <div
      ref={group}
      role="radiogroup"
      aria-label={label}
      className={cx(s.grid, s[shape], options.length <= FEW && s.few)}
      data-picking={picked >= 0 || undefined}
    >
      {options.map(({ id, name }, index) => {
        const { emblem } = optionArt(id);
        return (
          <div
            key={id}
            className={s.tile}
            data-picked={id === value || undefined}
          >
            <PlainButton
              className={s.pick}
              // biome-ignore lint/a11y/useSemanticElements: a picture tile, arrows only move the focus
              role="radio"
              aria-checked={id === value}
              tabIndex={index === Math.max(picked, 0) ? 0 : -1}
              onClick={() => onChange(id === value ? "" : id)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <OptionPicture id={id} name={name} className={s.picture} />
              <span className={s.name}>
                {emblem ? (
                  <img className={s.emblem} src={emblem} alt="" />
                ) : null}
                {name}
              </span>
            </PlainButton>
            <SupportMark id={id} look="seal" className={s.mark} />
          </div>
        );
      })}
    </div>
  );
}
