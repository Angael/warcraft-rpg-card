import { buildAbilityBook } from "@/domain/abilities/abilityBook";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { BookOfferCard } from "./BookOfferCard";

const offers = buildAbilityBook({
  classId: "class:wojownik",
  level: 1,
  derived: {
    unlockedSchools: {},
    lostSchools: {},
    schoolMaxCircle: {},
    schoolCircles: {},
  },
  ownedIds: new Set(["ability:orez:heroiczny_cios"]),
  remainingPu: 1,
}).flatMap((section) => section.circles.flatMap((circle) => circle.offers));

const find = (pick: (o: (typeof offers)[number]) => boolean) => {
  const found = offers.find(pick);
  if (!found) throw new Error("no such offer");
  return found;
};

const meta = {
  title: "Composites/BookOfferCard",
  component: BookOfferCard,
  args: { onBuy: () => {}, offer: find((o) => o.state.kind === "open") },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BookOfferCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  args: {
    offer: find((o) => o.state.kind === "open" && o.state.affordable),
  },
};
export const TooExpensive: Story = {
  args: {
    offer: find((o) => o.state.kind === "open" && !o.state.affordable),
  },
};
export const WithRequirements: Story = {
  args: {
    offer: find(
      (o) => o.state.kind === "open" && o.ability.requirements.length > 0,
    ),
  },
};
export const Owned: Story = {
  args: { offer: find((o) => o.state.kind === "owned") },
};
export const Locked: Story = {
  args: { offer: find((o) => o.state.kind === "locked") },
};
