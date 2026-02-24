import { UiTile } from "@/components/UiTile";
import { CLASS_NAME } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
import { getNoteExcerpt, sortNotesByCreatedDate } from "@/lib/notes";
import { useCharacterStore } from "@/store/characterStore";
import { useNoteEditorModalStore } from "@/store/noteEditorModalStore";
import {
  Avatar,
  Badge,
  Box,
  Button,
  Group,
  Menu,
  Slider,
  Stack,
  Text,
  UnstyledButton,
} from "@mantine/core";
import {
  ChevronDown,
  Flame,
  NotebookText,
  RotateCcw,
  Swords,
} from "lucide-react";
import { type ChangeEvent, useMemo, useRef } from "react";
import classes from "./AppSidebar.module.css";

interface AppSidebarProps {
  activeTab: string;
  onOpenBattle: () => void;
  onOpenReset: () => void;
  onImportError: (message: string | null) => void;
}

interface SidebarResourceSliderProps {
  label: string;
  value: number;
  max: number;
  color: string;
  onChange: (value: number) => void;
}

function SidebarResourceSlider({
  label,
  value,
  max,
  color,
  onChange,
}: SidebarResourceSliderProps) {
  const safeMax = Math.max(1, Math.floor(max));
  const safeValue = Math.min(Math.max(0, Math.floor(value)), safeMax);

  return (
    <Box>
      <Group justify="space-between" mb={6}>
        <Text size="xs" fw={700} tt="uppercase" c="dimmed">
          {label}
        </Text>
        <Badge variant="light" color={color} size="sm">
          {safeValue}/{safeMax}
        </Badge>
      </Group>
      <Slider
        size="sm"
        color={color}
        min={0}
        max={safeMax}
        value={safeValue}
        onChange={onChange}
        label={(nextValue) => `${nextValue}`}
      />
    </Box>
  );
}

export function AppSidebar({
  activeTab,
  onOpenBattle,
  onOpenReset,
  onImportError,
}: AppSidebarProps) {
  const character = useCharacterStore((state) => state.character);
  const updateResource = useCharacterStore((state) => state.updateResource);
  const updateOtherResource = useCharacterStore(
    (state) => state.updateOtherResource,
  );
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

  const health = character.resources.health;
  const energy = character.resources.energy;
  const energyName = character.resources.energyName;
  const stamina = character.resources.stamina;
  const other = character.resources.other;

  const isOtherResourceConfigured =
    other.name.trim().length > 0 && other.max > 0;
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

  const handleResourcesReset = () => {
    updateResource("health", { current: health.max });
    const useGniew = energyName.toLocaleLowerCase("pl-PL") === "gniew";
    updateResource("energy", { current: useGniew ? 0 : energy.max });
    updateResource("stamina", { current: stamina.max });
    updateOtherResource({ current: other.max });
  };

  const battleButtonClass = [
    classes.battleButton,
    activeTab === "battle" ? classes.battleButtonActive : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <aside className={classes.sidebarColumn}>
      <UiTile collapsible={false} className={classes.hideOnCompact}>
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
        </Group>
      </UiTile>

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
        <Stack gap="md">
          <Group justify="space-between" align="center">
            <Text fw={800} size="sm" tt="uppercase" c="dimmed">
              Zasoby
            </Text>
            <Button
              size="compact-xs"
              variant="subtle"
              leftSection={<RotateCcw size={12} />}
              onClick={handleResourcesReset}
            >
              Reset
            </Button>
          </Group>

          <SidebarResourceSlider
            label="Zdrowie"
            value={health.current}
            max={health.max}
            color="red"
            onChange={(value) => updateResource("health", { current: value })}
          />

          <SidebarResourceSlider
            label={energyName.trim() || "Energia"}
            value={energy.current}
            max={energy.max}
            color="blue"
            onChange={(value) => updateResource("energy", { current: value })}
          />

          <SidebarResourceSlider
            label="Kondycja"
            value={stamina.current}
            max={stamina.max}
            color="yellow"
            onChange={(value) => updateResource("stamina", { current: value })}
          />

          {isOtherResourceConfigured ? (
            <SidebarResourceSlider
              label={other.name}
              value={other.current}
              max={other.max}
              color="grape"
              onChange={(value) => updateOtherResource({ current: value })}
            />
          ) : null}
        </Stack>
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

          <Menu shadow="md" width={240}>
            <Menu.Target>
              <Button
                variant="default"
                rightSection={<ChevronDown size={16} />}
              >
                Postać
              </Button>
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
        </Stack>
      </UiTile>
    </aside>
  );
}
