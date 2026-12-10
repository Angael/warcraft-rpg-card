/** Routes and renderers for the handbook, mounted by App under /wiki/*. */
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
