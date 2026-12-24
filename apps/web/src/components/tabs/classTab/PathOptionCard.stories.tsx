import type { Meta, StoryObj } from "@storybook/react-vite";
import { PathOptionCard } from "./PathOptionCard";

const meta = {
  title: "Sheet/Class/PathOptionCard",
  component: PathOptionCard,
  args: { entryId: "pathOption:wojownik:gladiator:1:zawodowiec" },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 640 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PathOptionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BonusOption: Story = {};

export const WithAbility: Story = {
  args: { entryId: "pathOption:druid:druid_kla:9:druidyczny_sen" },
};

export const Talent: Story = {
  args: { entryId: "talent:wojownik:5:krzykacz" },
};

export const AbilityOrPoints: Story = {
  args: { entryId: "pathOption:lotr:truciciel:21:niesamowity_konsument" },
};

export const Selectable: Story = {
  args: {
    entryId: "pathOption:wojownik:gladiator:4:specjalizacja_topory",
    selected: true,
    onToggle: () => {},
  },
};

/** Points the app does not count. */
export const Manual: Story = {
  args: { entryId: "pathOption:wojownik:berserker:23:niepohamowany_szal" },
};

/** The app asks and counts a part of it. */
export const PartlyManual: Story = {
  args: { entryId: "pathOption:majster:inzynieria_plagi:12:duma_konstruktora" },
};
