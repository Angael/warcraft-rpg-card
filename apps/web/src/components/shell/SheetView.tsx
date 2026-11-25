/**
 * Why: the character sheet (sidebar + tabs) behind the routes /info, /battle, /stats, /class, /equipment,
 * /abilities, /alchemy (and legacy /skills). Moved out of App.tsx when routing switched to react-router;
 * the URL is now the single source of truth for the active tab.
 * Use in: App sheet routes only. Enforces the wizard gate: without a created character it redirects to /create.
 * Keep out: hub / wiki chrome and the creation wizard itself.
 */
import { AppSidebar } from "@/components/AppSidebar";
import { useResetCharacter } from "@/components/shell/ResetCharacterModal";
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
import { QuickFindTrigger } from "@/wiki/components/QuickFind";
import {
  ActionIcon,
  Burger,
  Button,
  Divider,
  Drawer,
  Stack,
  Tabs,
  Text,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { BookOpen, Calculator, House } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import classes from "../../App.module.css";
import { TAB_TO_PATH } from "./sheetPaths";

type TabKey = keyof typeof TAB_TO_PATH;

const PATH_TO_TAB = Object.fromEntries(
  Object.entries(TAB_TO_PATH).map(([tab, path]) => [path, tab]),
) as Record<string, TabKey>;

export function SheetView() {
  const location = useLocation();
  const navigate = useNavigate();
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const hasAlchemyAccess = useCharacterStore((state) =>
    hasAlchemySchoolAccess(state.character),
  );
  const [importError, setImportError] = useState<string | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 992px)");
  // Below this width the full search box would squeeze the tabs; show the icon-only trigger.
  const compactSearch = useMediaQuery("(max-width: 1280px)");
  const { requestReset, modal: resetModal } = useResetCharacter();

  const activeTab: TabKey = PATH_TO_TAB[location.pathname] ?? "info";

  useEffect(() => {
    if (!isMobile) setMobileSidebarOpen(false);
  }, [isMobile]);

  if (!isCreated) return <Navigate to="/create" replace />;
  if (location.pathname === "/skills") return <Navigate to="/info" replace />;
  if (activeTab === "alchemy" && !hasAlchemyAccess)
    return <Navigate to={TAB_TO_PATH.abilities} replace />;

  const setActiveTab = (tab: TabKey) => {
    if (TAB_TO_PATH[tab] !== location.pathname) navigate(TAB_TO_PATH[tab]);
  };

  const handleTabChange = (value: string | null) => {
    setActiveTab((value as TabKey) || "info");
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  return (
    <>
      <div className={classes.shellGrid}>
        {!isMobile && (
          <AppSidebar
            activeTab={activeTab}
            onOpenBattle={() => setActiveTab("battle")}
            onOpenNotes={handleOpenNotes}
            onOpenReset={requestReset}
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
              {isMobile ? (
                <Burger
                  opened={mobileSidebarOpen}
                  onClick={() => setMobileSidebarOpen((opened) => !opened)}
                  aria-label="Otwórz panel boczny"
                  className={classes.mobileSidebarBurger}
                />
              ) : (
                <ActionIcon
                  component={Link}
                  to="/"
                  variant="subtle"
                  color="dark"
                  size="lg"
                  radius="md"
                  aria-label="Strona główna"
                  title="Strona główna"
                  className={classes.homeButton}
                >
                  <House size={18} />
                </ActionIcon>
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
              <QuickFindTrigger
                compact={Boolean(compactSearch)}
                label="Szukaj…"
                className={classes.sheetSearch}
              />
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
            {activeTab === "alchemy" && hasAlchemyAccess && <AlchemyTab />}
          </Stack>
        </main>
      </div>

      <Drawer
        opened={Boolean(isMobile && mobileSidebarOpen)}
        onClose={() => setMobileSidebarOpen(false)}
        title="Panel postaci"
        position="left"
        size="min(92vw, 420px)"
        padding="md"
      >
        <div className={classes.drawerNav}>
          <Button
            component={Link}
            to="/"
            variant="light"
            size="compact-sm"
            leftSection={<House size={14} />}
          >
            Start
          </Button>
          <Button
            component={Link}
            to="/wiki"
            variant="light"
            size="compact-sm"
            leftSection={<BookOpen size={14} />}
          >
            Podręcznik
          </Button>
          <Button
            component={Link}
            to="/narzedzia"
            variant="light"
            size="compact-sm"
            leftSection={<Calculator size={14} />}
          >
            Narzędzia
          </Button>
        </div>
        <AppSidebar
          activeTab={activeTab}
          onOpenBattle={() => {
            setActiveTab("battle");
            setMobileSidebarOpen(false);
          }}
          onOpenNotes={handleOpenNotes}
          onOpenReset={(skipConfirm) => {
            requestReset(skipConfirm);
            setMobileSidebarOpen(false);
          }}
          onImportError={setImportError}
          showAllOnCompact
        />
      </Drawer>

      {resetModal}
    </>
  );
}
