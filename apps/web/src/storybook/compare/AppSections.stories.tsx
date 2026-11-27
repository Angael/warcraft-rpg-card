/**
 * Real app sections rendered with a mock character, side by side, to compare how different parts of the
 * app look (spacing, headers, cards, badges, inputs). Baseline for the redesign: screenshot before/after.
 */
import { AppSidebar } from "@/components/AppSidebar";
import { AppTopBar } from "@/components/shell/AppTopBar";
import { AbilitiesTab } from "@/components/tabs/AbilitiesTab";
import { BattleTab } from "@/components/tabs/BattleTab";
import { ClassTab } from "@/components/tabs/ClassTab";
import { EquipmentTab } from "@/components/tabs/EquipmentTab";
import { InfoTab } from "@/components/tabs/InfoTab";
import { StatsTab } from "@/components/tabs/StatsTab";
import { HomePage } from "@/pages/HomePage";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentType } from "react";
import { seedMockCharacter } from "../mockCharacter";

const meta = {
  title: "Compare/App sections",
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => {
      seedMockCharacter();
      return (
        <div style={{ padding: 24, maxWidth: 1320, margin: "0 auto" }}>
          <Story />
        </div>
      );
    },
  ],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const tab = (C: ComponentType): Story => ({ render: () => <C /> });

export const Home = tab(HomePage);
export const TopBar = tab(AppTopBar);
export const Sidebar: Story = {
  render: () => (
    <div style={{ maxWidth: 340 }}>
      <AppSidebar
        activeTab="info"
        onOpenBattle={() => {}}
        onOpenNotes={() => {}}
      />
    </div>
  ),
};
export const Info = tab(InfoTab);
export const Battle = tab(BattleTab);
export const Stats = tab(StatsTab);
export const ClassAndPath = tab(ClassTab);
export const Equipment = tab(EquipmentTab);
export const Abilities = tab(AbilitiesTab);
