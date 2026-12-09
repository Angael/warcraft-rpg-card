/**
 * Why: a small square portrait of a character or person; their initial when there is no picture or it fails to load.
 * Decorative: the name always stands next to it.
 * Use in: switchers and list rows. Large portraits with their own crop stay in their card.
 */
import { useState } from "react";
import s from "./Avatar.module.css";
import { cx } from "./styleProps";

export type AvatarProps = {
  name: string;
  src?: string | null;
  /** Side in px. */
  size?: number;
  className?: string;
};

export function Avatar({ name, src, size = 32, className }: AvatarProps) {
  const [brokenSrc, setBrokenSrc] = useState<string | null>(null);
  return (
    <span
      className={cx(s.avatar, className)}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.42,
        borderRadius: size * 0.25,
      }}
      aria-hidden
    >
      {src && src !== brokenSrc ? (
        <img
          className={s.image}
          src={src}
          alt=""
          onError={() => setBrokenSrc(src)}
        />
      ) : (
        (name.trim().charAt(0) || "?").toUpperCase()
      )}
    </span>
  );
}
