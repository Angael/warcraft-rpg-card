import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stepper } from "./Stepper";

const noop = () => {};

const meta = {
  title: "Composites/Stepper",
  component: Stepper,
  args: {
    "aria-label": "Decyzje ścieżki",
    current: 9,
    steps: [
      {
        key: "1",
        at: 1,
        label: "Poziom 1",
        state: "auto",
        status: "Automatycznie",
        value: "Furia bitewna",
        details: "Szczegóły zdolności.",
      },
      {
        key: "4",
        at: 4,
        label: "Poziom 4",
        state: "done",
        value: "+4 CHA · Dodatkowy Gniew",
        details: "Wybrane opcje i ich efekty.",
        onClick: noop,
      },
      {
        key: "7",
        at: 7,
        label: "Poziom 7",
        state: "pending",
        status: "Do wyboru",
        value: "Wybierz",
        onClick: noop,
      },
      { key: "11", at: 11, label: "Poziom 11", state: "locked" },
      { key: "16", at: 16, label: "Poziom 16", state: "locked" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 440 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
/** Level 2 with the first milestone at 5: the rail is 40% of the way there. */
export const BeforeFirst: Story = {
  args: {
    current: 2,
    steps: [5, 10, 15, 20, 25].map((at) => ({
      key: String(at),
      at,
      label: `Poziom ${at}`,
      state: "locked" as const,
    })),
  },
};
