/**
 * Why: global quick find shell: Ctrl/Cmd+K (and "/") hotkey, the modal frame, and trigger buttons for the
 * sheet header / hub / wiki bar. The dialog body (search + handbook data) is lazy-loaded on first open.
 * Use in: App (QuickFindHost once), chrome components (QuickFindTrigger).
 * Keep out: handbook imports. This file ships in the initial bundle.
 */
import { Kbd, Loader, Modal, UnstyledButton } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { Search } from "lucide-react";
import { Suspense, lazy, useEffect } from "react";
import { useLocation } from "react-router";
import { prefetchQuickFind, useQuickFindStore } from "../lib/quickFindStore";
import s from "./QuickFind.module.css";

const QuickFindDialog = lazy(() => import("./QuickFindDialog"));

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
      <Suspense
        fallback={
          <div className={s.loading}>
            <Loader size="sm" color="orange" /> Wczytywanie wyszukiwarki…
          </div>
        }
      >
        {opened ? (
          <QuickFindDialog initialQuery={initialQuery} onClose={close} />
        ) : null}
      </Suspense>
    </Modal>
  );
}

const isMac =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad/.test(navigator.platform);

/** Input-looking button that opens quick find. `compact` shows only the icon + short label. */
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
    <UnstyledButton
      className={[s.trigger, compact ? s.triggerCompact : "", className ?? ""]
        .filter(Boolean)
        .join(" ")}
      onClick={() => open()}
      onPointerEnter={prefetchQuickFind}
      onFocus={prefetchQuickFind}
      aria-label="Szukaj w podręczniku (Ctrl+K)"
    >
      <Search size={16} className={s.triggerIcon} />
      <span className={s.triggerLabel}>{compact ? "Szukaj" : label}</span>
      {compact ? null : (
        <span className={s.triggerKbd}>
          <Kbd size="xs">{isMac ? "⌘" : "Ctrl"}</Kbd>
          <Kbd size="xs">K</Kbd>
        </span>
      )}
    </UnstyledButton>
  );
}
