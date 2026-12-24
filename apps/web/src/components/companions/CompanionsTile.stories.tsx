import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { BattleCompanionsTile } from "./BattleCompanionsTile";
import { CompanionsTile } from "./CompanionsTile";
import { loadRider } from "./companionFixture";

const meta = {
  title: "Sheet/Companions/List",
  component: CompanionsTile,
  args: { kind: "mount" },
  loaders: [loadRider],
  decorators: [withCharacter],
} satisfies Meta<typeof CompanionsTile>;
export default meta;
type Story = StoryObj<typeof meta>;

/** One ridden, one in the stable. */
export const Mounts: Story = {};
export const Summons: Story = { args: { kind: "summon" } };
export const Empty: Story = { loaders: [loadDalinar] };
/** Battle tab: no editing, characteristics under „Cechy i zdolności”. */
export const Battle: Story = { render: () => <BattleCompanionsTile /> };
