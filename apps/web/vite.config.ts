import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Keep reading .env / .env.local from the repo root (where they lived before the monorepo move).
  envDir: path.resolve(import.meta.dirname, "../.."),
  // Cloud saves API (apps/api, `pnpm dev:api`); in production the same origin routes /api to it.
  server: {
    proxy: { "/api": "http://localhost:8787" },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
