import type { Meta, StoryObj } from "@storybook/react-vite";
import { Group, SimpleGrid, Stack, Text } from "../index";

const meta = { title: "Foundations/Tokens" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const HUES = [
  "gray",
  "red",
  "orange",
  "yellow",
  "green",
  "teal",
  "blue",
  "indigo",
  "grape",
];
const SHADES = ["0", "1", "2", "3", "5", "6", "7", "8", "9"];

const Swatch = ({ name }: { name: string }) => (
  <Stack gap={4} align="center">
    <div
      style={{
        width: 44,
        height: 32,
        borderRadius: 6,
        border: "1px solid var(--line)",
        background: `var(${name}, repeating-linear-gradient(45deg,#eee 0 4px,#fff 4px 8px))`,
      }}
    />
    <Text size="xs" c="dimmed">
      {name.replace("--c-", "")}
    </Text>
  </Stack>
);

export const Palette: Story = {
  render: () => (
    <Stack gap="lg">
      <Text size="sm" c="dimmed">
        Striped = shade not defined (add to tokens.css only when needed).
      </Text>
      {HUES.map((h) => (
        <Group key={h} gap="sm">
          {SHADES.map((s) => (
            <Swatch key={s} name={`--c-${h}-${s}`} />
          ))}
        </Group>
      ))}
    </Stack>
  ),
};

export const Surfaces: Story = {
  render: () => (
    <SimpleGrid minColWidth={180}>
      {[
        ["--ink", "color"],
        ["--ink-soft", "color"],
        ["--ink-muted", "color"],
        ["--ink-faint", "color"],
        ["--link", "color"],
        ["--surface", "bg"],
        ["--surface-2", "bg"],
        ["--surface-card", "bg"],
        ["--surface-float", "bg"],
      ].map(([v, kind]) => (
        <Stack key={v} gap={6}>
          <div
            style={{
              height: 56,
              borderRadius: 12,
              border: "1px solid var(--line)",
              background: kind === "bg" ? `var(${v})` : `var(${v})`,
            }}
          />
          <Text size="xs">{v}</Text>
        </Stack>
      ))}
    </SimpleGrid>
  ),
};

export const Typography: Story = {
  render: () => (
    <Stack gap="xs">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
        <Text key={s} size={s}>
          {s} — Szybki brązowy wilk przeskoczył nad leniwym orkiem
        </Text>
      ))}
    </Stack>
  ),
};

export const Spacing: Story = {
  render: () => (
    <Stack gap="xs">
      {["xs", "sm", "md", "lg", "xl"].map((s) => (
        <Group key={s} gap="sm">
          <Text size="xs" w={24}>
            {s}
          </Text>
          <div
            style={{
              width: `var(--sp-${s})`,
              height: 14,
              background: "var(--c-orange-6)",
            }}
          />
        </Group>
      ))}
    </Stack>
  ),
};
