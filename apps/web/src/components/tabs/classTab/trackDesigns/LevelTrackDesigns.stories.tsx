import { type StepperProps, UiTile } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { GitBranchPlus, Sparkles } from "lucide-react";
import type { ComponentType } from "react";
import { BannerTrack } from "./BannerTrack";
import { CardHandTrack } from "./CardHandTrack";
import { DialTrack } from "./DialTrack";
import { LedgerTrack } from "./LedgerTrack";
import { XpBarTrack } from "./XpBarTrack";
import { gladiatorTracks } from "./gladiatorTracks";

/** The class tab's two tracks side by side (stacked on a phone), as on the sheet. */
function Board({
  design: Design,
  level,
}: {
  design: ComponentType<StepperProps>;
  level: number;
}) {
  const { path, talents } = gladiatorTracks(level, (what) =>
    console.info(`pick: ${what}`),
  );
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
        gap: 16,
        alignItems: "start",
      }}
    >
      <UiTile
        title="Decyzje ścieżki"
        titleIcon={<GitBranchPlus size={18} />}
        collapsible={false}
      >
        <Design
          aria-label="Decyzje ścieżki"
          unit="lvl"
          current={level}
          steps={path}
        />
      </UiTile>
      <UiTile
        title="Talenty"
        titleIcon={<Sparkles size={18} />}
        collapsible={false}
      >
        <Design
          aria-label="Talenty"
          unit="lvl"
          current={level}
          steps={talents}
        />
      </UiTile>
    </div>
  );
}

const meta = {
  title: "Composites/Level track designs",
  component: Board,
  args: { level: 12, design: LedgerTrack },
  argTypes: {
    level: { control: { type: "range", min: 1, max: 25, step: 1 } },
    design: { table: { disable: true } },
  },
  parameters: { layout: "padded" },
} satisfies Meta<typeof Board>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A · Kodeks: a typeset ledger, a "now" hairline between the milestones. */
export const A_Kodeks: Story = { args: { design: LedgerTrack } };
/** B · Talia: playing cards, face up when reached, face down with a filling seal later. */
export const B_Talia: Story = { args: { design: CardHandTrack } };
/** C · Pasek: one segmented experience bar with pins; the selected level opens below, cards inline. */
export const C_Pasek: Story = { args: { design: XpBarTrack } };
/** D · Tarcza: a gauge dial, the arc filling by level, names around the ring. */
export const D_Tarcza: Story = { args: { design: DialTrack } };
/** E · Sztandary: banners on a pole, names written down the cloth, later levels furled. */
export const E_Sztandary: Story = { args: { design: BannerTrack } };
