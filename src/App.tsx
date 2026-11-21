import { analytics } from "@/analytics";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import { AppSidebar } from "@/components/AppSidebar";
import { CharacterCreationWizard } from "@/components/CharacterCreationWizard";
import { FloatingHelpers } from "@/components/FloatingHelpers";
import { NoteEditorModal } from "@/components/notes/NoteEditorModal";
import { AbilitiesTab } from "@/components/tabs/AbilitiesTab";
import { AlchemyTab } from "@/components/tabs/AlchemyTab";
import { BattleTab } from "@/components/tabs/BattleTab";
import { ClassTab } from "@/components/tabs/ClassTab";
import { EquipmentTab } from "@/components/tabs/EquipmentTab";
import { InfoTab } from "@/components/tabs/InfoTab";
import { StatsTab } from "@/components/tabs/StatsTab";
import { hasAlchemySchoolAccess } from "@/lib/alchemy/access";
import { NOTES_PANEL_ANCHOR_ID } from "@/lib/notes";
import { useCharacterStore } from "@/store/characterStore";
import {
  Burger,
  Button,
  Divider,
  Drawer,
  Group,
  MantineProvider,
  Modal,
  Stack,
  Tabs,
  Text,
  createTheme,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { Notifications } from "@mantine/notifications";
import { useEffect, useState } from "react";
import classes from "./App.module.css";

const TAB_TO_PATH = {
  info: "/info",
  battle: "/battle",
  combat: "/stats",
  class: "/class",
  equipment: "/equipment",
  abilities: "/abilities",
  alchemy: "/alchemy",
} as const;
const WIZARD_PATH = "/create";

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
  if (pathname === "/skills") {
    return "info";
  }
  return PATH_TO_TAB[pathname] ?? "info";
};

const theme = createTheme({
  fontFamily:
    '"Space Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontFamilyMonospace:
    '"Space Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  primaryColor: "orange",
  primaryShade: 6,
  defaultRadius: "md",
  cursorType: "pointer",
  fontSmoothing: true,
  focusRing: "auto",
  autoContrast: false,
  headings: {
    fontFamily:
      '"Space Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontWeight: "700",
    textWrap: "balance",
    sizes: {
      h1: { fontSize: "2rem", lineHeight: "1.2" },
      h2: { fontSize: "1.6rem", lineHeight: "1.25" },
      h3: { fontSize: "1.2rem", lineHeight: "1.3" },
      h4: { fontSize: "1.05rem", lineHeight: "1.35" },
      h5: { fontSize: "0.95rem", lineHeight: "1.4" },
      h6: { fontSize: "0.85rem", lineHeight: "1.45" },
    },
  },
  components: {
    Button: {
      defaultProps: {
        radius: "md",
      },
    },
    Paper: {
      defaultProps: {
        radius: "md",
      },
    },
  },
});

