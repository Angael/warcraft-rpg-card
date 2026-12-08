/**
 * Why: the Abilities tile's controls: search, group-by-circle switch and the button that opens the ability editor.
 * Use in: AbilitiesTab, above the ability list.
 */
import { Button, Switch, TextInput } from "@/ui";
import { Pencil, Search } from "lucide-react";
import { memo } from "react";
import s from "./AbilitiesToolbar.module.css";

interface AbilitiesToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  groupByCircle: boolean;
  onGroupByCircleChange: (value: boolean) => void;
  onOpenEditor: () => void;
}

export const AbilitiesToolbar = memo(function AbilitiesToolbar({
  query,
  onQueryChange,
  groupByCircle,
  onGroupByCircleChange,
  onOpenEditor,
}: AbilitiesToolbarProps) {
  return (
    <div className={s.toolbar}>
      <div className={s.row}>
        <TextInput
          className={s.search}
          placeholder="Szukaj w nazwie lub opisie..."
          autoComplete="one-time-code"
          name="ability-search-toolbar"
          value={query}
          onChange={(event) => onQueryChange(event.currentTarget.value)}
          type="search"
          aria-label="Szukaj zdolności"
          leftSection={<Search size={14} />}
        />
        <div className={s.actions}>
          <Switch
            label="Grupuj zdolności"
            checked={groupByCircle}
            onChange={(event) =>
              onGroupByCircleChange(event.currentTarget.checked)
            }
          />
          <Button onClick={onOpenEditor} leftSection={<Pencil size={14} />}>
            Edytuj
          </Button>
        </div>
      </div>
    </div>
  );
});
