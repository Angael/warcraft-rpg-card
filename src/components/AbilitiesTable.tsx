import { ShortcutAwareText } from "@/components/ui/ShortcutAwareText";
import { getClassAbilityBook } from "@/data/abilities/classes/classAbilityBook";
import { getRaceOriginsById } from "@/data/abilities/races/raceAbilityBook";
import {
  getRaceAbilityBook,
  getRaceOrigins,
} from "@/data/abilities/races/raceAbilityBook";
import { CLASS_NAME } from "@/data/classes";
import {
  type ResolvedAbility,
  type SourceCategory,
  getAbilityCatalogEntryById,
  resolveAbility,
} from "@/lib/abilityCatalog";
import { useCharacterStore } from "@/store/characterStore";
import { CLASS_ID, isAbilitySchoolId } from "@/types/enums";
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
  Spoiler,
  Stack,
  Switch,
  Tabs,
  Text,
  TextInput,
  Textarea,
  Tooltip,
} from "@mantine/core";
import { Edit3, Pencil, Trash2 } from "lucide-react";
import { memo, useCallback, useMemo, useState } from "react";

type AbilityFilter = "all" | "active" | "passive";
type CreateFlowStep = "book" | "form";

const SOURCE_CATEGORY_ORDER: SourceCategory[] = [
  "race",
  "origin",
  "path",
  "school",
  "talent",
  "custom",
];

const SOURCE_CATEGORY_LABELS: Record<SourceCategory, string> = {
  race: "Rasa",
  origin: "Pochodzenie",
  path: "Ścieżka",
  school: "Szkoła",
  talent: "Talent klasowy",
  custom: "Własne",
};

interface AbilityBookCandidate {
  id?: string;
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

interface AbilityDraft {
  abilityId: string | undefined;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
  hasHelperNote: boolean;
  helperNote: string;
}

const createEmptyAbilityDraft = (): AbilityDraft => ({
  abilityId: undefined,
  name: "",
  description: "",
  isPassive: false,
  puCost: 0,
  hasHelperNote: false,
  helperNote: "",
});

const normalizeAbilityName = (name: string): string =>
  name.trim().toLocaleLowerCase("pl-PL");

const normalizeAbilityLookup = (name: string): string =>
  normalizeAbilityName(name).replace(/[„”"'`]/g, "");

const getAbilityIdentityKey = (
  abilityId: string | undefined,
  name: string,
): string => {
  if (abilityId?.trim()) return `id:${abilityId}`;
  return `name:${normalizeAbilityLookup(name)}`;
};

const toAbilityDraft = (ability: Ability): AbilityDraft => {
  const resolved = resolveAbility(ability);
  return {
    abilityId: ability.abilityId,
    name: resolved.name,
    description: resolved.description,
    isPassive: resolved.isPassive,
    puCost: resolved.puCost,
    hasHelperNote: resolved.hasHelperNote,
    helperNote: resolved.helperNote,
  };
};

const toStoredAbility = (
  draft: AbilityDraft,
  existingAbility?: Ability,
): Ability => {
  const abilityId = draft.abilityId?.trim() ? draft.abilityId : undefined;
  const catalogEntry = getAbilityCatalogEntryById(abilityId);
  const helperNote = draft.helperNote.trim();

  return {
    abilityId,
    name:
      catalogEntry && draft.name === catalogEntry.name
        ? undefined
        : draft.name.trim() || undefined,
    description:
      catalogEntry && draft.description === catalogEntry.description
        ? undefined
        : draft.description.trim() || undefined,
    isPassive:
      catalogEntry && draft.isPassive === catalogEntry.isPassive
        ? undefined
        : draft.isPassive,
    puCost:
      catalogEntry && draft.puCost === catalogEntry.puCost
        ? undefined
        : draft.puCost,
    bought: existingAbility?.bought ?? true,
    grantedBySourceIds: existingAbility?.grantedBySourceIds ?? [],
    hasHelperNote: draft.hasHelperNote ? true : undefined,
    helperNote:
      draft.hasHelperNote && helperNote.length > 0 ? helperNote : undefined,
  };
};

const isModifiedOrCustomAbility = (ability: Ability): boolean =>
  ability.abilityId === undefined ||
  ability.name !== undefined ||
  ability.description !== undefined ||
  ability.isPassive !== undefined ||
  ability.puCost !== undefined ||
  ability.hasHelperNote !== undefined ||
  ability.helperNote !== undefined;

const getNonStandardAbilityParts = (ability: Ability): string[] => {
  const parts: string[] = [];
  if (ability.abilityId === undefined) {
    parts.push("własna definicja");
  }
  if (ability.name !== undefined) parts.push("nazwa");
  if (ability.description !== undefined) parts.push("opis");
  if (ability.isPassive !== undefined) parts.push("typ");
  if (ability.puCost !== undefined) parts.push("koszt PU");
  if (ability.hasHelperNote !== undefined || ability.helperNote !== undefined) {
    parts.push("notatka");
  }
  return parts;
};

const isDraftModifiedFromCatalog = (draft: AbilityDraft): boolean => {
  const catalogEntry = getAbilityCatalogEntryById(draft.abilityId);
  if (!catalogEntry) return false;
  return (
    draft.name !== catalogEntry.name ||
    draft.description !== catalogEntry.description ||
    draft.isPassive !== catalogEntry.isPassive ||
    draft.puCost !== catalogEntry.puCost ||
    draft.hasHelperNote !== false ||
    (draft.helperNote ?? "") !== ""
  );
};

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
          {candidate.description ? (
            <ShortcutAwareText text={candidate.description} />
          ) : (
            "Brak opisu."
          )}
        </Text>
      </Stack>
    </Paper>
  );
});