function App() {
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const hasAlchemyAccess = useCharacterStore((state) =>
    hasAlchemySchoolAccess(state.character),
  );
  const resetCharacter = useCharacterStore((state) => state.resetCharacter);

  const [activeTab, setActiveTab] = useState<TabKey>(() =>
    getTabFromPath(window.location.pathname),
  );
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 992px)");

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname);
      setActiveTab(getTabFromPath(window.location.pathname));
    };

    if (
      !PATH_TO_TAB[window.location.pathname] &&
      window.location.pathname !== WIZARD_PATH
    ) {
      window.history.replaceState(null, "", TAB_TO_PATH.info);
      setCurrentPath(TAB_TO_PATH.info);
      setActiveTab("info");
    }

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!isCreated) return;
    if (window.location.pathname === WIZARD_PATH) return;
    const targetPath = TAB_TO_PATH[activeTab];
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, "", targetPath);
      setCurrentPath(targetPath);
    }
  }, [activeTab, isCreated]);

  useEffect(() => {
    if (!isCreated) {
      if (window.location.pathname !== WIZARD_PATH) {
        window.history.replaceState(null, "", WIZARD_PATH);
        setCurrentPath(WIZARD_PATH);
      }
      return;
    }
  }, [isCreated]);

  useEffect(() => {
    if (activeTab === "alchemy" && !hasAlchemyAccess) {
      setActiveTab("abilities");
    }
  }, [activeTab, hasAlchemyAccess]);

  useEffect(() => {
    if (!isMobile) {
      setMobileSidebarOpen(false);
    }
  }, [isMobile]);

  const handleTabChange = (value: string | null) => {
    setActiveTab((value as TabKey) || "info");
    setCurrentPath(TAB_TO_PATH[(value as TabKey) || "info"]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    resetCharacter();
    analytics.track("character_reset");
    setResetModalOpen(false);
  };
  const handleOpenReset = (skipConfirm = false) => {
    if (skipConfirm) {
      resetCharacter();
      analytics.track("character_reset");
      return;
    }
    setResetModalOpen(true);
  };

  const handleOpenNotes = () => {
    setActiveTab("info");
    setMobileSidebarOpen(false);
    // Wait for the info tab to mount before scrolling to its notes panel.
    window.setTimeout(() => {
      document
        .getElementById(NOTES_PANEL_ANCHOR_ID)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  };

  const tabsValue: Exclude<TabKey, "battle"> | null =
    activeTab === "battle" ? null : activeTab;
  const isWizardRoute = currentPath === WIZARD_PATH;
  const handleWizardComplete = () => {
    setActiveTab("info");
    window.history.pushState(null, "", TAB_TO_PATH.info);
    setCurrentPath(TAB_TO_PATH.info);
  };

  return (
    <MantineProvider theme={theme}>
      <Notifications position="top-right" zIndex={1000} />
      <div className={classes.pageBg} data-has-helpers={isCreated}>
        <div className={classes.rootShell}>
          {!isCreated || isWizardRoute ? (
            <CharacterCreationWizard
              importError={importError}
              onImportError={setImportError}
              onComplete={handleWizardComplete}
            />
          ) : (
            <div className={classes.shellGrid}>
              {!isMobile && (
                <AppSidebar
                  activeTab={activeTab}
                  onOpenBattle={() => setActiveTab("battle")}
                  onOpenNotes={handleOpenNotes}
                  onOpenReset={handleOpenReset}
                  onImportError={setImportError}
                />
              )}

              <main className={classes.mainColumn}>
                {importError && (
                  <Text c="red" size="sm" mt="xs">
                    {importError}
                  </Text>
                )}

                <div className={classes.tabsShell}>
                  <div className={classes.tabsHeader}>
                    {isMobile && (
                      <Burger
                        opened={mobileSidebarOpen}
                        onClick={() =>
                          setMobileSidebarOpen((opened) => !opened)
                        }
                        aria-label="Otwórz panel boczny"
                        className={classes.mobileSidebarBurger}
                      />
                    )}
                    <Tabs
                      variant="pills"
                      value={tabsValue}
                      onChange={handleTabChange}
                      className={classes.tabsNav}
                      classNames={{
                        list: classes.tabsList,
                        tab: classes.tabsTab,
                      }}
                    >
                      <Tabs.List grow={!isMobile}>
                        <Tabs.Tab value="info">Informacje</Tabs.Tab>
                        <Tabs.Tab value="combat">Statystyki</Tabs.Tab>
                        <Tabs.Tab value="class">Klasa</Tabs.Tab>
                        <Tabs.Tab value="equipment">Ekwipunek</Tabs.Tab>
                        <Tabs.Tab value="abilities">Zdolności</Tabs.Tab>
                        {hasAlchemyAccess ? (
                          <Tabs.Tab value="alchemy">Alchemia</Tabs.Tab>
                        ) : null}
                      </Tabs.List>
                    </Tabs>
                  </div>
                </div>

                <Divider my="sm" />

                <Stack>
                  {activeTab === "info" && <InfoTab />}
                  {activeTab === "battle" && <BattleTab />}
                  {activeTab === "combat" && <StatsTab />}
                  {activeTab === "class" && <ClassTab />}
                  {activeTab === "equipment" && <EquipmentTab />}
                  {activeTab === "abilities" && <AbilitiesTab />}
                  {activeTab === "alchemy" && hasAlchemyAccess && (
                    <AlchemyTab />
                  )}
                </Stack>
              </main>
            </div>
          )}

          <NoteEditorModal />
          {isCreated ? <FloatingHelpers /> : null}
          <Drawer
            opened={Boolean(isMobile && mobileSidebarOpen)}
            onClose={() => setMobileSidebarOpen(false)}
            title="Panel postaci"
            position="left"
            size="min(92vw, 420px)"
            padding="md"
          >
            <AppSidebar
              activeTab={activeTab}
              onOpenBattle={() => {
                setActiveTab("battle");
                setMobileSidebarOpen(false);
              }}
              onOpenNotes={handleOpenNotes}
              onOpenReset={(skipConfirm) => {
                handleOpenReset(skipConfirm);
                setMobileSidebarOpen(false);
              }}
              onImportError={setImportError}
              showAllOnCompact
            />
          </Drawer>

          <Modal
            opened={resetModalOpen}
            onClose={() => setResetModalOpen(false)}
            title="Stwórz nową postać"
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
        </div>
      </div>
    </MantineProvider>
  );
}

export default App;
