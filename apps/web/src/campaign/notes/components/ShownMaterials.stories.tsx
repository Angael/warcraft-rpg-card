import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_NOTES } from "../mockNotes";
import { ShownMaterials } from "./ShownMaterials";

const shown = MOCK_NOTES.filter(({ kind }) => kind !== "folder");
const picture = shown.find(({ id }) => id === "map");
const text = shown.find(({ id }) => id === "riddle");

/** What the GM has shown, on a player's Kampania page. Pictures need the API, so here only their frames show. */
const meta = {
  title: "Composites/Campaign/ShownMaterials",
  component: ShownMaterials,
  args: {
    campaignId: "mock",
    gmName: "Marek",
    notes: shown,
    onOpen: () => {},
  },
} satisfies Meta<typeof ShownMaterials>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The newest is a text: a page to start reading, the rest as a gallery. */
export const NewestText: Story = {
  args: { notes: text ? [text, ...shown.filter((n) => n !== text)] : shown },
};
/** The newest is a picture: whole, with the words beside it on wide screens. */
export const NewestPicture: Story = {
  args: {
    notes: picture ? [picture, ...shown.filter((n) => n !== picture)] : shown,
  },
};
/** Only one thing shown so far: no gallery. */
export const OnlyOne: Story = { args: { notes: shown.slice(0, 1) } };
