/**
 * Why: add catalog or custom abilities and edit stored ability overrides.
 * Use in: the character sheet's ability manager.
 */
import {
  AbilityBookBrowser,
  type AbilityBookCandidate,
} from "@/components/abilities/AbilityBookBrowser";
import { CLASS_NAME } from "@/data/classes";
import {
  type AbilityDraft,
  createEmptyAbilityDraft,
  getAbilityIdentityKey,
  isDraftModifiedFromCatalog,
  toAbilityDraft,
  toStoredAbility,
} from "@/domain/abilities/editor";
import { resolveAbility } from "@/lib/abilityCatalog";
import { getClassAbilityBook, getClassSchoolIds } from "@/lib/classAbilityBook";
import { canAddClassBookAbility } from "@/lib/classAbilityEligibility";
import { fuzzySearch } from "@/lib/fuzzy";
import {
  getRaceAbilityBook,
  getRaceOriginById,
  getRaceOrigins,
} from "@/lib/raceAbilityBook";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import type { AbilitySchoolId } from "@/types/enums";
import { Button, Group, Stack, Text } from "@/ui";
import { Modal, NumberInput, Switch, TextInput, Textarea } from "@mantine/core";
import { memo, useEffect, useMemo, useState } from "react";

type CreateFlowStep = "book" | "form";

const bookCandidateFields = (
  candidate: AbilityBookCandidate,
): [string, ...Array<string | null>] => [
  candidate.name,
  candidate.school,
  candidate.description,
];

interface AbilityEditorModalProps {
  opened: boolean;
  editingIndex: number | null;
  onClose: () => void;
}

