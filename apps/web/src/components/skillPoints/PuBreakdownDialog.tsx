/**
 * Why: the one "Rozliczenie PU" dialog, opened from the Experience tile (Info tab) and from the floating PuDock.
 * A bottom Sheet on tablets/phones, a centered Dialog on desktop.
 * Use in: ExperiencePanel, PuDock. Keep out: PU maths and list building (SkillPointsPanel).
 */
import { useMediaQuery } from "@/lib/useMediaQuery";
import { Dialog, Sheet } from "@/ui";
import { SkillPointsPanel } from "./SkillPointsPanel";

export function PuBreakdownDialog({
  opened,
  onClose,
}: {
  opened: boolean;
  onClose: () => void;
}) {
  const isMobile = useMediaQuery("(max-width: 992px)");
  if (!opened) return null;
  return isMobile ? (
    <Sheet opened onClose={onClose} title="Rozliczenie PU">
      <SkillPointsPanel />
    </Sheet>
  ) : (
    <Dialog opened onClose={onClose} title="Rozliczenie PU" size="lg">
      <SkillPointsPanel />
    </Dialog>
  );
}
