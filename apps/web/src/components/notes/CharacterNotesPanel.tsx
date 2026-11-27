import { UiTile } from "@/components/UiTile";
import { Stack, Text } from "@/components/ui/primitives";
import {
  NOTES_PANEL_ANCHOR_ID,
  filterNotes,
  formatNoteCreatedAt,
  getNoteExcerpt,
  sortNotesByCreatedDate,
} from "@/lib/notes";
import { useCharacterStore } from "@/store/characterStore";
import { useNoteEditorModalStore } from "@/store/noteEditorModalStore";
import {
  ActionIcon,
  Badge,
  Button,
  Card,
  SimpleGrid,
  TextInput,
} from "@mantine/core";
import { Plus, ScrollText, Search, Trash2 } from "lucide-react";
import { useMemo, useState, useTransition } from "react";
import classes from "./CharacterNotesPanel.module.css";

export function CharacterNotesPanel() {
  const notes = useCharacterStore((state) => state.character.notes);
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const openNoteEditor = useNoteEditorModalStore((state) => state.open);

  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [, startTransition] = useTransition();

  const sortedNotes = useMemo(() => sortNotesByCreatedDate(notes), [notes]);

  const filteredNotes = useMemo(
    () => filterNotes(sortedNotes, searchQuery),
    [searchQuery, sortedNotes],
  );

  const removeNote = (id: string) => {
    updateBasicInfo({ notes: notes.filter((note) => note.id !== id) });
  };

  return (
    <div id={NOTES_PANEL_ANCHOR_ID} className={classes.anchor}>
      <UiTile
        title="Notatki"
        titleIcon={<ScrollText size={18} />}
        defaultExpanded
        rightSection={
          <Button
            size="compact-xs"
            variant="subtle"
            leftSection={<Plus size={13} />}
            onClick={() => openNoteEditor()}
          >
            Dodaj notatkę
          </Button>
        }
      >
        <Stack gap="md">
          <TextInput
            value={searchInput}
            onChange={(e) => {
              const value = e.currentTarget.value;
              setSearchInput(value);
              startTransition(() => {
                setSearchQuery(value);
              });
            }}
            leftSection={<Search size={16} />}
            placeholder="Szukaj po tytule lub treści notatki..."
            label="Szukaj notatek"
          />

          <Badge variant="light">
            {filteredNotes.length} / {notes.length} notatek
          </Badge>

          {filteredNotes.length === 0 ? (
            <Text size="sm" c="dimmed">
              Brak notatek pasujących do wyszukiwania.
            </Text>
          ) : (
            <SimpleGrid
              cols={{ base: 1, sm: 2, xl: 3 }}
              spacing="md"
              className={classes.notesGrid}
            >
              {filteredNotes.map((note) => (
                <Card
                  key={note.id}
                  withBorder
                  className={classes.noteCard}
                  onClick={() => openNoteEditor(note.id)}
                >
                  <ActionIcon
                    variant="subtle"
                    color="red"
                    aria-label="Usuń notatkę"
                    className={classes.deleteButton}
                    onClick={(event) => {
                      event.stopPropagation();
                      removeNote(note.id);
                    }}
                  >
                    <Trash2 size={15} />
                  </ActionIcon>
                  <Stack gap="sm" className={classes.noteSurface}>
                    <Text className={classes.noteTitle} lineClamp={2}>
                      {note.title || "Bez tytułu"}
                    </Text>
                    <Text size="sm" c="dimmed" className={classes.noteContent}>
                      {getNoteExcerpt(note.content, 230) ||
                        "Brak treści notatki."}
                    </Text>
                    <Text
                      size="xs"
                      c="dimmed"
                      fw={600}
                      className={classes.noteDate}
                    >
                      {formatNoteCreatedAt(note.createdAt)}
                    </Text>
                  </Stack>
                </Card>
              ))}
            </SimpleGrid>
          )}
        </Stack>
      </UiTile>
    </div>
  );
}
