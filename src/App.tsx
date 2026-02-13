import "@mantine/core/styles.css";
import { AbilitiesTab } from "@/components/tabs/AbilitiesTab";
import { CombatTab } from "@/components/tabs/CombatTab";
import { EquipmentTab } from "@/components/tabs/EquipmentTab";
import { InfoTab } from "@/components/tabs/InfoTab";
import { SkillsTab } from "@/components/tabs/SkillsTab";
import { StatsTab } from "@/components/tabs/StatsTab";
import { useCharacterStore } from "@/store/characterStore";
import {
  Button,
  Card,
  Container,
  FileButton,
  Group,
  Loader,
  MantineProvider,
  Modal,
  Tabs,
  Text,
  Title
} from "@mantine/core";
import { useRef, useState } from "react";

function App() {
  const saveStatus = useCharacterStore((state) => state.saveStatus);
  const characterName = useCharacterStore((state) => state.character.name);
  const characterRace = useCharacterStore((state) => state.character.race);
  const characterClass = useCharacterStore((state) => state.character.class);
  const exportJSON = useCharacterStore((state) => state.exportJSON);
  const importJSON = useCharacterStore((state) => state.importJSON);
  const resetCharacter = useCharacterStore((state) => state.resetCharacter);

  const [activeTab, setActiveTab] = useState("info");
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const resetFileRef = useRef<() => void>(null);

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
    setImportError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const json = e.target?.result as string;
      const result = importJSON(json);
      if (!result.success) {
        setImportError(result.error || "Nieprawidłowy plik postaci");
      }
      resetFileRef.current?.();
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    resetCharacter();
    setResetModalOpen(false);
  };

  const hasCustomName =
    characterName.trim() !== "" && characterName !== "Nowy Bohater";
  const hasRaceClass =
    characterRace.trim() !== "" && characterClass.trim() !== "";
  const headerTitle = hasCustomName ? characterName : "Karta postaci WoW RPG";
  const headerSubtitle = hasRaceClass
    ? `${characterRace} - ${characterClass}`
    : "Zarządzaj statystykami, ekwipunkiem i rozwojem swojej postaci";

  return (
    <MantineProvider>
      <div className="min-h-screen bg-gray-50 p-6">
        <Container size="xl">
          <Group justify="flex-end" className="mb-4">
            <Button onClick={handleExport}>Eksportuj JSON</Button>
            <FileButton
              onChange={handleImport}
              accept="application/json"
              resetRef={resetFileRef}
            >
              {(props) => (
                <Button variant="outline" {...props}>
                  Importuj JSON
                </Button>
              )}
            </FileButton>
            <Button
              color="red"
              variant="outline"
              onClick={() => setResetModalOpen(true)}
            >
              Resetuj postać
            </Button>
          </Group>
          {importError && (
            <Text c="red" size="sm" className="mb-4">
              {importError}
            </Text>
          )}

          <div className="mb-8">
            <Group justify="space-between" align="flex-end">
              <div>
                <Title order={1} className="mb-2">
                  {headerTitle}
                </Title>
                <Text c="dimmed">{headerSubtitle}</Text>
              </div>
              <Group gap="xs">
                {saveStatus === "saving" && (
                  <Group gap={6}>
                    <Loader size="xs" />
                    <Text size="sm" c="dimmed">
                      Zapisywanie...
                    </Text>
                  </Group>
                )}
                {saveStatus === "saved" && (
                  <Text size="sm" c="green">
                    Zapisano
                  </Text>
                )}
              </Group>
            </Group>
          </div>

          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Tabs
              value={activeTab}
              onChange={(value) => setActiveTab(value || "info")}
            >
              <Tabs.List grow>
                <Tabs.Tab value="info">Informacje</Tabs.Tab>
                <Tabs.Tab value="stats">Statystyki</Tabs.Tab>
                <Tabs.Tab value="combat">Walka</Tabs.Tab>
                <Tabs.Tab value="skills">Umiejętności</Tabs.Tab>
                <Tabs.Tab value="equipment">Ekwipunek</Tabs.Tab>
                <Tabs.Tab value="abilities">Zdolności</Tabs.Tab>
              </Tabs.List>
            </Tabs>

            {activeTab === "info" && <InfoTab />}
            {activeTab === "stats" && <StatsTab />}
            {activeTab === "combat" && <CombatTab />}
            {activeTab === "skills" && <SkillsTab />}
            {activeTab === "equipment" && <EquipmentTab />}
            {activeTab === "abilities" && <AbilitiesTab />}

            <Modal
              opened={resetModalOpen}
              onClose={() => setResetModalOpen(false)}
              title="Resetuj postać"
              centered
            >
              <Text className="mb-4">
                Czy na pewno chcesz zresetować postać? Wszystkie dane zostaną
                utracone.
              </Text>
              <Group justify="flex-end">
                <Button
                  variant="default"
                  onClick={() => setResetModalOpen(false)}
                >
                  Anuluj
                </Button>
                <Button color="red" onClick={handleReset}>
                  Resetuj
                </Button>
              </Group>
            </Modal>
          </Card>
        </Container>
      </div>
    </MantineProvider>
  );
}

export default App;
