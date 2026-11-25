/**
 * Why: body of the quick-find dialog: ARIA combobox over the whole handbook with v2 ranking (lib/search),
 * fixed-width kind markers, context subtitles, ↑/↓/Enter keyboard navigation and a live preview pane. Lazy chunk: loaded on first open.
 * Use in: QuickFindHost only.
 * Keep out: modal frame / hotkeys (QuickFind.tsx) and page navigation chrome.
 */
import { Kbd, Loader } from "@mantine/core";
import type { HandbookEntry } from "@wrpg/handbook";
import { BookOpen, Calculator, Home, Search, UserRound } from "lucide-react";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { type HandbookIndex, entryContext, entryTitle } from "../lib/handbook";
import { KIND_SINGULAR, entryHref } from "../lib/kinds";
import {
  retryHandbook,
  useHandbook,
  useHandbookError,
} from "../lib/loadHandbook";
import { readRecentEntries } from "../lib/recentEntries";
import {
  type SearchDoc,
  type SearchHit,
  buildSearchDocs,
  highlightRanges,
  search,
} from "../lib/search";
import { EntryPreview } from "./Entry";
import { KindMarker } from "./KindMarker";
import s from "./QuickFindDialog.module.css";

interface Command {
  label: string;
  hint: string;
  href: string;
  icon: ReactNode;
}

const COMMANDS: Command[] = [
  {
    label: "Strona główna",
    hint: "postacie, podręcznik, narzędzia",
    href: "/",
    icon: <Home size={14} />,
  },
  {
    label: "Karta postaci",
    hint: "aktywna postać",
    href: "/info",
    icon: <UserRound size={14} />,
  },
  {
    label: "Podręcznik",
    hint: "przeglądaj działy",
    href: "/wiki",
    icon: <BookOpen size={14} />,
  },
  {
    label: "Narzędzia",
    hint: "sumowanie, poziomy sukcesu",
    href: "/narzedzia",
    icon: <Calculator size={14} />,
  },
];

type Item = { kind: "cmd"; cmd: Command } | { kind: "entry"; hit: SearchHit };

let docsCache: { index: HandbookIndex; docs: SearchDoc[] } | undefined;
function docsFor(index: HandbookIndex): SearchDoc[] {
  if (docsCache?.index !== index)
    docsCache = { index, docs: buildSearchDocs(index.entries, index.aliases) };
  return docsCache.docs;
}

