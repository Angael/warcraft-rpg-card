import type { Meta, StoryObj } from "@storybook/react-vite";
import { FlaskConical, Leaf, ScrollText } from "lucide-react";
import { Tabs, Text, TextInput } from "../index";

const meta = {
  title: "Shared/Primitives/Tabs",
  component: Tabs,
  args: {
    "aria-label": "Alchemia",
    tabs: [
      {
        value: "ingredients",
        label: "Składniki",
        icon: <Leaf size={14} />,
        // Text typed here survives a look at another tab.
        content: <TextInput label="Szukaj" />,
      },
      {
        value: "recipes",
        label: "Mikstury",
        icon: <FlaskConical size={14} />,
        content: <Text>Lista mikstur.</Text>,
      },
      {
        value: "quests",
        label: "Zadania księgi",
        icon: <ScrollText size={14} />,
        content: <Text>Lista zadań.</Text>,
      },
    ],
  },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
