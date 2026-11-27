/**
 * Why: the app's design system entry point. `@/ui` = tokens-driven primitives (layout, text, actions,
 * surfaces, overlays) plus generic composites built only from them. Nothing here knows about characters,
 * the store or the handbook; domain-aware shared pieces live in src/components/shared.
 * Use in: every component (import { Stack, Button, Tooltip, UiTile } from "@/ui").
 * Keep out: Mantine (see ui/legacy, being removed) and anything importing @/store, @/lib, @/data or @/wiki.
 */
export * from "./primitives";
export * from "./composites/EmberwakeLoader";
export * from "./composites/LegendInputGrid";
export * from "./composites/MetricLane";
export * from "./composites/TileValuePill";
export * from "./composites/UiTile";
