/**
 * Why: a centered modal dialog for desktop, the counterpart of the bottom `Sheet` (same API, same dismissal
 * rules: Esc with focus inside, backdrop click, ✕; page scroll locked; focus stays inside and returns on close).
 * Use in: desktop dialogs. On touch layouts prefer `Sheet` (or switch between the two by viewport).
 * Keep out: navigation menus (dropdowns) and anything that must stay visible while editing the page.
 */
import { X } from "lucide-react";
import { type ReactNode, useId } from "react";
import s from "./Dialog.module.css";
import { ModalLayer } from "./ModalLayer";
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
  /** Actions (Zapisz, Anuluj) that stay in view under the scrolled content. */
  footer?: ReactNode;
  className?: string;
};

export function Dialog({
  opened,
  onClose,
  title,
  headerAside,
  size = "md",
  children,
  footer,
  className,
}: DialogProps) {
  const titleId = useId();
  return (
    <ModalLayer
      opened={opened}
      onClose={onClose}
      aria-labelledby={titleId}
      overlayClassName={s.overlay}
      className={cx(s.dialog, s[`size-${size}`], className)}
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
      {footer ? <footer className={s.footer}>{footer}</footer> : null}
    </ModalLayer>
  );
}
