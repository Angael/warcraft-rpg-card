/**
 * Why: everything under /wiki/* behind one lazy boundary, so the wiki renderers and handbook data never land
 * in the sheet's initial bundle. Mounts the shared hover preview for cross-links.
 * Use in: App routes (`/wiki/*`, lazy).
 * Keep out: sheet routing and character state.
 */
import { Route, Routes } from "react-router";
import { HoverPreviewLayer } from "./components/HoverPreviewLayer";
import { WikiEntryPage } from "./pages/WikiEntryPage";
import { WikiHomePage } from "./pages/WikiHomePage";
import { WikiKindPage } from "./pages/WikiKindPage";

export default function WikiRoutes() {
  return (
    <>
      <Routes>
        <Route index element={<WikiHomePage />} />
        <Route path="wpis/:entryId" element={<WikiEntryPage />} />
        <Route path=":kindSlug" element={<WikiKindPage />} />
      </Routes>
      <HoverPreviewLayer />
    </>
  );
}
