import type { Meta, StoryObj } from "@storybook/react-vite";
import { PuBreakdownView } from "./PuBreakdownView";

const meta = {
  title: "Composites/PuBreakdown",
  component: PuBreakdownView,
  args: {
    general: { total: 24, spent: 20, remaining: 4 },
    basic: { total: 10, spent: 8, remaining: 2 },
    generalHint:
      "Punkty umiejętności do wydania na cechy, umiejętności i zdolności.",
    basicHint: "Punkty wyłącznie na umiejętności podstawowe.",
    paid: [
      { key: "c1", kind: "Cecha", name: "Siła (rozwój 10)", cost: "3 PU" },
      {
        key: "s1",
        kind: "Umiejętność",
        name: "Broń jednoręczna (2)",
        cost: "3 PU",
      },
      {
        key: "s2",
        kind: "Umiejętność",
        name: "Atletyka (3)",
        cost: "2 podst. + 1 PU",
        tone: "success",
      },
      {
        key: "s3",
        kind: "Umiejętność",
        name: "Spostrzegawczość (2)",
        cost: "2 podst.",
        tone: "success",
      },
      { key: "a1", kind: "Zdolność", name: "Szarża", cost: "2 PU" },
      {
        key: "r1",
        kind: "Receptura",
        name: "Mikstura leczenia",
        cost: "1 PU",
        tone: "accent",
      },
    ],
    free: [
      {
        key: "f1",
        kind: "Umiejętność",
        name: "Jeździectwo (1)",
        cost: "darmowe",
        tone: "success",
      },
      {
        key: "f2",
        kind: "Zdolność",
        name: "Okrzyk bojowy",
        cost: "darmowe",
        tone: "success",
      },
    ],
  },
} satisfies Meta<typeof PuBreakdownView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Overspent: Story = {
  args: { general: { total: 24, spent: 27, remaining: -3 } },
};
export const FreshCharacter: Story = {
  args: {
    general: { total: 12, spent: 0, remaining: 12 },
    basic: { total: 6, spent: 0, remaining: 6 },
    paid: [],
    free: [],
  },
};
