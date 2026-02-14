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
  CloseButton,
  Grid,
  Group,
  Modal,
  NumberInput,
  Paper,
  ScrollArea,
  SegmentedControl,
  Select,
  Stack,
  Switch,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { Edit3, Trash2 } from "lucide-react";
import { memo, useCallback, useMemo, useState } from "react";

type AbilityFilter = "all" | "active" | "passive";
type AbilitySort = "type" | "alphabetical" | "pu";
type BookSourceFilter = "all" | "race" | "class";
type BookCircleFilter = "all" | "1" | "2" | "3";
type CreateFlowStep = "book" | "form";

interface AbilityBookCandidate {
  sourceType: "race" | "class";
  sourceLabel: string;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number | null;
  krag: number | null;
  school: string | null;
}

interface AbilityCircleGroup {
  circle: string;
  candidates: AbilityBookCandidate[];
}

interface AbilitySchoolGroup {
  school: string;
  circles: AbilityCircleGroup[];
}

const createEmptyAbility = (): Ability => ({
  name: "",
  description: "",
  isPassive: false,
  puCost: 0,
  hasHelperNote: false,
  helperNote: "",
});

const normalizeAbilityName = (name: string): string =>
  name.trim().toLocaleLowerCase("pl-PL");

const AbilityBookItem = memo(function AbilityBookItem({
  candidate,
  isAlreadyAdded,
  isHovered,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: {
  candidate: AbilityBookCandidate;
  isAlreadyAdded: boolean;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
}) {
  return (
    <Paper
      withBorder
      p="md"
      style={{
        opacity: isAlreadyAdded ? 0.45 : 1,
        cursor: isAlreadyAdded ? "not-allowed" : "pointer",
        borderColor:
          isHovered && !isAlreadyAdded
            ? "var(--mantine-color-blue-5)"
            : undefined,
        boxShadow:
          isHovered && !isAlreadyAdded
            ? "0 0 0 1px var(--mantine-color-blue-5)"
            : undefined,
        transition:
          "border-color 140ms ease, box-shadow 140ms ease, opacity 140ms ease",
      }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onClick={() => {
        if (isAlreadyAdded) return;
        onSelect();
      }}
    >
      <Stack gap={6}>
        <Group gap={6} wrap="wrap">
          <Text fw={700}>{candidate.name}</Text>
          <Badge variant="light" color={candidate.isPassive ? "blue" : "teal"}>
            {candidate.isPassive ? "Pasywna" : "Aktywna"}
          </Badge>
          <Badge variant="outline">{candidate.puCost ?? 0} PU</Badge>
          <Badge variant="light">{candidate.sourceLabel}</Badge>
          {isAlreadyAdded ? (
            <Badge variant="filled" color="gray">
              Już dodana
            </Badge>
          ) : null}
        </Group>
        <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
          {candidate.description || "Brak opisu."}
        </Text>
      </Stack>
    </Paper>
  );
});

const AbilityCircleBlock = memo(function AbilityCircleBlock({
  school,
  circleGroup,
  addedAbilityNameSet,
  hoveredBookKey,
  setHoveredBookKey,
  onSelectCandidate,
}: {
  school: string;
  circleGroup: AbilityCircleGroup;
  addedAbilityNameSet: Set<string>;
  hoveredBookKey: string | null;
  setHoveredBookKey: (key: string | null) => void;
  onSelectCandidate: (candidate: AbilityBookCandidate) => void;
}) {
  return (
    <Stack gap="xs">
      <Text size="sm" fw={600} c="dimmed">
        {circleGroup.circle}
      </Text>
      {circleGroup.candidates.map((candidate, index) => {
        const key = `${school}-${circleGroup.circle}-${candidate.sourceType}-${candidate.name}-${index}`;
        const isAlreadyAdded = addedAbilityNameSet.has(
          normalizeAbilityName(candidate.name),
        );
        return (
          <AbilityBookItem
            key={key}
            candidate={candidate}
            isAlreadyAdded={isAlreadyAdded}
            isHovered={hoveredBookKey === key}
            onHoverStart={() => setHoveredBookKey(key)}
            onHoverEnd={() => setHoveredBookKey(null)}
            onSelect={() => onSelectCandidate(candidate)}
          />
        );
      })}
    </Stack>
  );
});

const AbilitySchoolBlock = memo(function AbilitySchoolBlock({
  schoolGroup,
  addedAbilityNameSet,
  hoveredBookKey,
  setHoveredBookKey,
  onSelectCandidate,
}: {
  schoolGroup: AbilitySchoolGroup;
  addedAbilityNameSet: Set<string>;
  hoveredBookKey: string | null;
  setHoveredBookKey: (key: string | null) => void;
  onSelectCandidate: (candidate: AbilityBookCandidate) => void;
}) {
  return (
    <Paper withBorder p="sm">
      <Stack gap="sm">
        <Text fw={700}>{schoolGroup.school}</Text>
        {schoolGroup.circles.map((circleGroup) => (
          <AbilityCircleBlock
            key={`${schoolGroup.school}-${circleGroup.circle}`}
            school={schoolGroup.school}
            circleGroup={circleGroup}
            addedAbilityNameSet={addedAbilityNameSet}
            hoveredBookKey={hoveredBookKey}
            setHoveredBookKey={setHoveredBookKey}
            onSelectCandidate={onSelectCandidate}
          />
        ))}
      </Stack>
    </Paper>
  );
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
  const [bookQuery, setBookQuery] = useState("");
  const [bookSourceFilter, setBookSourceFilter] =
    useState<BookSourceFilter>("all");
  const [bookCircleFilter, setBookCircleFilter] =
    useState<BookCircleFilter>("all");
  const [bookSchoolFilter, setBookSchoolFilter] = useState("all");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [createFlowStep, setCreateFlowStep] = useState<CreateFlowStep>("book");
  const [hoveredBookKey, setHoveredBookKey] = useState<string | null>(null);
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
    setCreateFlowStep("book");
    setDraft(createEmptyAbility());
    setBookQuery("");
    setBookSourceFilter("all");
    setBookCircleFilter("all");
    setBookSchoolFilter("all");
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

  const allBookCandidates = useMemo<AbilityBookCandidate[]>(() => {
    const raceCandidates: AbilityBookCandidate[] = raceBook
      ? [
          ...raceBook.baseAbilities.map((entry) => ({
            sourceType: "race" as const,
            sourceLabel: "Rasa",
            ...entry,
          })),
          ...(selectedOrigin
            ? selectedOrigin.abilities.map((entry) => ({
                sourceType: "race" as const,
                sourceLabel: `Pochodzenie: ${selectedOrigin.originName}`,
                ...entry,
              }))
            : []),
        ]
      : [];

    const classCandidates: AbilityBookCandidate[] = classBook.map((entry) => ({
      sourceType: "class",
      sourceLabel: `Klasa: ${characterClass || "Nieznana"}`,
      ...entry,
    }));

    return [...raceCandidates, ...classCandidates];
  }, [raceBook, selectedOrigin, classBook, characterClass]);

  const schoolOptions = useMemo(() => {
    const sourceAndCircleFiltered = allBookCandidates.filter((candidate) => {
      const sourceOk =
        bookSourceFilter === "all" || candidate.sourceType === bookSourceFilter;
      const circleOk =
        bookCircleFilter === "all" ||
        candidate.krag === Number(bookCircleFilter);
      return sourceOk && circleOk && Boolean(candidate.school);
    });
    const uniqueSchools = Array.from(
      new Set(sourceAndCircleFiltered.map((candidate) => candidate.school)),
    ).filter((value): value is string => Boolean(value));

    return [
      { value: "all", label: "Wszystkie szkoły" },
      ...uniqueSchools.map((school) => ({
        value: school,
        label: school,
      })),
    ];
  }, [allBookCandidates, bookCircleFilter, bookSourceFilter]);

  const filteredBookCandidates = useMemo(() => {
    return allBookCandidates.filter((candidate) => {
      const sourceOk =
        bookSourceFilter === "all" || candidate.sourceType === bookSourceFilter;
      const circleOk =
        bookCircleFilter === "all" ||
        candidate.krag === Number(bookCircleFilter);
      const schoolOk =
        bookSchoolFilter === "all" || candidate.school === bookSchoolFilter;
      const queryOk =
        !normalizedBookQuery ||
        candidate.name.toLowerCase().includes(normalizedBookQuery) ||
        candidate.description.toLowerCase().includes(normalizedBookQuery) ||
        (candidate.school?.toLowerCase().includes(normalizedBookQuery) ??
          false);

      return sourceOk && circleOk && schoolOk && queryOk;
    });
  }, [
    allBookCandidates,
    bookSourceFilter,
    bookCircleFilter,
    bookSchoolFilter,
    normalizedBookQuery,
  ]);

  const addedAbilityNameSet = useMemo(() => {
    return new Set(
      abilities.map((ability) => normalizeAbilityName(ability.name)),
    );
  }, [abilities]);

  const groupedBookCandidates = useMemo(() => {
    const schoolMap = new Map<string, Map<string, AbilityBookCandidate[]>>();
    for (const candidate of filteredBookCandidates) {
      const schoolKey = candidate.school || "Rasowe / bez szkoły";
      const circleKey = candidate.krag ? `Krąg ${candidate.krag}` : "Bez kręgu";

      if (!schoolMap.has(schoolKey)) {
        schoolMap.set(schoolKey, new Map<string, AbilityBookCandidate[]>());
      }
      const circleMap = schoolMap.get(schoolKey);
      if (!circleMap) continue;
      if (!circleMap.has(circleKey)) {
        circleMap.set(circleKey, []);
      }
      circleMap.get(circleKey)?.push(candidate);
    }

    return Array.from(schoolMap.entries())
      .map(([school, circleMap]) => ({
        school,
        circles: Array.from(circleMap.entries())
          .map(([circle, candidates]) => ({
            circle,
            candidates,
          }))
          .sort((a, b) => {
            if (a.circle === "Bez kręgu") return 1;
            if (b.circle === "Bez kręgu") return -1;
            return a.circle.localeCompare(b.circle, "pl");
          }),
      }))
      .sort((a, b) => a.school.localeCompare(b.school, "pl"));
  }, [filteredBookCandidates]) as AbilitySchoolGroup[];

  const applyAbilityFromBook = useCallback((entry: AbilityBookCandidate) => {
    setDraft({
      name: entry.name,
      description: entry.description,
      isPassive: entry.isPassive,
      puCost: Math.max(0, entry.puCost ?? 0),
      hasHelperNote: false,
      helperNote: "",
    });
    setCreateFlowStep("form");
  }, []);

  const handleSetHoveredBookKey = useCallback((key: string | null) => {
    setHoveredBookKey(key);
  }, []);

  const openEditModal = (index: number) => {
    const ability = abilities[index];
    if (!ability) return;
    setEditingIndex(index);
    setCreateFlowStep("form");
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
      <Paper withBorder p="sm">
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
            {!isMobile ? (
              <Badge variant="outline" size="lg">
                Wykorzystane PU: {totalPuUsed}
              </Badge>
            ) : null}
            <Button onClick={openCreateModal}>Dodaj</Button>
          </Group>
        </Group>
      </Paper>

      <Grid gutter="md">
        {filtered.map(({ ability, index }) => (
          <Grid.Col key={index} span={{ base: 12, md: 6 }}>
            <Paper withBorder p="md">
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
            </Paper>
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
        size="xl"
      >
        <Stack gap="md">
          {editingIndex === null && createFlowStep === "book" ? (
            <Paper withBorder p="sm">
              <Stack gap="sm">
                <Text fw={600}>Księga zdolności</Text>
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
                <Group grow>
                  <Select
                    label="Źródło"
                    value={bookSourceFilter}
                    onChange={(value) => {
                      const next = (value as BookSourceFilter) || "all";
                      setBookSourceFilter(next);
                      setBookSchoolFilter("all");
                    }}
                    data={[
                      { value: "all", label: "Rasa / Klasa" },
                      { value: "race", label: "Rasa" },
                      { value: "class", label: "Klasa" },
                    ]}
                  />
                  <Select
                    label="Krąg"
                    value={bookCircleFilter}
                    onChange={(value) => {
                      setBookCircleFilter((value as BookCircleFilter) || "all");
                      setBookSchoolFilter("all");
                    }}
                    data={[
                      { value: "all", label: "Krąg 1 / 2 / 3" },
                      { value: "1", label: "Krąg 1" },
                      { value: "2", label: "Krąg 2" },
                      { value: "3", label: "Krąg 3" },
                    ]}
                  />
                  <Select
                    label="Szkoła"
                    value={bookSchoolFilter}
                    onChange={(value) => setBookSchoolFilter(value || "all")}
                    data={schoolOptions}
                  />
                </Group>
                {raceBook && raceOrigins.length > 0 && !selectedOrigin ? (
                  <Text size="xs" c="dimmed">
                    Wybierz pochodzenie w `/info`, aby widzieć zdolności
                    pochodzenia.
                  </Text>
                ) : null}
                <ScrollArea h={520} type="always" offsetScrollbars>
                  <Stack gap="md">
                    {groupedBookCandidates.length === 0 ? (
                      <Text size="sm" c="dimmed">
                        Nie znaleziono zdolności dla wybranych filtrów.
                      </Text>
                    ) : (
                      groupedBookCandidates.map((schoolGroup) => (
                        <AbilitySchoolBlock
                          key={schoolGroup.school}
                          schoolGroup={schoolGroup}
                          addedAbilityNameSet={addedAbilityNameSet}
                          hoveredBookKey={hoveredBookKey}
                          setHoveredBookKey={handleSetHoveredBookKey}
                          onSelectCandidate={applyAbilityFromBook}
                        />
                      ))
                    )}
                  </Stack>
                </ScrollArea>
              </Stack>
            </Paper>
          ) : null}

          {editingIndex === null && createFlowStep === "form" ? (
            <Group justify="space-between">
              <Text size="sm" c="dimmed">
                Dopasuj parametry zdolności przed dodaniem.
              </Text>
              <Button
                variant="subtle"
                onClick={() => setCreateFlowStep("book")}
              >
                Wróć do listy
              </Button>
            </Group>
          ) : null}

          {editingIndex !== null || createFlowStep === "form" ? (
            <>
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
                  setDraft({
                    ...draft,
                    puCost: Math.max(0, Number(value) || 0),
                  })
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
                    setDraft({
                      ...draft,
                      helperNote: event.currentTarget.value,
                    })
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
            </>
          ) : null}
          <Group justify="flex-end">
            {editingIndex === null ? (
              <Button
                variant="default"
                onClick={() => {
                  setDraft(createEmptyAbility());
                  setCreateFlowStep("form");
                }}
              >
                Dodaj z palca
              </Button>
            ) : null}
            <Button variant="default" onClick={() => setModalOpen(false)}>
              Anuluj
            </Button>
            {editingIndex !== null || createFlowStep === "form" ? (
              <Button onClick={saveModal}>Zapisz</Button>
            ) : null}
          </Group>
        </Stack>
      </Modal>
    </Stack>
  );
});
