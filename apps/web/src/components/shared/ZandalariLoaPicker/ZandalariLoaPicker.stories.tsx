import type { ZandalariLoaId } from "@/domain/character/zandalariLoa";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ZandalariLoaPicker } from "./ZandalariLoaPicker";

const meta: Meta<typeof ZandalariLoaPicker> = {
  title: "Shared/Domain/ZandalariLoaPicker",
  component: ZandalariLoaPicker,
};
export default meta;

function Controlled({ initial }: { initial: ZandalariLoaId | null }) {
  const [value, setValue] = useState(initial);
  return <ZandalariLoaPicker value={value} onChange={setValue} />;
}

export const Empty: StoryObj = { render: () => <Controlled initial={null} /> };
export const Picked: StoryObj = {
  render: () => <Controlled initial="torga" />,
};
