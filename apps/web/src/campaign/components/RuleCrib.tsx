/**
 * Why: the rules printed on the GM's side of the screen: one short crib at a time, picked by name and remembered in this
 * browser. Names from the handbook show their card on hover; a click opens them in a new tab, so the table stays open.
 * Use in: the left leaf of GmScreen. Keep out: which rules (ruleCrib).
 */
import { PlainButton } from "@/ui";
import { InlineText } from "@/wiki/components/Entry";
import { type MouseEvent, useState } from "react";
import { CRIBS } from "../ruleCrib";
import s from "./RuleCrib.module.css";
import { ScrollShade } from "./ScrollShade";

const KEY = "wrpg:gm-crib";
const readPicked = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

const openBeside = (event: MouseEvent) => {
  const link =
    event.target instanceof Element &&
    event.target.closest<HTMLAnchorElement>("a");
  if (!link) return;
  event.preventDefault();
  event.stopPropagation();
  window.open(link.href, "_blank", "noopener");
};

export function RuleCrib({
  scrollerClassName,
}: { scrollerClassName?: string }) {
  const [picked, setPicked] = useState(readPicked);
  const crib = CRIBS.find(({ id }) => id === picked) ?? CRIBS[0];
  const pick = (id: string) => {
    setPicked(id);
    try {
      localStorage.setItem(KEY, id);
    } catch {
      // Not remembered: it still shows.
    }
  };
  if (!crib) return null;
  return (
    <section className={s.crib} aria-label="Ściąga z zasad">
      <div className={s.names}>
        {CRIBS.map(({ id, name }) => (
          <PlainButton
            key={id}
            className={s.name}
            aria-pressed={id === crib.id}
            onClick={() => pick(id)}
          >
            {name}
          </PlainButton>
        ))}
      </div>
      <ScrollShade
        key={crib.id}
        className={s.sheet}
        scrollerClassName={scrollerClassName}
      >
        <div className={s.text} onClickCapture={openBeside}>
          {crib.parts.map(({ title, lines }, part) => (
            <div key={title ?? part}>
              {title ? <h3 className={s.title}>{title}</h3> : null}
              {lines.map(({ name, note, text }, line) => (
                <p key={name ?? line} className={s.line}>
                  {name ? <b>{name}</b> : null}
                  {note ? <span className={s.note}>{note}</span> : null}
                  <InlineText text={text} />
                </p>
              ))}
            </div>
          ))}
        </div>
      </ScrollShade>
    </section>
  );
}
