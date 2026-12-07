/**
 * Why: the one "Rozliczenie PU" dialog, opened from the Experience tile (Info tab) and from the floating PuDock.
 * A bottom Sheet on tablets/phones, a centered Dialog on desktop.
 * Use in: ExperiencePanel, PuDock. Keep out: PU maths and list building (SkillPointsPanel).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { SkillPointsPanel } from "./SkillPointsPanel";

export function PuBreakdownDialog({
  opened,
  onClose,
}: {
  opened: boolean;
  onClose: () => void;
}) {
  return (
    <ResponsiveDialog
      opened={opened}
      onClose={onClose}
      title="Rozliczenie PU"
      size="lg"
    >
      <SkillPointsPanel />
    </ResponsiveDialog>
  );
}
