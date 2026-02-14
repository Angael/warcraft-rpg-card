import { ShortcutAwareText } from "@/components/ui/ShortcutAwareText";
import { getClassAbilityBook } from "@/data/abilities/classes/classAbilityBook";
import {
  getRaceAbilityBook,
  getRaceOrigins,
} from "@/data/abilities/races/raceAbilityBook";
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
  Select,
  Stack,
  Switch,
  Tabs,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { Edit3, Trash2 } from "lucide-react";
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

export const AbilitiesTable = memo(function AbilitiesTable() {
  const isMobile = useMediaQuery("(max-width: 48em)");
  const abilities = useCharacterStore(
    (state) => state.character.abilities.abilities,
  );
  const addAbility = useCharacterStore((state) => state.addAbility);
  const updateAbility = useCharacterStore((state) => state.updateAbility);
  const removeAbility = useCharacterStore((state) => state.removeAbility);
  const race = useCharacterStore((state) => state.character.race);
  const origin = useCharacterStore((state) => state.character.origin);
  const characterClass = useCharacterStore((state) => state.character.class);

  const [filter, setFilter] = useState<AbilityFilter>("all");
  const [sortBy, setSortBy] = useState<AbilitySort>("type");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [bookQuery, setBookQuery] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState<Ability>(createEmptyAbility());
  const effectiveSortBy: AbilitySort = isMobile ? "type" : sortBy;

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
        if (effectiveSortBy === "alphabetical") {
          return a.ability.name.localeCompare(b.ability.name, "pl", {
            sensitivity: "base",
          });
        }
        if (effectiveSortBy === "pu") {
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
  }, [abilities, effectiveSortBy, filter, query]);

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

  const raceBook = useMemo(() => getRaceAbilityBook(race), [race]);
  const raceOrigins = useMemo(() => getRaceOrigins(race), [race]);
  const classBook = useMemo(
    () => getClassAbilityBook(characterClass),
    [characterClass],
  );
  const selectedOrigin = useMemo(() => {
    if (!raceBook || !origin.trim()) return null;
    const target = origin.trim().toLocaleLowerCase("pl-PL");
    return (
      raceBook.origins.find(
        (entry) => entry.originName.toLocaleLowerCase("pl-PL") === target,
      ) ?? null
    );
  }, [origin, raceBook]);

  const normalizedBookQuery = bookQuery.trim().toLowerCase();

  const raceBookEntries = useMemo(() => {
    if (!raceBook) return [];

    const rows = [
      ...raceBook.baseAbilities.map((entry) => ({
        source: "Rasa",
        ability: entry,
      })),
      ...(selectedOrigin
        ? selectedOrigin.abilities.map((entry) => ({
            source: `Pochodzenie: ${selectedOrigin.originName}`,
            ability: entry,
          }))
        : []),
    ];

    if (!normalizedBookQuery) return rows;
    return rows.filter(({ ability }) => {
      return (
        ability.name.toLowerCase().includes(normalizedBookQuery) ||
        ability.description.toLowerCase().includes(normalizedBookQuery)
      );
    });
  }, [raceBook, selectedOrigin, normalizedBookQuery]);

  const classBookEntries = useMemo(() => {
    if (!normalizedBookQuery) return classBook;
    return classBook.filter((ability) => {
      return (
        ability.name.toLowerCase().includes(normalizedBookQuery) ||
        ability.description.toLowerCase().includes(normalizedBookQuery) ||
        ability.school.toLowerCase().includes(normalizedBookQuery)
      );
    });
  }, [classBook, normalizedBookQuery]);

  const addAbilityFromBook = (entry: {
    name: string;
    description: string;
    isPassive: boolean;
    puCost: number | null;
  }) => {
    addAbility({
      name: entry.name,
      description: entry.description,
      isPassive: entry.isPassive,
      puCost: Math.max(0, entry.puCost ?? 0),
      hasHelperNote: false,
      helperNote: "",
    });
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
            {!isMobile ? (
              <Select
                w={220}
                value={sortBy}
                onChange={(value) =>
                  setSortBy((value as AbilitySort) || "type")
                }
                data={[
                  { value: "type", label: "Sortuj: Typ" },
                  { value: "alphabetical", label: "Sortuj: Alfabetycznie" },
                  { value: "pu", label: "Sortuj: PU" },
                ]}
              />
            ) : null}
          </Group>
          <Group gap="sm">
            <Button variant="default" onClick={() => setBookModalOpen(true)}>
              Księga zdolności
            </Button>
            {!isMobile ? (
              <Badge variant="outline" size="lg">
                Wykorzystane PU: {totalPuUsed}
              </Badge>
            ) : null}
            <Button onClick={openCreateModal}>Dodaj</Button>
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
                {ability.description ? (
                  <ShortcutAwareText text={ability.description} />
                ) : (
                  "Brak opisu."
                )}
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
        opened={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        title="Księga zdolności"
        centered
        size="xl"
      >
        <Stack gap="md">
          <TextInput
            placeholder="Szukaj zdolności..."
            value={bookQuery}
            onChange={(event) => setBookQuery(event.currentTarget.value)}
            rightSection={
              bookQuery ? (
                <CloseButton
                  aria-label="Wyczyść wyszukiwanie"
                  onClick={() => setBookQuery("")}
                />
              ) : null
            }
          />

          <Tabs defaultValue="race">
            <Tabs.List>
              <Tabs.Tab value="race">Race</Tabs.Tab>
              <Tabs.Tab value="class">Class</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="race" pt="sm">
              <Stack gap="sm">
                {!raceBook ? (
                  <Text size="sm" c="dimmed">
                    Brak księgi rasowej dla rasy: {race || "—"}.
                  </Text>
                ) : null}
                {raceBook && raceOrigins.length > 0 && !selectedOrigin ? (
                  <Text size="sm" c="dimmed">
                    Wybierz pochodzenie w zakładce `/info`, aby zobaczyć
                    zdolności zależne od originu.
                  </Text>
                ) : null}
                {raceBookEntries.map(({ source, ability }, index) => (
                  <Card
                    key={`${ability.name}-${index}`}
                    withBorder
                    padding="sm"
                  >
                    <Group justify="space-between" align="flex-start">
                      <Stack gap={4}>
                        <Text fw={700}>{ability.name}</Text>
                        <Group gap={6}>
                          <Badge variant="light" color="grape">
                            {source}
                          </Badge>
                          <Badge
                            variant="light"
                            color={ability.isPassive ? "blue" : "teal"}
                          >
                            {ability.isPassive ? "Pasywna" : "Aktywna"}
                          </Badge>
                        </Group>
                      </Stack>
                      <Button
                        size="xs"
                        onClick={() => addAbilityFromBook(ability)}
                      >
                        Dodaj
                      </Button>
                    </Group>
                    <Text size="sm" mt="xs" style={{ whiteSpace: "pre-wrap" }}>
                      {ability.description || "Brak opisu."}
                    </Text>
                  </Card>
                ))}
              </Stack>
            </Tabs.Panel>

            <Tabs.Panel value="class" pt="sm">
              <Stack gap="sm">
                {classBook.length === 0 ? (
                  <Text size="sm" c="dimmed">
                    Brak księgi klasowej dla klasy: {characterClass || "—"}.
                  </Text>
                ) : null}
                {classBookEntries.map((ability, index) => (
                  <Card
                    key={`${ability.name}-${index}`}
                    withBorder
                    padding="sm"
                  >
                    <Group justify="space-between" align="flex-start">
                      <Stack gap={4}>
                        <Text fw={700}>{ability.name}</Text>
                        <Group gap={6}>
                          <Badge variant="light" color="indigo">
                            {ability.school || "Bez szkoły"}
                          </Badge>
                          {ability.krag ? (
                            <Badge variant="outline">Krąg {ability.krag}</Badge>
                          ) : null}
                          <Badge variant="outline">{ability.puCost} PU</Badge>
                          <Badge
                            variant="light"
                            color={ability.isPassive ? "blue" : "teal"}
                          >
                            {ability.isPassive ? "Pasywna" : "Aktywna"}
                          </Badge>
                        </Group>
                      </Stack>
                      <Button
                        size="xs"
                        onClick={() => addAbilityFromBook(ability)}
                      >
                        Dodaj
                      </Button>
                    </Group>
                    <Text size="sm" mt="xs" style={{ whiteSpace: "pre-wrap" }}>
                      {ability.description || "Brak opisu."}
                    </Text>
                  </Card>
                ))}
              </Stack>
            </Tabs.Panel>
          </Tabs>
        </Stack>
      </Modal>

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
