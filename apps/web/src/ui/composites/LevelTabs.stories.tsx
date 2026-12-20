import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, Stack, Text } from "../primitives";
import { LevelTabs } from "./LevelTabs";

const noop = () => {};
const option = (name: string, text: string) => (
  <Card padding="sm">
    <Stack gap="xs">
      <Text size="sm" weight="semibold">
        {name}
      </Text>
      <Text size="sm" color="muted">
        {text}
      </Text>
    </Stack>
  </Card>
);

const meta = {
  title: "Shared/Composites/LevelTabs",
  component: LevelTabs,
  args: {
    "aria-label": "Decyzje ścieżki",
    unit: "lvl",
    current: 9,
    steps: [
      {
        key: "1",
        at: 1,
        state: "auto",
        title: "Furia bitewna",
        content: option("Furia bitewna", "Przyznana na start ścieżki."),
      },
      {
        key: "4",
        at: 4,
        state: "done",
        title: "Krzykacz",
        content: option("Krzykacz", "Wybrana opcja i jej efekty."),
        action: { label: "Zmień wybór", onClick: noop },
      },
      {
        key: "7",
        at: 7,
        state: "pending",
        title: "Do wyboru: Tarcze lub Topory",
        content: (
          <Stack gap="xs">
            {option("Tarcze", "Blok rośnie o 5.")}
            {option("Topory", "Atak toporem rani mocniej.")}
          </Stack>
        ),
        action: { label: "Wybierz", onClick: noop },
      },
      {
        key: "11",
        at: 11,
        state: "locked",
        title: "Mistrz Areny",
        content: option("Mistrz Areny", "Co da poziom 11."),
      },
      { key: "16", at: 16, state: "locked", title: "1 z 4 zdolności" },
    ],
  },
} satisfies Meta<typeof LevelTabs>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Wide: tabs down the left edge. */
export const Playground: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 640 }}>
        <Story />
      </div>
    ),
  ],
};
/** Narrow: tabs across the top. */
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
};

/** All unlocked choices made, previewing the next level. */
export const NextLevel: Story = {
  decorators: Narrow.decorators,
  args: {
    current: 10,
    steps: [
      ...meta.args.steps.map((step) =>
        step.at === 7
          ? { key: "7", at: 7, state: "done" as const, title: "Tarcze" }
          : step,
      ),
      { key: "22", at: 22, state: "locked", title: "1 z 4 zdolności" },
    ],
  },
};
