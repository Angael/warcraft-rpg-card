import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// App build and dev-server configuration; keep legacy migrations lazy.
export default defineConfig({
  plugins: [react()],
  // Keep reading .env / .env.local from the repo root (where they lived before the monorepo move).
  envDir: path.resolve(import.meta.dirname, "../.."),
  // Cloud saves API (apps/api, `pnpm dev:api`); in production the API server also serves this app.
  server: {
    proxy: {
      "^/(?:llms[.]txt|wiki(?:/[^?]*)?[.]md)(?:[?]|$)": {
        target: process.env.API_URL ?? "http://localhost:8787",
        xfwd: true,
      },
      "/mcp": {
        target: process.env.API_URL ?? "http://localhost:8787",
        xfwd: true,
      },
      "/api": {
        target: process.env.API_URL ?? "http://localhost:8787",
        xfwd: true,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
