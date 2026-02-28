import { UiTile } from "@/components/UiTile";
import { SidebarResourcesPanel } from "@/components/sidebar/SidebarResourcesPanel";
import { CLASS_NAME } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
import { getNoteExcerpt, sortNotesByCreatedDate } from "@/lib/notes";
import { useCharacterStore } from "@/store/characterStore";
import { useNoteEditorModalStore } from "@/store/noteEditorModalStore";
import {
  Avatar,
  Badge,
  Button,
  Group,
  Menu,
  Stack,
  Text,
  ThemeIcon,
  UnstyledButton,
} from "@mantine/core";
import {
  ChevronDown,
  Flame,
  MoreHorizontal,
  NotebookText,
  Swords,
} from "lucide-react";
import { type ChangeEvent, useMemo, useRef } from "react";
import classes from "./AppSidebar.module.css";

interface AppSidebarProps {
  activeTab: string;
  onOpenBattle: () => void;
  onOpenReset: () => void;
  onImportError: (message: string | null) => void;
  showAllOnCompact?: boolean;
}

export function AppSidebar({
  activeTab,
  onOpenBattle,
  onOpenReset,
  onImportError,
  showAllOnCompact = false,
}: AppSidebarProps) {
  const character = useCharacterStore((state) => state.character);
  const openNoteEditor = useNoteEditorModalStore((state) => state.open);
  const exportJSON = useCharacterStore((state) => state.exportJSON);
  const importJSON = useCharacterStore((state) => state.importJSON);

  const importInputRef = useRef<HTMLInputElement>(null);

  const characterName = character.name;
  const characterRace =
    RACE_NAME[character.raceId as keyof typeof RACE_NAME] ?? "";
  const characterClass =
    CLASS_NAME[character.classId as keyof typeof CLASS_NAME] ?? "";

  const hasCustomName =
    characterName.trim() !== "" && characterName !== "Nowy Bohater";
  const hasRaceClass =
    characterRace.trim() !== "" && characterClass.trim() !== "";
  const headerTitle = hasCustomName ? characterName : "Karta postaci WoW RPG";
  const headerSubtitle = hasRaceClass
    ? `${characterRace} - ${characterClass}`
    : "Zarządzaj statystykami, ekwipunkiem i rozwojem swojej postaci";

  const latestNotes = useMemo(
    () => sortNotesByCreatedDate(character.notes).slice(0, 3),
    [character.notes],
  );

  const handleExport = () => {
    const json = exportJSON();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${characterName || "character"}-character.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (file: File | null) => {
    if (!file) return;
    onImportError(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      const json = event.target?.result as string;
      const result = importJSON(json);
      if (!result.success) {
        onImportError(result.error || "Nieprawidłowy plik postaci");
      }
      if (importInputRef.current) {
        importInputRef.current.value = "";
      }
    };
    reader.onerror = () => {
      onImportError("Nie udało się odczytać pliku postaci");
      if (importInputRef.current) {
        importInputRef.current.value = "";
      }
    };
    reader.readAsText(file);
  };

  const handleImportInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0] ?? null;
    handleImport(file);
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
      <Menu shadow="md" width={240} position="bottom">
        <Menu.Target>
          <UnstyledButton type="button">
            <UiTile collapsible={false} className={classes.avatarTile}>
              <Stack gap="sm">
                <Group wrap="nowrap" align="center" gap="md">
                  <Avatar
                    src={character.characterImageUrl || undefined}
                    alt={characterName || "Postać"}
                    radius="lg"
                    size={64}
                    color="dark"
                  >
                    {(characterName.trim().charAt(0) || "?").toUpperCase()}
                  </Avatar>
                  <div style={{ minWidth: 0 }}>
                    <Text fw={800} size="lg" truncate>
                      {headerTitle}
                    </Text>
                    <Text size="sm" c="dimmed" truncate>
                      {headerSubtitle}
                    </Text>
                  </div>
                  <ChevronDown
                    size={16}
                    className={classes.avatarHintChevron}
                  />
                </Group>
              </Stack>
            </UiTile>
          </UnstyledButton>
        </Menu.Target>

        <Menu.Dropdown>
          <Menu.Item onClick={handleExport}>Eksport JSON</Menu.Item>
          <Menu.Item onClick={() => importInputRef.current?.click()}>
            Import JSON
          </Menu.Item>
          <Menu.Divider />
          <Menu.Item color="red" onClick={onOpenReset}>
            Stwórz nową postać
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>

      <div className={classes.hideOnCompact}>
        <Button
          className={battleButtonClass}
          variant="default"
          onClick={onOpenBattle}
          leftSection={
            activeTab === "battle" ? <Flame size={16} /> : <Swords size={16} />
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
        title="Ostatnie Notatki"
        titleIcon={<NotebookText size={16} />}
        titleProps={{ order: 4 }}
        rightSection={
          <Badge variant="light" color="orange" size="sm">
            {character.notes.length}
          </Badge>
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
                    {getNoteExcerpt(note.content, 78) || "Brak treści notatki."}
                  </Text>
                </Stack>
              </UnstyledButton>
            ))}
          </Stack>
        )}
      </UiTile>

      <UiTile collapsible={false} className={classes.sidebarActions}>
        <Stack gap="xs">
          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            className={classes.hiddenFileInput}
            onChange={handleImportInputChange}
          />

          <Button
            component="a"
            href="/Warcraft-RPG-9.2.0.pdf"
            download="Warcraft-RPG-9.2.0.pdf"
            variant="light"
          >
            Podręcznik PDF
          </Button>
        </Stack>
      </UiTile>
    </aside>
  );
}
