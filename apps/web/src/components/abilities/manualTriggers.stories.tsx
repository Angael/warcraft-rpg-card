import type { Meta, StoryObj } from "@storybook/react-vite";
import { RolledLines } from "./manualTriggers";

/** The toast body of a fired trigger or a use: notes, and each dice gain with its roll editable. */
const meta = {
  title: "Sheet/Abilities/RolledLines",
  component: RolledLines,
  args: {
    inFight: false,
    lines: [
      "1d4+1: wypadło 4, +4 Energia (Zdana Koncentracja)",
      "Większa Parada: koniec (zużyty)",
    ],
    rolls: [
      {
        trigger: "talent:x:koncentracja:0",
        gainIndex: 0,
        entryId: "talent:x:koncentracja",
        dice: "1d4+1",
        rolled: 4,
        applied: 4,
        label: "Energia",
        target: { field: "energy" },
      },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RolledLines>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Rolled: Story = {};
/** The pool's maximum cut the roll: 5 rolled, 2 added. */
export const CutByMaximum: Story = {
  args: {
    lines: [],
    rolls: [{ ...meta.args.rolls[0], rolled: 5, applied: 2 }],
  },
};
