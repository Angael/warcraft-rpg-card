import { Stack, Text } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { ExperienceSummary, MAX_LEVEL } from "./ExperienceSummary";

type Props = ComponentProps<typeof ExperienceSummary>;

const noop = () => {};
const handlers = {
  onSetExperience: noop,
  onAddExperience: noop,
  onOpenPuDetails: noop,
  onOpenClassTab: noop,
};

const meta = {
  title: "Sheet/Info/ExperienceSummary",
  component: ExperienceSummary,
  args: {
    level: 8,
    currentXP: 111.3,
    nextLevelXP: 250,
    generalPu: 0,
    basicPu: 0,
    pendingPathDecisions: 0,
    pendingTalentDecisions: 0,
    ...handlers,
  },
  argTypes: {
    level: { control: { type: "number", min: 1, max: MAX_LEVEL } },
  },
} satisfies Meta<typeof ExperienceSummary>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Single-state stories render at the Info tab's experience column width. */
const column: Story["decorators"] = [
  (Story) => (
    <div style={{ maxWidth: 560 }}>
      <Story />
    </div>
  ),
];

/** Everything spent, nothing pending: just level + progress. */
export const AllSpent: Story = { decorators: column };

/** New character: XP at 0, both pools untouched, a path bonus waiting. */
export const FreshCharacter: Story = {
  decorators: column,
  args: {
    level: 1,
    currentXP: 0,
    nextLevelXP: 75,
    generalPu: 5,
    basicPu: 3,
    pendingPathDecisions: 1,
  },
};

export const UnspentPu: Story = {
  decorators: column,
  args: { generalPu: 4 },
};

export const OverspentPu: Story = {
  decorators: column,
  args: { generalPu: -2, basicPu: 1 },
};

export const PendingDecisions: Story = {
  decorators: column,
  args: {
    pendingPathDecisions: 2,
    pendingTalentDecisions: 5,
    pendingStartingDecisions: 1,
  },
};

/** Every to-do at once (wrapping check). */
export const Everything: Story = {
  decorators: column,
  args: {
    generalPu: 12,
    basicPu: 3,
    pendingPathDecisions: 1,
    pendingTalentDecisions: 2,
  },
};

export const AlmostLevelUp: Story = {
  decorators: column,
  args: { currentXP: 249.5 },
};

export const MaxLevel: Story = {
  decorators: column,
  args: { level: MAX_LEVEL, currentXP: 1234.5, nextLevelXP: 0 },
};

/** As on the desktop Info tab: the grid row stretches the tile to the identity table's height. */
export const StretchedInRow: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 640px)",
        gap: 16,
        padding: 24,
      }}
    >
      <div style={{ height: 240, display: "grid" }}>
        <ExperienceSummary
          {...args}
          level={10}
          currentXP={190}
          nextLevelXP={300}
        />
      </div>
      <div style={{ height: 240, display: "grid" }}>
        <ExperienceSummary
          {...args}
          level={10}
          currentXP={190}
          nextLevelXP={300}
          generalPu={4}
          pendingTalentDecisions={1}
        />
      </div>
    </div>
  ),
};

const widthStates: { name: string; args: Partial<Props> }[] = [
  { name: "Spent", args: {} },
  {
    name: "Fresh",
    args: {
      level: 1,
      currentXP: 0,
      nextLevelXP: 75,
      generalPu: 5,
      basicPu: 3,
      pendingPathDecisions: 1,
    },
  },
  {
    name: "Everything",
    args: {
      level: 12,
      currentXP: 199.99,
      nextLevelXP: 350,
      generalPu: -2,
      basicPu: 3,
      pendingPathDecisions: 1,
      pendingTalentDecisions: 2,
    },
  },
];

/** Every key state at the widths the tile gets: phone, side column, info-tab column, full width. */
export const Widths: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <Stack gap="xl" style={{ padding: 24 }}>
      {[300, 380, 520, 820].map((width) => (
        <Stack key={width} gap="xs">
          <Text size="xs" color="muted" weight="bold" uppercase>
            {width}px
          </Text>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(auto-fill, ${width}px)`,
              gap: 16,
              alignItems: "start",
            }}
          >
            {widthStates.map((state) => (
              <ExperienceSummary key={state.name} {...args} {...state.args} />
            ))}
          </div>
        </Stack>
      ))}
    </Stack>
  ),
};
