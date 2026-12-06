import { buildAbilityBook } from "@/domain/abilities/abilityBook";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityBookBrowser } from "./AbilityBookBrowser";

const book = (remainingPu: number, opened = false) =>
  buildAbilityBook({
    classId: "class:druid",
    level: 6,
    derived: {
      unlockedSchools: opened ? { "abilitySchool:powietrze": ["path"] } : {},
      lostSchools: {},
      schoolMaxCircle: opened ? { "abilitySchool:powietrze": 2 } : {},
      schoolCircles: {},
    },
    ownedIds: new Set(["ability:odnowienie:orzezwienie"]),
    remainingPu,
  });

const meta = {
  title: "Composites/AbilityBookBrowser",
  component: AbilityBookBrowser,
  args: { sections: book(3), remainingPu: 3, onBuy: () => {} },
} satisfies Meta<typeof AbilityBookBrowser>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithOpenedBook: Story = {
  args: { sections: book(3, true) },
};
export const NoPuLeft: Story = {
  args: { sections: book(0), remainingPu: 0 },
};
export const NoBooks: Story = { args: { sections: [] } };
