/**
 * Why: what the character regains in a fight and why, source by source, so the player never has to wonder what the
 * app has already counted. Here they switch on the effects that work on them, answer what the app cannot know, type
 * a number of their own, and read which rules they still add by hand.
 * `RenewalDialogView` is the store-free body and frame (stories, tests); `RenewalDialog` is the open character's.
 * Use in: the sidebar's resources and FightPanel. Mount it only while open.
 * Keep out: the counting (packages/campaign › renewal.ts) and rule texts (always the handbook's).
 */
import { NumberField } from "@/campaign/components/InlineField";
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { Button, Segmented, Stack, Switch, Tabs, Text } from "@/ui";
import {
  type CampaignAction,
  type Participant,
  RENEWAL_RULES,
  type RenewalLine,
  type RenewalRule,
  activeRules,
  turnLines,
} from "@wrpg/campaign";
import { Pencil } from "lucide-react";
import { useState } from "react";
import s from "./RenewalDialog.module.css";
import {
  RENEWAL_QUESTIONS,
  type SheetRenewal,
  lineAmount,
  linesSummary,
  offeredEffects,
  renewalName,
  renewalQuote,
  turnSummary,
} from "./ownRenewal";
import { type OwnRenewal, isFighting, useOwnRenewal } from "./useOwnRenewal";

type Send = (action: CampaignAction) => void;

