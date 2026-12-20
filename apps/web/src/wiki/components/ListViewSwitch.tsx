/**
 * Why: switches how a wiki list shows its pictures: large cards, small cards, rows with thumbnails, compact rows.
 * Use in: WikiFinderPage, for kinds whose entries have pictures.
 * Keep out: remembering the choice (lib/listViewPreference.ts).
 */
import { Segmented } from "@/ui";
import { Grid3x3, LayoutGrid, LayoutList, List } from "lucide-react";
import type { ListView } from "../lib/listViewPreference";
import s from "./ListViewSwitch.module.css";

const VIEWS: Record<ListView, { label: string; icon: typeof List }> = {
  gallery: { label: "Duże", icon: LayoutGrid },
  tiles: { label: "Małe", icon: Grid3x3 },
  media: { label: "Lista", icon: LayoutList },
  list: { label: "Zwarta", icon: List },
};

export function ListViewSwitch({
  value,
  views,
  onChange,
}: {
  value: ListView;
  views: readonly ListView[];
  onChange: (view: ListView) => void;
}) {
  return (
    <Segmented
      aria-label="Widok listy"
      size="sm"
      fullWidth
      value={value}
      onChange={onChange}
      options={views.map((view) => {
        const { label, icon: Icon } = VIEWS[view];
        return {
          value: view,
          label: (
            <span className={s.label}>
              <Icon size={14} aria-hidden />
              {label}
            </span>
          ),
        };
      })}
    />
  );
}
