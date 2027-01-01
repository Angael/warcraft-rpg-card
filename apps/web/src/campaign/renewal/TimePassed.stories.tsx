import { Card } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_WORLD } from "../world/mockWorld";
import { TimePassedForm } from "./TimePassed";

const meta = {
  title: "App shell/Sidebar/TimePassedForm",
  component: TimePassedForm,
  args: { onPass: () => {} },
  decorators: [
    (Story) => (
      <Card padding="md" style={{ width: 360 }}>
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof TimePassedForm>;
export default meta;
type Story = StoryObj<typeof meta>;

/** On a player's own sheet. */
export const Player: Story = {};

/** The GM's: for the whole party. */
export const Party: Story = { args: { forParty: true } };

/** With the calendar and the clock on it says what comes. */
export const WithCalendar: Story = {
  args: { forParty: true, world: MOCK_WORLD },
};

export const Sending: Story = {
  args: { forParty: true, sending: true },
};

export const Failed: Story = {
  args: { error: "Nie udało się. Spróbuj ponownie." },
};
