import {
  AbilityBookBrowser,
  type AbilityBookCandidate,
} from "@/components/abilities/AbilityBookBrowser";
import { getClassAbilityBook } from "@/data/abilities/classes/classAbilityBook";
import { getRaceOriginsById } from "@/data/abilities/races/raceAbilityBook";
import {
  getRaceAbilityBook,
  getRaceOrigins,
} from "@/data/abilities/races/raceAbilityBook";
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
import { useCharacterStore } from "@/store/characterStore";
import { CLASS_ID, isAbilitySchoolId } from "@/types/enums";
import {
  Button,
  Group,
  Modal,
  NumberInput,
  Stack,
  Switch,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import { memo, useEffect, useMemo, useState } from "react";

type CreateFlowStep = "book" | "form";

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
  const unlockedClassAbilitySchools = useCharacterStore(
    (state) => state.character.abilities.unlockedClassAbilitySchools,
  );
  const unlockedClassAbilityCircles = useCharacterStore(
    (state) => state.character.abilities.unlockedClassAbilityCircles,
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
  const originName =
    getRaceOriginsById(raceId).find((origin) => origin.id === originId)?.name ??
    "";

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

  const normalizedBookQuery = bookQuery.trim().toLowerCase();
  const isBookSearchActive = normalizedBookQuery.length > 0;

  const filteredBookCandidates = useMemo(
    () =>
      allBookCandidates.filter((candidate) => {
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
      }),
    [
      addedAbilityIdentitySet,
      allBookCandidates,
      hideAddedBookAbilities,
      normalizedBookQuery,
    ],
  );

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
            <Text size="sm" c="dimmed">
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
