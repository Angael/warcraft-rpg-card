import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AwardXpForm, GmPuForm } from "./AwardXpDialog";

const near = createMockCharacter();
near.experience = { level: 5, currentXP: 140, sessionRawXP: 0 };

const meta = {
  title: "Composites/Campaign/AwardXpForm",
  component: AwardXpForm,
  args: {
    heroes: [
      {
        participantId: "character:1:grom",
        name: "Grommash Krwawy Kieł",
        character: createMockCharacter(),
      },
      { participantId: "character:2:jaina", name: "Jaina", character: near },
      { participantId: "character:3:sali", name: "Sali" },
    ],
    sending: false,
    error: null,
    onCancel: () => {},
    onAward: () => {},
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 440 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AwardXpForm>;
export default meta;

export const Award: StoryObj<typeof meta> = {};
export const Failed: StoryObj<typeof meta> = {
  args: { error: "Nie udało się przyznać PD. Spróbuj ponownie." },
};
export const Pu: StoryObj<typeof meta> = {
  render: ({ heroes, sending, error, onCancel }) => (
    <GmPuForm
      heroes={heroes}
      sending={sending}
      error={error}
      onCancel={onCancel}
      onSave={() => {}}
    />
  ),
};
