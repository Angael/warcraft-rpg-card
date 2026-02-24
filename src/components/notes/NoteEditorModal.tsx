import { sortNotesByCreatedDate } from "@/lib/notes";
import { useCharacterStore } from "@/store/characterStore";
import { useNoteEditorModalStore } from "@/store/noteEditorModalStore";
import { createCharacterNote } from "@/types/character";
import {
  Button,
  Group,
  Modal,
  Stack,
  TextInput,
  Textarea,
} from "@mantine/core";
import { memo, useEffect, useMemo, useState } from "react";

export const NoteEditorModal = memo(function NoteEditorModal() {
  const notes = useCharacterStore((state) => state.character.notes);
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const isOpen = useNoteEditorModalStore((state) => state.isOpen);
  const editingNoteId = useNoteEditorModalStore((state) => state.editingNoteId);
  const close = useNoteEditorModalStore((state) => state.close);

  const editingNote = useMemo(
    () =>
      editingNoteId === null
        ? null
        : (notes.find((note) => note.id === editingNoteId) ?? null),
    [editingNoteId, notes],
  );

  const [titleDraft, setTitleDraft] = useState("");
  const [contentDraft, setContentDraft] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setTitleDraft(editingNote?.title ?? "");
    setContentDraft(editingNote?.content ?? "");
  }, [isOpen, editingNote]);

  const handleSave = () => {
    const normalizedTitle = titleDraft.trim();
    const normalizedContent = contentDraft.trim();

    if (!normalizedTitle && !normalizedContent) {
      close();
      return;
    }

    if (editingNoteId) {
      const next = notes.map((note) =>
        note.id === editingNoteId
          ? { ...note, title: normalizedTitle, content: normalizedContent }
          : note,
      );
      updateBasicInfo({ notes: sortNotesByCreatedDate(next) });
      close();
      return;
    }

    const note = createCharacterNote({
      title: normalizedTitle || "Nowa notatka",
      content: normalizedContent,
    });
    updateBasicInfo({ notes: sortNotesByCreatedDate([note, ...notes]) });
    close();
  };

  return (
    <Modal
      opened={isOpen}
      onClose={close}
      title={editingNote ? "Edytuj notatkę" : "Nowa notatka"}
      centered
      size="lg"
    >
      <Stack gap="sm">
        <TextInput
          label="Tytuł"
          value={titleDraft}
          onChange={(e) => setTitleDraft(e.currentTarget.value)}
          placeholder="Nazwa notatki"
        />
        <Textarea
          label="Treść"
          minRows={8}
          autosize
          value={contentDraft}
          onChange={(e) => setContentDraft(e.currentTarget.value)}
          placeholder="Wpisz szczegóły notatki..."
        />
        <Group justify="flex-end">
          <Button variant="default" onClick={close}>
            Anuluj
          </Button>
          <Button onClick={handleSave}>Zapisz</Button>
        </Group>
      </Stack>
    </Modal>
  );
});
