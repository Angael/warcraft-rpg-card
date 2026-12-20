/** Search character notes from the full notes panel. */
import { NotePreview } from "@/components/notes/NotePreview";
import {
  NOTES_PANEL_ANCHOR_ID,
  filterNotes,
  formatNoteCreatedAt,
  sortNotesByCreatedDate,
} from "@/lib/notes";
import { useCharacterStore } from "@/store/characterStore";
import { useNoteEditorModalStore } from "@/store/noteEditorModalStore";
import {
  Badge,
  Button,
  Card,
  IconButton,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  UiTile,
} from "@/ui";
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
            aria-label="Szukaj notatek"
            type="search"
          />

          {searchQuery.trim() ? (
            <Badge variant="light">
              {filteredNotes.length} / {notes.length} notatek
            </Badge>
          ) : null}

          {filteredNotes.length === 0 ? (
            <Text size="sm" color="muted">
              Brak notatek pasujących do wyszukiwania.
            </Text>
          ) : (
            <SimpleGrid
              minColWidth={280}
              keepEmptyColumns
              spacing="md"
              className={classes.notesGrid}
            >
              {filteredNotes.map((note) => (
                <Card
                  surface="inset"
                  key={note.id}
                  className={classes.noteCard}
                  onClick={() => openNoteEditor(note.id)}
                >
                  <IconButton
                    variant="subtle"
                    tone="danger"
                    tooltip="Usuń notatkę"
                    className={classes.deleteButton}
                    onClick={(event) => {
                      event.stopPropagation();
                      removeNote(note.id);
                    }}
                  >
                    <Trash2 size={15} />
                  </IconButton>
                  <Stack gap="sm" className={classes.noteSurface}>
                    <Text className={classes.noteTitle} lineClamp={2}>
                      {note.title || "Bez tytułu"}
                    </Text>
                    <Text
                      size="sm"
                      color="muted"
                      lineClamp={5}
                      className={classes.noteContent}
                    >
                      <NotePreview
                        content={note.content}
                        query={searchQuery}
                        limit={230}
                      />
                    </Text>
                    <Text
                      size="xs"
                      color="muted"
                      weight="semibold"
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
