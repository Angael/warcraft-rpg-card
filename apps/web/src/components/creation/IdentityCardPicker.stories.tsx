import {
  classOptions,
  originOptionsOf,
} from "@/domain/character/creationOptions";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { IdentityCardPicker } from "./IdentityCardPicker";

function Demo({ options }: { options: { id: string; name: string }[] }) {
  const [value, setValue] = useState(options[0]?.id ?? "");
  return (
    <IdentityCardPicker
      label="Wybór"
      options={options}
      value={value}
      onChange={setValue}
    />
  );
}

const meta = {
  title: "Creation/Steps/IdentityCardPicker",
  component: Demo,
  args: { options: classOptions() },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Classes: Story = {};
export const HumanOrigins: Story = {
  args: { options: originOptionsOf("race:ludzie") },
};
