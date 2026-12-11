import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityQuest } from "./AbilityQuest";

const meta = {
  title: "Sheet/Abilities/Parts/AbilityQuest",
  component: AbilityQuest,
  args: {
    quest: {
      task: "Wypij 10 Mikstur wytworzonych na drodze Alchemii.",
      reward: "Wypicie Mikstury przywraca Ci o 50% więcej Życia i Energii.",
    },
  },
} satisfies Meta<typeof AbilityQuest>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Compact: Story = { args: { compact: true } };
