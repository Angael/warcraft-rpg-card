/**
 * Why: the rules on the GM's side of the screen: one short crib at a time, or the search of the whole handbook, picked by
 * name and remembered in this browser. Names from the handbook show their card on hover; in a crib a click opens them in
 * a new tab, so the table stays open.
 * Use in: the left leaf of GmScreen. Keep out: which rules (ruleCrib) and the search (HandbookSearch).
 */
import { PlainButton, ScrollShade, Tooltip, cx } from "@/ui";
import { InlineText } from "@/wiki/components/Entry";
import { Search } from "lucide-react";
import { type MouseEvent, useState } from "react";
import { CRIBS } from "../ruleCrib";
import { HandbookSearch, SEARCH_START } from "./HandbookSearch";
import s from "./RuleCrib.module.css";

const KEY = "wrpg:gm-crib";
const SEARCH = "search";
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
  const [asked, setAsked] = useState(0);
  const [place, setPlace] = useState(SEARCH_START);
  const isSearch = picked === SEARCH;
  const crib = CRIBS.find(({ id }) => id === picked) ?? CRIBS[0];
  const pick = (id: string) => {
    setPicked(id);
    setAsked(asked + 1);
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
        <Tooltip label="Szukaj w podręczniku">
          <PlainButton
            className={cx(s.name, s.glass)}
            aria-label="Szukaj w podręczniku"
            aria-pressed={isSearch}
            onClick={() => pick(SEARCH)}
          >
            <Search size={17} aria-hidden />
          </PlainButton>
        </Tooltip>
        {CRIBS.map(({ id, name }) => (
          <PlainButton
            key={id}
            className={s.name}
            aria-pressed={!isSearch && id === crib.id}
            onClick={() => pick(id)}
          >
            {name}
          </PlainButton>
        ))}
      </div>
      {isSearch ? (
        <HandbookSearch
          place={place}
          onPlace={setPlace}
          asked={asked}
          scrollerClassName={scrollerClassName}
        />
      ) : (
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
      )}
    </section>
  );
}
