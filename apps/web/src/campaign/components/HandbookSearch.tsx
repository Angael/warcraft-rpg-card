/**
 * Why: a name that comes up in play, looked up without leaving the table: type, pick, read the whole entry in the same
 * place. An entry lies there as a sheet of paper; its links open in it too, and the arrow goes back the way one came.
 * Use in: RuleCrib, which keeps the place (`SearchPlace`) while the GM looks at a crib.
 * Keep out: the ranking (wiki/lib/findEntries) and how an entry looks (EntryPreview).
 */
import { IconButton, PlainButton, ScrollShade, TextInput } from "@/ui";
import { EntryPreview } from "@/wiki/components/Entry";
import { Highlighted } from "@/wiki/components/Highlighted";
import { findEntries } from "@/wiki/lib/findEntries";
import { entryContext, entryTitle } from "@/wiki/lib/handbook";
import { handbook } from "@/wiki/lib/handbookIndex";
import { KIND_SINGULAR, entryHref } from "@/wiki/lib/kinds";
import { recordRecentEntry } from "@/wiki/lib/recentEntries";
import { ArrowLeft, ExternalLink, Search, X } from "lucide-react";
import {
  type KeyboardEvent,
  type MouseEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import s from "./HandbookSearch.module.css";

export interface SearchPlace {
  query: string;
  /** Entries opened one from another; the last one is shown. */
  trail: readonly string[];
}
export const SEARCH_START: SearchPlace = { query: "", trail: [] };

const MAX_RESULTS = 30;
const MAX_RECENT = 8;

export function HandbookSearch({
  place,
  onPlace,
  asked = 0,
  scrollerClassName,
}: {
  place: SearchPlace;
  onPlace: (place: SearchPlace) => void;
  /** How many times the GM has asked for it: each time they can type at once. 0 = it was only remembered. */
  asked?: number;
  scrollerClassName?: string;
}) {
  const { query, trail } = place;
  const openId = trail.at(-1);
  const entry = openId ? handbook.byId.get(openId) : undefined;
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // biome-ignore lint/correctness/useExhaustiveDependencies: an opened entry becomes the newest of the recent ones
  const hits = useMemo(
    () => findEntries(query, { limit: MAX_RESULTS, recent: MAX_RECENT }),
    [query, openId],
  );

  useEffect(() => {
    if (!asked) return;
    input.current?.focus();
    input.current?.select();
  }, [asked]);
  useEffect(() => {
    if (!entry)
      list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active, entry]);

  const open = (id: string) => {
    const next = handbook.byId.get(id);
    if (!next) return;
    recordRecentEntry({ id, name: next.name, kind: next.kind });
    onPlace({ query, trail: [...trail, id] });
    // Typing on looks for the next thing.
    if (document.activeElement === input.current) input.current?.select();
  };
  const search = (text: string) => {
    setActive(0);
    onPlace({ query: text, trail: [] });
  };
  const back = () => onPlace({ query, trail: trail.slice(0, -1) });

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (event.key === "Escape" && (entry || query)) {
      event.preventDefault();
      if (entry) back();
      else search("");
    } else if (!entry && step) {
      event.preventDefault();
      setActive(Math.max(0, Math.min(hits.length - 1, active + step)));
    } else if (!entry && event.key === "Enter") {
      const hit = hits[active];
      if (hit) open(hit.entry.id);
    }
  };
  /** A link to another entry opens here; with a modifier key it stays a link. */
  const onLink = (event: MouseEvent) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link =
      event.target instanceof Element &&
      event.target.closest<HTMLElement>("a[data-entry-id]");
    if (!link || !link.dataset.entryId) return;
    event.preventDefault();
    event.stopPropagation();
    open(link.dataset.entryId);
  };

  return (
    <div className={s.search}>
      <div className={s.bar}>
        {entry ? (
          <IconButton tooltip="Wróć" size={34} onClick={back}>
            <ArrowLeft size={18} />
          </IconButton>
        ) : null}
        <TextInput
          ref={input}
          className={s.field}
          size="sm"
          role="combobox"
          aria-label="Szukaj w podręczniku"
          aria-expanded={!entry && hits.length > 0}
          aria-controls={listId}
          aria-activedescendant={
            !entry && hits.length ? `${listId}-${active}` : undefined
          }
          autoComplete="off"
          placeholder="Zdolność, zasada, przedmiot…"
          leftSection={<Search size={16} />}
          rightSection={
            query ? (
              <PlainButton
                className={s.clear}
                aria-label="Wyczyść"
                onClick={() => {
                  search("");
                  input.current?.focus();
                }}
              >
                <X size={16} />
              </PlainButton>
            ) : undefined
          }
          value={query}
          onChange={(event) => search(event.currentTarget.value)}
          onKeyDown={onKeyDown}
        />
        {entry ? (
          <IconButton
            tooltip="Otwórz w nowej karcie"
            size={34}
            component="a"
            href={entryHref(entry.id)}
            target="_blank"
            rel="noopener"
          >
            <ExternalLink size={17} />
          </IconButton>
        ) : null}
      </div>
      <ScrollShade
        // Each entry is read from its top.
        key={openId ?? "results"}
        className={s.area}
        scrollerClassName={scrollerClassName}
      >
        {entry ? (
          <article
            className={s.paper}
            data-surface="day"
            onClickCapture={onLink}
          >
            <EntryPreview entry={entry} whole />
          </article>
        ) : (
          <>
            {!query.trim() && hits.length ? (
              <p className={s.note}>Ostatnio otwierane</p>
            ) : null}
            <div
              ref={list}
              id={listId}
              className={s.list}
              // biome-ignore lint/a11y/useSemanticElements: results of a combobox, not a <select>
              role="listbox"
              aria-label="Wyniki"
              tabIndex={-1}
            >
              {hits.map(({ entry: hit }, index) => (
                // biome-ignore lint/a11y/useKeyWithClickEvents: the keyboard works from the field
                <div
                  key={hit.id}
                  id={`${listId}-${index}`}
                  // biome-ignore lint/a11y/useSemanticElements: results of a combobox, not a <select>
                  role="option"
                  tabIndex={-1}
                  aria-selected={index === active}
                  className={s.hit}
                  onPointerMove={() => setActive(index)}
                  // The field keeps the focus.
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => open(hit.id)}
                >
                  <span className={s.name}>
                    <Highlighted
                      text={entryTitle(handbook, hit)}
                      query={query}
                    />
                  </span>
                  <span className={s.kind}>
                    {entryContext(handbook, hit) || KIND_SINGULAR[hit.kind]}
                  </span>
                </div>
              ))}
            </div>
            {hits.length ? null : (
              <p className={s.note}>
                {query.trim()
                  ? "Nic takiego nie ma w podręczniku"
                  : "Wpisz nazwę, a treść otworzy się tutaj"}
              </p>
            )}
          </>
        )}
      </ScrollShade>
    </div>
  );
}
