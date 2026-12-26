import { RACE_ART } from "@/components/shared/handbookArt";
import { withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CompanionCard } from "./CompanionCard";
import { IncomingCompanions } from "./IncomingCompanions";
import { STORY_COMPANIONS, loadRider } from "./companionFixture";

const noop = () => {};
const meta = {
  title: "Sheet/Companions/Give",
  component: CompanionCard,
  loaders: [loadRider],
  decorators: [withCharacter],
  args: { companion: STORY_COMPANIONS[0]!, onGive: noop },
} satisfies Meta<typeof CompanionCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** "⋯" → "Przekaż graczowi". */
export const Recipients: Story = {
  args: {
    recipients: [
      { id: "a", name: "Sali", image: RACE_ART["race:draenei"].src },
      { id: "b", name: "Zhaara", image: RACE_ART["race:orkowie"].src },
      { id: "c", name: "Bez obrazka", image: "" },
    ],
  },
};
export const Incoming: Story = {
  render: () => (
    <IncomingCompanions
      incoming={[
        {
          offer: { fromId: "a", toId: "b", companionId: "horse" },
          companion: STORY_COMPANIONS[0]!,
          name: "Gallant",
          fromName: "Sali",
        },
      ]}
      take={noop}
      refuse={noop}
    />
  ),
};
