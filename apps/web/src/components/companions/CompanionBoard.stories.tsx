import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import { Stack } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { BattleCompanions } from "./BattleCompanions";
import { CompanionBoard } from "./CompanionBoard";
import { loadRider } from "./companionFixture";

const meta = {
  title: "Sheet/Companions/List",
  component: CompanionBoard,
  loaders: [loadRider],
  decorators: [withCharacter],
} satisfies Meta<typeof CompanionBoard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** One ridden, one hidden, three summoned; two share a name. */
export const Mixed: Story = {};
export const Empty: Story = { loaders: [loadDalinar] };
/** Battle tab: numbers can be changed, the rest of the editing is left out. */
export const Battle: Story = {
  render: () => (
    <Stack gap="md">
      <BattleCompanions />
    </Stack>
  ),
};
