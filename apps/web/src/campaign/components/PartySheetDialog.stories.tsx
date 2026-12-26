import { STORY_COMPANIONS } from "@/components/companions/companionFixture";
import { createMockCharacter } from "@/storybook/mockCharacter";
import { bothPools } from "@/test/bothPools";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PartySheetDialog } from "./PartySheetDialog";

const meta = {
  title: "Composites/Campaign/PartySheetDialog",
  component: PartySheetDialog,
  args: { character: createMockCharacter(), onClose: () => {} },
} satisfies Meta<typeof PartySheetDialog>;
export default meta;

export const Sheet: StoryObj<typeof meta> = {};

/** A knight with both Gniew and Energia. */
export const BothPools: StoryObj<typeof meta> = {
  args: {
    character: bothPools("pathOption:wojownik:rycerz:1:swiety_wojownik"),
  },
};

export const Companions: StoryObj<typeof meta> = {
  args: {
    character: {
      ...createMockCharacter(),
      companions: STORY_COMPANIONS,
      riddenCompanionId: "horse",
    },
    initialTab: "companions",
    onEdit: () => {},
  },
};
