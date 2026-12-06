import type { Meta, StoryObj } from "@storybook/react-vite";
import { PathLevelCard } from "./PathLevelCard";

const meta = {
  title: "Composites/PathLevelCard",
  component: PathLevelCard,
  args: {
    title: "Poziom 4",
    subtitle: "Gladiator",
    entryIds: ["pathOption:wojownik:gladiator:4:specjalizacja_topory"],
    hasChoice: true,
    pending: false,
    onPick: () => {},
    onClear: () => {},
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 900 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PathLevelCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Picked: Story = {};

export const Pending: Story = { args: { entryIds: [], pending: true } };

export const Automatic: Story = {
  args: {
    title: "Poziom 1",
    subtitle: "Druid Kła",
    hasChoice: false,
    entryIds: ["pathOption:druid:druid_kla:1:wezowe_formy"],
  },
};
