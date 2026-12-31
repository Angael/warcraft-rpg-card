/**
 * Why: one option's picture, filling its frame. Without a picture of its own an option gets its initial
 * over the softened race portrait, so it looks meant and does not pass for another people.
 * Use in: the wizard's tiles, details and step rail.
 */
import { cx } from "@/ui";
import s from "./OptionPicture.module.css";
import { optionArt } from "./wizardArt";

export function OptionPicture({
  id,
  name,
  className,
}: {
  id: string;
  name: string;
  className?: string;
}) {
  const { src, borrowed } = optionArt(id);
  return (
    <span className={cx(s.frame, className)} aria-hidden>
      {src ? (
        <img
          className={s.img}
          data-borrowed={borrowed}
          src={src}
          alt=""
          // Only the races are many; a lazy tile of a small gallery would flash black.
          loading={id.startsWith("race:") ? "lazy" : "eager"}
        />
      ) : null}
      {borrowed || !src ? (
        <span className={s.initial}>{name.charAt(0)}</span>
      ) : null}
    </span>
  );
}
