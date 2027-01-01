import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  MOCK_CHARACTER_PARTICIPANT as me,
  mockCampaign,
  mockRenewal,
} from "../mockCampaign";
import { RenewalControls } from "./RenewalControls";
import { SoloControls } from "./SoloPanel";

const appetite = "ability:pandareni:wielki_apetyt";
const meta = {
  title: "Composites/Campaign/RenewalControls",
  component: RenewalControls,
  args: {
    own: {
      sheet: mockRenewal(appetite),
      participant: {
        ...me,
        renewal: {
          answers: { [appetite]: true },
          holds: [{ abilityId: "ability:cien:siec_mysli", turns: null }],
        },
      },
      state: mockCampaign(me.id).state,
      onSend: async () => true,
    },
    options: [{ turns: 3, abilityId: "ability:powietrze:furia_burzy" }],
  },
} satisfies Meta<typeof RenewalControls>;
export default meta;
export const InCombat: StoryObj<typeof meta> = {};

export const Solo: StoryObj<typeof meta> = {
  render: ({ own, options }) => (
    <>
      <SoloControls own={own} />
      <RenewalControls own={own} options={options} />
    </>
  ),
};
export const SoloStart: StoryObj<typeof meta> = {
  render: ({ own }) => <SoloControls own={{ ...own, state: null }} />,
};