/** One side of the turn: the sum, then where it comes from. */
function TurnSum({
  title,
  lines,
  names,
  stoppedBy,
}: {
  title: string;
  lines: readonly RenewalLine[];
  names: SheetRenewal["names"];
  stoppedBy?: readonly string[];
}) {
  return (
    <div className={s.sum}>
      <Text size="xs" weight="semibold" color="muted">
        {title}
      </Text>
      <p className={s.total}>{linesSummary(lines, names) || "Bez zmian"}</p>
      {lines.length || stoppedBy?.length ? (
        <ul className={s.sources}>
          {lines.map((line, index) => (
            <li key={`${line.id}:${line.field}:${index}`}>
              <span>{renewalName(line.id)}</span>
              <span className={s.amount}>{lineAmount(line, names)}</span>
            </li>
          ))}
          {stoppedBy?.map((id) => (
            <li key={id}>
              <span>{renewalName(id)}</span>
              <span className={s.stopped}>wstrzymuje</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function EffectSwitch({
  rule,
  participant,
  onSend,
}: {
  rule: RenewalRule;
  participant: Participant;
  onSend: Send;
}) {
  const mark = participant.renewal?.on?.find(({ id }) => id === rule.id);
  const quote = renewalQuote(rule.id);
  return (
    <li className={s.effect}>
      <Switch
        label={
          <>
            {renewalName(rule.id)}
            {mark?.left ? (
              <span className={s.left}> · jeszcze {mark.left}×</span>
            ) : null}
          </>
        }
        checked={!!mark}
        onChange={(event) =>
          onSend({
            type: "setRenewalEffect",
            participantId: participant.id,
            effectId: rule.id,
            on: event.currentTarget.checked,
          })
        }
      />
      {quote ? <p className={s.quote}>{quote}</p> : null}
    </li>
  );
}

function RuleList({ title, ids }: { title: string; ids: readonly string[] }) {
  return ids.length ? (
    <section className={s.group}>
      <h3 className={s.heading}>{title}</h3>
      <ul className={s.effects}>
        {ids.map((id) => (
          <li key={id} className={s.rule}>
            <Text weight="semibold" size="sm">
              {renewalName(id)}
            </Text>
            <p className={s.quote}>{renewalQuote(id)}</p>
          </li>
        ))}
      </ul>
    </section>
  ) : null;
}

/** A pool the rules give and the sheet has no room or no name for. */
function MissingPools({
  sheet: { missingPools, extraName, names },
}: { sheet: SheetRenewal }) {
  if (!missingPools.length) return null;
  const pools = missingPools.join(" i ");
  return (
    <p className={s.note}>
      {extraName
        ? `Oprócz zasobu ${names.energy} masz też: ${pools}. Karta ma jedno dodatkowe miejsce i zajmuje je ${extraName}, więc ${pools} licz osobno.`
        : `Oprócz zasobu ${names.energy} masz też: ${pools}. Dodaj ten zasób ołówkiem przy „Zasoby”, jako własny dodatkowy zasób o tej nazwie, a aplikacja zacznie go liczyć.`}
    </p>
  );
}

export function RenewalDialogView({
  sheet,
  participant,
  state,
  onSend,
  onClose,
}: OwnRenewal & { onClose: () => void }) {
  const [failed, setFailed] = useState(false);
  const { facts, names, events, maxima } = sheet;
  const subject = participant ?? {};
  const send: Send = (action) =>
    void onSend(action).then((ok) => setFailed(!ok));

  const rules = activeRules(subject, facts);
  const start = turnLines("start", subject, facts);
  const end = turnLines("end", subject, facts);
  const isManual = participant?.turnRenewal !== undefined;
  const blocks = rules.filter(({ block }) => block).map(({ id }) => id);
  const doubles = rules.filter(({ double }) => double).map(({ id }) => id);
  const questions = RENEWAL_RULES.filter(
    ({ id, use }) => use === "ask" && facts.ids.has(id),
  );
  const { own, shared } = offeredEffects(facts);
  const fighting = isFighting(state, participant);

  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      title="Regeneracja"
      size="md"
      // The switches are a long list: the sum they change stays in sight.
      headerAside={
        <Text size="sm" weight="semibold" color="muted" as="span">
          {turnSummary(sheet, subject)}
        </Text>
      }
    >
      <Stack gap="md">
        <div className={s.sums}>
          <TurnSum
            title="Na początku twojej tury"
            lines={start}
            names={names}
            stoppedBy={isManual ? [] : blocks}
          />
          <TurnSum title="Na końcu twojej tury" lines={end} names={names} />
        </div>
        {doubles.length && !isManual ? (
          <Text size="sm" color="muted">
            Podwojenie już wliczone: {doubles.map(renewalName).join(", ")}.
          </Text>
        ) : null}

        {participant && fighting ? (
          <ManualNumber
            participant={participant}
            start={start}
            poolName={names.energy}
            onSend={send}
          />
        ) : null}

        {participant
          ? questions.map(({ id }) => {
              const texts = RENEWAL_QUESTIONS[id];
              const answer = participant.renewal?.answers?.[id];
              return texts ? (
                <section key={id} className={s.question}>
                  <div>
                    <Text weight="semibold">{texts.question}</Text>
                    <Text size="xs" color="muted">
                      {renewalName(id)}. Odpowiedź obowiązuje do nowego dnia.
                    </Text>
                  </div>
                  <Segmented<"yes" | "no" | "unknown">
                    aria-label={texts.question}
                    size="sm"
                    value={
                      answer === undefined ? "unknown" : answer ? "yes" : "no"
                    }
                    onChange={(value) =>
                      send({
                        type: "answerRenewal",
                        participantId: participant.id,
                        ruleId: id,
                        yes: value === "yes",
                      })
                    }
                    options={[
                      { value: "yes", label: texts.yes },
                      { value: "no", label: texts.no },
                    ]}
                  />
                </section>
              ) : null;
            })
          : null}
        <MissingPools sheet={sheet} />
        {failed ? (
          <Text size="sm" color="danger" role="alert">
            Nie udało się. Spróbuj ponownie.
          </Text>
        ) : null}

        <Tabs
          aria-label="Skąd bierze się regeneracja"
          tabs={[
            {
              value: "effects",
              label: "Co na ciebie działa",
              content: participant ? (
                <Stack gap="md">
                  {own.length ? (
                    <section className={s.group}>
                      <h3 className={s.heading}>Twoje zdolności</h3>
                      <ul className={s.effects}>
                        {own.map((rule) => (
                          <EffectSwitch
                            key={rule.id}
                            rule={rule}
                            participant={participant}
                            onSend={send}
                          />
                        ))}
                      </ul>
                    </section>
                  ) : null}
                  <section className={s.group}>
                    <h3 className={s.heading}>
                      Od drużyny, jedzenia i przedmiotów
                    </h3>
                    <ul className={s.effects}>
                      {shared.map((rule) => (
                        <EffectSwitch
                          key={rule.id}
                          rule={rule}
                          participant={participant}
                          onSend={send}
                        />
                      ))}
                    </ul>
                  </section>
                </Stack>
              ) : (
                <Stack gap="md">
                  <Text size="sm" color="muted">
                    Tury liczy aplikacja tylko w kampanii. Poza nią dolicz je na
                    paskach zasobów według tych zasad.
                  </Text>
                  <RuleList
                    title="Twoje zdolności"
                    ids={own.map(({ id }) => id)}
                  />
                </Stack>
              ),
            },
            {
              value: "manual",
              label: "Dolicz samodzielnie",
              content: (
                <Stack gap="md">
                  <RuleList title="Gdy coś się wydarzy" ids={events} />
                  <RuleList title="Zmienia maksimum zasobu" ids={maxima} />
                  <Text size="sm" color="muted">
                    Mikstury, zaklęcia i inne przedmioty aplikacja też zostawia
                    tobie. Maksimum zmienisz ołówkiem przy „Zasoby”.
                  </Text>
                </Stack>
              ),
            },
          ]}
        />
      </Stack>
    </ResponsiveDialog>
  );
}

/** For whatever the rules at the table say: the number replaces the main pool's sum until the fight ends. */
function ManualNumber({
  participant,
  start,
  poolName,
  onSend,
}: {
  participant: Participant;
  start: readonly RenewalLine[];
  poolName: string;
  onSend: Send;
}) {
  const { id, turnRenewal } = participant;
  const set = (amount: number | null) =>
    onSend({ type: "setTurnRenewal", participantId: id, amount });
  if (turnRenewal === undefined) {
    const counted = start
      .filter(({ field }) => field === "energy")
      .reduce((sum, { amount }) => sum + amount, 0);
    return (
      <Button
        size="compact-sm"
        variant="subtle"
        className={s.manualStart}
        leftSection={<Pencil size={14} />}
        onClick={() => set(Math.max(0, counted))}
      >
        Wpisz własną liczbę
      </Button>
    );
  }
  return (
    <div className={s.manual}>
      <Text size="sm">{poolName} na początku tury, do końca walki:</Text>
      <NumberField
        aria-label={`${poolName} na początku tury`}
        min={0}
        max={99}
        value={turnRenewal}
        onCommit={set}
      />
      <Button size="compact-sm" variant="subtle" onClick={() => set(null)}>
        Licz z zasad
      </Button>
    </div>
  );
}

/** The open character's. */
export function RenewalDialog({ onClose }: { onClose: () => void }) {
  return <RenewalDialogView {...useOwnRenewal()} onClose={onClose} />;
}
