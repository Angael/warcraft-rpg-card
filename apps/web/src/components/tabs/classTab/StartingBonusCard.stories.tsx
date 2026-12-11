import type { Meta, StoryObj } from "@storybook/react-vite";
import { StartingBonusCard } from "./StartingBonusCard";

const meta = {
  title: "Sheet/Class/StartingBonusCard",
  component: StartingBonusCard,
  args: {
    kicker: "Rasa",
    name: "Ludzie",
    art: "/wiki/images/race/ludzie.avif",
    stats: { STR: 2, CHA: 1 },
    skills: [{ skillKey: "atletyka", rank: 1 }],
    abilities: [],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StartingBonusCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Race: Story = {};
export const Empty: Story = {
  args: { kicker: "Pochodzenie", name: "Bez premii", stats: {}, skills: [] },
};
