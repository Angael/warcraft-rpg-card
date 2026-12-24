/** Sheet sidebar for battle controls, personal statuses, resources and note search. */
import { OwnStatuses } from "@/campaign/components/OwnTurn";
import { NotePreview } from "@/components/notes/NotePreview";
import { SidebarResourcesPanel } from "@/components/sidebar/SidebarResourcesPanel";
import {
  NOTES_PANEL_ANCHOR_ID,
  filterNotes,
  sortNotesByCreatedDate,
} from "@/lib/notes";
import { useCharacterStore } from "@/store/characterStore";
import { useNoteEditorModalStore } from "@/store/noteEditorModalStore";
import { createCharacterNote } from "@/types/character";
/**
 * Why: the sheet's left column (drawer on phones): battle mode toggle, resources, latest notes. The handbook PDF
 * lives on `/` and in the wiki, not here.
 * Character identity, switching and account actions live in the top bar chip and on `/`.
 * Use in: SheetView.
 */
import {
  Button,
  IconButton,
  PlainButton,
  Stack,
  Text,
  TextInput,
  UiTile,
} from "@/ui";
import { Flame, NotebookText, Pencil, Search, Swords } from "lucide-react";
import { useMemo, useState } from "react";
import classes from "./AppSidebar.module.css";

interface AppSidebarProps {
  activeTab: string;
  onOpenBattle: () => void;
  onOpenNotes: () => void;
  showAllOnCompact?: boolean;
}

export function AppSidebar({
  activeTab,
  onOpenBattle,
  onOpenNotes,
  showAllOnCompact = false,
}: AppSidebarProps) {
  const character = useCharacterStore((state) => state.character);
  const openNoteEditor = useNoteEditorModalStore((state) => state.open);
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);

  const [searchQuery, setSearchQuery] = useState("");
  const sortedNotes = useMemo(
    () => sortNotesByCreatedDate(character.notes),
    [character.notes],
  );

  const visibleNotes = searchQuery.trim()
    ? filterNotes(sortedNotes, searchQuery)
    : sortedNotes.slice(0, 3);
  const handleOpenTodayNote = () => {
    const now = new Date();
    const existing = character.notes.find((note) => {
      const created = new Date(note.createdAt);
      return (
        created.getFullYear() === now.getFullYear() &&
        created.getMonth() === now.getMonth() &&
        created.getDate() === now.getDate()
      );
    });

    if (existing) {
      openNoteEditor(existing.id);
      return;
    }

    const note = createCharacterNote({
      title: `Notatka ${now.toLocaleDateString("pl-PL")}`,
      content: "",
    });
    updateBasicInfo({
      notes: sortNotesByCreatedDate([note, ...character.notes]),
    });
    openNoteEditor(note.id);
  };

  const inBattle = activeTab === "battle";
  const battleButtonClass = [
    classes.battleButton,
    inBattle ? classes.battleButtonActive : "",
  ]
    .filter(Boolean)
    .join(" ");
  const sidebarColumnClass = [
    classes.sidebarColumn,
    showAllOnCompact ? classes.showAllOnCompact : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <aside className={sidebarColumnClass}>
      <div className={classes.scrollArea}>
        <div className={classes.scrollContent}>
          <Stack gap={12}>
            <div className={classes.hideOnCompact}>
              <Button
                className={battleButtonClass}
                variant="default"
                onClick={onOpenBattle}
                leftSection={
                  inBattle ? <Flame size={16} /> : <Swords size={16} />
                }
                fullWidth
              >
                {inBattle ? "Tryb Walki Aktywny" : "Przejdź do Trybu Walki"}
              </Button>
              {/* Battle mode spells them out itself. */}
              {inBattle ? null : <OwnStatuses />}
            </div>

            <UiTile collapsible={false} className={classes.hideOnCompact}>
              <SidebarResourcesPanel />
            </UiTile>

            <UiTile
              collapsible={false}
              className={classes.hideOnCompact}
              title={
                <a
                  href={`/info#${NOTES_PANEL_ANCHOR_ID}`}
                  className={classes.notesTitleLink}
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenNotes();
                  }}
                >
                  Notatki
                </a>
              }
              titleIcon={<NotebookText size={16} />}
              titleProps={{ order: 4 }}
              rightSection={
                <IconButton
                  size="sm"
                  variant="subtle"
                  tone="accent"
                  aria-label="Utwórz lub otwórz dzisiejszą notatkę"
                  onClick={handleOpenTodayNote}
                  tooltip="Notatka na dziś"
                >
                  <Pencil size={14} />
                </IconButton>
              }
            >
              <Stack gap={8}>
                <TextInput
                  type="search"
                  aria-label="Szukaj we wszystkich notatkach"
                  placeholder="Szukaj w notatkach…"
                  leftSection={<Search size={15} />}
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.currentTarget.value)
                  }
                />
                {visibleNotes.length === 0 ? (
                  <Text color="muted" size="sm">
                    {searchQuery.trim()
                      ? "Nie znaleziono notatek."
                      : "Brak notatek."}
                  </Text>
                ) : (
                  <Stack gap={8}>
                    {visibleNotes.map((note) => (
                      <PlainButton
                        key={note.id}
                        className={classes.noteChip}
                        type="button"
                        onClick={() => openNoteEditor(note.id)}
                      >
                        <Stack gap={2} style={{ minWidth: 0 }}>
                          <Text weight="bold" size="sm" lineClamp={1}>
                            {note.title || "Bez tytułu"}
                          </Text>
                          <Text color="muted" size="xs" lineClamp={2}>
                            <NotePreview
                              content={note.content}
                              query={searchQuery}
                              limit={78}
                            />
                          </Text>
                        </Stack>
                      </PlainButton>
                    ))}
                  </Stack>
                )}
              </Stack>
            </UiTile>
          </Stack>
        </div>
      </div>
    </aside>
  );
}
