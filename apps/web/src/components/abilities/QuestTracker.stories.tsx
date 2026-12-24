import type { QuestState } from "@/domain/quests/quests";
import { Stack } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { QuestTracker, type QuestTrackerProps } from "./QuestTracker";

const step = (label: string, value: number, target: number, byHand = true) => ({
  label,
  value,
  target,
  max: target,
  byHand,
});
const quest = (state: Partial<QuestState>): QuestState => ({
  steps: [],
  done: false,
  completesItself: false,
  ...state,
});

function Live({ state: initial, onNote }: QuestTrackerProps) {
  const [state, setState] = useState(initial);
  return (
    <QuestTracker
      state={state}
      onNote={onNote}
      onDone={(done) => setState({ ...state, done })}
      onCount={(index, value) => {
        const steps = state.steps.map((item, i) =>
          i === index ? { ...item, value } : item,
        );
        setState({
          ...state,
          steps,
          done: steps.every((item) => item.value >= item.target),
        });
      }}
    />
  );
}

const meta = {
  title: "Sheet/Abilities/Parts/QuestTracker",
  component: Live,
  args: {
    state: quest({
      steps: [step("Wypite mikstury", 7, 10)],
      completesItself: true,
    }),
  },
} satisfies Meta<typeof Live>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Counter: Story = {};
export const TwoCounters: Story = {
  args: {
    state: quest({
      steps: [
        step("Zaklęte przedmioty", 5, 5),
        step("Odczarowane przedmioty", 2, 5),
      ],
      completesItself: true,
    }),
  },
};
export const FromTheSheet: Story = {
  args: {
    state: quest({
      steps: [step("INT", 36, 40, false), step("CHA", 41, 40, false)],
      completesItself: true,
    }),
  },
};
export const ByHand: Story = { args: { state: quest({}), onNote: () => {} } };
export const RewardWaits: Story = {
  args: { state: quest({ done: true, rewardWaits: true }) },
};
export const SomeoneElses: Story = {
  render: () => (
    <Stack gap="md">
      <QuestTracker state={quest({ steps: [step("Pokłony", 2, 4)] })} />
      <QuestTracker state={quest({ done: true })} />
    </Stack>
  ),
};
