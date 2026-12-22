/**
 * Why: giving a status during play has to take a few keys. The popover opens on the add button with the
 * cursor in the name: typing filters the handbook statuses, Enter gives the top one (or a status of the
 * typed name when nothing fits), arrows move through the list. The only other field is the turns; empty =
 * until removed. The same popover on a status mark changes its turns or removes it. What a status does is in a tooltip:
 * of each one on the list, and of the "i" beside the name.
 * Use in: ParticipantRow (GM only). Keep out: sending (callers pass `onSend`).
 */
import { Button, PlainButton, Popover, TextInput, Tooltip, cx } from "@/ui";
import {
  type CampaignAction,
  type CampaignStatus,
  MAX_NAME,
  MAX_TURNS,
} from "@wrpg/campaign";
import { Info, Plus, Trash2 } from "lucide-react";
import { type KeyboardEvent, type ReactElement, useId, useState } from "react";
import {
  type StatusPreset,
  isPresetName,
  matchPresets,
  statusRule,
  turnsLabel,
} from "../statuses";
import { StatusName } from "./StatusMark";
import s from "./StatusPopover.module.css";

const UNTIL_REMOVED = "do odwołania";

const parseTurns = (text: string) =>
  text === "" ? null : Math.min(MAX_TURNS, Math.max(1, Number(text)));

function TurnsInput({
  value,
  onChange,
  onEnter,
}: {
  value: string;
  onChange: (text: string) => void;
  onEnter: () => void;
}) {
  return (
    <TextInput
      className={s.turns}
      size="sm"
      aria-label="Liczba tur"
      inputMode="numeric"
      autoComplete="off"
      enterKeyHint="done"
      placeholder={UNTIL_REMOVED}
      rightSection={value ? <span className={s.unit}>tur</span> : undefined}
      value={value}
      onChange={(event) => {
        const text = event.currentTarget.value;
        if (/^\d{0,2}$/.test(text)) onChange(text);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        onEnter();
      }}
    />
  );
}

/** What the GM may pick: the matching handbook statuses, then a status of the typed name. */
type Pick = { preset: StatusPreset } | { custom: string };

