/**
 * Why: the GM gives a participant a status (a handbook one with a tap, or any text) for some turns or
 * until removed, and later changes its turns or removes it.
 * Use in: CampaignPage. Keep out: sending (callers pass `onSend`).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import {
  Button,
  ChoiceList,
  Group,
  NumberStepper,
  Segmented,
  Stack,
  Switch,
  Text,
  TextInput,
} from "@/ui";
import {
  type CampaignAction,
  type CampaignStatus,
  MAX_NAME,
  MAX_NOTE,
  MAX_TURNS,
  type StatusTone,
} from "@wrpg/campaign";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { STATUS_PRESETS, statusRule, turnsLabel } from "../statuses";
import s from "./StatusDialog.module.css";

const TONES: { value: StatusTone; label: string }[] = [
  { value: "danger", label: "Szkodzi" },
  { value: "success", label: "Pomaga" },
  { value: "info", label: "Neutralny" },
];

type Draft = Pick<CampaignStatus, "name" | "note" | "tone" | "keywordId">;
const EMPTY: Draft = { name: "", note: "", tone: "danger" };

export function StatusDialog({
  participant,
  status,
  onSend,
  onClose,
}: {
  participant: { id: string; name: string };
  /** The status to change; none = give a new one. */
  status?: CampaignStatus;
  onSend: (action: CampaignAction) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState<Draft>(status ?? EMPTY);
  const [limited, setLimited] = useState(status ? status.turns !== null : true);
  const [turnCount, setTurnCount] = useState(status?.turns ?? 1);
  const turns = limited ? turnCount : null;
  const valid = draft.name.trim() !== "";
  const rule = statusRule(draft);

  const send = (action: CampaignAction) => {
    onSend(action);
    onClose();
  };
  const save = () => {
    if (!valid) return;
    const { name, note, tone, keywordId } = draft;
    send(
      status
        ? {
            type: "setStatusTurns",
            participantId: participant.id,
            statusId: status.id,
            turns,
          }
        : {
            type: "addStatus",
            participantId: participant.id,
            name,
            note,
            tone,
            turns,
            ...(keywordId ? { keywordId } : {}),
          },
    );
  };

  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      size="sm"
      title={
        status
          ? `${status.name}: ${participant.name}`
          : `Status: ${participant.name}`
      }
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <Stack gap="md">
          {status ? null : (
            <>
              <ChoiceList
                aria-label="Status z podręcznika"
                minColumnWidth={150}
                className={s.presets}
                value={draft.keywordId}
                options={STATUS_PRESETS.map(({ keywordId, name }) => ({
                  value: keywordId,
                  label: name,
                }))}
                onChange={(id) => {
                  const preset = STATUS_PRESETS.find((p) => p.keywordId === id);
                  if (!preset) return;
                  const { turns: usual, ...picked } = preset;
                  setDraft({ ...picked, note: draft.note });
                  setLimited(usual !== null);
                  setTurnCount(usual ?? 1);
                }}
              />
              <TextInput
                label="Nazwa"
                placeholder="Wybierz powyżej albo wpisz własną"
                maxLength={MAX_NAME}
                value={draft.name}
                onChange={(event) =>
                  // A typed name is the GM's own status, not the handbook one.
                  setDraft({
                    name: event.currentTarget.value,
                    note: draft.note,
                    tone: draft.tone,
                  })
                }
              />
              {draft.keywordId ? null : (
                <Segmented
                  aria-label="Rodzaj statusu"
                  fullWidth
                  value={draft.tone}
                  options={TONES}
                  onChange={(tone) => setDraft({ ...draft, tone })}
                />
              )}
              <TextInput
                label="Notatka"
                placeholder="Co trzeba pamiętać, np. −10 do uników"
                maxLength={MAX_NOTE}
                value={draft.note}
                onChange={(event) =>
                  setDraft({ ...draft, note: event.currentTarget.value })
                }
              />
            </>
          )}

          <Group gap="md" align="center">
            <Switch
              label="Kończy się sam"
              checked={limited}
              onChange={(event) => setLimited(event.currentTarget.checked)}
            />
            {limited ? (
              <Group gap="xs">
                <NumberStepper
                  label="Liczba tur"
                  min={1}
                  max={MAX_TURNS}
                  value={turnCount}
                  onChange={setTurnCount}
                />
                <Text as="span" size="sm" color="muted">
                  {turnsLabel(turnCount).split(" ")[1]}
                </Text>
              </Group>
            ) : null}
          </Group>
          <Text size="sm" color="muted">
            {limited
              ? "Licznik spada na koniec tury tej postaci. Jeśli trwa teraz jej tura, ta też się liczy."
              : "Zostaje, aż go usuniesz."}
          </Text>
          {rule ? (
            <Text size="sm" color="secondary">
              {rule}
            </Text>
          ) : null}

          <Group justify="space-between">
            {status ? (
              <Button
                variant="light"
                tone="danger"
                leftSection={<Trash2 size={15} />}
                onClick={() =>
                  send({
                    type: "removeStatus",
                    participantId: participant.id,
                    statusId: status.id,
                  })
                }
              >
                Usuń status
              </Button>
            ) : (
              <span />
            )}
            <Button type="submit" disabled={!valid}>
              {status ? "Zapisz" : "Nadaj status"}
            </Button>
          </Group>
        </Stack>
      </form>
    </ResponsiveDialog>
  );
}
