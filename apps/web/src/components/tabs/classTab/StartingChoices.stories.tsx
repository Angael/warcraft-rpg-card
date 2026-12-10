import type { ActiveChoice } from "@/domain/engine/handbookGrants";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { StartingChoices } from "./StartingChoices";

const RACE = "race:ludzie";
const ABILITY = "ability:ludzie:determinacja";
const root = { sourceId: RACE, entryId: RACE };

/** Fixture rules: an ability pick and a characteristic pick that open at later levels. */
const CHOICES: ActiveChoice[] = [
  {
    key: `${ABILITY}/later`,
    entryId: ABILITY,
    root,
    pick: undefined,
    grant: {
      kind: "choice",
      id: "later",
      when: { level: 8 },
      options: [
        {
          id: "unik",
          grants: [{ kind: "skillRank", skillId: "skill:unik", rank: 1 }],
        },
        {
          id: "sta",
          grants: [{ kind: "characteristic", stat: "STA", amount: 3 }],
        },
      ],
    },
  },
  {
    key: `${RACE}/stat`,
    entryId: RACE,
    root,
    pick: undefined,
    grant: {
      kind: "characteristicChoice",
      id: "stat",
      amount: 2,
      when: { level: 10 },
    },
  },
];

function Demo({ initial }: { initial: Record<string, string> }) {
  const [picks, setPicks] = useState(initial);
  return (
    <StartingChoices
      title="Wybory: Ludzie"
      choices={CHOICES.map((choice) => ({
        ...choice,
        pick: picks[choice.key],
      }))}
      onSave={(key, optionId) =>
        setPicks((current) => ({ ...current, [key]: optionId }))
      }
    />
  );
}

const meta = {
  title: "Sheet/Class/StartingChoices",
  component: Demo,
  args: { initial: {} },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pending: Story = {};
export const Picked: Story = {
  args: { initial: { [`${ABILITY}/later`]: "sta", [`${RACE}/stat`]: "STR" } },
};
