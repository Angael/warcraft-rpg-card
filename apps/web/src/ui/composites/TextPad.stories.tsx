import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { TextPad } from "./TextPad";

const meta = {
  title: "Shared/Composites/TextPad",
  component: TextPad,
  args: {
    label: "Fobie",
    placeholder: "Brak",
    value: "Ciasne jaskinie.\nPająki większe od psa.",
    onChange: () => {},
  },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <TextPad {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof TextPad>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {};
export const Empty: Story = { args: { value: "", minRows: 1 } };

const WEIGHT = /\d+(?:,\d+)?\s*j\b/g;
const STAT = /INT\/15/g;
/** Marks: highlighted while editing; while reading "INT/15" shows its value, hover explains. */
export const WithMarks: Story = {
  args: {
    label: "Plecak",
    hideLabel: true,
    minRows: 4,
    value:
      "Kostur 1 j\nCzapka Pogromcy 0,5 j, świeci przez INT/15 godzin\nProwiant na 4 dni",
    marks: (value: string) =>
      [
        ...[...value.matchAll(WEIGHT)].map((m) => ({
          start: m.index,
          end: m.index + m[0].length,
          tone: "info" as const,
          tooltip: "Waga, liczona do obciążenia",
        })),
        ...[...value.matchAll(STAT)].map((m) => ({
          start: m.index,
          end: m.index + m[0].length,
          tone: "accent" as const,
          display: "3",
          tooltip: "Intelekt 45 / 15 = 3",
        })),
      ].sort((a, b) => a.start - b.start),
  },
};

/** Inside a list row: no frame or rules; a mark may be a control (here a button) while reading. */
export const InlineWithControl: Story = {
  args: {
    label: "Opis",
    hideLabel: true,
    variant: "inline",
    minRows: 1,
    value: "Świeci w ciemności. +2 SPT, gdy jest noc.",
    marks: (value: string) => {
      const start = value.indexOf("+2 SPT");
      return [
        {
          start,
          end: start + 6,
          tone: "magic" as const,
          control: () => <button type="button">+2 SPT</button>,
        },
      ];
    },
  },
};
