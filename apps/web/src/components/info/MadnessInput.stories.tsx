import { SimpleGrid, Stack, TextPad, UiTile } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { MadnessField, MadnessMeter } from "./MadnessInput";

function MadnessTile({
  initial,
  threshold,
}: {
  initial: number;
  threshold?: number;
}) {
  const [value, setValue] = useState(initial);
  return (
    <UiTile
      title="Szaleństwo i Obłęd"
      titleIcon={<Sparkles size={18} />}
      rightSection={
        <MadnessField value={value} onChange={setValue} threshold={threshold} />
      }
    >
      <Stack gap="md">
        <MadnessMeter value={value} threshold={threshold} />
        <SimpleGrid minColWidth={240}>
          <TextPad
            label="Fobie"
            placeholder="Brak"
            minRows={1}
            value=""
            onChange={() => {}}
          />
          <TextPad
            label="Manie"
            placeholder="Brak"
            minRows={1}
            value=""
            onChange={() => {}}
          />
        </SimpleGrid>
      </Stack>
    </UiTile>
  );
}

const meta = {
  title: "Sheet/Info/Madness",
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

/** Próg Obłędu raised to 125 by a grant (Przegniły Umysł): 112 is not insane yet. */
export const RaisedThreshold: Story = {
  args: { initial: 112, threshold: 125 },
};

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
