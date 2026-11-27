import { Button, Card, Group, IconButton } from "@/ui";
import { TextInput } from "@mantine/core";
import { X } from "lucide-react";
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
          rightSection={
            query ? (
              <IconButton
                tooltip="Wyczyść wyszukiwanie"
                size="sm"
                onClick={() => onQueryChange("")}
              >
                <X size={14} />
              </IconButton>
            ) : null
          }
        />
        <Button onClick={onOpenCreate}>Dodaj</Button>
      </Group>
    </Card>
  );
});
