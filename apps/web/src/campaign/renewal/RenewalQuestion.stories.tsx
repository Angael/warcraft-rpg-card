import type { Meta, StoryObj } from "@storybook/react-vite";
import { RenewalQuestionView } from "./RenewalQuestion";

const meta = {
  title: "Overlays/RenewalQuestion",
  component: RenewalQuestionView,
  parameters: { layout: "fullscreen" },
  args: { onAnswer: () => {}, onLater: () => {} },
} satisfies Meta<typeof RenewalQuestionView>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Asked once, before the day's first fight. */
export const Day: Story = {
  args: {
    text: {
      ruleId: "ability:pandareni:wielki_apetyt",
      source: "Wielki apetyt",
      question: "Czy twoja postać jest najedzona?",
      yes: "Energia +1 przez 4 tury",
      no: "Bez zmian",
    },
  },
};
/** Asked in the turn; here "no" is the answer that pays. */
export const Turn: Story = {
  args: {
    text: {
      ruleId: "ability:cien:forma_cienia",
      source: "Forma Cienia",
      question: "Czy jesteś w Formie Cienia?",
      yes: "Bez zmian",
      no: "Energia +1",
    },
  },
};
/** The longest question, and an answer that gives to several pools. */
export const Long: Story = {
  args: {
    text: {
      ruleId: "pathOption:majster:inzynieria_plagi:12:duma_konstruktora",
      source: "Duma konstruktora",
      question:
        "Czy kontrolujesz co najmniej 6 istot przywołanych lub mechanizmów?",
      yes: "Zdrowie +1, Energia +1, Kondycja +1",
      no: "Bez zmian",
    },
  },
};
export const Failed: Story = { args: { ...Turn.args, failed: true } };