const AbilityCircleBlock = memo(function AbilityCircleBlock({
  school,
  circleGroup,
  addedAbilityIdentitySet,
  hoveredBookKey,
  setHoveredBookKey,
  onSelectCandidate,
}: {
  school: string;
  circleGroup: AbilityCircleGroup;
  addedAbilityIdentitySet: Set<string>;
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
        const isAlreadyAdded = addedAbilityIdentitySet.has(
          getAbilityIdentityKey(candidate.id ?? undefined, candidate.name),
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

const groupCandidatesByCircle = (
  candidates: AbilityBookCandidate[],
): AbilityCircleGroup[] => {
  const circleMap = new Map<string, AbilityBookCandidate[]>();
  for (const candidate of candidates) {
    const circleKey = candidate.krag ? `Krąg ${candidate.krag}` : "Bez kręgu";
    if (!circleMap.has(circleKey)) {
      circleMap.set(circleKey, []);
    }
    circleMap.get(circleKey)?.push(candidate);
  }

  return Array.from(circleMap.entries())
    .map(([circle, entries]) => ({
      circle,
      candidates: entries,
    }))
    .sort((a, b) => {
      if (a.circle === "Bez kręgu") return 1;
      if (b.circle === "Bez kręgu") return -1;
      return a.circle.localeCompare(b.circle, "pl");
    });
};

export const AbilitiesTable = memo(function AbilitiesTable() {
  const abilities = useCharacterStore(
    (state) => state.character.abilities.abilities,
  );
  const addAbility = useCharacterStore((state) => state.addAbility);
  const updateAbility = useCharacterStore((state) => state.updateAbility);
  const removeAbility = useCharacterStore((state) => state.removeAbility);
  const raceId = useCharacterStore((state) => state.character.raceId);
  const originId = useCharacterStore((state) => state.character.originId);
  const classId = useCharacterStore((state) => state.character.classId);
  const characterClass = CLASS_NAME[classId as keyof typeof CLASS_NAME] ?? "";
  const originName =
    getRaceOriginsById(raceId).find((origin) => origin.id === originId)?.name ??
    "";
  const unlockedClassAbilitySchools = useCharacterStore(
    (state) => state.character.abilities.unlockedClassAbilitySchools,
  );
  const unlockedClassAbilityCircles = useCharacterStore(
    (state) => state.character.abilities.unlockedClassAbilityCircles,
  );

  const [filter, setFilter] = useState<AbilityFilter>("all");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [bookQuery, setBookQuery] = useState("");
  const [bookTab, setBookTab] = useState<string>("race");
  const [hideAddedBookAbilities, setHideAddedBookAbilities] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [createFlowStep, setCreateFlowStep] = useState<CreateFlowStep>("book");
  const [hoveredBookKey, setHoveredBookKey] = useState<string | null>(null);
  const [draft, setDraft] = useState<AbilityDraft>(createEmptyAbilityDraft());

  const resolvedAbilities = useMemo<ResolvedAbility[]>(
    () => abilities.map((ability) => resolveAbility(ability)),
    [abilities],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return resolvedAbilities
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
  }, [resolvedAbilities, filter, query]);

  const groupedAbilities = useMemo(() => {
    const groups = new Map<
      string,
      { category: SourceCategory; label: string; items: typeof filtered }
    >();
    for (const item of filtered) {
      const { sourceCategory, source } = item.ability;
      const label = source || SOURCE_CATEGORY_LABELS[sourceCategory];
      const key = `${sourceCategory}::${label}`;
      if (!groups.has(key))
        groups.set(key, { category: sourceCategory, label, items: [] });
      groups.get(key)!.items.push(item);
    }
    return SOURCE_CATEGORY_ORDER.flatMap((cat) =>
      [...groups.values()]
        .filter((g) => g.category === cat)
        .sort((a, b) => a.label.localeCompare(b.label, "pl")),
    );
  }, [filtered]);

  const openCreateModal = () => {
    setEditingIndex(null);
    setCreateFlowStep("book");
    setDraft(createEmptyAbilityDraft());
    setBookQuery("");
    setBookTab("race");
    setHideAddedBookAbilities(false);
    setModalOpen(true);
  };

  const raceBook = useMemo(() => getRaceAbilityBook(raceId), [raceId]);
  const raceOrigins = useMemo(() => getRaceOrigins(raceId), [raceId]);
  const classBook = useMemo(
    () => getClassAbilityBook(classId, unlockedClassAbilitySchools),
    [classId, unlockedClassAbilitySchools],
  );

  const classBookFilteredByCircle = useMemo(() => {
    const isTalentGatedClass =
      classId === CLASS_ID.wojownik ||
      classId === CLASS_ID.lotr ||
      classId === CLASS_ID.druid;

    if (!isTalentGatedClass) return classBook;

    return classBook.filter((entry) => {
      if (!entry.krag || entry.krag <= 2) return true;
      const parts = entry.id.split(":");
      const schoolId = parts[1];
      if (!schoolId || !isAbilitySchoolId(schoolId)) return true;
      const unlockedCircle = unlockedClassAbilityCircles[schoolId] ?? 0;
      return unlockedCircle >= entry.krag;
    });
  }, [classBook, classId, unlockedClassAbilityCircles]);
  const selectedOrigin = useMemo(() => {
    if (!raceBook || !originId) return null;
    return (
      raceBook.origins.find(
        (entry) =>
          entry.originId === originId ||
          entry.originName.toLocaleLowerCase("pl-PL") ===
            originName.trim().toLocaleLowerCase("pl-PL"),
      ) ?? null
    );
  }, [originId, originName, raceBook]);

  const normalizedBookQuery = bookQuery.trim().toLowerCase();
  const isBookSearchActive = normalizedBookQuery.length > 0;

  const allBookCandidates = useMemo<AbilityBookCandidate[]>(() => {
    const raceOriginCandidates = selectedOrigin
      ? selectedOrigin.abilities
      : (raceBook?.origins.flatMap((originEntry) => originEntry.abilities) ??
        []);

    const raceCandidates: AbilityBookCandidate[] = raceBook
      ? [
          ...raceBook.baseAbilities.map((entry) => ({
            sourceType: "race" as const,
            sourceLabel: "Rasa",
            ...entry,
          })),
          ...raceOriginCandidates.map((entry) => ({
            sourceType: "race" as const,
            sourceLabel: selectedOrigin
              ? `Pochodzenie: ${selectedOrigin.originName}`
              : "Pochodzenie",
            ...entry,
          })),
        ]
      : [];

    const classCandidates: AbilityBookCandidate[] =
      classBookFilteredByCircle.map((entry) => ({
        sourceType: "class",
        sourceLabel: `Klasa: ${characterClass || "Nieznana"}`,
        ...entry,
      }));

    const dedupedClassCandidates = [...classCandidates].filter(
      (candidate, index, list) =>
        list.findIndex(
          (entry) =>
            getAbilityIdentityKey(entry.id ?? undefined, entry.name) ===
            getAbilityIdentityKey(candidate.id ?? undefined, candidate.name),
        ) === index,
    );

    return [...raceCandidates, ...dedupedClassCandidates];
  }, [raceBook, selectedOrigin, classBookFilteredByCircle, characterClass]);

  const addedAbilityIdentitySet = useMemo(() => {
    return new Set(
      abilities.map((ability) =>
        getAbilityIdentityKey(ability.abilityId, resolveAbility(ability).name),
      ),
    );
  }, [abilities]);

  const filteredBookCandidates = useMemo(() => {
    return allBookCandidates.filter((candidate) => {
      const queryOk =
        !normalizedBookQuery ||
        candidate.name.toLowerCase().includes(normalizedBookQuery) ||
        candidate.description.toLowerCase().includes(normalizedBookQuery) ||
        (candidate.school?.toLowerCase().includes(normalizedBookQuery) ??
          false);
      const hideAddedOk =
        !hideAddedBookAbilities ||
        !addedAbilityIdentitySet.has(
          getAbilityIdentityKey(candidate.id ?? undefined, candidate.name),
        );

      return queryOk && hideAddedOk;
    });
  }, [
    allBookCandidates,
    normalizedBookQuery,
    hideAddedBookAbilities,
    addedAbilityIdentitySet,
  ]);

  const flatBookSearchCandidates = useMemo(
    () =>
      [...filteredBookCandidates].sort((a, b) => {
        if (a.sourceType !== b.sourceType) {
          return a.sourceType === "race" ? -1 : 1;
        }
        if ((a.school ?? "") !== (b.school ?? "")) {
          return (a.school ?? "").localeCompare(b.school ?? "", "pl");
        }
        return a.name.localeCompare(b.name, "pl");
      }),
    [filteredBookCandidates],
  );

  const filteredRaceBookCandidates = useMemo(
    () =>
      filteredBookCandidates.filter(
        (candidate) => candidate.sourceType === "race",
      ),
    [filteredBookCandidates],
  );
  const filteredClassBookCandidates = useMemo(
    () =>
      filteredBookCandidates.filter(
        (candidate) => candidate.sourceType === "class",
      ),
    [filteredBookCandidates],
  );
  const schoolTabNames = useMemo(
    () =>
      Array.from(
        new Set(
          filteredClassBookCandidates
            .map((candidate) => candidate.school)
            .filter((school): school is string => Boolean(school?.trim())),
        ),
      ).sort((a, b) => a.localeCompare(b, "pl")),
    [filteredClassBookCandidates],
  );
  const raceBookCircles = useMemo(
    () => groupCandidatesByCircle(filteredRaceBookCandidates),
    [filteredRaceBookCandidates],
  );
  const classBookCirclesBySchool = useMemo(() => {
    const result: Record<string, AbilityCircleGroup[]> = {};
    for (const schoolName of schoolTabNames) {
      result[schoolName] = groupCandidatesByCircle(
        filteredClassBookCandidates.filter(
          (candidate) => candidate.school === schoolName,
        ),
      );
    }
    return result;
  }, [filteredClassBookCandidates, schoolTabNames]);

  const applyAbilityFromBook = useCallback((entry: AbilityBookCandidate) => {
    if (entry.id) {
      setDraft({
        abilityId: entry.id,
        name: entry.name,
        description: entry.description,
        isPassive: entry.isPassive,
        puCost: Math.max(0, entry.puCost ?? 0),
        hasHelperNote: false,
        helperNote: "",
      });
    } else {
      setDraft({
        abilityId: undefined,
        name: entry.name,
        description: entry.description,
        isPassive: entry.isPassive,
        puCost: Math.max(0, entry.puCost ?? 0),
        hasHelperNote: false,
        helperNote: "",
      });
    }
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
    setDraft(toAbilityDraft(ability));
    setModalOpen(true);
  };

  const saveModal = () => {
    const existingAbility =
      editingIndex !== null ? abilities[editingIndex] : undefined;
    const storedAbility = toStoredAbility(draft, existingAbility);
    if (editingIndex === null) {
      addAbility(storedAbility);
    } else {
      updateAbility(editingIndex, storedAbility);
    }
    setModalOpen(false);
  };

  const initializeRaceAbilities = () => {
    const raceCandidates = allBookCandidates.filter(
      (candidate) => candidate.sourceType === "race",
    );
    for (const candidate of raceCandidates) {
      const identityKey = getAbilityIdentityKey(
        candidate.id ?? undefined,
        candidate.name,
      );
      if (addedAbilityIdentitySet.has(identityKey)) {
        continue;
      }
      addAbility(
        toStoredAbility({
          abilityId: undefined,
          name: candidate.name,
          description: candidate.description,
          isPassive: candidate.isPassive,
          puCost: Math.max(0, candidate.puCost ?? 0),
          hasHelperNote: false,
          helperNote: "",
        }),
      );
    }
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
          </Group>

          <Group gap="sm">
            <Button onClick={openCreateModal}>Dodaj</Button>
          </Group>
        </Group>
      </Paper>

      {groupedAbilities.map((group) => {
        return (
          <Stack key={`${group.category}::${group.label}`} gap="xs">
            <Text
              fw={700}
              size="lg"
              c="dimmed"
              ta="center"
              mt="md"
              tt="uppercase"
              style={{ letterSpacing: "0.05em" }}
            >
              {group.label}
            </Text>
            <Grid gutter="md">
              {group.items.map(({ ability: resolvedAbility, index }) => {
                const storedAbility = abilities[index];
                const isModifiedOrCustom = storedAbility
                  ? isModifiedOrCustomAbility(storedAbility)
                  : false;
                const nonStandardParts = storedAbility
                  ? getNonStandardAbilityParts(storedAbility)
                  : [];
                const customTooltipLabel =
                  nonStandardParts.length > 0
                    ? `Zdolność niestandardowa (${nonStandardParts.join(", ")})`
                    : "Zdolność niestandardowa";

                return (
                  <Grid.Col
                    key={`${resolvedAbility.abilityId ?? "custom"}-${index}`}
                    span={{ base: 12, md: 6 }}
                  >
                    <Paper withBorder p="md">
                      <Group justify="space-between" align="flex-start" mb="xs">
                        <Stack gap={4}>
                          <Group gap={6}>
                            <Text fw={700}>
                              {resolvedAbility.name || "Nowa zdolność"}
                            </Text>
                            {isModifiedOrCustom ? (
                              <Tooltip label={customTooltipLabel} withArrow>
                                <Pencil size={14} />
                              </Tooltip>
                            ) : null}
                          </Group>
                          <Group gap={6}>
                            <Badge
                              variant="light"
                              color={
                                resolvedAbility.isPassive ? "blue" : "teal"
                              }
                            >
                              {resolvedAbility.isPassive
                                ? "Pasywna"
                                : "Aktywna"}
                            </Badge>
                            {resolvedAbility.puCost && (
                              <Badge variant="outline" color="blue">
                                {resolvedAbility.puCost} PU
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
                            onClick={() => {
                              const name =
                                resolvedAbility.name || "tę zdolność";
                              if (
                                window.confirm(
                                  `Czy na pewno chcesz usunąć "${name}"?`,
                                )
                              )
                                removeAbility(index);
                            }}
                          >
                            <Trash2 size={16} />
                          </ActionIcon>
                        </Group>
                      </Group>
                      <Spoiler
                        maxHeight={120}
                        showLabel="Pokaż więcej"
                        hideLabel="Pokaż mniej"
                      >
                        <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                          {resolvedAbility.description ? (
                            <ShortcutAwareText
                              text={resolvedAbility.description}
                            />
                          ) : (
                            "Brak opisu."
                          )}
                        </Text>
                      </Spoiler>
                      {resolvedAbility.hasHelperNote ? (
                        <Textarea
                          mt="sm"
                          label="Notatka pomocnicza"
                          minRows={2}
                          autosize
                          value={resolvedAbility.helperNote}
                          onChange={(event) =>
                            updateAbility(index, {
                              ...abilities[index],
                              helperNote: event.currentTarget.value,
                              hasHelperNote: true,
                            })
                          }
                        />
                      ) : null}
                    </Paper>
                  </Grid.Col>
                );
              })}
            </Grid>
          </Stack>
        );
      })}

      {abilities.length === 0 ? (
        <Paper withBorder p="lg">
          <Stack align="center" gap="sm">
            <Text size="sm" c="dimmed" ta="center">
              Brak zdolności. Możesz je dodać ręcznie albo zainicjalizować
              zdolności rasowe i pochodzenia.
            </Text>
            <Button onClick={initializeRaceAbilities}>
              Zainicjalizuj zdolności rasowe
            </Button>
          </Stack>
        </Paper>
      ) : filtered.length === 0 ? (
        <Text size="sm" c="dimmed" ta="center" py="md">
          Brak zdolności pasujących do filtrów.
        </Text>
      ) : null}

      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingIndex === null ? "Nowa zdolność" : "Edytuj zdolność"}
        centered
        size={1100}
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
                <Switch
                  label="Ukryj dodane"
                  checked={hideAddedBookAbilities}
                  onChange={(event) =>
                    setHideAddedBookAbilities(event.currentTarget.checked)
                  }
                />
                {raceBook && raceOrigins.length > 0 && !selectedOrigin ? (
                  <Text size="xs" c="dimmed">
                    Brak wybranego pochodzenia w `/info`, więc lista zawiera
                    zdolności wszystkich pochodzeń tej rasy.
                  </Text>
                ) : null}
                <ScrollArea h={520} type="always" offsetScrollbars>
                  {isBookSearchActive ? (
                    <Stack gap="sm" pt="xs">
                      {flatBookSearchCandidates.length === 0 ? (
                        <Text size="sm" c="dimmed">
                          Brak zdolności pasujących do wyszukania.
                        </Text>
                      ) : (
                        flatBookSearchCandidates.map((candidate, index) => {
                          const key = `search-${candidate.sourceType}-${candidate.id ?? candidate.name}-${index}`;
                          const isAlreadyAdded = addedAbilityIdentitySet.has(
                            getAbilityIdentityKey(
                              candidate.id ?? undefined,
                              candidate.name,
                            ),
                          );
                          return (
                            <AbilityBookItem
                              key={key}
                              candidate={candidate}
                              isAlreadyAdded={isAlreadyAdded}
                              isHovered={hoveredBookKey === key}
                              onHoverStart={() => setHoveredBookKey(key)}
                              onHoverEnd={() => setHoveredBookKey(null)}
                              onSelect={() => applyAbilityFromBook(candidate)}
                            />
                          );
                        })
                      )}
                    </Stack>
                  ) : (
                    <Tabs
                      value={bookTab}
                      onChange={(value) => setBookTab(value || "race")}
                    >
                      <Tabs.List>
                        <Tabs.Tab value="race">Rasowe</Tabs.Tab>
                        {schoolTabNames.map((schoolName) => (
                          <Tabs.Tab key={schoolName} value={schoolName}>
                            {schoolName}
                          </Tabs.Tab>
                        ))}
                      </Tabs.List>

                      <Tabs.Panel value="race" pt="sm">
                        <Stack gap="md">
                          {raceBookCircles.length === 0 ? (
                            <Text size="sm" c="dimmed">
                              Nie znaleziono zdolności rasowych dla wybranych
                              filtrów.
                            </Text>
                          ) : (
                            raceBookCircles.map((circleGroup) => (
                              <AbilityCircleBlock
                                key={`race-${circleGroup.circle}`}
                                school="race"
                                circleGroup={circleGroup}
                                addedAbilityIdentitySet={
                                  addedAbilityIdentitySet
                                }
                                hoveredBookKey={hoveredBookKey}
                                setHoveredBookKey={handleSetHoveredBookKey}
                                onSelectCandidate={applyAbilityFromBook}
                              />
                            ))
                          )}
                        </Stack>
                      </Tabs.Panel>

                      {schoolTabNames.map((schoolName) => (
                        <Tabs.Panel key={schoolName} value={schoolName} pt="sm">
                          <Stack gap="md">
                            {(classBookCirclesBySchool[schoolName] ?? [])
                              .length === 0 ? (
                              <Text size="sm" c="dimmed">
                                Brak zdolności w tej szkole dla wybranych
                                filtrów.
                              </Text>
                            ) : (
                              (classBookCirclesBySchool[schoolName] ?? []).map(
                                (circleGroup) => (
                                  <AbilityCircleBlock
                                    key={`${schoolName}-${circleGroup.circle}`}
                                    school={schoolName}
                                    circleGroup={circleGroup}
                                    addedAbilityIdentitySet={
                                      addedAbilityIdentitySet
                                    }
                                    hoveredBookKey={hoveredBookKey}
                                    setHoveredBookKey={handleSetHoveredBookKey}
                                    onSelectCandidate={applyAbilityFromBook}
                                  />
                                ),
                              )
                            )}
                          </Stack>
                        </Tabs.Panel>
                      ))}
                    </Tabs>
                  )}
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
          <Group justify="space-between">
            <div>
              {editingIndex !== null &&
              draft.abilityId &&
              isDraftModifiedFromCatalog(draft) ? (
                <Button
                  variant="subtle"
                  color="orange"
                  onClick={() =>
                    setDraft(
                      toAbilityDraft({
                        abilityId: draft.abilityId,
                      }),
                    )
                  }
                >
                  Resetuj
                </Button>
              ) : null}
            </div>
            <Group gap="sm">
              {editingIndex === null && createFlowStep === "book" ? (
                <Button
                  variant="default"
                  onClick={() => {
                    setDraft(createEmptyAbilityDraft());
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
          </Group>
        </Stack>
      </Modal>
    </Stack>
  );
});
