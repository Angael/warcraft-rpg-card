import type { Meta, StoryObj } from "@storybook/react-vite";
import { TableView } from "./Entry";

const meta = {
  title: "Composites/Handbook Table",
  component: TableView,
} satisfies Meta<typeof TableView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LinkedEffects: Story = {
  args: {
    columns: ["Rodzaj Formy", "Efekty"],
    rows: [
      ["Forma Wrony", "Szansa na [[Ukrycie|skill:ukrycie]] rośnie o +1/5 SPT."],
      ["Forma Niedźwiedzia", "Odporność na Magię rośnie o +1."],
    ],
  },
};
