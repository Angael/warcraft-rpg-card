import type { Meta, StoryObj } from "@storybook/react-vite";
import { WizardRail } from "./WizardRail";

const meta = {
  title: "Creation/WizardRail",
  component: WizardRail,
  args: {
    active: 3,
    canOpen: (index) => index <= 3,
    onOpen: () => {},
    onBack: () => {},
    onNext: () => {},
    missing: null,
    steps: [
      { title: "Rasa", pick: { id: "race:gnomy", name: "Gnomy" } },
      { title: "Pochodzenie", skipped: true },
      { title: "Klasa", pick: { id: "class:mnich", name: "Mnich" } },
      { title: "Ścieżka" },
      { title: "Cechy" },
      { title: "Podsumowanie" },
    ],
  },
} satisfies Meta<typeof WizardRail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HalfWay: Story = {};
export const Start: Story = {
  args: {
    active: 0,
    canOpen: () => false,
    onBack: undefined,
    missing: "Wybierz rasę",
    steps: meta.args.steps.map(({ title }) => ({ title })),
  },
};
/** The last step ends the wizard. */
export const LastStep: Story = { args: { active: 5, onCreate: () => {} } };
