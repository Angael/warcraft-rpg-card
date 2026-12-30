/** By the resource bars: what stops natural Energia now, and the day's answers to correct. Only the shared turn rules count the turns. */
import type { CharacterDerived } from "@/domain/engine/characterDerived";
import { useSubmit } from "@/lib/useSubmit";
import { Button, Group, Popover, Select, Stack, Text } from "@/ui";
import {
  ENERGY_HOLDS,
  type EnergyHold,
  RENEWAL_RULES,
  holdTurns,
} from "@wrpg/campaign";
import { ABILITY_TEXT_INDEX } from "@wrpg/handbook";
import { Bell } from "lucide-react";
import { useState } from "react";
import { turnsLabel } from "../statuses";
import { RenewalQuestionView } from "./RenewalQuestion";
import { questionText } from "./ownRenewal";
import type { OwnRenewal } from "./useOwnRenewal";

export const holdOptions = (derived: CharacterDerived): EnergyHold[] =>
  Object.values(derived.abilities).flatMap(({ handbookId, lost }) =>
    ENERGY_HOLDS.has(handbookId) && !lost?.length
      ? [{ abilityId: handbookId, turns: holdTurns(handbookId) }]
      : [],
  );

const duration = ({ turns }: EnergyHold) =>
  turns === null ? "do wyłączenia" : turnsLabel(turns);
const name = (id: string) =>
  ABILITY_TEXT_INDEX.abilities[id]?.name ?? "Zdolność";
const hint = ({ abilityId, turns }: EnergyHold) =>
  ENERGY_HOLDS.get(abilityId) === "casting"
    ? "Wstrzymaj bazową Energię tylko podczas rzucania. Wyłącz po zakończeniu."
    : turns
      ? "Pomiń bazową Energię na początku trzech kolejnych tur."
      : "Wstrzymaj bazową Energię, dopóki utrzymujesz efekt. Wyłącz, gdy przestanie działać.";

export function RenewalControls({
  own,
  options,
}: { own: OwnRenewal; options: EnergyHold[] }) {
  const { sheet, participant, state, onSend } = own;
  const [selected, select] = useState("");
  const [editing, edit] = useState("");
  const { sending, error, submit, reset } = useSubmit();
  if (!participant) return null;
  const { holds = [], answers = {} } = participant.renewal ?? {};
  const daily = RENEWAL_RULES.filter(
    (r) =>
      r.use === "day" &&
      sheet.facts.ids.has(r.id) &&
      answers[r.id] !== undefined,
  );
  const available =
    state?.combat && participant.inCombat
      ? options.filter(
          ({ abilityId }) => !holds.some((it) => it.abilityId === abilityId),
        )
      : [];
  if (!daily.length && !holds.length && !available.length) return null;
  const current =
    available.find((t) => t.abilityId === selected) ?? available[0];
  const change = (hold: EnergyHold) =>
    void submit(
      () =>
        onSend({ type: "setEnergyHold", participantId: participant.id, hold }),
      "Nie udało się zmienić odnowy.",
    );
  const rule = daily.find((r) => r.id === editing);
  return (
    <>
      <Popover
        placement="right-start"
        width={340}
        title="Odnowa"
        trigger={
          <Button
            size="compact-xs"
            variant="subtle"
            leftSection={<Bell size={13} />}
          >
            Odnowa{holds.length ? ` · ${holds.length}` : ""}
          </Button>
        }
      >
        {(close) => (
          <Stack gap="sm">
            {holds.map((t) => (
              <Group key={t.abilityId} justify="space-between">
                <Stack gap={2}>
                  <Text size="sm" weight="bold">
                    {name(t.abilityId)}
                  </Text>
                  <Text size="xs" color="muted">
                    Bez bazowej Energii · {duration(t)}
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
                  value={current.abilityId}
                  onChange={select}
                  options={available.map((t) => ({
                    value: t.abilityId,
                    label: `${name(t.abilityId)} · ${duration(t)}`,
                  }))}
                />
                <Text size="xs" color="muted">
                  {hint(current)} Blokada znika po walce.
                </Text>
                <Button disabled={sending} onClick={() => change(current)}>
                  Wstrzymaj odnowę Energii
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
