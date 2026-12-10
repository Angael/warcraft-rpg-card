import type { Meta, StoryObj } from "@storybook/react-vite";
import { OtherActionsTile } from "./OtherActionsTile";

const meta: Meta<typeof OtherActionsTile> = {
  title: "Sheet/Battle/OtherActionsTile",
  component: OtherActionsTile,
};
export default meta;

export const Default: StoryObj<typeof meta> = {};
