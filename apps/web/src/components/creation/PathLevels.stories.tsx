import type { Meta, StoryObj } from "@storybook/react-vite";
import { PathLevels } from "./PathLevels";

const meta = {
  title: "Creation/Steps/PathLevels",
  component: PathLevels,
  args: { pathId: "classPath:wojownik:gladiator", values: null },
} satisfies Meta<typeof PathLevels>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Gladiator: Story = {};
export const Astromancy: Story = {
  args: { pathId: "classPath:druid:adept_astromancji" },
};
