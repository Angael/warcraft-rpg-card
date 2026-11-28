/**
 * Why: body of the quick-find dialog: ARIA combobox over the whole handbook with v2 ranking (lib/search),
 * fixed-width kind markers, context subtitles + text snippets, ↑/↓/Enter keyboard navigation and a live preview pane.
 * Empty query lists recently opened entries. Lazy chunk: loaded on first open.
 * Use in: QuickFindPanel only (it owns the eager input and passes the query + a key-handler slot here).
 * Keep out: modal frame / hotkeys / the input itself / page nav chips (QuickFind.tsx).
 */
import { EmberwakeLoader, EmptyState } from "@/ui";
import type { HandbookEntry } from "@wrpg/handbook";
import {
  ArrowRight,
  Fish,
  Ghost,
  Hammer,
  type LucideIcon,
  Telescope,
  Wrench,
} from "lucide-react";
import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { bodyText } from "../lib/entryText";
import { type HandbookIndex, entryContext, entryTitle } from "../lib/handbook";
import { KIND_SINGULAR, entryHref } from "../lib/kinds";
import { stripMarkup } from "../lib/linkify";
import {
  retryHandbook,
  useHandbook,
  useHandbookError,
} from "../lib/loadHandbook";
import { type PageTarget, searchPages } from "../lib/pageTargets";
import { readRecentEntries } from "../lib/recentEntries";
import {
  type SearchDoc,
  type SearchHit,
  buildSearchDocs,
  search,
} from "../lib/search";
import { EntryPreview } from "./Entry";
import { Highlighted } from "./Highlighted";
import { KindMarker, PageMarker } from "./KindMarker";
import type { QuickFindKeyHandler } from "./QuickFind";
import s from "./QuickFindDialog.module.css";

const MAX_RECENT = 5;

/** Placeholder quips for the empty preview pane; one is picked per open. */
const IDLE_QUIPS: Array<{ icon: LucideIcon; title: string; text: string }> = [
  {
    icon: Fish,
    title: "Mrglglgl!",
    text: "Murloki zjadły podgląd. Wpisz coś, zanim wrócą po dokładkę.",
  },
  {
    icon: Ghost,
    title: "Tu straszy pustka",
    text: "Duch bibliotekarza Karazhanu czeka, aż czegoś poszukasz.",
  },
  {
    icon: Hammer,
    title: "Robota skończona!",
    text: "…tyle że jeszcze nic nie zaczęto. Wpisz zdolność, rasę albo tabelę.",
  },
  {
    icon: Wrench,
    title: "Gnomy kalibrują podgląd",
    text: "Szansa wybuchu: tylko 12%. Wpisz coś, żeby przetestować.",
  },
];
const NO_HIT_QUIPS: Array<{ icon: LucideIcon; title: string; text: string }> = [
  {
    icon: Telescope,
    title: "Nic na horyzoncie",
    text: "Nawet gobliński wykrywacz skarbów milczy. Spróbuj innej nazwy.",
  },
  {
    icon: Fish,
    title: "Mrgl… mrgl?",
    text: "Murloki przeczesały całe wybrzeże i nic. Może literówka?",
  },
];

/** First sentence-ish of the entry's own text, for the row meta line. */
function snippet(entry: HandbookEntry): string {
  const t = stripMarkup(bodyText(entry)).replace(/\s+/g, " ").trim();
  return t.length > 120 ? `${t.slice(0, 119).trimEnd()}…` : t;
}

let docsCache: { index: HandbookIndex; docs: SearchDoc[] } | undefined;
function docsFor(index: HandbookIndex): SearchDoc[] {
  if (docsCache?.index !== index)
    docsCache = { index, docs: buildSearchDocs(index.entries, index.aliases) };
  return docsCache.docs;
}

const MAX_TITLE = 64;
function shortTitle(hb: HandbookIndex, entry: HandbookEntry): string {
  const t = entryTitle(hb, entry);
  return t.length > MAX_TITLE ? `${t.slice(0, MAX_TITLE - 1).trimEnd()}…` : t;
}

/** Class/path/school context + page; collapsed duplicates add "także: …" / "+N". */
function subtitle(hb: HandbookIndex, hit: SearchHit): string {
  const parts = [entryContext(hb, hit.entry), `s. ${hit.entry.page}`].filter(
    Boolean,
  );
  const dupes = hit.dupes?.length;
  if (dupes) {
    const other = entryContext(hb, hit.dupes![0]!);
    parts.push(
      dupes === 1 && other ? `także: ${other}` : `+${dupes} innych miejsc`,
    );
  }
  return parts.join(" · ");
}

