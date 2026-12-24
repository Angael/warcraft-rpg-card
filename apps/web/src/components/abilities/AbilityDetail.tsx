/**
 * Why: the ability editor's right side: one ability in full (place, stats as a table with the
 * character's numbers, rule text, purchase requirements, path changes, note) and what can be done
 * with it: buy it, remove it (with the PU it gives back), edit a custom one, write a note.
 * Use in: AbilityEditorModal. Keep out: store access, access rules.
 */
import { AbilityModifications } from "@/components/abilities/AbilityModifications";
import { AbilityNote } from "@/components/abilities/AbilityNote";
import { AbilityProse } from "@/components/abilities/AbilityProse";
import { AbilityQuest } from "@/components/abilities/AbilityQuest";
import { AbilityRequirements } from "@/components/abilities/AbilityRequirements";
import {
  AbilityTypeTags,
  renderRuleText,
} from "@/components/abilities/KeywordText";
import { LostNotice } from "@/components/abilities/LostNotice";
import { ManualMark } from "@/components/abilities/ManualMark";
import { OwnershipBadge } from "@/components/abilities/OwnershipBadge";
import { SheetQuestTracker } from "@/components/abilities/QuestTracker";
import type { EditorEntry } from "@/components/abilities/abilityEditorEntries";
import {
  abilityTextView,
  repeatsName,
} from "@/components/abilities/abilityText";
import { FormulaText, useFormulaValues } from "@/components/shared/FormulaText";
import type { BookOffer } from "@/domain/abilities/abilityBook";
import { formatPu } from "@/lib/formatPu";
import type { FormulaValues } from "@/lib/formula";
import { Badge, Button, Card, Group, Text, Title } from "@/ui";
import { Pencil, Plus, StickyNote, Trash2, TriangleAlert } from "lucide-react";
import { useMemo, useState } from "react";
import s from "./AbilityDetail.module.css";

export interface AbilityDetailProps {
  entry: EditorEntry;
  /** PU paid for it now; given back when removed. */
  paidPu: number;
  onBuy: () => void;
  onRemove: () => void;
  onEdit: () => void;
  onNoteSave: (note: string) => void;
  /** Override the character's formula values (stories). */
  values?: FormulaValues | null;
}

/** "3 PU", or "3 PU, z puli: 1" when a restricted pool pays a part. */
const priceLabel = ({ price, generalPrice }: BookOffer) =>
  generalPrice < price
    ? `${formatPu(price)} PU, z puli: ${formatPu(price - generalPrice)}`
    : `${formatPu(price)} PU`;

/** What the action next to the title means: PU returned, why it can't be removed, missing PU. */
const actionHint = (
  { ownership, grantedBy, removable, offer }: EditorEntry,
  paidPu: number,
): { text: string; danger?: boolean } | undefined => {
  if (ownership === "granted") {
    const from = `Za darmo: ${grantedBy.join(", ")}.`;
    return {
      text: removable
        ? `${from} Wykup nic nie kosztuje, a po jego usunięciu zdolność zostaje.`
        : `${from} Nie można jej usunąć.`,
    };
  }
  if (ownership)
    return paidPu > 0
      ? { text: `Usunięcie zwróci ${formatPu(paidPu)} PU.` }
      : undefined;
  if (offer?.state.kind === "open" && !offer.state.affordable)
    return { text: "Za mało wolnych PU", danger: true };
  return undefined;
};

