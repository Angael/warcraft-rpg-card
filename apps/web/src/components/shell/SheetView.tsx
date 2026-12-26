/**
 * Why: the character sheet (sidebar + tabs) behind the routes /info, /battle, /stats, /class, /equipment,
 * /companions, /abilities, /alchemy (and legacy /skills). Moved out of App.tsx when routing switched to react-router;
 * the URL is now the single source of truth for the active tab.
 * Tab navigation itself lives in the app-wide AppTopBar (NavLinks; a bottom tab bar on tablets/phones). On
 * tablets/phones the sidebar is a bottom sheet, opened from the top bar's ResourceStrip (`uiStore.sidebarSheetOpen`).
 * Unspent/overspent PU float in PuDock (bottom-left) instead of a tile on every tab.
 * Use in: App sheet routes only. Waits for auth + cloud character restore, then gates: without a created
 * character it redirects to `/` (signed in) or /create (local).
 * Keep out: top bar / wiki chrome and the creation wizard itself.
 */
import { AppSidebar } from "@/components/AppSidebar";
import { PuDock } from "@/components/skillPoints/PuDock";
import { AbilitiesTab } from "@/components/tabs/AbilitiesTab";
import { AlchemyTab } from "@/components/tabs/AlchemyTab";
import { BattleTab } from "@/components/tabs/BattleTab";
import { ClassTab } from "@/components/tabs/ClassTab";
import { CompanionsTab } from "@/components/tabs/CompanionsTab";
import { EquipmentTab } from "@/components/tabs/EquipmentTab";
import { InfoTab } from "@/components/tabs/InfoTab";
import { StatsTab } from "@/components/tabs/StatsTab";
import { hasAlchemySchoolAccess } from "@/lib/alchemy/access";
import { NOTES_PANEL_ANCHOR_ID } from "@/lib/notes";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useCharacterStore } from "@/store/characterStore";
import { useUiStore } from "@/store/uiStore";
import { useAuthStore } from "@/store/useAuthStore";
import { EmberwakeLoader, Sheet, Stack } from "@/ui";
import { useEffect } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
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
  const isAuthLoading = useAuthStore((state) => state.isAuthLoading);
  const isLoggedIn = useAuthStore((state) => Boolean(state.user));
  const hasAlchemyAccess = useCharacterStore((state) =>
    hasAlchemySchoolAccess(state.character),
  );
  const sidebarSheetOpen = useUiStore((state) => state.sidebarSheetOpen);
  const setMobileSidebarOpen = useUiStore((state) => state.setSidebarSheetOpen);
  const isMobile = useMediaQuery("(max-width: 992px)");

  const activeTab: TabKey = PATH_TO_TAB[location.pathname] ?? "info";

  // Tabs are plain links now; start every tab at the top like the old in-page tab switch did.
  // biome-ignore lint/correctness/useExhaustiveDependencies: tab change is the trigger
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [activeTab]);

  // After a refresh, wait for sign-in + restoring the last cloud character before gating.
  if (isAuthLoading) return <EmberwakeLoader label="Wczytywanie postaci…" />;
  // Signed in but no character could be restored: go to the character list, not the wizard.
  if (!isCreated) return <Navigate to={isLoggedIn ? "/" : "/create"} replace />;
  if (location.pathname === "/skills") return <Navigate to="/info" replace />;
  if (activeTab === "alchemy" && !hasAlchemyAccess)
    return <Navigate to={TAB_TO_PATH.abilities} replace />;

  const setActiveTab = (tab: TabKey) => {
    if (TAB_TO_PATH[tab] !== location.pathname) navigate(TAB_TO_PATH[tab]);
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

  return (
    <>
      <div className={classes.shellGrid}>
        {!isMobile && (
          <AppSidebar
            activeTab={activeTab}
            onOpenBattle={() => setActiveTab("battle")}
            onOpenNotes={handleOpenNotes}
          />
        )}

        <main className={classes.mainColumn}>
          <Stack>
            {activeTab === "info" && <InfoTab />}
            {activeTab === "battle" && <BattleTab />}
            {activeTab === "combat" && <StatsTab />}
            {activeTab === "class" && <ClassTab />}
            {activeTab === "equipment" && <EquipmentTab />}
            {activeTab === "companions" && <CompanionsTab />}
            {activeTab === "abilities" && <AbilitiesTab />}
            {activeTab === "alchemy" && hasAlchemyAccess && <AlchemyTab />}
          </Stack>
        </main>
      </div>

      <PuDock />

      {isMobile ? (
        <Sheet
          opened={sidebarSheetOpen}
          onClose={() => setMobileSidebarOpen(false)}
          title="Zasoby i notatki"
        >
          <AppSidebar
            activeTab={activeTab}
            onOpenBattle={() => {
              setActiveTab("battle");
              setMobileSidebarOpen(false);
            }}
            onOpenNotes={handleOpenNotes}
            showAllOnCompact
          />
        </Sheet>
      ) : null}
    </>
  );
}
