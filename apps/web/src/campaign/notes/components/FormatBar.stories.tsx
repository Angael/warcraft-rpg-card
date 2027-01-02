import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Format } from "../editor/format";
import { FormatBar } from "./FormatBar";

const PLAIN: Format = {
  bold: false,
  italic: false,
  strike: false,
  code: false,
  level: 0,
  list: null,
  box: null,
  link: false,
  codeBlock: false,
  table: null,
  canUndo: false,
  canRedo: false,
};

/** Only the looks; the working bar is in Composites/Campaign/NoteBody › WithBar. */
const meta = {
  title: "Composites/Campaign/FormatBar",
  component: FormatBar,
  args: { format: PLAIN, editor: { current: null } },
} satisfies Meta<typeof FormatBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const InCallout: Story = {
  args: {
    format: {
      ...PLAIN,
      bold: true,
      list: "task",
      box: "danger",
      canUndo: true,
    },
  },
};
export const InTable: Story = {
  args: { format: { ...PLAIN, table: { align: "right" }, canUndo: true } },
};
