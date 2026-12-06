/**
 * Why: a centered modal dialog for desktop, the counterpart of the bottom `Sheet` (same API, same dismissal
 * rules: Esc with focus inside, backdrop click, ✕; page scroll locked; focus moves in and back). Replaces
 * Mantine `Modal` for read-only / simple dialogs.
 * Built on @floating-ui/react (portal, overlay, focus manager), no Mantine.
 * Use in: desktop dialogs. On touch layouts prefer `Sheet` (or switch between the two by viewport).
 * Keep out: navigation menus (dropdowns) and anything that must stay visible while editing the page.
 */
import {
  FloatingFocusManager,
  FloatingOverlay,
  FloatingPortal,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { X } from "lucide-react";
import { type ReactNode, useId } from "react";
import s from "./Dialog.module.css";
import { IconButton } from "./Surface";
import { cx } from "./styleProps";

export type DialogProps = {
  opened: boolean;
  onClose: () => void;
  /** Header text; also the dialog's accessible name. */
  title: ReactNode;
  /** Extra header content (right of the title, before ✕). */
  headerAside?: ReactNode;
  /** Max width: sm 440px · md 640px · lg 880px · xl 1240px (list + detail). */
  size?: "sm" | "md" | "lg" | "xl";
  children: ReactNode;
  className?: string;
};

export function Dialog({
  opened,
  onClose,
  title,
  headerAside,
  size = "md",
  children,
  className,
}: DialogProps) {
  const titleId = useId();
  const { refs, context } = useFloating({
    open: opened,
    onOpenChange: (next) => {
      if (!next) onClose();
    },
  });
  const role = useRole(context, { role: "dialog" });
  const { getFloatingProps } = useInteractions([role]);

  if (!opened) return null;

  return (
    <FloatingPortal>
      <FloatingOverlay
        lockScroll
        className={s.overlay}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <FloatingFocusManager context={context} modal={false}>
          <div
            ref={refs.setFloating}
            aria-labelledby={titleId}
            aria-modal="true"
            {...getFloatingProps({
              className: cx(s.dialog, s[`size-${size}`], className),
              onKeyDown: (event) => {
                if (event.key === "Escape" && !event.defaultPrevented) {
                  event.stopPropagation();
                  onClose();
                }
              },
            })}
          >
            <header className={s.header}>
              <h2 id={titleId} className={s.title}>
                {title}
              </h2>
              {headerAside}
              <IconButton tooltip={null} aria-label="Zamknij" onClick={onClose}>
                <X size={18} />
              </IconButton>
            </header>
            <div className={s.body}>{children}</div>
          </div>
        </FloatingFocusManager>
      </FloatingOverlay>
    </FloatingPortal>
  );
}
