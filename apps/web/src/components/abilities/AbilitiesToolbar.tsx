import { Button, Card, Group, TextInput } from "@/ui";
import { Search } from "lucide-react";
import { memo } from "react";

interface AbilitiesToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  onOpenCreate: () => void;
}

export const AbilitiesToolbar = memo(function AbilitiesToolbar({
  query,
  onQueryChange,
  onOpenCreate,
}: AbilitiesToolbarProps) {
  return (
    <Card surface="inset" padding="sm">
      <Group gap="sm" wrap="wrap">
        <TextInput
          style={{ flex: 1, minWidth: 260 }}
          placeholder="Szukaj w nazwie lub opisie..."
          autoComplete="one-time-code"
          name="ability-search-toolbar"
          value={query}
          onChange={(event) => onQueryChange(event.currentTarget.value)}
          type="search"
          aria-label="Szukaj zdolności"
          leftSection={<Search size={14} />}
        />
        <Button onClick={onOpenCreate}>Dodaj</Button>
      </Group>
    </Card>
  );
});
