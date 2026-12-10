import { UiTile } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { GitBranchPlus, Sparkles } from "lucide-react";
import type { ComponentType } from "react";
import { CardHandTrack } from "./CardHandTrack";
import { CarouselTrack } from "./CarouselTrack";
import { ChronicleTrack } from "./ChronicleTrack";
import { ConstellationTrack } from "./ConstellationTrack";
import { DialTrack } from "./DialTrack";
import { LedgerTrack } from "./LedgerTrack";
import { TabsTrack } from "./TabsTrack";
import { TowerTrack } from "./TowerTrack";
import { XpBarTrack } from "./XpBarTrack";
import { type TrackProps, gladiatorTracks } from "./gladiatorTracks";

const LedgerNext = (props: TrackProps) => (
  <LedgerTrack {...props} progress="next" />
);

/** The class tab's two tracks side by side (stacked on a phone), as on the sheet. */
function Board({
  design: Design,
  level,
}: {
  design: ComponentType<TrackProps>;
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

/** A · Kodeks: a typeset ledger; progress as a segmented spine on the left, one segment per level. */
export const A_Kodeks: Story = { args: { design: LedgerTrack } };
/** A2 · Kodeks: the same ledger; progress on the next milestone's row ("za 4 poziomy odblokujesz…"). */
export const A2_Kodeks_nastepny: Story = { args: { design: LedgerNext } };
/** B · Talia: playing cards, face up when reached, face down with a filling seal later. */
export const B_Talia: Story = { args: { design: CardHandTrack } };
/** C · Pasek: one segmented bar, a pin per milestone shaped by its state; the selected one opens below. */
export const C_Pasek: Story = { args: { design: XpBarTrack } };
/** D · Tarcza: a gauge dial, a segment per level, names around the ring. */
export const D_Tarcza: Story = { args: { design: DialTrack } };
/** F · Zakładki: level tabs down a book's edge, the selected tab's page beside them. */
export const F_Zakladki: Story = { args: { design: TabsTrack } };
/** G · Gwiazdozbiór: stars in a zigzag joined by lines, lit up to the character's level. */
export const G_Gwiazdozbior: Story = { args: { design: ConstellationTrack } };
/** H · Kronika: the track told in prose, names as links, a waiting pick set apart. */
export const H_Kronika: Story = { args: { design: ChronicleTrack } };
/** I · Wieża: a ruler of levels rising from the ground, milestones at their true height. */
export const I_Wieza: Story = { args: { design: TowerTrack } };
/** J · Karuzela: one big milestone card at a time, a scrubber of the whole track below. */
export const J_Karuzela: Story = { args: { design: CarouselTrack } };
