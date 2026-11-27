import { analytics } from "@/analytics";
import { Group, Stack } from "@/components/ui/primitives";
import { sortNotesByCreatedDate } from "@/lib/notes";
import { useCharacterStore } from "@/store/characterStore";
import { useNoteEditorModalStore } from "@/store/noteEditorModalStore";
import { createCharacterNote } from "@/types/character";
import { Button, Modal, TextInput, Textarea } from "@mantine/core";
import debounce from "debounce";
import { memo, useMemo, useRef } from "react";

const NOTE_SAVE_DEBOUNCE_MS = 400;

export const NoteEditorModal = memo(function NoteEditorModal() {
  const notes = useCharacterStore((state) => state.character.notes);
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const isOpen = useNoteEditorModalStore((state) => state.isOpen);
  const editingNoteId = useNoteEditorModalStore((state) => state.editingNoteId);
  const setEditingNoteId = useNoteEditorModalStore(
    (state) => state.setEditingNoteId,
  );
  const close = useNoteEditorModalStore((state) => state.close);

  const editingNote =
    editingNoteId === null
      ? null
      : (notes.find((note) => note.id === editingNoteId) ?? null);

  const titleInputRef = useRef<HTMLInputElement>(null);
  const contentTextareaRef = useRef<HTMLTextAreaElement>(null);

  const noteFieldKey = `${isOpen ? "open" : "closed"}:${editingNote?.id ?? "new"}`;

  const commitDraft = useMemo(
    () => () => {
      const normalizedTitle = titleInputRef.current?.value.trim() ?? "";
      const normalizedContent = contentTextareaRef.current?.value.trim() ?? "";
      const currentEditingNoteId =
        useNoteEditorModalStore.getState().editingNoteId;
      const existingNotes = useCharacterStore.getState().character.notes;

      if (!normalizedTitle && !normalizedContent) {
        if (!currentEditingNoteId) return;

        updateBasicInfo({
          notes: sortNotesByCreatedDate(
            existingNotes.filter((note) => note.id !== currentEditingNoteId),
          ),
        });
        setEditingNoteId(null);
        return;
      }

      if (currentEditingNoteId) {
        updateBasicInfo({
          notes: sortNotesByCreatedDate(
            existingNotes.map((note) =>
              note.id === currentEditingNoteId
                ? {
                    ...note,
                    title: normalizedTitle || "Nowa notatka",
                    content: normalizedContent,
                  }
                : note,
            ),
          ),
        });
        return;
      }

      const note = createCharacterNote({
        title: normalizedTitle || "Nowa notatka",
        content: normalizedContent,
      });
      setEditingNoteId(note.id);
      updateBasicInfo({
        notes: sortNotesByCreatedDate([note, ...existingNotes]),
      });
    },
    [setEditingNoteId, updateBasicInfo],
  );

  const queueSave = useMemo(
    () => debounce(commitDraft, NOTE_SAVE_DEBOUNCE_MS),
    [commitDraft],
  );

  const handleClose = () => {
    const wasNew = editingNote === null;
    const hasContent = Boolean(
      titleInputRef.current?.value.trim() ||
        contentTextareaRef.current?.value.trim(),
    );
    queueSave.flush();
    commitDraft();
    if (hasContent) analytics.track("note_saved", { is_new: wasNew });
    close();
  };

  return (
    <Modal
      opened={isOpen}
      onClose={handleClose}
      title={editingNote ? "Edytuj notatkę" : "Nowa notatka"}
      centered
      size="lg"
    >
      <Stack gap="sm">
        <TextInput
          key={`title:${noteFieldKey}`}
          ref={titleInputRef}
          label="Tytuł"
          defaultValue={editingNote?.title ?? ""}
          onChange={() => queueSave()}
          placeholder="Nazwa notatki"
        />
        <Textarea
          key={`content:${noteFieldKey}`}
          ref={contentTextareaRef}
          label="Treść"
          minRows={8}
          autosize
          defaultValue={editingNote?.content ?? ""}
          onChange={() => queueSave()}
          placeholder="Wpisz szczegóły notatki..."
        />
        <Group justify="flex-end">
          <Button variant="default" onClick={handleClose}>
            Zamknij
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
});
