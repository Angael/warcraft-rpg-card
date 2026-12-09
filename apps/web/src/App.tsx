/**
 * Why: app root: Mantine theme, router and the page frame. Routes: `/` character list + handbook entry,
 * sheet tabs (/info, /battle, /stats, /class, /equipment, /abilities, /alchemy, legacy /skills), `/create`
 * wizard, `/wiki/*` handbook (lazy chunk), `/campaigns`, `/campaigns/:id`, `/campaigns/:id/materials/:noteId?` (old `/notes/` addresses redirect),
 * `/campaigns/:id/start` (invite link after creating), `/campaigns/:id/settings` and `/join/:code`
 * (invite link) campaigns (lazy),
 * `/admin` every player's characters (admins only, lazy). The top bar and quick find (Ctrl/Cmd+K) are mounted once for
 * every route so they never remount between sections.
 * Keep out: per-page logic (SheetView, HomePage, wiki pages).
 */
import "@mantine/core/styles.layer.css";
import "@mantine/notifications/styles.layer.css";
import { useCampaignList } from "@/campaign/campaignStore";
import { useOwnPlace } from "@/campaign/ownCampaign";
import { readPendingInvite } from "@/campaign/pendingInvite";
import { FloatingHelpers } from "@/components/helpers/FloatingHelpers";
import { NoteEditorModal } from "@/components/notes/NoteEditorModal";
import { AppTopBar } from "@/components/shell/AppTopBar";
import { OwnerBanner } from "@/components/shell/OwnerBanner";
import { UpdateBanner } from "@/components/shell/UpdateBanner";
import { SHEET_PATHS } from "@/components/shell/sheetPaths";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { HomePage } from "@/pages/HomePage";
import { useCharacterStore } from "@/store/characterStore";
import { theme } from "@/theme/mantineTheme";
import { EmberwakeLoader } from "@/ui";
import { QuickFindHost } from "@/wiki/components/QuickFind";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { Suspense, lazy, useSyncExternalStore } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router";
import classes from "./App.module.css";

/** The GM's notes became "Materiały": links to the old address still work. */
function OldNotesRedirect() {
  const { id = "", noteId } = useParams();
  return (
    <Navigate
      to={`/campaigns/${id}/materials${noteId ? `/${noteId}` : ""}`}
      replace
    />
  );
}

const loadWikiRoutes = () => import("@/wiki/WikiRoutes");
const loadSheetView = () => import("@/components/shell/SheetView");
const WikiRoutes = lazy(loadWikiRoutes);
// Route-level code splitting: the hub must not wait for the sheet/wizard graph (ability catalogs, class
// paths, starting data…), and the wizard/sheet show a loader instead of a blank page while their chunk loads.
const SheetView = lazy(() =>
  loadSheetView().then((m) => ({
    default: m.SheetView,
  })),
);

// Warm the two big route chunks once the first page is idle, so switching between "Karta postaci" and
// "Podręcznik" does not flash the route loader (the module promise is cached by the bundler).
if (typeof window !== "undefined") {
  const idle =
    window.requestIdleCallback ??
    ((cb: () => void) => window.setTimeout(cb, 1500));
  idle(() => {
    loadSheetView().catch(() => {});
    loadWikiRoutes().catch(() => {});
  });
}
const AdminPage = lazy(() =>
  import("@/pages/admin/AdminPage").then((m) => ({ default: m.AdminPage })),
);
const CampaignsPage = lazy(() =>
  import("@/pages/campaigns/CampaignsPage").then((m) => ({
    default: m.CampaignsPage,
  })),
);
const CampaignPage = lazy(() =>
  import("@/pages/campaigns/CampaignPage").then((m) => ({
    default: m.CampaignPage,
  })),
);
const CampaignStartPage = lazy(() =>
  import("@/pages/campaigns/CampaignStartPage").then((m) => ({
    default: m.CampaignStartPage,
  })),
);
const CampaignSettingsPage = lazy(() =>
  import("@/pages/campaigns/CampaignSettingsPage").then((m) => ({
    default: m.CampaignSettingsPage,
  })),
);
const NewHandout = lazy(() =>
  import("@/campaign/notes/components/NewHandout").then((m) => ({
    default: m.NewHandout,
  })),
);
const JoinCampaignPage = lazy(() =>
  import("@/pages/campaigns/JoinCampaignPage").then((m) => ({
    default: m.JoinCampaignPage,
  })),
);
const CharacterCreationWizard = lazy(() =>
  import("@/components/CharacterCreationWizard").then((m) => ({
    default: m.CharacterCreationWizard,
  })),
);

function WizardRoute() {
  const navigate = useNavigate();
  const invite = readPendingInvite();
  return (
    <>
      {invite ? (
        <output className={classes.invite}>
          Tworzysz postać do kampanii <strong>{invite.campaign}</strong>. Po
          zakończeniu wrócisz do zaproszenia.
        </output>
      ) : null}
      <CharacterCreationWizard
        onComplete={() => navigate(invite ? `/join/${invite.code}` : "/info")}
      />
    </>
  );
}

