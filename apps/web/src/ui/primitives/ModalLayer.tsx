/**
 * Why: the one modal frame behind Dialog, Sheet and full custom modals (quick find): portal, dimmed backdrop, page
 * scroll lock, focus kept inside and given back on close. Esc (focus inside) or a press on the backdrop closes it.
 * Dismissal is deliberately local (no document-level listeners), so a modal opened on top never closes the one below.
 * Use in: modals that draw their own frame. Anything with a title and a ✕ is a Dialog or a Sheet.
 */
import {
  FloatingFocusManager,
  FloatingOverlay,
  FloatingPortal,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { type ReactNode, type RefObject, useLayoutEffect, useRef } from "react";
import s from "./ModalLayer.module.css";
import { OutsidePressMark } from "./OutsidePressMark";
import { cx } from "./styleProps";

export type ModalLayerProps = {
  opened: boolean;
  onClose: () => void;
  children: ReactNode;
  /** The modal's box. */
  className?: string;
  /** Places the box on the screen (align, padding). */
  overlayClassName?: string;
  /** Gets the focus instead of the first control: for a modal that opens by itself, where a stray Enter would choose. */
  initialFocus?: RefObject<HTMLElement | null>;
} & ({ "aria-label": string } | { "aria-labelledby": string });

export function ModalLayer({
  opened,
  onClose,
  children,
  className,
  overlayClassName,
  initialFocus,
  ...aria
}: ModalLayerProps) {
  const { refs, context } = useFloating({
    open: opened,
    onOpenChange: (next) => {
      if (!next) onClose();
    },
  });
  const role = useRole(context, { role: "dialog" });
  const { getFloatingProps } = useInteractions([role]);

  // Remembered before the content mounts, so content that focuses its own field still gives focus back.
  const returnRef = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    if (!opened) return;
    const active = document.activeElement;
    returnRef.current =
      active instanceof HTMLElement && active !== document.body ? active : null;
  }, [opened]);

  if (!opened) return null;

  return (
    <FloatingPortal>
      <OutsidePressMark />
      <FloatingOverlay
        lockScroll
        className={cx(s.overlay, overlayClassName)}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <FloatingFocusManager
          context={context}
          returnFocus={returnRef}
          initialFocus={initialFocus}
        >
          <div
            ref={refs.setFloating}
            aria-modal="true"
            {...getFloatingProps({
              className: cx(s.box, className),
              onKeyDown: (event) => {
                if (event.key === "Escape" && !event.defaultPrevented) {
                  event.stopPropagation();
                  onClose();
                }
              },
            })}
            {...aria}
          >
            {children}
          </div>
        </FloatingFocusManager>
      </FloatingOverlay>
    </FloatingPortal>
  );
}
