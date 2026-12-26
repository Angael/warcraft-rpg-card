/**
 * Why: the heading and list frame every group of the inventory shares, so gear and alchemy read as one list.
 * Use in: InventoryTile (sections of the backpack and mounts' bags), AlchemyInventoryList.
 */
import type { ReactNode } from "react";
import s from "./InventorySection.module.css";

export function InventorySection({
  label,
  note,
  action,
  children,
}: {
  label: string;
  /** Short total next to the heading. */
  note?: ReactNode;
  /** Button at the end of the heading line. */
  action?: ReactNode;
  /** `li` rows. */
  children: ReactNode;
}) {
  return (
    <section aria-label={label}>
      <h3 className={s.heading}>
        {label}
        {note ? <small>{note}</small> : null}
        {action ? <span className={s.action}>{action}</span> : null}
      </h3>
      <ul className={s.list}>{children}</ul>
    </section>
  );
}