function AddStatus({
  participantId,
  onSend,
  close,
}: {
  participantId: string;
  onSend: (action: CampaignAction) => void;
  close: () => void;
}) {
  const listId = useId();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  /** Typed by the GM; until then the turns follow the highlighted status's usual length. */
  const [typedTurns, setTypedTurns] = useState<string | null>(null);

  const name = query.trim();
  const picks: Pick[] = [
    ...matchPresets(query).map((preset) => ({ preset })),
    ...(name && !isPresetName(name) ? [{ custom: name }] : []),
  ];
  const current = picks[Math.min(index, picks.length - 1)];
  const turns =
    typedTurns ??
    (current && "preset" in current && current.preset.turns !== null
      ? String(current.preset.turns)
      : "");

  const give = (pick: Pick | undefined) => {
    if (!pick) return;
    const base = {
      type: "addStatus" as const,
      participantId,
      note: "",
      turns: parseTurns(turns),
    };
    onSend(
      "preset" in pick
        ? {
            ...base,
            name: pick.preset.name,
            tone: pick.preset.tone,
            keywordId: pick.preset.keywordId,
          }
        : { ...base, name: pick.custom, tone: "info" },
    );
    close();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && picks.length) {
      event.preventDefault();
      setIndex((index + step + picks.length) % picks.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      give(current);
    }
  };
  const optionId = (i: number) => `${listId}-${i}`;

  return (
    <div className={s.add}>
      <div className={s.fields}>
        <TextInput
          className={s.name}
          size="sm"
          role="combobox"
          aria-label="Nazwa statusu"
          aria-expanded
          aria-controls={listId}
          aria-activedescendant={
            current ? optionId(picks.indexOf(current)) : undefined
          }
          autoComplete="off"
          enterKeyHint="done"
          maxLength={MAX_NAME}
          value={query}
          onChange={(event) => {
            setQuery(event.currentTarget.value);
            setIndex(0);
          }}
          onKeyDown={onKeyDown}
        />
        <TurnsInput
          value={turns}
          onChange={setTypedTurns}
          onEnter={() => give(current)}
        />
      </div>
      {/* Focus stays in the name field, which points at the current option (aria-activedescendant). */}
      {/* biome-ignore lint/a11y/useFocusableInteractive: the list of a combobox */}
      {/* biome-ignore lint/a11y/useSemanticElements: the list of a combobox */}
      <div className={s.list} id={listId} role="listbox" aria-label="Statusy">
        {picks.map((pick, i) => {
          const preset = "preset" in pick ? pick.preset : null;
          return (
            <Tooltip
              key={preset?.keywordId ?? "custom"}
              title={preset?.name}
              label={preset ? statusRule(preset) : undefined}
              disabled={!preset}
              placement="right"
              interactive={false}
            >
              <PlainButton
                // biome-ignore lint/a11y/useSemanticElements: an option of the combobox above
                id={optionId(i)}
                role="option"
                tabIndex={-1}
                aria-selected={pick === current}
                className={cx(s.option, pick === current && s.current)}
                onMouseEnter={() => setIndex(i)}
                onClick={() => give(pick)}
              >
                {preset ? (
                  <>
                    <StatusName tone={preset.tone}>{preset.name}</StatusName>
                    <span className={s.usual}>
                      {preset.turns === null ? "" : turnsLabel(preset.turns)}
                    </span>
                  </>
                ) : (
                  <span className={s.custom}>
                    <Plus size={13} aria-hidden />
                    {"custom" in pick ? pick.custom : null}
                  </span>
                )}
              </PlainButton>
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
}

function EditStatus({
  participantId,
  status,
  onSend,
  close,
}: {
  participantId: string;
  status: CampaignStatus;
  onSend: (action: CampaignAction) => void;
  close: () => void;
}) {
  const [turns, setTurns] = useState(
    status.turns === null ? "" : String(status.turns),
  );
  const save = () => {
    const next = parseTurns(turns);
    if (next !== status.turns)
      onSend({
        type: "setStatusTurns",
        participantId,
        statusId: status.id,
        turns: next,
      });
    close();
  };
  return (
    <div className={s.edit}>
      <TurnsInput value={turns} onChange={setTurns} onEnter={save} />
      <div className={s.buttons}>
        <Button
          variant="subtle"
          tone="danger"
          size="compact-sm"
          leftSection={<Trash2 size={14} />}
          onClick={() => {
            onSend({
              type: "removeStatus",
              participantId,
              statusId: status.id,
            });
            close();
          }}
        >
          Usuń
        </Button>
        <Button size="compact-sm" onClick={save}>
          Zapisz
        </Button>
      </div>
    </div>
  );
}

export function StatusPopover({
  participant,
  status,
  trigger,
  onOpenChange,
  onSend,
}: {
  onOpenChange?: (open: boolean) => void;
  participant: { id: string; name: string };
  /** The status to change; none = give a new one. */
  status?: CampaignStatus;
  trigger: ReactElement;
  onSend: (action: CampaignAction) => void;
}) {
  const rule = status && statusRule(status);
  return (
    <Popover
      trigger={trigger}
      onOpenChange={onOpenChange}
      title={
        <span className={s.title}>
          <span>{status ? status.name : participant.name}</span>
          {status && (rule || status.note) ? (
            <Tooltip
              title={status.name}
              label={status.note || rule}
              footer={status.note ? rule : undefined}
              placement="right"
            >
              <PlainButton
                className={s.about}
                aria-label={`Co robi: ${status.name}`}
              >
                <Info size={16} />
              </PlainButton>
            </Tooltip>
          ) : null}
        </span>
      }
      width={300}
      placement="bottom-start"
      focusField
    >
      {(close) =>
        status ? (
          <EditStatus
            participantId={participant.id}
            status={status}
            onSend={onSend}
            close={close}
          />
        ) : (
          <AddStatus
            participantId={participant.id}
            onSend={onSend}
            close={close}
          />
        )
      }
    </Popover>
  );
}
