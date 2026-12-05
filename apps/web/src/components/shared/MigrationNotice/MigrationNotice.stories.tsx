import dalinar from "@/domain/save/__fixtures__/v2-saves/dalinar.report.json";
import sali from "@/domain/save/__fixtures__/v2-saves/sali.report.json";
import zhaara from "@/domain/save/__fixtures__/v2-saves/zhaara.report.json";
import type { MigrationReportItem } from "@/types/saveMigration";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MigrationNotice } from "./MigrationNotice";

const migration = (report: unknown) => ({
  from: 1 as const,
  at: "2026-12-04T00:00:00.000Z",
  report: report as MigrationReportItem[],
  // Any JSON: the button downloads it as the v1 backup.
  v1Backup: { name: "Kopia z historii" },
});

const meta = {
  title: "Composites/MigrationNotice",
  component: MigrationNotice,
  args: { migration: migration(sali), onDismiss: () => {} },
} satisfies Meta<typeof MigrationNotice>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Sali: Story = {};
export const Zhaara: Story = { args: { migration: migration(zhaara) } };
export const Dalinar: Story = { args: { migration: migration(dalinar) } };
export const NothingChanged: Story = { args: { migration: migration([]) } };
