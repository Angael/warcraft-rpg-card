import type { Meta, StoryObj } from "@storybook/react-vite";
import { StartingNumbers } from "./StartingNumbers";

const numbers = [
  { label: "Życie", value: 54 },
  { label: "Energia", value: 31 },
  { label: "Unik", value: 22, unit: "%" },
  { label: "Ruch", value: 6, unit: "j." },
];

const meta = {
  title: "Creation/Steps/StartingNumbers",
  component: StartingNumbers,
  args: { numbers },
} satisfies Meta<typeof StartingNumbers>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
/** Against the recommended split. */
export const Compared: Story = {
  args: {
    compared: [
      { label: "Życie", value: 60 },
      { label: "Unik", value: 18 },
    ],
  },
};
