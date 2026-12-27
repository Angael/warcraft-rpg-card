/** The owner's fight reminders by the resource bars. Only the shared turn rules advance them. */
import type { CharacterDerived } from "@/domain/engine/characterDerived";
import { useSubmit } from "@/lib/useSubmit";
import { Button, Group, Popover, Select, Stack, Text } from "@/ui";
import {
  ENERGY_HOLDS,
  MAX_TURNS,
  RENEWAL_RULES,
  type TurnTimer,
  holdTurns,
} from "@wrpg/campaign";
import { ABILITY_TEXT_INDEX } from "@wrpg/handbook";
import { Bell } from "lucide-react";
import { useState } from "react";
import { turnsLabel } from "../statuses";
import { RenewalQuestionView } from "./RenewalQuestion";
import { questionText } from "./ownRenewal";
import type { OwnRenewal } from "./useOwnRenewal";

export function reminderOptions(derived: CharacterDerived) {
  const options: TurnTimer[] = [];
  for (const a of Object.values(derived.abilities)) {
    const abilityId = a.handbookId;
    if (a.lost?.length || !abilityId.startsWith("ability:")) continue;
    const hold = ENERGY_HOLDS.get(abilityId);
    if (hold)
      options.push({
        abilityId,
        kind: "hold",
        turns: holdTurns(abilityId),
      });
    const cd = a.mechanics?.cooldown;
    if (
      cd?.unit === "turn" &&
      Number.isInteger(cd.every) &&
      cd.every > 0 &&
      cd.every <= MAX_TURNS
    )
      options.push({ abilityId, kind: "cooldown", turns: cd.every });
  }
  return options;
}
const keyOf = (t: TurnTimer) => `${t.kind}/${t.abilityId}`;
const duration = (t: TurnTimer) =>
  t.turns === null ? "do wyłączenia" : turnsLabel(t.turns);
const name = (id: string) =>
  ABILITY_TEXT_INDEX.abilities[id]?.name ?? "Zdolność";
const hint = (t: TurnTimer) =>
  t.kind === "cooldown"
    ? "Licznik przypomni o odnowieniu. Koszt rozliczasz na pasku."
    : ENERGY_HOLDS.get(t.abilityId) === "casting"
      ? "Wstrzymaj bazową Energię tylko podczas rzucania. Wyłącz po zakończeniu."
      : t.turns
        ? "Pomiń bazową Energię na początku trzech kolejnych tur."
        : "Wstrzymaj bazową Energię, dopóki utrzymujesz efekt. Wyłącz, gdy przestanie działać.";

export function TurnReminders({
  own,
  options,
}: { own: OwnRenewal; options: TurnTimer[] }) {
  const { sheet, participant, state, onSend } = own;
  const [selected, select] = useState("");
  const [editing, edit] = useState("");
  const { sending, error, submit, reset } = useSubmit();
  if (!participant) return null;
  const { timers = [], ready = [], answers = {} } = participant.renewal ?? {};
  const daily = RENEWAL_RULES.filter(
    (r) =>
      r.use === "day" &&
      sheet.facts.ids.has(r.id) &&
      answers[r.id] !== undefined,
  );
  const available =
    state?.combat && participant.inCombat
      ? options.filter((t) => !timers.some((a) => keyOf(a) === keyOf(t)))
      : [];
  if (!daily.length && !timers.length && !available.length) return null;
  const current = available.find((t) => keyOf(t) === selected) ?? available[0];
  const change = (timer: TurnTimer) =>
    void submit(
      () =>
        onSend({ type: "setTurnTimer", participantId: participant.id, timer }),
      "Nie udało się zmienić licznika.",
    );
  const rule = daily.find((r) => r.id === editing);
  return (
    <>
      <Popover
        placement="right-start"
        width={340}
        title="Odnowa i przypomnienia"
        trigger={
          <Button
            size="compact-xs"
            variant="subtle"
            leftSection={<Bell size={13} />}
          >
            Odnowa{timers.length ? ` · ${timers.length}` : ""}
          </Button>
        }
      >
        {(close) => (
          <Stack gap="sm">
            {timers.map((t) => (
              <Group key={keyOf(t)} justify="space-between">
                <Stack gap={2}>
                  <Text size="sm" weight="bold">
                    {name(t.abilityId)}
                  </Text>
                  <Text size="xs" color="muted">
                    {t.kind === "hold" ? "Bez bazowej Energii" : "Odnowienie"} ·{" "}
                    {duration(t)}
                  </Text>
                </Stack>
                <Button
                  size="compact-xs"
                  variant="subtle"
                  disabled={sending}
                  onClick={() => change({ ...t, turns: 0 })}
                >
                  Zakończ
                </Button>
              </Group>
            ))}
            {current ? (
              <>
                <Select
                  label="Zdolność"
                  value={keyOf(current)}
                  onChange={select}
                  options={available.map((t) => ({
                    value: keyOf(t),
                    label: `${name(t.abilityId)} · ${duration(t)}`,
                    group:
                      t.kind === "hold"
                        ? "Wstrzymanie odnowy"
                        : "Przypomnienia",
                  }))}
                />
                <Text size="xs" color="muted">
                  {hint(current)} Liczniki znikają po walce.
                </Text>
                <Button disabled={sending} onClick={() => change(current)}>
                  {current.kind === "hold"
                    ? "Wstrzymaj odnowę Energii"
                    : "Włącz przypomnienie"}
                </Button>
              </>
            ) : null}
            {daily.map((r) => {
              const text = questionText(r, sheet, participant);
              return (
                <Group key={r.id} justify="space-between">
                  <Text size="sm">
                    {text.source} · {answers[r.id] ? "Tak" : "Nie"}
                  </Text>
                  <Button
                    size="compact-xs"
                    variant="subtle"
                    onClick={() => {
                      reset();
                      close();
                      edit(r.id);
                    }}
                  >
                    Zmień odpowiedź
                  </Button>
                </Group>
              );
            })}
            {daily.length ? (
              <Text size="xs" color="muted">
                Zmiana odpowiedzi działa od następnej tury.
              </Text>
            ) : null}
            {error ? (
              <Text size="xs" color="danger">
                {error}
              </Text>
            ) : null}
          </Stack>
        )}
      </Popover>
      {ready.map((id) => (
        <Text key={id} size="xs" color="info">
          Odnowiono · {name(id)}
        </Text>
      ))}
      {rule ? (
        <RenewalQuestionView
          text={questionText(rule, sheet, participant)}
          failed={!!error}
          onLater={() => edit("")}
          onAnswer={(yes) => {
            if (!sending)
              void submit(
                () =>
                  onSend({
                    type: "answerRenewal",
                    participantId: participant.id,
                    ruleId: rule.id,
                    yes,
                  }),
                "Nie udało się zmienić odpowiedzi.",
              ).then((ok) => {
                if (ok) edit("");
              });
          }}
        />
      ) : null}
    </>
  );
}
