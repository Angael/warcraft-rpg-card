/** Routes and renderers for the handbook, mounted by App under /wiki/*. */
import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router";
import { HoverPreviewLayer } from "./components/HoverPreviewLayer";
import { MAP_SLUG, MOUNTS_SLUG } from "./lib/kinds";
import { WikiEntryPage } from "./pages/WikiEntryPage";
import { WikiHomePage } from "./pages/WikiHomePage";
import { WikiKindPage } from "./pages/WikiKindPage";
import { WikiMountsPage } from "./pages/WikiMountsPage";

/** The land of the map is heavy and read by few: it comes with the page. */
const WikiMapPage = lazy(() => import("./pages/WikiMapPage"));

export default function WikiRoutes() {
  return (
    <>
      <Routes>
        <Route index element={<WikiHomePage />} />
        <Route path="wpis/:entryId" element={<WikiEntryPage />} />
        <Route path={MOUNTS_SLUG} element={<WikiMountsPage />} />
        <Route
          path={MAP_SLUG}
          element={
            <Suspense fallback={null}>
              <WikiMapPage />
            </Suspense>
          }
        />
        <Route path=":kindSlug" element={<WikiKindPage />} />
      </Routes>
      <HoverPreviewLayer />
    </>
  );
}
