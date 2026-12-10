import type { Meta, StoryObj } from "@storybook/react-vite";
import { Crown, Plus, Upload } from "lucide-react";
import { AddCard } from "./AddCard";

const meta = {
  title: "Composites/AddCard",
  component: AddCard,
  args: {
    label: "Nowa postać",
    audience: "Jako gracz",
    hint: "Otwórz kreator postaci",
    icon: <Plus size={22} />,
    onClick: () => {},
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 300 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AddCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Player: Story = {};
export const GameMaster: Story = {
  args: {
    label: "Nowa kampania",
    audience: "Jako mistrz gry",
    hint: "Zaproś graczy i poprowadź walkę",
    icon: <Crown size={22} />,
  },
};
export const Disabled: Story = { args: { disabled: true } };
export const Compact: Story = { args: { compact: true } };
export const WithSecondary: Story = {
  args: {
    secondary: {
      label: "Importuj z pliku",
      icon: <Upload size={14} />,
      onClick: () => {},
    },
  },
};
