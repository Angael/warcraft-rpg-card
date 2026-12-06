/**
 * Why: one ability on offer in the buy book: name, activation, price, the rule text with its stats as
 * chips (damage types as tag chips), the "Przy wykupie" requirements box, and its state (owned, open,
 * locked with the reason, not enough PU) with the buy action.
 * Use in: AbilityBookBrowser. Keep out: book access rules (domain/abilities/abilityBook.ts).
 */
import { AbilityQuest } from "@/components/abilities/AbilityQuest";
import { AbilityRequirements } from "@/components/abilities/AbilityRequirements";
import { renderDamageTags } from "@/components/abilities/DamageTagText";
import { splitAbilityText } from "@/components/abilities/abilityText";
import { FormulaText } from "@/components/shared/FormulaText";
import type { BookOffer } from "@/domain/abilities/abilityBook";
import { Badge, Button, Card, Text } from "@/ui";
import { Check, Lock } from "lucide-react";
import { memo, useMemo } from "react";
import s from "./BookOfferCard.module.css";

const formatPu = (value: number) => `${String(value).replace(".", ",")} PU`;

export const BookOfferCard = memo(function BookOfferCard({
  offer,
  onBuy,
}: {
  offer: BookOffer;
  onBuy: (abilityId: string) => void;
}) {
  const { ability, price, state } = offer;
  const text = useMemo(
    () => splitAbilityText(ability.description),
    [ability.description],
  );
  return (
    <Card
      surface="inset"
      padding="md"
      className={s.card}
      data-state={state.kind}
    >
      <div className={s.head}>
        <div className={s.title}>
          <Text weight="bold">{ability.name}</Text>
          {ability.activation ? (
            <Text size="xs" color="muted" uppercase>
              {ability.activation}
            </Text>
          ) : null}
        </div>
        <Badge variant="light" tone="accent">
          {formatPu(price)}
        </Badge>
      </div>
      {text.prose ? (
        <div className={s.prose}>
          <FormulaText
            text={text.prose}
            values={null}
            renderText={renderDamageTags}
          />
        </div>
      ) : null}
      {ability.quest ? <AbilityQuest quest={ability.quest} /> : null}
      {text.stats.length ? (
        <dl className={s.stats}>
          {text.stats.map((stat) => (
            <div key={stat.label} className={s.stat}>
              <dt>{stat.label}</dt>
              <dd>{renderDamageTags(stat.value)}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <AbilityRequirements requirements={ability.requirements} />
      <div className={s.foot}>
        {state.kind === "owned" ? (
          <Badge
            tone="success"
            variant="light"
            leftSection={<Check size={12} />}
          >
            Posiadana
          </Badge>
        ) : state.kind === "locked" ? (
          <Badge
            tone="neutral"
            variant="light"
            leftSection={<Lock size={12} />}
          >
            {state.reason}
          </Badge>
        ) : (
          <>
            <Text size="xs" color={state.affordable ? "muted" : "danger"}>
              {state.affordable ? "" : "Za mało wolnych PU"}
            </Text>
            <Button size="xs" onClick={() => onBuy(ability.id)}>
              Wykup
            </Button>
          </>
        )}
      </div>
    </Card>
  );
});
