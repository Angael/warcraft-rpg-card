/**
 * Why: a bottom sheet for touch layouts (phones, portrait tablets): secondary panels that slide up from the
 * thumb zone instead of a side drawer. Esc (focus inside), backdrop tap or the ✕ close it; page scroll is
 * locked; focus moves in on open and back on close. Dismissal is deliberately local (no document-level
 * outside-press/Esc), so dialogs opened from inside the sheet (portaled elsewhere) never close it.
 * Built on @floating-ui/react (portal, overlay, focus manager), no Mantine.
 * Use in: mobile-only secondary content (sheet sidebar, filters). Desktop dialogs need a centered modal.
 * Keep out: navigation menus (use a dropdown) and anything that must stay visible while editing the page.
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
import s from "./Sheet.module.css";
import { IconButton } from "./Surface";
import { cx } from "./styleProps";

export type SheetProps = {
  opened: boolean;
  onClose: () => void;
  /** Header text; also the dialog's accessible name. */
  title: ReactNode;
  /** Extra header content (right of the title, before ✕). */
  headerAside?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Sheet({
  opened,
  onClose,
  title,
  headerAside,
  children,
  className,
}: SheetProps) {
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
              className: cx(s.sheet, className),
              onKeyDown: (event) => {
                if (event.key === "Escape" && !event.defaultPrevented) {
                  event.stopPropagation();
                  onClose();
                }
              },
            })}
          >
            <div className={s.handle} aria-hidden />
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
