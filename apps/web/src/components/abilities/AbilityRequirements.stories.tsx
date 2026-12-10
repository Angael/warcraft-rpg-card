import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityRequirements } from "./AbilityRequirements";

const meta = {
  title: "Sheet/Abilities/Parts/AbilityRequirements",
  component: AbilityRequirements,
  args: {
    requirements: [
      "Nie można wykupić, jeśli wykupiono „Astrologia” i „Zielone usta”",
      "wykupione przynajmniej 2 różne zwierzęce formy",
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
} satisfies Meta<typeof AbilityRequirements>;
export default meta;
type Story = StoryObj<typeof meta>;

/** An exclusion (red, italic) and a need, as the ability book shows them before buying. */
export const ExclusionAndNeed: Story = {};
/** One is not met; "poziom 5" comes from the ability's level, not its requirement texts. */
export const Unmet: Story = {
  args: {
    unmet: [
      { text: "wykupione przynajmniej 2 różne zwierzęce formy" },
      { text: "poziom 5" },
    ],
  },
};
/** One plain requirement. */
export const Single: Story = {
  args: { requirements: ["zdolność „Oplątujące korzenie”"] },
};
