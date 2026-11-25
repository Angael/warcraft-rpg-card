import { CharacterSelectTile } from "@/components/CharacterSelectTile";
import { UiTile } from "@/components/UiTile";
import { SidebarResourcesPanel } from "@/components/sidebar/SidebarResourcesPanel";
import { BetterTooltip } from "@/components/ui/BetterTooltip";
import { isFirebaseConfigured } from "@/lib/firebase";
import {
  NOTES_PANEL_ANCHOR_ID,
  getNoteExcerpt,
  sortNotesByCreatedDate,
} from "@/lib/notes";
import { useCharacterStore } from "@/store/characterStore";
import { useNoteEditorModalStore } from "@/store/noteEditorModalStore";
import { useAuthStore } from "@/store/useAuthStore";
import { createCharacterNote } from "@/types/character";
import {
  ActionIcon,
  Avatar,
  Button,
  Collapse,
  Group,
  Stack,
  Text,
  UnstyledButton,
} from "@mantine/core";
import {
  Flame,
  LogIn,
  LogOut,
  NotebookText,
  Pencil,
  Swords,
} from "lucide-react";
import { useMemo, useState } from "react";
import classes from "./AppSidebar.module.css";

interface AppSidebarProps {
  activeTab: string;
  onOpenBattle: () => void;
  onOpenNotes: () => void;
  onOpenReset: (skipConfirm?: boolean) => void;
  onImportError: (message: string | null) => void;
  showAllOnCompact?: boolean;
}

export function AppSidebar({
  activeTab,
  onOpenBattle,
  onOpenNotes,
  onOpenReset,
  onImportError,
  showAllOnCompact = false,
}: AppSidebarProps) {
  const character = useCharacterStore((state) => state.character);
  const openNoteEditor = useNoteEditorModalStore((state) => state.open);
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const user = useAuthStore((state) => state.user);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const signOut = useAuthStore((state) => state.signOut);

  const [tileExpanded, setTileExpanded] = useState(false);

  const latestNotes = useMemo(
    () => sortNotesByCreatedDate(character.notes).slice(0, 3),
    [character.notes],
  );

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

  const battleButtonClass = [
    classes.battleButton,
    activeTab === "battle" ? classes.battleButtonActive : "",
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
          {/* Always-visible user strip */}
          {isFirebaseConfigured && (
            <div className={classes.userStrip}>
              {user ? (
                <Group
                  gap={8}
                  wrap="nowrap"
                  align="center"
                  className={classes.userStripInner}
                >
                  <div className={classes.userAvatarWrap}>
                    <Avatar
                      src={user.photoURL ?? undefined}
                      size={28}
                      radius="xl"
                      color="orange"
                      className={classes.userAvatar}
                    >
                      {(user.displayName?.charAt(0) ?? "?").toUpperCase()}
                    </Avatar>
                  </div>
                  <Stack gap={0} style={{ flex: 1, minWidth: 0 }}>
                    <Text
                      size="xs"
                      fw={700}
                      truncate
                      className={classes.userName}
                    >
                      {user.displayName ?? "Użytkownik"}
                    </Text>
                    {user.email && (
                      <Text
                        size="xs"
                        c="dimmed"
                        truncate
                        className={classes.userEmail}
                      >
                        {user.email}
                      </Text>
                    )}
                  </Stack>
                  <BetterTooltip label="Wyloguj się" position="top-end">
                    <ActionIcon
                      variant="subtle"
                      color="red"
                      size="sm"
                      onClick={signOut}
                      aria-label="Wyloguj się"
                      className={classes.signOutBtn}
                    >
                      <LogOut size={13} />
                    </ActionIcon>
                  </BetterTooltip>
                </Group>
              ) : (
                <button
                  type="button"
                  className={classes.signInBtn}
                  onClick={signInWithGoogle}
                >
                  <LogIn size={13} />
                  <span>Zaloguj przez Google</span>
                </button>
              )}
            </div>
          )}

          <CharacterSelectTile
            onOpenReset={onOpenReset}
            onImportError={onImportError}
            onExpandedChange={setTileExpanded}
          />

          <Collapse in={!tileExpanded}>
            <Stack gap={12} mt={0}>
              <div className={classes.hideOnCompact}>
                <Button
                  className={battleButtonClass}
                  variant="default"
                  onClick={onOpenBattle}
                  leftSection={
                    activeTab === "battle" ? (
                      <Flame size={16} />
                    ) : (
                      <Swords size={16} />
                    )
                  }
                  fullWidth
                >
                  {activeTab === "battle"
                    ? "Tryb Walki Aktywny"
                    : "Przejdź do Trybu Walki"}
                </Button>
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
                    Ostatnie Notatki
                  </a>
                }
                titleIcon={<NotebookText size={16} />}
                titleProps={{ order: 4 }}
                rightSection={
                  <BetterTooltip label="Notatka na dziś">
                    <ActionIcon
                      size="sm"
                      variant="subtle"
                      color="orange"
                      aria-label="Utwórz lub otwórz dzisiejszą notatkę"
                      onClick={handleOpenTodayNote}
                    >
                      <Pencil size={14} />
                    </ActionIcon>
                  </BetterTooltip>
                }
              >
                {latestNotes.length === 0 ? (
                  <Text c="dimmed" size="sm">
                    Brak notatek.
                  </Text>
                ) : (
                  <Stack gap={8}>
                    {latestNotes.map((note) => (
                      <UnstyledButton
                        key={note.id}
                        className={classes.noteChip}
                        type="button"
                        onClick={() => openNoteEditor(note.id)}
                      >
                        <Stack gap={2} style={{ minWidth: 0 }}>
                          <Text fw={700} size="sm" lineClamp={1}>
                            {note.title || "Bez tytułu"}
                          </Text>
                          <Text c="dimmed" size="xs" lineClamp={2}>
                            {getNoteExcerpt(note.content, 78) ||
                              "Brak treści notatki."}
                          </Text>
                        </Stack>
                      </UnstyledButton>
                    ))}
                  </Stack>
                )}
              </UiTile>

              <UiTile collapsible={false} className={classes.sidebarActions}>
                <Stack gap="xs">
                  <Button
                    component="a"
                    href="/Warcraft-RPG-10.1.0.pdf"
                    download="Warcraft-RPG-10.1.0.pdf"
                    variant="light"
                  >
                    Podręcznik PDF
                  </Button>
                </Stack>
              </UiTile>
            </Stack>
          </Collapse>
        </div>
      </div>
    </aside>
  );
}
