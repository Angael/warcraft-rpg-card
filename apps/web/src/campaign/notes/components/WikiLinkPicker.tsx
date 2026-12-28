/**
 * Why: nobody knows entry ids by heart. Typing `[[` and a few letters in a note's raw text lists handbook entries under
 * that line; arrows and Enter/Tab or a click write the whole link, Escape closes only the list. Focus never leaves the
 * text, which points at the current entry (aria-activedescendant).
 * Use in: NoteBody. Keep out: the text itself (../wikiLink.ts) and the ranking (wiki/lib/search.ts).
 */
import { PlainButton, cx } from "@/ui";
import { KIND_SINGULAR } from "@/wiki/lib/kinds";
import { type SearchDoc, buildSearchDocs, search } from "@/wiki/lib/search";
import { wikiIndex } from "@/wiki/lib/wikiIndex";
import type { WikiSummary } from "@/wiki/lib/wikiSummary";
import {
  FloatingPortal,
  autoUpdate,
  flip,
  offset,
  shift,
  useFloating,
} from "@floating-ui/react";
import { MAX_NOTE_TEXT } from "@wrpg/campaign";
import { type KeyboardEvent, useId, useMemo, useRef, useState } from "react";
import { type OpenLink, insertLink, openLinkAt } from "../wikiLink";
import s from "./WikiLinkPicker.module.css";

const MAX_HITS = 6;

// Names and aliases only: a word found deep in some rule would offer entries in the middle of ordinary prose.
let docsCache: SearchDoc<WikiSummary>[] | undefined;
const findEntries = (query: string) => {
  docsCache ??= buildSearchDocs(wikiIndex.entries);
  return search(docsCache, query, { limit: MAX_HITS }).map((hit) => hit.entry);
};

/** `field` goes on the <textarea>, `list` right after it in a positioned box that the text fills. */
export function useWikiLinkPicker(
  text: string,
  onChange: (text: string) => void,
) {
  const listId = useId();
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const [link, setLink] = useState<OpenLink | null>(null);
  /** Where the link is whose list was closed with Escape. */
  const [closedAt, setClosedAt] = useState<number | null>(null);
  const [index, setIndex] = useState(0);
  const query = link && link.start !== closedAt ? link.query : "";
  const entries = useMemo(() => (query ? findEntries(query) : []), [query]);
  const isOpen = link !== null && entries.length > 0;
  const { refs, floatingStyles } = useFloating({
    open: isOpen,
    placement: "bottom-start",
    whileElementsMounted: autoUpdate,
    middleware: [offset(4), flip({ padding: 8 }), shift({ padding: 8 })],
  });

  const pick = (entry: WikiSummary | undefined) => {
    const field = fieldRef.current;
    if (!field || !link || !entry) return;
    const next = insertLink(text, link, entry);
    setLink(null);
    if (next.text.length > MAX_NOTE_TEXT) return;
    // Straight into the field, so the caret is not thrown to the end when the new text comes back.
    field.value = next.text;
    field.setSelectionRange(next.caret, next.caret);
    onChange(next.text);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!isOpen || event.nativeEvent.isComposing) return;
    if (event.shiftKey || event.ctrlKey || event.altKey || event.metaKey)
      return;
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step) setIndex((index + step + entries.length) % entries.length);
    else if (event.key === "Enter" || event.key === "Tab") pick(entries[index]);
    else if (event.key === "Escape") setClosedAt(link.start);
    else return;
    event.preventDefault();
    event.stopPropagation();
  };

  const optionId = (i: number) => `${listId}-${i}`;
  return {
    /** The text lost the focus. */
    close: () => setLink(null),
    field: {
      ref: fieldRef,
      "aria-autocomplete": "list" as const,
      "aria-controls": isOpen ? listId : undefined,
      "aria-activedescendant": isOpen ? optionId(index) : undefined,
      onKeyDown,
      onChange: (event: { currentTarget: HTMLTextAreaElement }) => {
        const { value, selectionStart } = event.currentTarget;
        const next = openLinkAt(value, selectionStart);
        setLink(next);
        setIndex(0);
        if (next?.start !== closedAt) setClosedAt(null);
        onChange(value);
      },
      // The caret went elsewhere or something got selected.
      onSelect: (event: { currentTarget: HTMLTextAreaElement }) => {
        const { selectionStart, selectionEnd } = event.currentTarget;
        if (link?.caret !== selectionStart || link.caret !== selectionEnd)
          setLink(null);
      },
    },
    list: isOpen ? (
      <>
        {/* The same text over the field, unseen: its end is where the link begins on the page. */}
        <div className={s.mirror} aria-hidden>
          {text.slice(0, link.start)}
          <span ref={refs.setReference}>[[</span>
        </div>
        <FloatingPortal>
          {/* biome-ignore lint/a11y/useFocusableInteractive: focus stays in the text */}
          <div
            ref={refs.setFloating}
            className={s.list}
            style={floatingStyles}
            id={listId}
            // biome-ignore lint/a11y/useSemanticElements: the list of the text field
            role="listbox"
            aria-label="Wpisy z podręcznika"
            // A press must not take the focus: that would end the editing.
            onMouseDown={(event) => event.preventDefault()}
          >
            {entries.map((entry, i) => (
              <PlainButton
                key={entry.id}
                id={optionId(i)}
                // biome-ignore lint/a11y/useSemanticElements: an option of the list above
                role="option"
                tabIndex={-1}
                aria-selected={i === index}
                className={cx(s.option, i === index && s.current)}
                onMouseMove={() => setIndex(i)}
                onClick={() => pick(entry)}
              >
                <span className={s.name}>{entry.name}</span>
                <span className={s.kind}>{KIND_SINGULAR[entry.kind]}</span>
              </PlainButton>
            ))}
          </div>
        </FloatingPortal>
      </>
    ) : null,
  };
}
