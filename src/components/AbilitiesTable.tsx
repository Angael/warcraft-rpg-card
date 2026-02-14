import { useCharacterStore } from "@/store/characterStore";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type Characteristic,
} from "@/types/enums";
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
  Select,
  Stack,
  Switch,
  Text,
  TextInput,
  Textarea,
  Tooltip,
} from "@mantine/core";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { memo, useMemo, useState } from "react";

type AbilityFilter = "all" | "active" | "passive";
type AbilitySort = "type" | "alphabetical" | "pu";

const createEmptyAbility = (): Ability => ({
  name: "",
  description: "",
  isPassive: false,
  puCost: 0,
  hasHelperNote: false,
  helperNote: "",
});

const TOKEN_PATTERN = /\b(WS|BS|STR|AGY|STA|INT|SPT|PER|CHA|MBB|MBS|SM)\b/g;
const ADVANCED_SKILL_NAMES = {
  MBB: "Mistrzostwo Broni Białej (MBB)",
  MBS: "Mistrzostwo Broni Strzeleckiej (MBS)",
  SM: "Sztuka Magiczna (SM)",
} as const;

export const AbilitiesTable = memo(function AbilitiesTable() {
  const abilities = useCharacterStore(
    (state) => state.character.abilities.abilities,
  );
  const skills = useCharacterStore((state) => state.character.skills);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const addAbility = useCharacterStore((state) => state.addAbility);
  const updateAbility = useCharacterStore((state) => state.updateAbility);
  const removeAbility = useCharacterStore((state) => state.removeAbility);

  const [filter, setFilter] = useState<AbilityFilter>("all");
  const [sortBy, setSortBy] = useState<AbilitySort>("type");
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
      })
      .sort((a, b) => {
        if (sortBy === "alphabetical") {
          return a.ability.name.localeCompare(b.ability.name, "pl", {
            sensitivity: "base",
          });
        }
        if (sortBy === "pu") {
          if (a.ability.puCost !== b.ability.puCost) {
            return a.ability.puCost - b.ability.puCost;
          }
          return a.ability.name.localeCompare(b.ability.name, "pl", {
            sensitivity: "base",
          });
        }

        if (a.ability.isPassive !== b.ability.isPassive) {
          return a.ability.isPassive ? -1 : 1;
        }
        if (a.ability.puCost !== b.ability.puCost) {
          return a.ability.puCost - b.ability.puCost;
        }
        return a.ability.name.localeCompare(b.ability.name, "pl", {
          sensitivity: "base",
        });
      });
  }, [abilities, filter, query, sortBy]);

  const totalPuUsed = useMemo(
    () =>
      abilities.reduce((sum, ability) => sum + Math.max(0, ability.puCost), 0),
    [abilities],
  );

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

  const renderCharacteristicTokens = (description: string) => {
    const parts = description.split(TOKEN_PATTERN);
    return parts.map((part, index) => {
      if (CHARACTERISTICS.includes(part as Characteristic)) {
        const characteristic = part as Characteristic;
        const total = getCharacteristicTotal(characteristic);
        return (
          <Tooltip
            key={`${characteristic}-${index}`}
            label={`${CHARACTERISTIC_NAMES[characteristic]}: ${total}`}
            withArrow
          >
            <Text
              span
              fw={700}
              c="blue.7"
              style={{ textDecoration: "underline", cursor: "help" }}
            >
              {characteristic}
            </Text>
          </Tooltip>
        );
      }
      if (part === "MBB" || part === "MBS" || part === "SM") {
        const skillName = ADVANCED_SKILL_NAMES[part];
        const skill = skills.find((entry) => entry.name === skillName);
        const rank = skill?.rank ?? 0;
        const bonus = skill?.bonus ?? 0;
        return (
          <Tooltip
            key={`${part}-${index}`}
            label={`${skillName}: ranga ${rank}, bonus ${bonus}`}
            withArrow
          >
            <Text
              span
              fw={700}
              c="grape.7"
              style={{ textDecoration: "underline", cursor: "help" }}
            >
              {part}
            </Text>
          </Tooltip>
        );
      }
      return <span key={`text-${index}`}>{part}</span>;
    });
  };

  return (
    <Stack gap="md">
      <Card withBorder padding="sm">
        <Group justify="space-between" wrap="wrap">
          <Group gap="sm">
            <SegmentedControl
              value={filter}
              onChange={(value) => setFilter(value as AbilityFilter)}
              data={[
                { label: "Wszystkie", value: "all" },
                { label: "Aktywne", value: "active" },
                { label: "Pasywne", value: "passive" },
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
            <Select
              w={220}
              value={sortBy}
              onChange={(value) => setSortBy((value as AbilitySort) || "type")}
              data={[
                { value: "type", label: "Sortuj: Typ" },
                { value: "alphabetical", label: "Sortuj: Alfabetycznie" },
                { value: "pu", label: "Sortuj: PU" },
              ]}
            />
          </Group>
          <Group gap="sm">
            <Badge variant="outline" color="blue">
              Wykorzystane PU: {totalPuUsed}
            </Badge>
            <Button leftSection={<Plus size={14} />} onClick={openCreateModal}>
              Dodaj zdolność
            </Button>
          </Group>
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
                {ability.description
                  ? renderCharacteristicTokens(ability.description)
                  : "Brak opisu."}
              </Text>
              {ability.hasHelperNote ? (
                <Textarea
                  mt="sm"
                  label="Notatka pomocnicza"
                  minRows={2}
                  autosize
                  value={ability.helperNote}
                  onChange={(event) =>
                    updateAbility(index, {
                      ...ability,
                      helperNote: event.currentTarget.value,
                    })
                  }
                />
              ) : null}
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
            label="Pokaż notatkę pomocniczą"
            checked={draft.hasHelperNote}
            onChange={(event) =>
              setDraft({
                ...draft,
                hasHelperNote: event.currentTarget.checked,
              })
            }
          />
          {draft.hasHelperNote ? (
            <Textarea
              label="Notatka pomocnicza"
              minRows={2}
              autosize
              value={draft.helperNote}
              onChange={(event) =>
                setDraft({ ...draft, helperNote: event.currentTarget.value })
              }
            />
          ) : null}
          <Switch
            label="Pasywna"
            checked={draft.isPassive}
            onChange={(event) =>
              setDraft({
                ...draft,
                isPassive: event.currentTarget.checked,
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
