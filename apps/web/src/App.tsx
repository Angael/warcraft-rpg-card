/**
 * Why: app root: Mantine theme, router and the page frame. Routes: `/` character list + handbook entry,
 * sheet tabs (/info, /battle, /stats, /class, /equipment, /abilities, /alchemy, legacy /skills), `/create`
 * wizard, `/wiki/*` handbook (lazy chunk). The top bar and quick find (Ctrl/Cmd+K) are mounted once for
 * every route so they never remount between sections.
 * Keep out: per-page logic (SheetView, HomePage, wiki pages).
 */
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import { FloatingHelpers } from "@/components/FloatingHelpers";
import { EmberwakeLoader } from "@/components/loading/EmberwakeLoader";
import { NoteEditorModal } from "@/components/notes/NoteEditorModal";
import { AppTopBar } from "@/components/shell/AppTopBar";
import { SHEET_PATHS } from "@/components/shell/sheetPaths";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { HomePage } from "@/pages/HomePage";
import { useCharacterStore } from "@/store/characterStore";
import { QuickFindHost } from "@/wiki/components/QuickFind";
import { MantineProvider, createTheme } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { Suspense, lazy } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router";
import classes from "./App.module.css";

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
const CharacterCreationWizard = lazy(() =>
  import("@/components/CharacterCreationWizard").then((m) => ({
    default: m.CharacterCreationWizard,
  })),
);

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

function WizardRoute() {
  const navigate = useNavigate();
  return <CharacterCreationWizard onComplete={() => navigate("/info")} />;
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
};

function AppFrame() {
  const location = useLocation();
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const isSheetRoute = SHEET_PATHS.includes(location.pathname);
  const showHelpers = isSheetRoute && isCreated;
  const isWikiRoute = location.pathname.startsWith("/wiki");
  useDocumentTitle(ROUTE_TITLES[location.pathname], !isWikiRoute);

  return (
    <div className={classes.pageBg} data-has-helpers={showHelpers}>
      <div className={classes.rootShell}>
        <AppTopBar />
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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <NoteEditorModal />
        {showHelpers ? <FloatingHelpers /> : null}
        <QuickFindHost />
      </div>
    </div>
  );
}

function App() {
  return (
    <MantineProvider theme={theme}>
      <Notifications position="top-right" zIndex={1000} />
      <BrowserRouter>
        <AppFrame />
      </BrowserRouter>
    </MantineProvider>
  );
}

export default App;
