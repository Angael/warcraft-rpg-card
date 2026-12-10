import type { Meta, StoryObj } from "@storybook/react-vite";
import { Info, Trash2 } from "lucide-react";
import { Badge, Group, IconButton, Stack, Text, Tooltip } from "../index";

const meta = {
  title: "Shared/Overlays/Tooltip",
  component: Tooltip,
  args: {
    label: "Usuń z chmury",
    children: (
      <IconButton aria-label="Usuń z chmury" tooltip={null} tone="danger">
        <Trash2 size={16} />
      </IconButton>
    ),
  },
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["compact", "sm", "md", "lg", "xl"],
    },
    placement: {
      control: "select",
      options: ["top", "bottom", "left", "right", "top-start", "bottom-start"],
    },
  },
  parameters: { layout: "centered" },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

/** One line hint. On an IconButton itself prefer its `tooltip` prop; the wrapper form is for any trigger. */
export const Compact: Story = {};

/** Rules text on an inline value (`wrap="dotted"` marks it as explained). */
export const Explanation: Story = {
  args: {
    wrap: "dotted",
    children: "115%",
    label:
      "Współczynnik doświadczenia: procent PD, które postać faktycznie otrzymuje. Zależy od rasy i pochodzenia.",
  },
};

/** Structured card: title + badge + text + footer. */
export const Structured: Story = {
  args: {
    wrap: "dotted",
    children: "• Zdolność: Ognista Kula",
    kicker: "Zdolność · Ogień",
    title: "Ognista Kula",
    aside: (
      <Badge size="xs" tone="success">
        Aktywna
      </Badge>
    ),
    label:
      "Wystrzeliwujesz kulę ognia, która zadaje 2k6 obrażeń od ognia celowi w zasięgu 20 m.\nKoszt: 3 Energii.",
    footer: "Ścieżka: Mag Ognia · poziom 2",
  },
};

/** Formula breakdown: value + how it was computed. */
export const Formula: Story = {
  args: {
    wrap: "dotted",
    children: "14",
    size: "sm",
    title: "Obrona = 10 + ZRC/2 + pancerz",
    label: "10 (bazowa)\n+3 (Zręczność 6 / 2)\n+1 (skórzana zbroja)",
  },
};

/** Custom body, scrollable: what the wiki link preview uses. */
export const RichPreview: Story = {
  args: {
    wrap: "dotted",
    children: "Krasnolud",
    size: "xl",
    maxHeight: 280,
    content: (
      <Stack gap="xs">
        <Text size="xs" uppercase weight="bold" color="muted">
          Rasa
        </Text>
        <Text weight="bold" size="lg">
          Krasnolud
        </Text>
        {Array.from({ length: 6 }, (_, i) => (
          <Text key={i} size="sm">
            Krasnoludy z Ironforge to lud górników, kowali i odkrywców. Akapit{" "}
            {i + 1} — długa treść przewija się wewnątrz karty zamiast wychodzić
            poza ekran.
          </Text>
        ))}
      </Stack>
    ),
  },
};

export const AllSizes: Story = {
  render: () => (
    <Group gap="lg">
      {(["compact", "sm", "md", "lg", "xl"] as const).map((size) => (
        <Tooltip
          key={size}
          size={size}
          title={size === "compact" ? undefined : `size="${size}"`}
          label="Ta sama powierzchnia, ten sam cień i strzałka — zmienia się tylko gęstość i szerokość."
        >
          <IconButton aria-label={size} tooltip={null} variant="light">
            <Info size={16} />
          </IconButton>
        </Tooltip>
      ))}
    </Group>
  ),
};
