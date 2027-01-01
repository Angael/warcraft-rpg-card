import { Stack, Text } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PuDockView } from "./PuDockView";

const meta = {
  title: "App shell/Skill points/PuDock",
  component: PuDockView,
  args: { general: 4, basic: 2 },
} satisfies Meta<typeof PuDockView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Unspent: Story = {};
export const GeneralOnly: Story = { args: { general: 3, basic: 0 } };
export const BasicOnly: Story = { args: { general: 0, basic: 5 } };
export const AbilityPoolOnly: Story = {
  args: { general: 0, basic: 0, abilities: 3 },
};
/** The widest case: every pool has PU and a class choice waits. */
export const AllPools: Story = {
  args: { general: 14, basic: 12, abilities: 3, pendingClassChoices: 1 },
};
export const WithClassChoice: Story = { args: { pendingClassChoices: 2 } };
export const Overspent: Story = { args: { general: -2, basic: 1 } };

/** Put away by the player: hover or focus unrolls it. */
export const PutAway: Story = { args: { collapsed: true } };

/** Settled pools render nothing: no PU chrome while browsing day to day. */
export const Settled: Story = {
  args: { general: 0, basic: 0 },
  render: (args) => (
    <Stack gap={8}>
      <Text size="sm" color="muted">
        (nic się nie wyświetla, gdy wszystkie pule są rozliczone)
      </Text>
      <PuDockView {...args} />
    </Stack>
  ),
};
