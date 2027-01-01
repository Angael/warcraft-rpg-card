import { classArt } from "@/components/shared/handbookArt";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CharacterCard } from "./CharacterCard";

const meta = {
  title: "Home/CharacterCard",
  component: CharacterCard,
  args: {
    name: "Grokka Pieśń Burzy",
    raceId: "race:orkowie",
    classId: "class:szaman",
    savedAt: "2026-11-28T19:42:00.000Z",
    onSelect: () => {},
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 300 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CharacterCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Active: Story = { args: { isCurrent: true, savedAt: undefined } };
export const Cloud: Story = {
  args: {
    name: "Fizzle Iskrownik",
    raceId: "race:gnomy",
    classId: "class:majster",
    onDelete: () => {},
  },
};
export const Exportable: Story = {
  args: { onDelete: () => {}, onExport: () => {} },
};
export const Loading: Story = { args: { isLoading: true } };
export const LongName: Story = {
  args: {
    name: "Lady Seraphine z Wysokiego Kamienia",
    raceId: "race:ludzie",
    classId: "class:paladyn",
  },
};
export const NoArt: Story = {
  args: { name: "Bezimienny", raceId: "?", classId: "?" },
};
export const InCampaign: Story = {
  args: { campaign: "Testwood", campaignInCombat: true, isCurrent: true },
};
export const InCampaignWithCover: Story = {
  args: {
    campaign: "Cienie Northrend",
    campaignCoverUrl: classArt("class:mag"),
  },
};
