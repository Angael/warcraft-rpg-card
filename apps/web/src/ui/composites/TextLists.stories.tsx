import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack, Text } from "../primitives";
import { InlineList, MarkerList } from "./TextLists";

const meta = {
  title: "Shared/Composites/TextLists",
  component: MarkerList,
  args: { children: null },
} satisfies Meta<typeof MarkerList>;
export default meta;
type Story = StoryObj<typeof meta>;

const SKILLS = [
  "Atletyka",
  "Jeździectwo",
  "Walka bronią jednoręczną",
  "Zastraszanie",
  "Przetrwanie",
  "Wiedza: Kalimdor",
];

export const Markers: Story = {
  render: () => (
    <Stack gap="sm" style={{ maxWidth: 640 }}>
      <Text size="sm" weight="semibold">
        Umiejętności
      </Text>
      <MarkerList tone="success" minColumnWidth={200}>
        {SKILLS.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </MarkerList>
    </Stack>
  ),
};

export const Inline: Story = {
  render: () => (
    <InlineList label="Powiązane">
      <a href="#a">Gnomy</a>
      <a href="#b">Gnomeregan</a>
      <a href="#c">Majster</a>
      <a href="#d">i 3 więcej</a>
    </InlineList>
  ),
};
