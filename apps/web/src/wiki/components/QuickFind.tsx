/**
 * Why: global quick find shell: Ctrl/Cmd+K (and "/") hotkey, the modal frame, and trigger buttons for the
 * sheet header / hub / wiki bar. The search input lives here (eager, outside Suspense) so keystrokes typed right
 * after Ctrl+K are never lost; the results body (search + handbook data) is lazy-loaded on first open.
 * On phones the dialog is full screen and behaves like a route: it pushes a history entry, so the browser back
 * button closes it, and shows an X instead of the Esc hint. With an empty query, page nav chips sit under the input
 * (they are never search results).
 * Use in: App (QuickFindHost once), chrome components (QuickFindTrigger).
 * Keep out: handbook imports. This file ships in the initial bundle.
 */
import { Chip, EmberwakeLoader, Kbd, PlainButton } from "@/ui";
import { Modal } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { BookOpen, Home, Search, UserRound, X } from "lucide-react";
import {
  Suspense,
  lazy,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Link, useLocation } from "react-router";
import { prefetchQuickFind, useQuickFindStore } from "../lib/quickFindStore";
import s from "./QuickFind.module.css";

const NAV_CHIPS = [
  { label: "Strona główna", href: "/", icon: Home },
  { label: "Karta postaci", href: "/info", icon: UserRound },
  { label: "Podręcznik", href: "/wiki", icon: BookOpen },
];

const QuickFindDialog = lazy(() => import("./QuickFindDialog"));

/** Keyboard handler the lazy results body registers for ↑/↓/Enter on the eager input. */
export type QuickFindKeyHandler = (
  event: React.KeyboardEvent<HTMLInputElement>,
) => void;

const isTypingTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT" ||
    target.isContentEditable);

export function QuickFindHost() {
  const opened = useQuickFindStore((state) => state.opened);
  const initialQuery = useQuickFindStore((state) => state.initialQuery);
  const open = useQuickFindStore((state) => state.open);
  const close = useQuickFindStore((state) => state.close);
  const location = useLocation();
  const isMobile = useMediaQuery("(max-width: 640px)");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        (event.key === "k" || event.key === "K") &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        open();
      } else if (event.key === "/" && !isTypingTarget(event.target)) {
        event.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Phones: opening pushes a same-URL history entry (router state copied so react-router's index stays valid);
  // back pops it and closes, while closing any other way pops our entry if it is still on top.
  const pushedRef = useRef(false);
  useEffect(() => {
    if (!opened || !isMobile) return;
    window.history.pushState({ ...window.history.state, quickFind: true }, "");
    pushedRef.current = true;
    const onPop = () => {
      pushedRef.current = false;
      close();
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      if (pushedRef.current && window.history.state?.quickFind) {
        pushedRef.current = false;
        window.history.back();
      }
    };
  }, [opened, isMobile, close]);

  // Following a result (or any link) closes the dialog.
  // biome-ignore lint/correctness/useExhaustiveDependencies: location change is the trigger
  useEffect(() => {
    close();
  }, [location.key, close]);

  return (
    <Modal
      opened={opened}
      onClose={close}
      withCloseButton={false}
      padding={0}
      radius="lg"
      size="56rem"
      fullScreen={Boolean(isMobile)}
      yOffset="8vh"
      classNames={{ content: s.content, body: s.modalBody }}
      overlayProps={{ backgroundOpacity: 0.35, blur: 3 }}
      aria-label="Szukaj w podręczniku"
    >
      {opened ? (
        <QuickFindPanel
          initialQuery={initialQuery}
          onClose={close}
          touch={Boolean(isMobile)}
        />
      ) : null}
    </Modal>
  );
}

function QuickFindPanel({
  initialQuery,
  onClose,
  touch,
}: {
  initialQuery: string;
  onClose: () => void;
  touch: boolean;
}) {
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  const keyHandlerRef = useRef<QuickFindKeyHandler | null>(null);

  // Focus synchronously on mount so the first keystrokes after Ctrl+K land in the input.
  useLayoutEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    input.focus();
    const end = input.value.length;
    input.setSelectionRange(end, end);
  }, []);

  return (
    <div className={s.root}>
      <div className={s.searchRow}>
        <Search size={20} className={s.glyph} aria-hidden="true" />
        <input
          ref={inputRef}
          data-autofocus
          className={s.input}
          role="combobox"
          aria-expanded="true"
          aria-controls="quick-find-list"
          aria-autocomplete="list"
          placeholder="Szukaj zdolności, zasad, ras, tabel…"
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
          onKeyDown={(e) => keyHandlerRef.current?.(e)}
        />
        {touch ? (
          <button
            type="button"
            className={s.close}
            onClick={onClose}
            aria-label="Zamknij wyszukiwarkę"
          >
            <X size={20} />
          </button>
        ) : (
          <button type="button" className={s.esc} onClick={onClose}>
            Esc
          </button>
        )}
      </div>
      {query.trim() ? null : (
        <nav className={s.chips} aria-label="Przejdź do">
          {NAV_CHIPS.map(({ label, href, icon: Icon }) => (
            <Chip
              key={href}
              component={Link}
              to={href}
              size="lg"
              onClick={onClose}
              leftSection={<Icon size={15} aria-hidden="true" />}
            >
              {label}
            </Chip>
          ))}
        </nav>
      )}
      <Suspense
        fallback={<EmberwakeLoader label="Wczytywanie wyszukiwarki…" compact />}
      >
        <QuickFindDialog
          query={query}
          inputRef={inputRef}
          keyHandlerRef={keyHandlerRef}
          onClose={onClose}
        />
      </Suspense>
    </div>
  );
}

const isMac =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad/.test(navigator.platform);

/** Input-looking button that opens quick find. `compact` renders an icon-only button. */
export function QuickFindTrigger({
  compact,
  label = "Szukaj w podręczniku…",
  className,
}: {
  compact?: boolean;
  label?: string;
  className?: string;
}) {
  const open = useQuickFindStore((state) => state.open);
  return (
    <PlainButton
      className={[s.trigger, compact ? s.triggerCompact : "", className ?? ""]
        .filter(Boolean)
        .join(" ")}
      onClick={() => open()}
      onPointerEnter={prefetchQuickFind}
      onFocus={prefetchQuickFind}
      aria-label="Szukaj w podręczniku (Ctrl+K)"
    >
      <Search size={16} className={s.triggerIcon} />
      {compact ? null : <span className={s.triggerLabel}>{label}</span>}
      {compact ? null : (
        <span className={s.triggerKbd}>
          <Kbd>{isMac ? "⌘" : "Ctrl"}</Kbd>
          <Kbd>K</Kbd>
        </span>
      )}
    </PlainButton>
  );
}
