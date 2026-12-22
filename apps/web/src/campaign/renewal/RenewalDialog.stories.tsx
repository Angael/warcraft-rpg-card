import { mockCampaign, mockRenewal } from "@/campaign/mockCampaign";
import {
  MOCK_CHARACTER_ID,
  MOCK_CHARACTER_PARTICIPANT,
} from "@/campaign/mockCampaign";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RenewalDialogView } from "./RenewalDialog";

const APPETITE = "ability:pandareni:wielki_apetyt";
const FORM = "ability:cien:forma_cienia";
const HEART = "ability:mistrzostwo_cieni:mroczne_serce";

const meta = {
  title: "Overlays/RenewalDialog",
  component: RenewalDialogView,
  parameters: { layout: "fullscreen" },
  args: {
    sheet: mockRenewal(),
    participant: MOCK_CHARACTER_PARTICIPANT,
    state: mockCampaign(MOCK_CHARACTER_ID).state,
    onSend: async () => true,
    onClose: () => {},
  },
} satisfies Meta<typeof RenewalDialogView>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Nothing of the character's own: the point of Energia and what others may give. */
export const Plain: Story = {};

/** A form on: it stops all Energia at the start of the turn, so another effect adds nothing. */
export const Stopped: Story = {
  args: {
    sheet: mockRenewal(FORM, HEART),
    participant: {
      ...MOCK_CHARACTER_PARTICIPANT,
      renewal: { on: [{ id: FORM }, { id: HEART }] },
    },
  },
};

/** A question without an answer, a timed effect and the player's reminders. */
export const Question: Story = {
  args: {
    sheet: {
      ...mockRenewal(APPETITE, "ability:walka:naplyw_adrenaliny"),
      events: [
        "pathOption:wojownik:berserker:3:rzez",
        "ability:ludzie_upadle_krolestwa:silni_duchem",
      ],
    },
    participant: {
      ...MOCK_CHARACTER_PARTICIPANT,
      renewal: { on: [{ id: "ability:walka:naplyw_adrenaliny", left: 2 }] },
    },
  },
};

/** The player's own number instead of the sum. */
export const Manual: Story = {
  args: { participant: { ...MOCK_CHARACTER_PARTICIPANT, turnRenewal: 3 } },
};

/** A second pool the sheet does not have yet. */
export const MissingPool: Story = {
  args: { sheet: { ...mockRenewal(), missingPools: ["Gniew"] } },
};

/** Without a campaign nothing is counted: only the rules. */
export const NoCampaign: Story = {
  args: { sheet: mockRenewal(FORM), participant: null, state: null },
};
