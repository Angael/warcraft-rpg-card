/**
 * Companions other players hand to this character, waiting for a yes or a no. Nothing is shown when there are none.
 * Used at the top of the companions tab.
 */
import type { CompanionOffers } from "@/campaign/companionOffers";
import { companionView } from "@/domain/companions/companionStats";
import { Button, Card, Text } from "@/ui";
import { CompanionPortrait, kindLine } from "./CompanionDetails";
import s from "./IncomingCompanions.module.css";

export function IncomingCompanions({
  incoming,
  take,
  refuse,
}: Pick<CompanionOffers, "incoming" | "take" | "refuse">) {
  return incoming.map((entry) => {
    const { offer, companion, name, fromName } = entry;
    const view = companionView(companion);
    return (
      <Card
        key={`${offer.fromId} ${offer.companionId}`}
        component="section"
        aria-label={`${fromName} przekazuje ci: ${name}`}
        className={s.offer}
      >
        <CompanionPortrait image={view.image} />
        <div className={s.text}>
          <Text>
            {fromName} przekazuje ci: <b>{name}</b>
          </Text>
          <Text size="xs" color="muted">
            {kindLine(view)}
          </Text>
        </div>
        <div className={s.actions}>
          <Button size="sm" onClick={() => take(entry)}>
            Przyjmij
          </Button>
          <Button size="sm" variant="subtle" onClick={() => refuse(entry)}>
            Odrzuć
          </Button>
        </div>
      </Card>
    );
  });
}
