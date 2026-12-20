/**
 * Why: the heading and list frame every group of the inventory shares, so gear and alchemy read as one list.
 * Use in: InventoryTile, AlchemyInventoryList.
 */
import type { ReactNode } from "react";
import s from "./InventorySection.module.css";

export function InventorySection({
  label,
  note,
  children,
}: {
  label: string;
  /** Short total next to the heading. */
  note?: string;
  /** `li` rows. */
  children: ReactNode;
}) {
  return (
    <section aria-label={label}>
      <h3 className={s.heading}>
        {label}
        {note ? <small>{note}</small> : null}
      </h3>
      <ul className={s.list}>{children}</ul>
    </section>
  );
}
