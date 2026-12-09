/** Notes of a made-up campaign for the stories. Their pictures need the API, so stories show the frames without them. */
import type { CampaignNote } from "@wrpg/campaign";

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

export const MOCK_NOTES: CampaignNote[] = [
  note("port", "Port Theramore", {
    text: "Strażnicy portu biorą łapówki.\nKapitan szuka zaginionego ładunku.",
  }),
  note("map", "Mapa portu", {
    parentId: "port",
    kind: "image",
    sharedAt: "2026-01-02T00:00:00Z",
    file: { type: "image/webp", size: 900_000, width: 4000, height: 3000 },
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
