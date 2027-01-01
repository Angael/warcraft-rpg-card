/**
 * Why: the app's design system entry point. `@/ui` = tokens-driven primitives (layout, text, actions,
 * surfaces, overlays) plus generic composites built only from them. Nothing here knows about characters,
 * the store or the handbook; domain-aware shared pieces live in src/components/shared.
 * Use in: every component (import { Stack, Button, Tooltip, UiTile } from "@/ui").
 * Keep out: anything importing @/store, @/lib, @/data or @/wiki.
 */
export * from "./primitives";
export * from "./composites/ActionCard";
export * from "./composites/EmberwakeLoader";
export * from "./composites/EmptyState";
export * from "./composites/Finder";
export * from "./composites/Breakdown";
export * from "./composites/Carousel";
export * from "./composites/Pips";
export * from "./composites/Stat";
export * from "./composites/LevelTabs";
export * from "./composites/TextPad";
export * from "./composites/UiTile";
export * from "./composites/ImageMosaic";
export * from "./composites/Lightbox";
export * from "./composites/NudgeSlider";
export * from "./composites/Readout";
export * from "./composites/ScrollShade";
export * from "./composites/ZoomStage";
export * from "./composites/useZoom";
export * from "./composites/TextLists";
export * from "./composites/AddCard";
export * from "./composites/UnlockBurst";
