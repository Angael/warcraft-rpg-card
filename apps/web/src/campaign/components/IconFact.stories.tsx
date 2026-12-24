import type { Meta, StoryObj } from "@storybook/react-vite";
import { Shield } from "lucide-react";
import { IconFact } from "./IconFact";

const meta = {
  title: "Composites/Campaign/IconFact",
  component: IconFact,
  args: { icon: Shield, label: "Pancerz", children: 4 },
} satisfies Meta<typeof IconFact>;
export default meta;

export const Armor: StoryObj<typeof meta> = {};