function Highlighted({ text, query }: { text: string; query: string }) {
  const out: ReactNode[] = [];
  let pos = 0;
  for (const [a, b] of highlightRanges(text, query)) {
    if (a < pos) continue;
    if (a > pos) out.push(text.slice(pos, a));
    out.push(<mark key={a}>{text.slice(a, b)}</mark>);
    pos = b;
  }
  out.push(text.slice(pos));
  return <>{out}</>;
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
  initialQuery,
  onClose,
}: {
  initialQuery: string;
  onClose: () => void;
}) {
  const hb = useHandbook();
  const loadError = useHandbookError();
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    input.focus();
    const end = input.value.length;
    input.setSelectionRange(end, end);
  }, []);

  const items = useMemo<Item[]>(() => {
    const q = query.trim();
    if (!q) {
      const recent: Item[] = hb
        ? readRecentEntries()
            .map((r) => hb.byId.get(r.id))
            .filter((e): e is HandbookEntry => Boolean(e))
            .slice(0, 6)
            .map((entry) => ({ kind: "entry", hit: { entry, score: 0 } }))
        : [];
      return [
        ...recent,
        ...COMMANDS.map((cmd) => ({ kind: "cmd" as const, cmd })),
      ];
    }
    const lower = q.toLocaleLowerCase("pl");
    const cmds: Item[] = COMMANDS.filter((c) =>
      c.label.toLocaleLowerCase("pl").startsWith(lower),
    ).map((cmd) => ({ kind: "cmd", cmd }));
    const hits: Item[] = hb
      ? search(docsFor(hb), q, { limit: 40 }).map((hit) => ({
          kind: "entry",
          hit,
        }))
      : [];
    return [...hits, ...cmds];
  }, [hb, query]);

  const activeIndex = Math.min(active, Math.max(items.length - 1, 0));
  const activeItem = items[activeIndex];

  useEffect(() => {
    listRef.current
      ?.querySelector(`#qf-${activeIndex}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const go = (item: Item | undefined) => {
    if (!item) return;
    onClose();
    navigate(
      item.kind === "cmd" ? item.cmd.href : entryHref(item.hit.entry.id),
    );
  };

  const hasQuery = query.trim().length > 0;
  const showRecentLabel = !hasQuery && items.some((i) => i.kind === "entry");

  return (
    <div className={s.root}>
      <div className={s.searchRow}>
        <Search size={20} className={s.glyph} aria-hidden="true" />
        <input
          ref={inputRef}
          className={s.input}
          role="combobox"
          aria-expanded="true"
          aria-controls="quick-find-list"
          aria-activedescendant={activeItem ? `qf-${activeIndex}` : undefined}
          aria-autocomplete="list"
          placeholder="Szukaj zdolności, zasad, ras, tabel…"
          value={query}
          onChange={(e) => {
            setQuery(e.currentTarget.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              if (items.length > 0)
                setActive(Math.min(activeIndex + 1, items.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive(Math.max(activeIndex - 1, 0));
            } else if (e.key === "Enter") {
              e.preventDefault();
              go(activeItem);
            }
          }}
        />
        <button type="button" className={s.esc} onClick={onClose}>
          Esc
        </button>
      </div>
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
            <li className={s.note}>
              <Loader size="xs" color="orange" /> Wczytywanie podręcznika…
            </li>
          ) : null}
          {showRecentLabel ? (
            <li className={s.groupLabel}>Ostatnio otwierane</li>
          ) : null}
          {items.map((item, i) => {
            const isActive = i === activeIndex;
            const showCmdLabel =
              !hasQuery && item.kind === "cmd" && items[i - 1]?.kind !== "cmd";
            return (
              <li
                key={
                  item.kind === "cmd"
                    ? `cmd-${item.cmd.href}`
                    : item.hit.entry.id
                }
                role="presentation"
              >
                {showCmdLabel ? (
                  <div className={s.groupLabel}>Przejdź do</div>
                ) : null}
                {/* biome-ignore lint/a11y/useKeyWithClickEvents: keyboard is handled by the combobox input (aria-activedescendant) */}
                <div
                  id={`qf-${i}`}
                  // biome-ignore lint/a11y/useSemanticElements: listbox option inside an ARIA combobox, not a <select>
                  role="option"
                  tabIndex={-1}
                  aria-selected={isActive}
                  className={[s.item, isActive ? s.itemActive : ""].join(" ")}
                  onPointerMove={() => setActive(i)}
                  onClick={() => go(item)}
                >
                  {item.kind === "cmd" ? (
                    <>
                      <span className={s.cmdMarker}>
                        <span className={s.cmdIcon}>{item.cmd.icon}</span>
                      </span>
                      <span className={s.name}>{item.cmd.label}</span>
                      <span className={s.meta}>{item.cmd.hint}</span>
                    </>
                  ) : (
                    <>
                      <KindMarker kind={item.hit.entry.kind} />
                      <span
                        className={s.name}
                        title={KIND_SINGULAR[item.hit.entry.kind]}
                      >
                        <Highlighted
                          text={
                            hb
                              ? shortTitle(hb, item.hit.entry)
                              : item.hit.entry.name
                          }
                          query={query}
                        />
                      </span>
                      <span className={s.meta}>
                        {hb ? subtitle(hb, item.hit) : ""}
                      </span>
                    </>
                  )}
                </div>
              </li>
            );
          })}
          {hb && hasQuery && !items.some((i) => i.kind === "entry") ? (
            <li className={s.note}>Brak wyników dla „{query.trim()}”.</li>
          ) : null}
        </ul>
        <aside className={s.previewPane} aria-live="polite">
          {activeItem?.kind === "entry" ? (
            <EntryPreview entry={activeItem.hit.entry} />
          ) : (
            <p className={s.hint}>
              <Kbd size="xs">↑</Kbd> <Kbd size="xs">↓</Kbd> wybór ·{" "}
              <Kbd size="xs">Enter</Kbd> otwórz · <Kbd size="xs">Ctrl</Kbd>+
              <Kbd size="xs">K</Kbd> lub <Kbd size="xs">/</Kbd> w dowolnym
              miejscu
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