export function AbilityDetail({
  entry,
  paidPu,
  onBuy,
  onRemove,
  onEdit,
  onNoteSave,
  values: valuesOverride,
}: AbilityDetailProps) {
  const { ability, catalog, offer, item, ownership } = entry;
  const characterValues = useFormulaValues();
  const values =
    valuesOverride === undefined ? characterValues : valuesOverride;
  const [editingNote, setEditingNote] = useState(false);
  const derived = item?.derived;
  const chanceBonuses = derived?.chanceBonuses ?? entry.chanceBonuses;
  const text = useMemo(
    () =>
      ownership === "custom"
        ? { prose: ability.description, stats: [] }
        : abilityTextView(ability.description, derived),
    [ability.description, derived, ownership],
  );
  const tables = derived?.text ? undefined : ability.tables;
  const prose = repeatsName(text.prose, ability.name) ? "" : text.prose;
  const hint = actionHint(entry, paidPu);
  const canBuy = !ownership && offer?.state.kind === "open";
  // Unmet requirements only warn: the GM may allow the purchase.
  const buyAnyway = canBuy && offer.unmet.length > 0;

  return (
    <Card padding="lg" className={s.root}>
      <header className={s.head}>
        <div className={s.title}>
          <Text size="sm" color="muted">
            {entry.place}
          </Text>
          <Title order={3}>{ability.name || "Zdolność bez nazwy"}</Title>
        </div>
        {canBuy || entry.removable ? (
          // One button for both, so the focus stays on it after buying; the second click of a
          // double-click must not undo the first.
          <Button
            tone={buyAnyway ? "warning" : canBuy ? "accent" : "danger"}
            variant={canBuy ? "filled" : "light"}
            leftSection={
              buyAnyway ? (
                <TriangleAlert size={15} />
              ) : canBuy ? (
                <Plus size={15} />
              ) : (
                <Trash2 size={15} />
              )
            }
            onClick={(event) => {
              if (event.detail > 1) return;
              if (canBuy) onBuy();
              else onRemove();
            }}
          >
            {buyAnyway
              ? "Kup mimo to"
              : canBuy
                ? `Wykup za ${priceLabel(offer)}`
                : ownership === "granted"
                  ? "Usuń wykup"
                  : "Usuń"}
          </Button>
        ) : null}
      </header>

      <div className={s.badges}>
        {ownership || !entry.lostBy.length ? (
          <OwnershipBadge entry={entry} />
        ) : null}
        <Badge variant="outline" tone="neutral">
          {catalog?.activation ?? (ability.isPassive ? "pasywna" : "aktywna")}
        </Badge>
        {offer && (!canBuy || buyAnyway) ? (
          // generalPrice means something only while it can be bought.
          <Badge variant="outline" tone="neutral">
            {canBuy ? priceLabel(offer) : `${formatPu(offer.price)} PU`}
          </Badge>
        ) : null}
        <ManualMark entryId={ability.abilityId} />
        {hint ? (
          <Text size="sm" color={hint.danger ? "danger" : "muted"}>
            {hint.text}
          </Text>
        ) : null}
      </div>

      <LostNotice sources={entry.lostBy} />

      {ownership ? null : (
        <AbilityRequirements
          requirements={catalog?.requirements}
          unmet={offer?.unmet}
        />
      )}

      {text.stats.length ? (
        <dl className={s.stats}>
          {text.stats.map((stat) => (
            <div key={stat.key} data-changed={stat.changed ? true : undefined}>
              <dt>{stat.label}</dt>
              <dd>
                {stat.label === "Typ" ? (
                  <AbilityTypeTags value={stat.value} />
                ) : (
                  <FormulaText
                    text={stat.value}
                    standalone
                    chance={stat.label.toLowerCase() === "szansa"}
                    chanceBonuses={chanceBonuses}
                    values={values}
                    renderText={renderRuleText}
                  />
                )}
                {stat.changed?.was ? (
                  <Text as="span" size="xs" color="muted" weight="regular">
                    {" "}
                    (w podręczniku: {stat.changed.was})
                  </Text>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {prose || tables ? (
        <AbilityProse
          text={prose}
          tables={tables}
          chanceBonuses={chanceBonuses}
          values={values}
          className={s.prose}
        />
      ) : text.prose || ability.quest ? null : (
        <p className={s.prose}>Brak opisu.</p>
      )}
      {ability.quest ? (
        <AbilityQuest quest={ability.quest}>
          {item?.quest && ability.abilityId ? (
            <SheetQuestTracker
              questId={ability.abilityId}
              state={item.quest}
              onNote={
                ability.helperNote ? undefined : () => setEditingNote(true)
              }
            />
          ) : null}
        </AbilityQuest>
      ) : null}
      {derived ? (
        <AbilityModifications modifications={derived.modifications} />
      ) : null}

      {item ? (
        <AbilityNote
          note={ability.helperNote}
          editing={editingNote}
          onEditingChange={setEditingNote}
          onSave={onNoteSave}
          chanceBonuses={chanceBonuses}
          values={values}
        />
      ) : null}
      {item &&
      (ownership === "custom" || !(editingNote || ability.helperNote)) ? (
        <Group gap="xs">
          {ownership === "custom" ? (
            <Button
              size="xs"
              variant="default"
              leftSection={<Pencil size={13} />}
              onClick={onEdit}
            >
              Edytuj
            </Button>
          ) : null}
          {editingNote || ability.helperNote ? null : (
            <Button
              size="xs"
              variant="subtle"
              leftSection={<StickyNote size={13} />}
              onClick={() => setEditingNote(true)}
            >
              Dodaj notatkę
            </Button>
          )}
        </Group>
      ) : null}
    </Card>
  );
}