/** Tab titles for non-wiki routes (wiki pages set their own). */
const ROUTE_TITLES: Record<string, string> = {
  "/info": "Informacje",
  "/skills": "Informacje",
  "/battle": "Walka",
  "/stats": "Statystyki",
  "/class": "Klasa",
  "/equipment": "Ekwipunek",
  "/abilities": "Zdolności",
  "/alchemy": "Alchemia",
  "/create": "Kreator postaci",
  "/admin": "Panel admina",
  "/campaigns": "Kampanie",
};

function AppFrame() {
  const location = useLocation();
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const isSheetRoute = SHEET_PATHS.includes(location.pathname);
  const showHelpers = isSheetRoute && isCreated;
  const { summary } = useOwnPlace();
  const { list } = useCampaignList();
  // A player's party is a tab of the sheet, and a GM's campaign has tabs of its own.
  const hasCampaignTabs = list?.some(
    ({ id, role }) =>
      location.pathname.startsWith(`/campaigns/${id}`) &&
      (role === "gm" || id === summary?.id),
  );
  const isWikiRoute = location.pathname.startsWith("/wiki");
  useDocumentTitle(ROUTE_TITLES[location.pathname], !isWikiRoute);

  return (
    <div
      className={classes.pageBg}
      data-has-helpers={showHelpers}
      data-has-tabbar={showHelpers || hasCampaignTabs || false}
    >
      <div className={classes.rootShell}>
        <AppTopBar />
        <OwnerBanner />
        <Routes>
          <Route path="/" element={<HomePage />} />
          {SHEET_PATHS.map((path) => (
            <Route
              key={path}
              path={path}
              element={
                <Suspense
                  fallback={<EmberwakeLoader label="Wczytywanie karty…" />}
                >
                  <SheetView />
                </Suspense>
              }
            />
          ))}
          <Route
            path="/create"
            element={
              <main>
                <Suspense
                  fallback={
                    <EmberwakeLoader label="Wczytywanie kreatora postaci…" />
                  }
                >
                  <WizardRoute />
                </Suspense>
              </main>
            }
          />
          <Route
            path="/wiki/*"
            element={
              <main>
                <Suspense
                  fallback={
                    <EmberwakeLoader label="Wczytywanie podręcznika…" />
                  }
                >
                  <WikiRoutes />
                </Suspense>
              </main>
            }
          />
          <Route
            path="/admin"
            element={
              <Suspense fallback={<EmberwakeLoader label="Wczytywanie…" />}>
                <AdminPage />
              </Suspense>
            }
          />
          {[
            { path: "/campaigns", page: <CampaignsPage /> },
            { path: "/campaigns/:id", page: <CampaignPage /> },
            {
              path: "/campaigns/:id/materials/:noteId?",
              page: <CampaignPage />,
            },
            {
              path: "/campaigns/:id/notes/:noteId?",
              page: <OldNotesRedirect />,
            },
            { path: "/campaigns/:id/start", page: <CampaignStartPage /> },
            {
              path: "/campaigns/:id/settings",
              page: <CampaignSettingsPage />,
            },
            { path: "/join/:code", page: <JoinCampaignPage /> },
          ].map(({ path, page }) => (
            <Route
              key={path}
              path={path}
              element={
                <Suspense fallback={<EmberwakeLoader label="Wczytywanie…" />}>
                  {page}
                </Suspense>
              }
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <NoteEditorModal />
        {showHelpers ? <FloatingHelpers /> : null}
        <QuickFindHost />
        {summary?.role === "player" ? (
          <Suspense fallback={null}>
            <NewHandout key={summary.id} campaignId={summary.id} />
          </Suspense>
        ) : null}
        <UpdateBanner />
      </div>
    </div>
  );
}

function subscribeToCharacterHydration(onChange: () => void) {
  const { onHydrate, onFinishHydration } = useCharacterStore.persist;
  const unsubscribeStart = onHydrate(onChange);
  const unsubscribeFinish = onFinishHydration(onChange);
  return () => {
    unsubscribeStart();
    unsubscribeFinish();
  };
}

function App() {
  const isCharacterHydrated = useSyncExternalStore(
    subscribeToCharacterHydration,
    useCharacterStore.persist.hasHydrated,
  );
  return (
    <MantineProvider theme={theme}>
      <Notifications position="top-right" zIndex={1000} />
      <BrowserRouter>
        {isCharacterHydrated ? (
          <AppFrame />
        ) : (
          <EmberwakeLoader label="Wczytywanie postaci…" />
        )}
      </BrowserRouter>
    </MantineProvider>
  );
}

export default App;
