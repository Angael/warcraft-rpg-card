import { EmptyState } from "@/ui";
import { Sparkles } from "lucide-react";
import { memo } from "react";

/**
 * Shown when the character has no abilities. Race, origin, class and path
 * abilities come from the engine (#35), so there is nothing to initialise here.
 */
export const EmptyAbilitiesState = memo(function EmptyAbilitiesState() {
  return (
    <EmptyState framed icon={<Sparkles size={28} />} title="Brak zdolności">
      Wykup zdolność z księgi albo dodaj własną.
    </EmptyState>
  );
});
