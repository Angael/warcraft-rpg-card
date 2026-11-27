import { Group } from "@/components/ui/primitives";
import { Button, CloseButton, Paper, TextInput } from "@mantine/core";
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
    <Paper withBorder p="sm">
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
              <CloseButton
                aria-label="Wyczyść wyszukiwanie"
                onClick={() => onQueryChange("")}
              />
            ) : null
          }
        />
        <Button onClick={onOpenCreate}>Dodaj</Button>
      </Group>
    </Paper>
  );
});
