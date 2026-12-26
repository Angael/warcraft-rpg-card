/**
 * Everyone who fights or travels at the character's side, and what other players hand over. Riding changes the
 * character's own numbers (domain/engine/riding).
 */
import { useCompanionOffers } from "@/campaign/companionOffers";
import { CompanionBoard } from "@/components/companions/CompanionBoard";
import { IncomingCompanions } from "@/components/companions/IncomingCompanions";
import { Stack } from "@/ui";

export function CompanionsTab() {
  const offers = useCompanionOffers();
  return (
    <Stack gap="md">
      {offers ? <IncomingCompanions {...offers} /> : null}
      <CompanionBoard offers={offers} />
    </Stack>
  );
}
