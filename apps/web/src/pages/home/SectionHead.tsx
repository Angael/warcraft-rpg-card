/**
 * Why: the one heading style of the `/` page sections (display serif, ornamental rule, optional subtitle and
 * a trailing link), so every section on the page reads as part of the same book.
 * Use in: src/pages/home sections.
 */
import type { ReactNode } from "react";
import s from "./SectionHead.module.css";

export function SectionHead({
  id,
  title,
  subtitle,
  action,
}: {
  /** id of the heading, for the section's aria-labelledby. */
  id: string;
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <header className={s.head}>
      <div className={s.text}>
        <h2 id={id} className={s.title}>
          <Ornament />
          {title}
        </h2>
        {subtitle ? <p className={s.subtitle}>{subtitle}</p> : null}
      </div>
      {action ? <div className={s.action}>{action}</div> : null}
    </header>
  );
}

/** Small rune-like diamond flourish before section titles. */
function Ornament() {
  return (
    <svg
      className={s.ornament}
      viewBox="0 0 28 16"
      width="28"
      height="16"
      aria-hidden="true"
    >
      <path d="M0 8h9" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M14 1.5 20.5 8 14 14.5 7.5 8z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M14 5 17 8l-3 3-3-3z" fill="currentColor" />
      <path d="M19 8h9" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
    </svg>
  );
}
