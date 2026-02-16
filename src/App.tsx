import "@mantine/core/styles.css";
import { CharacterCreationWizard } from "@/components/CharacterCreationWizard";
import { AbilitiesTab } from "@/components/tabs/AbilitiesTab";
import { CombatTab } from "@/components/tabs/CombatTab";
import { EquipmentTab } from "@/components/tabs/EquipmentTab";
import { InfoTab } from "@/components/tabs/InfoTab";
import { SkillsTab } from "@/components/tabs/SkillsTab";
import { APP_CHANGELOG, APP_VERSION, SAVE_VERSION } from "@/lib/appMetadata";
import { useCharacterStore } from "@/store/characterStore";
import {
  Button,
  Container,
  Divider,
  FileButton,
  Group,
  Loader,
  MantineProvider,
  Modal,
  Stack,
  Tabs,
  Text,
  Title,
} from "@mantine/core";
import { useEffect, useRef, useState } from "react";

const TAB_TO_PATH = {
  info: "/info",
  combat: "/stats",
  skills: "/skills",
  equipment: "/equipment",
  abilities: "/abilities",
} as const;

type TabKey = keyof typeof TAB_TO_PATH;

const PATH_TO_TAB: Record<string, TabKey> = {
  ...Object.entries(TAB_TO_PATH).reduce(
    (acc, [tab, path]) => {
      acc[path] = tab as TabKey;
      return acc;
    },
    {} as Record<string, TabKey>,
  ),
};

const getTabFromPath = (pathname: string): TabKey => {
  return PATH_TO_TAB[pathname] ?? "info";
};

function App() {
  const saveStatus = useCharacterStore((state) => state.saveStatus);
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const characterName = useCharacterStore((state) => state.character.name);
  const characterRace = useCharacterStore((state) => state.character.race);
  const characterClass = useCharacterStore((state) => state.character.class);
  const exportJSON = useCharacterStore((state) => state.exportJSON);
  const importJSON = useCharacterStore((state) => state.importJSON);
  const resetCharacter = useCharacterStore((state) => state.resetCharacter);
  const saveVersionStatus = useCharacterStore(
    (state) => state.saveVersionStatus,
  );

  const [activeTab, setActiveTab] = useState<TabKey>(() =>
    getTabFromPath(window.location.pathname),
  );
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [versionModalOpen, setVersionModalOpen] = useState(true);
  const [importError, setImportError] = useState<string | null>(null);
  const resetFileRef = useRef<() => void>(null);

  useEffect(() => {
    const onPopState = () => {
      setActiveTab(getTabFromPath(window.location.pathname));
    };

    if (!PATH_TO_TAB[window.location.pathname]) {
      window.history.replaceState(null, "", TAB_TO_PATH.info);
      setActiveTab("info");
    }

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const targetPath = TAB_TO_PATH[activeTab];
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, "", targetPath);
    }
  }, [activeTab]);

  const handleTabChange = (value: string | null) => {
    setActiveTab((value as TabKey) || "info");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
      <div className="min-h-screen bg-gray-50 p-0 pt-3 sm:p-6">
        <Container size="xl">
          <Group
            justify="space-between"
            align="center"
            className="mb-4 rounded-xl border border-gray-200 bg-white/90 p-2 shadow-sm backdrop-blur sm:p-3"
          >
            <Button
              component="a"
              href="/Warcraft-RPG-9.2.0.pdf"
              download="Warcraft-RPG-9.2.0.pdf"
              variant="light"
              className="w-full sm:w-auto"
            >
              Pobierz podręcznik RPG
            </Button>
            <Group gap="xs" wrap="wrap" className="w-full sm:w-auto">
              <Button onClick={handleExport} className="flex-1 sm:flex-none">
                Eksportuj
              </Button>
              <FileButton
                onChange={handleImport}
                accept="application/json"
                resetRef={resetFileRef}
              >
                {(props) => (
                  <Button
                    variant="outline"
                    {...props}
                    className="flex-1 sm:flex-none"
                  >
                    Importuj
                  </Button>
                )}
              </FileButton>
              <Button
                color="red"
                variant="outline"
                onClick={() => setResetModalOpen(true)}
                className="w-full sm:w-auto"
              >
                Resetuj postać
              </Button>
            </Group>
          </Group>
          {importError && (
            <Text c="red" size="sm" className="mb-4">
              {importError}
            </Text>
          )}

          {!isCreated ? (
            <Stack pt="md">
              <CharacterCreationWizard
                onComplete={() => {
                  setActiveTab("info");
                }}
              />
            </Stack>
          ) : (
            <>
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

              <div className="sticky top-0 z-30 mb-3 rounded-xl border border-gray-200 bg-white/95 px-1 py-1 shadow-sm backdrop-blur">
                <Tabs
                  variant="pills"
                  value={activeTab}
                  onChange={handleTabChange}
                >
                  <Tabs.List grow>
                    <Tabs.Tab value="info">Informacje</Tabs.Tab>
                    <Tabs.Tab value="combat">Statystyki</Tabs.Tab>
                    <Tabs.Tab value="skills">Umiejętności</Tabs.Tab>
                    <Tabs.Tab value="equipment">Ekwipunek</Tabs.Tab>
                    <Tabs.Tab value="abilities">Zdolności</Tabs.Tab>
                  </Tabs.List>
                </Tabs>
              </div>

              <Divider />

              <Stack pt="md">
                {activeTab === "info" && <InfoTab />}
                {activeTab === "combat" && <CombatTab />}
                {activeTab === "skills" && <SkillsTab />}
                {activeTab === "equipment" && <EquipmentTab />}
                {activeTab === "abilities" && <AbilitiesTab />}
              </Stack>
            </>
          )}

          <Modal
            opened={versionModalOpen}
            onClose={() => setVersionModalOpen(false)}
            title="Wersja aplikacji"
            centered
          >
            <Stack gap="xs">
              <Text size="sm">
                App: <strong>{APP_VERSION}</strong>
              </Text>
              <Text size="sm">
                Wersja zapisu: <strong>{SAVE_VERSION}</strong>
              </Text>
              <Text size="sm">
                Załadowany zapis:{" "}
                <strong>
                  {saveVersionStatus.loadedSaveVersion === null
                    ? "brak"
                    : saveVersionStatus.loadedSaveVersion}
                </strong>
                {saveVersionStatus.loadedAppVersion
                  ? ` (app: ${saveVersionStatus.loadedAppVersion})`
                  : ""}
              </Text>
              {saveVersionStatus.isMismatch ? (
                <Text size="sm" c="red" fw={600}>
                  Wykryto roznice wersji zapisu wzgledem aktualnej aplikacji.
                </Text>
              ) : null}
              {!saveVersionStatus.isCompatibleMajor ? (
                <Text size="sm" c="red" fw={600}>
                  Wersja glowna zapisu jest niekompatybilna z ta aplikacja.
                </Text>
              ) : null}
              <Divider />
              <Text size="sm" fw={700}>
                Szybki changelog
              </Text>
              {APP_CHANGELOG.map((entry) => (
                <Text key={entry} size="sm">
                  - {entry}
                </Text>
              ))}
              <Group justify="flex-end" mt="sm">
                <Button onClick={() => setVersionModalOpen(false)}>OK</Button>
              </Group>
            </Stack>
          </Modal>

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
        </Container>
      </div>
    </MantineProvider>
  );
}

export default App;