export default function QuickFindDialog({
  query,
  inputRef,
  keyHandlerRef,
  onClose,
}: {
  query: string;
  inputRef: RefObject<HTMLInputElement | null>;
  keyHandlerRef: RefObject<QuickFindKeyHandler | null>;
  onClose: () => void;
}) {
  const hb = useHandbook();
  const loadError = useHandbookError();
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [prevQuery, setPrevQuery] = useState(query);
  const listRef = useRef<HTMLUListElement>(null);
  if (prevQuery !== query) {
    setPrevQuery(query);
    setActive(0);
  }

  const [quip] = useState(() => Math.random());

  const items = useMemo<SearchHit[]>(() => {
    if (!hb) return [];
    const q = query.trim();
    if (!q)
      return readRecentEntries()
        .map((r) => hb.byId.get(r.id))
        .filter((e): e is HandbookEntry => Boolean(e))
        .slice(0, MAX_RECENT)
        .map((entry) => ({ entry, score: 0 }));
    return search(docsFor(hb), q, { limit: 40 });
  }, [hb, query]);

  // Section/app pages ("Przedmioty", "Karta postaci — Ekwipunek") sit above entry hits; they need no handbook.
  const pages = useMemo(() => searchPages(query), [query]);
  const total = pages.length + items.length;
  const activeIndex = Math.min(active, Math.max(total - 1, 0));
  const activePage: PageTarget | undefined = pages[activeIndex];
  const activeItem: SearchHit | undefined =
    activeIndex >= pages.length ? items[activeIndex - pages.length] : undefined;

  useEffect(() => {
    listRef.current
      ?.querySelector(`#qf-${activeIndex}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const go = () => {
    const href = activePage
      ? activePage.href
      : activeItem && entryHref(activeItem.entry.id);
    if (!href) return;
    onClose();
    navigate(href);
  };

  // The input lives in the eager shell; wire ↑/↓/Enter and the active descendant into it.
  useEffect(() => {
    keyHandlerRef.current = (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (total > 0) setActive(Math.min(activeIndex + 1, total - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive(Math.max(activeIndex - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        go();
      }
    };
    const input = inputRef.current;
    if (activePage || activeItem)
      input?.setAttribute("aria-activedescendant", `qf-${activeIndex}`);
    else input?.removeAttribute("aria-activedescendant");
  });
  useEffect(
    () => () => {
      keyHandlerRef.current = null;
    },
    [keyHandlerRef],
  );

  const hasQuery = query.trim().length > 0;
  const showRecentLabel = !hasQuery && items.length > 0;
  const quips = hasQuery ? NO_HIT_QUIPS : IDLE_QUIPS;
  const q = quips[Math.floor(quip * quips.length)]!;

  return (
    <div className={s.body}>
      <ul
        id="quick-find-list"
        ref={listRef}
        className={s.list}
        aria-label="Wyniki"
      >
        {!hb && loadError ? (
          <li className={s.note}>
            Nie udało się wczytać podręcznika.{" "}
            <button type="button" className={s.retry} onClick={retryHandbook}>
              Spróbuj ponownie
            </button>
          </li>
        ) : null}
        {!hb && !loadError ? (
          <li>
            <EmberwakeLoader label="Wczytywanie podręcznika…" compact />
          </li>
        ) : null}
        {showRecentLabel ? (
          <li className={s.groupLabel}>Ostatnio otwierane</li>
        ) : null}
        {pages.length > 0 ? <li className={s.groupLabel}>Strony</li> : null}
        {pages.map((page, i) => (
          <li key={page.id} role="presentation">
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: keyboard is handled by the combobox input (aria-activedescendant) */}
            <div
              id={`qf-${i}`}
              // biome-ignore lint/a11y/useSemanticElements: listbox option inside an ARIA combobox, not a <select>
              role="option"
              tabIndex={-1}
              aria-selected={i === activeIndex}
              className={[s.item, i === activeIndex ? s.itemActive : ""].join(
                " ",
              )}
              onPointerMove={() => setActive(i)}
              onClick={() => {
                onClose();
                navigate(page.href);
              }}
            >
              {page.kind ? <KindMarker kind={page.kind} /> : <PageMarker />}
              <span className={s.name}>
                <Highlighted text={page.label} query={query} />
              </span>
              <span className={s.meta}>{page.hint}</span>
            </div>
          </li>
        ))}
        {pages.length > 0 && items.length > 0 ? (
          <li className={s.groupLabel}>Wpisy</li>
        ) : null}
        {items.map((item, j) => {
          const i = j + pages.length;
          const isActive = i === activeIndex;
          const text = snippet(item.entry);
          return (
            <li key={item.entry.id} role="presentation">
              {/* biome-ignore lint/a11y/useKeyWithClickEvents: keyboard is handled by the combobox input (aria-activedescendant) */}
              <div
                id={`qf-${i}`}
                // biome-ignore lint/a11y/useSemanticElements: listbox option inside an ARIA combobox, not a <select>
                role="option"
                tabIndex={-1}
                aria-selected={isActive}
                className={[s.item, isActive ? s.itemActive : ""].join(" ")}
                onPointerMove={() => setActive(i)}
                onClick={() => {
                  onClose();
                  navigate(entryHref(item.entry.id));
                }}
              >
                <KindMarker kind={item.entry.kind} />
                <span className={s.name} title={KIND_SINGULAR[item.entry.kind]}>
                  <Highlighted
                    text={hb ? shortTitle(hb, item.entry) : item.entry.name}
                    query={query}
                  />
                </span>
                <span className={s.meta}>
                  {hb ? subtitle(hb, item) : ""}
                  {text ? <span className={s.snippet}> — {text}</span> : null}
                </span>
              </div>
            </li>
          );
        })}
        {hb && hasQuery && total === 0 ? (
          <li className={s.note}>Brak wyników dla „{query.trim()}”.</li>
        ) : null}
      </ul>
      <aside className={s.previewPane} aria-live="polite">
        {activePage ? (
          <EmptyState
            className={s.empty}
            icon={<ArrowRight size={44} strokeWidth={1.4} />}
            title={activePage.label}
          >
            {activePage.hint} — Enter, aby przejść.
          </EmptyState>
        ) : activeItem ? (
          <EntryPreview entry={activeItem.entry} />
        ) : hb ? (
          <EmptyState
            className={s.empty}
            icon={<q.icon size={44} strokeWidth={1.4} />}
            title={q.title}
          >
            {q.text}
          </EmptyState>
        ) : null}
      </aside>
    </div>
  );
}
