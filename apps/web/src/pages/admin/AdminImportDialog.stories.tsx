import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { AdminImportDialog } from "./AdminImportDialog";
import type { ImportEntry } from "./adminImport";

const entry = (
  ownerId: string,
  ownerName: string | null,
  slug: string,
  name: string,
): ImportEntry => ({
  key: `${ownerId}/${slug}`,
  owner: { id: ownerId, name: ownerName },
  slug,
  name,
  savedAt: "2026-12-01T12:00:00Z",
  save: { character: { name } },
});

const entries = [
  entry("1", "Admin", "jaina", "Jaina Proudmoore"),
  entry("2", "Gracz", "thrall", "Thrall"),
  entry("2", "Gracz", "rexxar", "Rexxar"),
  entry("2", "Gracz", "zuljin", "Zul'jin"),
  entry("7", null, "sylvanas", "Sylvanas"),
];

const meta = {
  title: "Admin/AdminImportDialog",
  component: AdminImportDialog,
  args: {
    opened: true,
    onClose: fn(),
    fileName: "warcraft-rpg-characters-2026-12-21.json",
    entries,
    adminId: "1",
    existingKeys: new Set(["2/thrall", "1/jaina"]),
    onImport: async (items) =>
      items.map((i) => ({
        ...i,
        status: i.slug === "thrall" ? "skipped" : "imported",
      })),
  },
} satisfies Meta<typeof AdminImportDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
