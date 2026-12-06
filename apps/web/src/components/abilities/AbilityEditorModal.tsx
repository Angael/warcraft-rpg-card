/**
 * Why: add abilities: buy one from the character's books (stored as its handbook id, never edited;
 * changes go in the card's note) or write a custom one (e.g. granted by the GM), and edit custom ones.
 * A centered Dialog on desktop, a bottom Sheet on touch layouts.
 * Use in: the character sheet's ability manager (AbilitiesTable).
 * Keep out: book access rules (domain/abilities/abilityBook.ts) and stored-shape rules (editor.ts).
 */
import { AbilityBookBrowser } from "@/components/abilities/AbilityBookBrowser";
import {
  CustomAbilityForm,
  type CustomAbilityFormProps,
} from "@/components/abilities/CustomAbilityForm";
import { buildAbilityBook } from "@/domain/abilities/abilityBook";
import {
  type AbilityDraft,
  catalogAbility,
  createEmptyAbilityDraft,
  toAbilityDraft,
  toStoredCustomAbility,
} from "@/domain/abilities/editor";
import { mapV1Id } from "@/domain/engine/idMap/idMap";
import { calculatePuPools } from "@/lib/puSpending";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { Button, Dialog, Group, Sheet, Stack } from "@/ui";
import { PenLine } from "lucide-react";
import { type ReactNode, memo, useEffect, useMemo, useState } from "react";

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
  const character = useCharacterStore((state) => state.character);
  const addAbility = useCharacterStore((state) => state.addAbility);
  const updateAbility = useCharacterStore((state) => state.updateAbility);
  const derived = useDerivedCharacter();
  const isMobile = useMediaQuery("(max-width: 992px)");
  const abilities = character.abilities.abilities;

  const [step, setStep] = useState<"book" | "form">("book");
  const [draft, setDraft] = useState<AbilityDraft>(createEmptyAbilityDraft());

  useEffect(() => {
    if (!opened) return;
    const ability = editingIndex === null ? undefined : abilities[editingIndex];
    setStep(ability ? "form" : "book");
    setDraft(ability ? toAbilityDraft(ability) : createEmptyAbilityDraft());
  }, [abilities, editingIndex, opened]);

  const remainingPu = useMemo(
    () => (opened ? calculatePuPools(character).general.remaining : 0),
    [character, opened],
  );
  const sections = useMemo(
    () =>
      opened
        ? buildAbilityBook({
            // v1 class id until the creation wizard stores handbook ids (PR C).
            classId: mapV1Id("classes", character.classId),
            level: character.experience.level,
            derived,
            ownedIds: new Set(
              abilities.flatMap((ability) => ability.abilityId ?? []),
            ),
            remainingPu,
          })
        : [],
    [
      opened,
      character.classId,
      character.experience.level,
      derived,
      abilities,
      remainingPu,
    ],
  );

  if (!opened) return null;

  const save = () => {
    const existing =
      editingIndex !== null ? abilities[editingIndex] : undefined;
    const stored = toStoredCustomAbility(draft, existing);
    if (editingIndex === null) addAbility(stored);
    else updateAbility(editingIndex, stored);
    onClose();
  };
  const buy = (abilityId: string) => {
    addAbility(catalogAbility(abilityId));
    onClose();
  };

  const formProps: CustomAbilityFormProps = { draft, onChange: setDraft };
  let body: ReactNode;
  if (step === "book")
    body = (
      <Stack gap="md">
        <AbilityBookBrowser
          sections={sections}
          remainingPu={remainingPu}
          onBuy={buy}
        />
        <Group justify="space-between" wrap="wrap">
          <Button
            variant="default"
            leftSection={<PenLine size={14} />}
            onClick={() => {
              setDraft(createEmptyAbilityDraft());
              setStep("form");
            }}
          >
            Dodaj własną zdolność
          </Button>
          <Button variant="subtle" onClick={onClose}>
            Zamknij
          </Button>
        </Group>
      </Stack>
    );
  else
    body = (
      <Stack gap="md">
        <CustomAbilityForm {...formProps} />
        <Group justify="flex-end" wrap="wrap">
          {editingIndex === null ? (
            <Button variant="subtle" onClick={() => setStep("book")}>
              Wróć do ksiąg
            </Button>
          ) : null}
          <Button variant="default" onClick={onClose}>
            Anuluj
          </Button>
          <Button onClick={save} disabled={!draft.name.trim()}>
            Zapisz
          </Button>
        </Group>
      </Stack>
    );

  const title =
    editingIndex !== null
      ? "Edytuj własną zdolność"
      : step === "book"
        ? "Księgi zdolności"
        : "Nowa własna zdolność";
  return isMobile ? (
    <Sheet opened onClose={onClose} title={title}>
      {body}
    </Sheet>
  ) : (
    <Dialog opened onClose={onClose} title={title} size="lg">
      {body}
    </Dialog>
  );
});