export const AbilityEditorModal = memo(function AbilityEditorModal({
  opened,
  editingIndex,
  onClose,
}: AbilityEditorModalProps) {
  const abilities = useCharacterStore(
    (state) => state.character.abilities.abilities,
  );
  const addAbility = useCharacterStore((state) => state.addAbility);
  const updateAbility = useCharacterStore((state) => state.updateAbility);
  const raceId = useCharacterStore((state) => state.character.raceId);
  const originId = useCharacterStore((state) => state.character.originId);
  const classId = useCharacterStore((state) => state.character.classId);
  const level = useCharacterStore((state) => state.character.experience.level);
  // Books, losses and circle III come from the engine (#35), not the v1 ledger.
  const derived = useDerivedCharacter();
  const unlockedClassAbilitySchools = useMemo(
    () => Object.keys(derived.unlockedSchools) as AbilitySchoolId[],
    [derived.unlockedSchools],
  );
  const lostSchoolIds = useMemo(
    () => Object.keys(derived.lostSchools) as AbilitySchoolId[],
    [derived.lostSchools],
  );
  const unlockedClassAbilityCircles = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(derived.schoolCircles).map(([schoolId, breakdown]) => [
          schoolId,
          breakdown?.parts.length ? 3 : 0,
        ]),
      ) as Partial<Record<AbilitySchoolId, number>>,
    [derived.schoolCircles],
  );
  const schoolMaxCircle = derived.schoolMaxCircle;
  const ownSchoolIds = useMemo(
    () => new Set<AbilitySchoolId>(getClassSchoolIds(classId)),
    [classId],
  );

  const [bookQuery, setBookQuery] = useState("");
  const [bookTab, setBookTab] = useState<string>("race");
  const [hideAddedBookAbilities, setHideAddedBookAbilities] = useState(false);
  const [createFlowStep, setCreateFlowStep] = useState<CreateFlowStep>("book");
  const [hoveredBookKey, setHoveredBookKey] = useState<string | null>(null);
  const [draft, setDraft] = useState<AbilityDraft>(createEmptyAbilityDraft());

  useEffect(() => {
    if (!opened) return;
    if (editingIndex === null) {
      setCreateFlowStep("book");
      setDraft(createEmptyAbilityDraft());
      setBookQuery("");
      setBookTab("race");
      setHideAddedBookAbilities(false);
      setHoveredBookKey(null);
      return;
    }
    const ability = abilities[editingIndex];
    if (!ability) return;
    setCreateFlowStep("form");
    setDraft(toAbilityDraft(ability));
    setHoveredBookKey(null);
  }, [abilities, editingIndex, opened]);

  const characterClass = CLASS_NAME[classId as keyof typeof CLASS_NAME] ?? "";
  const raceBook = useMemo(() => getRaceAbilityBook(raceId), [raceId]);
  const raceOrigins = useMemo(() => getRaceOrigins(raceId), [raceId]);
  const classBook = useMemo(
    () =>
      getClassAbilityBook(classId, unlockedClassAbilitySchools, lostSchoolIds),
    [classId, unlockedClassAbilitySchools, lostSchoolIds],
  );

  const classBookFilteredByCircle = useMemo(
    () =>
      classBook.filter((entry) =>
        // An opened foreign book stops at the circle it was opened to;
        // the class's own books keep the class rules.
        ownSchoolIds.has(entry.schoolId) ||
        (entry.krag ?? 0) <= (schoolMaxCircle[entry.schoolId] ?? 3) ||
        (unlockedClassAbilityCircles[entry.schoolId] ?? 0) >= (entry.krag ?? 0)
          ? canAddClassBookAbility(
              entry,
              classId,
              level,
              unlockedClassAbilityCircles,
            )
          : false,
      ),
    [
      classBook,
      classId,
      level,
      ownSchoolIds,
      unlockedClassAbilityCircles,
      schoolMaxCircle,
    ],
  );

  const selectedOrigin = useMemo(() => {
    if (!raceBook || !originId) return null;
    return getRaceOriginById(raceId, originId);
  }, [originId, raceBook, raceId]);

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
  }, [characterClass, classBookFilteredByCircle, raceBook, selectedOrigin]);

  const addedAbilityIdentitySet = useMemo(
    () =>
      new Set(
        abilities.map((ability) =>
          getAbilityIdentityKey(
            ability.abilityId,
            resolveAbility(ability).name,
          ),
        ),
      ),
    [abilities],
  );

  const normalizedBookQuery = bookQuery.trim();
  const isBookSearchActive = normalizedBookQuery.length > 0;

  const filteredBookCandidates = useMemo(
    () =>
      fuzzySearch(
        allBookCandidates.filter(
          (candidate) =>
            !hideAddedBookAbilities ||
            !addedAbilityIdentitySet.has(
              getAbilityIdentityKey(candidate.id ?? undefined, candidate.name),
            ),
        ),
        normalizedBookQuery,
        bookCandidateFields,
        { keepOrder: true },
      ),
    [
      addedAbilityIdentitySet,
      allBookCandidates,
      hideAddedBookAbilities,
      normalizedBookQuery,
    ],
  );

  // Searching lists the best hits first; otherwise race abilities, then schools, then names.
  const flatBookSearchCandidates = useMemo(
    () =>
      isBookSearchActive
        ? fuzzySearch(
            filteredBookCandidates,
            normalizedBookQuery,
            bookCandidateFields,
          )
        : [...filteredBookCandidates].sort((a, b) => {
            if (a.sourceType !== b.sourceType) {
              return a.sourceType === "race" ? -1 : 1;
            }
            if ((a.school ?? "") !== (b.school ?? "")) {
              return (a.school ?? "").localeCompare(b.school ?? "", "pl");
            }
            return a.name.localeCompare(b.name, "pl");
          }),
    [filteredBookCandidates, isBookSearchActive, normalizedBookQuery],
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

  const applyAbilityFromBook = (entry: AbilityBookCandidate) => {
    setDraft({
      abilityId: entry.id,
      name: entry.name,
      description: entry.description,
      isPassive: entry.isPassive,
      puCost: Math.max(0, entry.puCost ?? 0),
      hasHelperNote: false,
      helperNote: "",
    });
    setCreateFlowStep("form");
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
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={editingIndex === null ? "Nowa zdolność" : "Edytuj zdolność"}
      centered
      size={1100}
    >
      <Stack gap="md">
        {editingIndex === null && createFlowStep === "book" ? (
          <AbilityBookBrowser
            raceBookLabelVisible={Boolean(raceBook)}
            selectedOriginMissing={
              raceBook !== null &&
              raceBook !== undefined &&
              raceOrigins.length > 0 &&
              !selectedOrigin
            }
            bookQuery={bookQuery}
            setBookQuery={setBookQuery}
            hideAddedBookAbilities={hideAddedBookAbilities}
            setHideAddedBookAbilities={setHideAddedBookAbilities}
            isBookSearchActive={isBookSearchActive}
            flatBookSearchCandidates={flatBookSearchCandidates}
            filteredRaceBookCandidates={filteredRaceBookCandidates}
            filteredClassBookCandidates={filteredClassBookCandidates}
            schoolTabNames={schoolTabNames}
            bookTab={bookTab}
            setBookTab={setBookTab}
            addedAbilityIdentitySet={addedAbilityIdentitySet}
            hoveredBookKey={hoveredBookKey}
            setHoveredBookKey={setHoveredBookKey}
            onSelectCandidate={applyAbilityFromBook}
          />
        ) : null}

        {editingIndex === null && createFlowStep === "form" ? (
          <Group justify="space-between">
            <Text size="sm" color="muted">
              Dopasuj parametry zdolności przed dodaniem.
            </Text>
            <Button variant="subtle" onClick={() => setCreateFlowStep("book")}>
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
              step={0.5}
              value={draft.puCost}
              onChange={(value) =>
                setDraft({
                  ...draft,
                  puCost: Math.max(0, Math.round((Number(value) || 0) * 2) / 2),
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
                tone="accent"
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
            <Button variant="default" onClick={onClose}>
              Anuluj
            </Button>
            {editingIndex !== null || createFlowStep === "form" ? (
              <Button onClick={saveModal}>Zapisz</Button>
            ) : null}
          </Group>
        </Group>
      </Stack>
    </Modal>
  );
});
