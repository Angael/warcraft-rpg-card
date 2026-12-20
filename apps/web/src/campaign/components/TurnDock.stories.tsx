import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CampaignView } from "@wrpg/campaign";
import { useState } from "react";
import {
  MOCK_CHARACTER_ID,
  MOCK_CHARACTER_PARTICIPANT,
  MOCK_NPC,
  mockCampaign,
} from "../mockCampaign";
import { TurnDockView } from "./TurnDock";

/** A fight with a few more creatures, so the unfolded order has something to show. */
const withCrowd = (activeId: string): CampaignView => {
  const view = mockCampaign(activeId);
  return {
    ...view,
    state: {
      ...view.state,
      participants: [
        ...view.state.participants,
        ...["Szaman Krwawej Pięści", "Wilk", "Wilk 2", "Wartownik"].map(
          (name, index) => ({
            ...MOCK_NPC,
            id: `npc:crowd-${index}`,
            kind: index === 3 ? ("ally" as const) : ("enemy" as const),
            name,
            health: index === 3 ? { current: 22, max: 30 } : undefined,
            // What players get of an enemy's health: green, yellow, red.
            condition: index === 3 ? undefined : [0.9, 0.55, 0.15][index],
            statuses:
              index === 0
                ? [
                    {
                      id: "c1",
                      name: "Ogłuszenie",
                      note: "",
                      turns: 1,
                      tone: "danger" as const,
                    },
                  ]
                : [],
          }),
        ),
      ],
    },
  };
};

const FRIEND_ID = "character:2:jaina";

/** Another player's character with a stance on, a timed buff and a counter, so its queue row shows them. */
const withEffects = (): CampaignView => {
  const view = withCrowd(MOCK_NPC.id);
  return {
    ...view,
    state: {
      ...view.state,
      participants: [
        ...view.state.participants,
        { ...MOCK_CHARACTER_PARTICIPANT, id: FRIEND_ID, statuses: [] },
      ],
    },
  };
};
const friend = createMockCharacter();
friend.name = "Jaina";
friend.battle = {
  ...friend.battle,
  active: [
    { entryId: "ability:orez:stan_bitewny" },
    { entryId: "ability:cien:slowo_cienia_pustka", turnsLeft: 2 },
  ],
  counters: { "ability:cien:slowo_cienia_pustka#pustka": 1 },
};

const meta = {
  title: "Composites/Campaign/TurnDock",
  component: TurnDockView,
  parameters: { layout: "fullscreen" },
  args: {
    view: withCrowd(MOCK_CHARACTER_ID),
    me: { ...MOCK_CHARACTER_PARTICIPANT, turnSpent: 0.5 },
    characters: {},
    onSend: async () => true,
    open: false,
    onToggle: () => {},
  },
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);
    return (
      <div style={{ minHeight: "100vh" }}>
        <TurnDockView
          {...args}
          open={open}
          onToggle={() => setOpen((value) => !value)}
        />
      </div>
    );
  },
} satisfies Meta<typeof TurnDockView>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The player's turn: accent glow, the turn time and "Zakończ turę". */
export const MyTurn: Story = {};
/** The player's turn with the order of play unfolded above the bar. */
export const MyTurnExpanded: Story = { args: { open: true } };
/** Someone else plays: their portrait, the round and when the player's turn comes. */
export const OtherTurn: Story = { args: { view: withCrowd(MOCK_NPC.id) } };
export const OtherTurnExpanded: Story = {
  args: { view: withCrowd(MOCK_NPC.id), open: true },
};
/** Phone width: on the player's turn the controls get their own row. */
export const Phone: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
export const PhoneExpanded: Story = {
  args: { open: true },
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
/** Another player's own effects and counters in their queue row, under the statuses. */
export const OthersEffects: Story = {
  args: {
    view: withEffects(),
    open: true,
    characters: {
      [FRIEND_ID]: { savedAt: "2026-12-12T08:00:00Z", character: friend },
    },
  },
};
export const OthersEffectsPhone: Story = {
  args: OthersEffects.args,
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
