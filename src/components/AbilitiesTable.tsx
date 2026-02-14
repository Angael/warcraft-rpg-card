import { useCharacterStore } from "@/store/characterStore";
import type { Ability } from "@/types/schemas";
import {
  ActionIcon,
  Badge,
  Button,
  Card,
  CloseButton,
  Grid,
  Group,
  Modal,
  NumberInput,
  SegmentedControl,
  Stack,
  Switch,
  Text,
  TextInput,
  Textarea
} from "@mantine/core";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { memo, useMemo, useState } from "react";

type AbilityFilter = "all" | "active" | "passive";

const createEmptyAbility = (): Ability => ({
  name: "",
  description: "",
  isPassive: false,
  puCost: 1
});

export const AbilitiesTable = memo(function AbilitiesTable() {
  const abilities = useCharacterStore(
    (state) => state.character.abilities.abilities
  );
  const addAbility = useCharacterStore((state) => state.addAbility);
  const updateAbility = useCharacterStore((state) => state.updateAbility);
  const removeAbility = useCharacterStore((state) => state.removeAbility);

  const [filter, setFilter] = useState<AbilityFilter>("all");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState<Ability>(createEmptyAbility());

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return abilities
      .map((ability, index) => ({ ability, index }))
      .filter(({ ability }) => {
        if (filter === "passive" && !ability.isPassive) return false;
        if (filter === "active" && ability.isPassive) return false;
        if (!needle) return true;
        return (
          ability.name.toLowerCase().includes(needle) ||
          ability.description.toLowerCase().includes(needle)
        );
      });
  }, [abilities, filter, query]);

  const openCreateModal = () => {
    setEditingIndex(null);
    setDraft(createEmptyAbility());
    setModalOpen(true);
  };

  const openEditModal = (index: number) => {
    const ability = abilities[index];
    if (!ability) return;
    setEditingIndex(index);
    setDraft(ability);
    setModalOpen(true);
  };

  const saveModal = () => {
    if (editingIndex === null) {
      addAbility(draft);
    } else {
      updateAbility(editingIndex, draft);
    }
    setModalOpen(false);
  };

  return (
    <Stack gap="md">
      <Card
        withBorder
        padding="sm"
        style={{
          position: "sticky",
          top: 8,
          zIndex: 5,
          background: "var(--mantine-color-body)"
        }}
      >
        <Group justify="space-between" wrap="wrap">
          <Group gap="sm">
            <SegmentedControl
              value={filter}
              onChange={(value) => setFilter(value as AbilityFilter)}
              data={[
                { label: "Wszystkie", value: "all" },
                { label: "Aktywne", value: "active" },
                { label: "Pasywne", value: "passive" }
              ]}
            />
            <TextInput
              placeholder="Szukaj w nazwie lub opisie..."
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
              rightSection={
                query ? (
                  <CloseButton
                    aria-label="Wyczyść wyszukiwanie"
                    onClick={() => setQuery("")}
                  />
                ) : null
              }
            />
          </Group>
          <Button leftSection={<Plus size={14} />} onClick={openCreateModal}>
            Dodaj zdolność
          </Button>
        </Group>
      </Card>

      <Grid gutter="md">
        {filtered.map(({ ability, index }) => (
          <Grid.Col key={index} span={{ base: 12, md: 6 }}>
            <Card withBorder padding="md">
              <Group justify="space-between" align="flex-start" mb="xs">
                <Stack gap={4}>
                  <Text fw={700}>{ability.name || "Nowa zdolność"}</Text>
                  <Group gap={6}>
                    <Badge
                      variant="light"
                      color={ability.isPassive ? "blue" : "teal"}
                    >
                      {ability.isPassive ? "Pasywna" : "Aktywna"}
                    </Badge>
                    {ability.puCost && (
                      <Badge variant="outline" color="blue">
                        {ability.puCost} PU
                      </Badge>
                    )}
                  </Group>
                </Stack>
                <Group gap={4}>
                  <ActionIcon
                    variant="subtle"
                    aria-label="Edytuj zdolność"
                    onClick={() => openEditModal(index)}
                  >
                    <Edit3 size={16} />
                  </ActionIcon>
                  <ActionIcon
                    variant="subtle"
                    color="red"
                    aria-label="Usuń zdolność"
                    onClick={() => removeAbility(index)}
                  >
                    <Trash2 size={16} />
                  </ActionIcon>
                </Group>
              </Group>
              <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                {ability.description || "Brak opisu."}
              </Text>
            </Card>
          </Grid.Col>
        ))}
      </Grid>

      {filtered.length === 0 ? (
        <Text size="sm" c="dimmed" ta="center" py="md">
          Brak zdolności pasujących do filtrów.
        </Text>
      ) : null}

      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingIndex === null ? "Nowa zdolność" : "Edytuj zdolność"}
        centered
      >
        <Stack gap="md">
          <TextInput
            label="Nazwa"
            value={draft.name}
            onChange={(event) =>
              setDraft({ ...draft, name: event.currentTarget.value })
            }
          />
          <Textarea
            label="Opis"
            minRows={4}
            autosize
            value={draft.description}
            onChange={(event) =>
              setDraft({ ...draft, description: event.currentTarget.value })
            }
          />
          <NumberInput
            label="Koszt PU"
            min={0}
            value={draft.puCost}
            onChange={(value) =>
              setDraft({ ...draft, puCost: Math.max(0, Number(value) || 0) })
            }
          />
          <Switch
            label="Pasywna"
            checked={draft.isPassive}
            onChange={(event) =>
              setDraft({
                ...draft,
                isPassive: event.currentTarget.checked
              })
            }
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={() => setModalOpen(false)}>
              Anuluj
            </Button>
            <Button onClick={saveModal}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
  );
});
