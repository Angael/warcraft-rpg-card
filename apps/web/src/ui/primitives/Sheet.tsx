/**
 * Why: a bottom sheet for touch layouts (phones, portrait tablets): secondary panels that slide up from the
 * thumb zone instead of a side drawer. Esc (focus inside), backdrop tap or the ✕ close it; page scroll is
 * locked; focus stays inside and returns on close (ModalLayer).
 * Use in: mobile-only secondary content (sheet sidebar, filters). Desktop dialogs need a centered modal.
 * Keep out: navigation menus (use a dropdown) and anything that must stay visible while editing the page.
 */
import { X } from "lucide-react";
import { type ReactNode, useId } from "react";
import { ModalLayer } from "./ModalLayer";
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
  /** Actions (Zapisz, Anuluj) that stay in view under the scrolled content. */
  footer?: ReactNode;
  className?: string;
};

export function Sheet({
  opened,
  onClose,
  title,
  headerAside,
  children,
  footer,
  className,
}: SheetProps) {
  const titleId = useId();
  return (
    <ModalLayer
      opened={opened}
      onClose={onClose}
      aria-labelledby={titleId}
      overlayClassName={s.overlay}
      className={cx(s.sheet, className)}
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
      {footer ? <footer className={s.footer}>{footer}</footer> : null}
    </ModalLayer>
  );
}
