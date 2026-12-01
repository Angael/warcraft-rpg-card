import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./analytics";
import "./index.css";
import App from "./App.tsx";
import { startEngineShadow } from "./store/engineShadow";

startEngineShadow();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
