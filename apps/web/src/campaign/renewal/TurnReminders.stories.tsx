import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  MOCK_CHARACTER_PARTICIPANT as me,
  mockCampaign,
  mockRenewal,
} from "../mockCampaign";
import { TurnReminders } from "./TurnReminders";

const appetite = "ability:pandareni:wielki_apetyt";
const meta = {
  title: "Composites/Campaign/TurnReminders",
  component: TurnReminders,
  args: {
    own: {
      sheet: mockRenewal(appetite),
      participant: {
        ...me,
        renewal: {
          answers: { [appetite]: true },
          timers: [
            { abilityId: "ability:cien:siec_mysli", turns: null, kind: "hold" },
          ],
        },
      },
      state: mockCampaign(me.id).state,
      onSend: async () => true,
    },
    options: [
      { kind: "hold", turns: 3, abilityId: "ability:powietrze:furia_burzy" },
      {
        kind: "cooldown",
        turns: 4,
        abilityId: "ability:taureni_taureni_wysokogorscy:duch_eche_ro",
      },
    ],
  },
} satisfies Meta<typeof TurnReminders>;
export default meta;
export const InCombat: StoryObj<typeof meta> = {};
