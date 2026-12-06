/**
 * Why: keep short-lived note editing and debounced persistence in one helper.
 * Use from: FloatingHelpers accordion content.
 * Keep out: floating panel visibility and other helper calculators.
 */
import { useCharacterStore } from "@/store/characterStore";
import { Textarea } from "@mantine/core";
import debounce from "debounce";
import { useEffect, useMemo, useRef, useState } from "react";

const SCRATCH_NOTES_SAVE_DEBOUNCE_MS = 1_500;

export function ScratchNotesHelper() {
  const scratchNote = useCharacterStore(
    (state) => state.character.scratchNotes,
  );
  const updateScratchNotes = useCharacterStore(
    (state) => state.updateScratchNotes,
  );
  const [scratchNoteDraft, setScratchNoteDraft] = useState(scratchNote);
  const scratchNoteRef = useRef(scratchNote);
  scratchNoteRef.current = scratchNote;

  useEffect(() => {
    setScratchNoteDraft(scratchNote);
  }, [scratchNote]);

  const queueScratchNotesSave = useMemo(
    () =>
      debounce((nextValue: string) => {
        if (nextValue === scratchNoteRef.current) return;
        updateScratchNotes(nextValue);
      }, SCRATCH_NOTES_SAVE_DEBOUNCE_MS),
    [updateScratchNotes],
  );

  useEffect(() => {
    return () => {
      queueScratchNotesSave.clear();
    };
  }, [queueScratchNotesSave]);

  return (
    <Textarea
      value={scratchNoteDraft}
      onChange={(event) => {
        const nextValue = event.currentTarget.value;
        setScratchNoteDraft(nextValue);
        queueScratchNotesSave(nextValue);
      }}
      onBlur={() => queueScratchNotesSave.flush()}
      placeholder="Szybkie notatki na teraz..."
      autosize
      minRows={7}
      maxRows={14}
    />
  );
}
