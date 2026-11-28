import { SimpleGrid, Stack, Textarea, UiTile } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { MadnessField, MadnessMeter } from "./MadnessInput";

function MadnessTile({ initial }: { initial: number }) {
  const [value, setValue] = useState(initial);
  return (
    <UiTile
      title="Szaleństwo i Obłęd"
      titleIcon={<Sparkles size={18} />}
      rightSection={<MadnessField value={value} onChange={setValue} />}
    >
      <Stack gap="md">
        <MadnessMeter value={value} />
        <SimpleGrid minColWidth={240}>
          <Textarea
            label="Fobie"
            placeholder="Opisz fobie postaci..."
            minRows={2}
          />
          <Textarea
            label="Manie"
            placeholder="Opisz manie postaci..."
            minRows={2}
          />
        </SimpleGrid>
      </Stack>
    </UiTile>
  );
}

const meta = {
  title: "Sheet/Madness",
  component: MadnessTile,
  args: { initial: 12 },
} satisfies Meta<typeof MadnessTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Calm: Story = {};
export const Mania: Story = { args: { initial: 40 } };
export const TwoManias: Story = { args: { initial: 70 } };
/** Past the threshold: Obłęd penalty and the extra d100 badge appear. */
export const Insane: Story = { args: { initial: 112 } };

/** Header stepper on a phone-width tile. */
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 340 }}>
        <Story />
      </div>
    ),
  ],
  args: { initial: 66 },
};
