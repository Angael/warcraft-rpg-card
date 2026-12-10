import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stepper } from "./Stepper";

const noop = () => {};

const meta = {
  title: "Composites/Stepper",
  component: Stepper,
  args: {
    "aria-label": "Decyzje ścieżki",
    unit: "lvl",
    current: 9,
    steps: [
      {
        key: "1",
        at: 1,
        state: "auto",
        value: "Furia bitewna",
        details: "Szczegóły zdolności.",
        detailsTitle: "Poziom 1",
      },
      {
        key: "4",
        at: 4,
        state: "done",
        value: "Krzykacz",
        details: "Wybrane opcje i ich efekty.",
        onClick: noop,
      },
      {
        key: "7",
        at: 7,
        state: "pending",
        value: "Wybierz",
        onClick: noop,
      },
      {
        key: "11",
        at: 11,
        state: "locked",
        details: "Co da poziom 11.",
        detailsTitle: "Poziom 11 · później",
      },
      { key: "16", at: 16, state: "locked" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420 }}>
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
      state: "locked" as const,
    })),
  },
};
