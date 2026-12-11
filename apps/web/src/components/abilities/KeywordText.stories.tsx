import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityTypeTags } from "./KeywordText";

const meta = {
  title: "Sheet/Abilities/Parts/AbilityTypeTags",
  component: AbilityTypeTags,
  args: { value: "pocisk, grad (3), spowolnienie (2, 4)" },
} satisfies Meta<typeof AbilityTypeTags>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Tags: Story = {};
export const UnknownTag: Story = { args: { value: "pocisk, coś innego" } };
