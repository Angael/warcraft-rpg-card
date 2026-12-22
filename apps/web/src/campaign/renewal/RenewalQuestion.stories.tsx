import type { Meta, StoryObj } from "@storybook/react-vite";
import { RenewalQuestionView } from "./RenewalQuestion";

const meta = {
  title: "Overlays/RenewalQuestion",
  component: RenewalQuestionView,
  parameters: { layout: "fullscreen" },
  args: {
    ruleId: "ability:pandareni:wielki_apetyt",
    onAnswer: () => {},
    onLater: () => {},
  },
} satisfies Meta<typeof RenewalQuestionView>;
export default meta;

export const Fed: StoryObj<typeof meta> = {};
export const Failed: StoryObj<typeof meta> = { args: { failed: true } };
