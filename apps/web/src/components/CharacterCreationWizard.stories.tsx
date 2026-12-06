import type { Meta, StoryObj } from "@storybook/react-vite";
import { CharacterCreationWizard } from "./CharacterCreationWizard";

const meta = {
  title: "Composites/CharacterCreationWizard",
  component: CharacterCreationWizard,
  args: { onComplete: () => {} },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof CharacterCreationWizard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The whole wizard (steps render from WizardStepContent). */
export const Default: Story = {};
