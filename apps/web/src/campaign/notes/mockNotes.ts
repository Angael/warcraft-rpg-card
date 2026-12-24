/** Notes of a made-up campaign for the stories. Their pictures need the API, so stories show the frames without them. */
import type { CampaignNote, Shape } from "@wrpg/campaign";

const note = (
  id: string,
  title: string,
  extra: Partial<CampaignNote> = {},
): CampaignNote => ({
  id,
  title,
  parentId: null,
  kind: "note",
  text: "",
  sharedAt: null,
  ...extra,
});

/** A route with two legs, a pen ring and two labels, on a 4000 × 3000 map. */
export const MOCK_DRAWING: Shape[] = [
  {
    id: "route",
    kind: "arrow",
    tone: "danger",
    points: [600, 2300, 1700, 1500, 3100, 1300],
  },
  { id: "coast", kind: "line", tone: "info", points: [400, 700, 1800, 500] },
  {
    id: "ring",
    kind: "pen",
    tone: "warning",
    points: [
      3000, 1100, 3250, 1050, 3350, 1300, 3200, 1500, 2950, 1450, 2900, 1200,
      3000, 1100,
    ],
  },
  {
    id: "port",
    kind: "text",
    tone: "neutral",
    points: [500, 2450],
    text: "Theramore",
  },
  {
    id: "wreck",
    kind: "text",
    tone: "warning",
    points: [2900, 950],
    text: "Wrak",
  },
];

export const MOCK_NOTES: CampaignNote[] = [
  note("port", "Port Theramore", {
    text: "Strażnicy portu biorą łapówki.\nKapitan szuka zaginionego ładunku.",
  }),
  note("map", "Mapa portu", {
    parentId: "port",
    kind: "image",
    sharedAt: "2026-01-02T00:00:00Z",
    file: { type: "image/webp", size: 900_000, width: 4000, height: 3000 },
    map: { perPx: 0.02, unit: "km", perDay: 30 },
    drawing: MOCK_DRAWING,
  }),
  note("captain", "Kapitan Varian", {
    parentId: "port",
    kind: "image",
    file: { type: "image/webp", size: 200_000, width: 800, height: 1200 },
  }),
  note("riddle", "Zagadka latarni", {
    text: "Trzy światła, dwa kłamią.\n\nhttps://example.com/latarnia",
    sharedAt: "2026-01-03T00:00:00Z",
  }),
  note("rules", "Zasady żeglugi", {
    kind: "file",
    file: { type: "application/pdf", size: 400_000 },
  }),
  note("later", ""),
  note("act2", "Akt II: Mroczne Wybrzeże", { kind: "folder" }),
  note("intro", "Wstęp do aktu", {
    parentId: "act2",
    kind: "file",
    file: { type: "video/mp4", size: 48_000_000 },
  }),
  note("npcs", "Postacie", { parentId: "act2", kind: "folder" }),
  note("hermit", "Pustelnik", {
    parentId: "npcs",
    text: "Wie, gdzie leży wrak.",
  }),
];
