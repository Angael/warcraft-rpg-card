import sali from "@/domain/save/__fixtures__/v2-saves/sali.report.json";
import zhaara from "@/domain/save/__fixtures__/v2-saves/zhaara.report.json";
import type { MigrationReportItem } from "@/types/saveMigration";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MigrationNotice } from "./MigrationNotice";

const migration = (report: unknown) => ({
  from: 1 as const,
  at: "2026-12-04T00:00:00.000Z",
  report: report as MigrationReportItem[],
  v1Backup: null,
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
export const NothingChanged: Story = { args: { migration: migration([]) } };
