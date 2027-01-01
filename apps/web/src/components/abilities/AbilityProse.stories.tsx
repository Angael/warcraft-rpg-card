import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityProse } from "./AbilityProse";

const poisons = handbookAbility("ability:zabojstwo:trucizny_na_bronie");

const meta = {
  title: "Sheet/Abilities/Parts/AbilityProse",
  component: AbilityProse,
  args: { text: "", values: null },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AbilityProse>;
export default meta;
type Story = StoryObj<typeof meta>;

export const HeadingsAndLists: Story = {
  args: {
    text: "otrzymujesz wybrany efekt i wywołujesz Uśpienie (10) u celu.\n\n### Awanse (2)\n\n- 1d8+1/10 INT obrażeń od ognia\n- Zasięg rośnie o 2 j.",
  },
};
/** The table the text calls "tabela poniżej". */
export const WithTable: Story = {
  args: { text: "Trucizny z tabeli poniżej.", tables: poisons?.tables },
};
/** Bought at level 5, three levels ago. */
export const Advances: Story = {
  args: {
    text: handbookAbility("ability:dzikosc:forma_wrony")?.description ?? "",
    advances: { from: 5, count: 3 },
  },
};
