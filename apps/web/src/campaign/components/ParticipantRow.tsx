/**
 * Why: one character or creature of a campaign, in the order of play: initiative, portrait, name, resources,
 * armor and speed, statuses. Everyone sees the same row. The GM edits on it what changes during play, a
 * player only the initiative of their own character.
 * Use in: CampaignPage, where GmBoard adds the handle and makes it movable. Keep out: dragging, sending actions and dialogs (callers pass handlers), rare changes such as
 * removing a player (CampaignSettingsPage).
 */
import {
  characterArmor,
  characterSpeed,
} from "@/domain/character/combatSummary";
import type { Character } from "@/types/character";
import {
  Button,
  Group,
  IconButton,
  PlainButton,
  Popover,
  Stack,
  Text,
  TextInput,
  cx,
} from "@/ui";
import {
  type CampaignAction,
  type CampaignStatus,
  MAX_NAME,
  type Participant,
  type ResourceValues,
} from "@wrpg/campaign";
import {
  Eye,
  EyeOff,
  Gauge,
  ListOrdered,
  Play,
  Plus,
  Shield,
} from "lucide-react";
import { useState } from "react";
import {
  type ResourceNumbers,
  combatResources,
  resourceEdit,
} from "../characterResources";
import type { BoardRowProps } from "./GmBoard";
import { IconFact } from "./IconFact";
import { NumberField } from "./NumberField";
import s from "./ParticipantRow.module.css";
import { CharacterPortrait, CreaturePortrait } from "./Portrait";
import { AddHealth, ResourceValue } from "./ResourceValue";
import { ConditionMark, EndedStatuses, StatusMark } from "./StatusMark";

function CreatureEditor({
  name,
  onRename,
  onRemove,
  close,
}: {
  name: string;
  onRename: (name: string) => void;
  onRemove: () => void;
  close: () => void;
}) {
  const [draft, setDraft] = useState(name);
  const next = draft.trim();
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!next) return;
        if (next !== name) onRename(next);
        close();
      }}
    >
      <Stack gap="sm">
        <TextInput
          label="Nazwa"
          maxLength={MAX_NAME}
          value={draft}
          onChange={(event) => setDraft(event.currentTarget.value)}
        />
        <Group justify="space-between" gap="sm">
          <Button
            variant="subtle"
            tone="danger"
            onClick={() => {
              close();
              onRemove();
            }}
          >
            Usuń
          </Button>
          <Button type="submit" disabled={!next}>
            Zapisz
          </Button>
        </Group>
      </Stack>
    </form>
  );
}

/** The button that shows or hides a creature, found again after its row moved to the other list. */
export const placeButtonId = (participantId: string) =>
  `place-${participantId}`;

export interface ParticipantRowProps extends Partial<BoardRowProps> {
  participant: Participant;
  name: string;
  isMine?: boolean;
  /** Absent for creatures and until the save is downloaded. */
  character?: Character;
  isGm: boolean;
  combat: boolean;
  isActive: boolean;
  onSend: (action: CampaignAction) => void;
  /** New numbers of a character's resource. */
  onEditResources: (values: ResourceValues) => void;
  /** Opens the character's sheet. */
  onOpen?: () => void;
  onAddStatus: () => void;
  onEditStatus: (status: CampaignStatus) => void;
  /** Creatures only. */
  onRemove: () => void;
}

export function ParticipantRow({
  participant,
  name,
  isMine = false,
  character,
  isGm,
  combat,
  isActive,
  isBenched = false,
  handle,
  onTogglePlace,
  ref,
  className,
  style,
  onSend,
  onEditResources,
  onOpen,
  onAddStatus,
  onEditStatus,
  onRemove,
}: ParticipantRowProps) {
  const { id, kind, initiative, inCombat, statuses, ended, health } =
    participant;
  const unconscious =
    (character?.resources.health.current ?? health?.current ?? 1) <= 0;
  const canSetInitiative = isGm || isMine;
  const setHealth = (next: ResourceNumbers) =>
    onSend({ type: "updateNpc", participantId: id, health: next });

  const nameText = (
    <span className={s.nameText}>
      <span className={s.name}>{name}</span>
      {inCombat ? null : (
        <Text as="span" size="sm" color="muted">
          poza walką
        </Text>
      )}
    </span>
  );

  return (
    <li
      ref={ref}
      className={cx(s.row, className)}
      style={style}
      data-benched={isBenched || undefined}
      data-gm={isGm || undefined}
      data-creature={kind !== "character" || undefined}
      data-active={isActive || undefined}
      data-out={!inCombat || undefined}
      aria-current={isActive ? "step" : undefined}
      aria-label={name}
    >
      {handle}
      <IconFact
        icon={ListOrdered}
        label="Inicjatywa"
        className={s.initiative}
        focusable={!canSetInitiative}
      >
        {canSetInitiative ? (
          <NumberField
            aria-label={`Inicjatywa: ${name}`}
            value={initiative}
            onCommit={(value) =>
              onSend({
                type: "setInitiative",
                participantId: id,
                initiative: value,
              })
            }
          />
        ) : (
          (initiative ?? "–")
        )}
      </IconFact>

      {kind === "character" ? (
        <PlainButton
          className={s.identity}
          disabled={!onOpen}
          onClick={onOpen}
          aria-label={`${name}: pokaż kartę`}
        >
          <CharacterPortrait name={name} character={character} />
          {nameText}
        </PlainButton>
      ) : (
        <div className={s.identity}>
          <CreaturePortrait
            name={name}
            kind={kind}
            onToggleKind={
              isGm
                ? () =>
                    onSend({
                      type: "updateNpc",
                      participantId: id,
                      kind: kind === "enemy" ? "npc" : "enemy",
                    })
                : undefined
            }
          />
          {isGm ? (
            <Popover
              title={name}
              placement="bottom-start"
              focusField
              trigger={
                <PlainButton
                  className={s.rename}
                  aria-label={`${name}: zmień nazwę lub usuń`}
                >
                  {nameText}
                </PlainButton>
              }
            >
              {(close) => (
                <CreatureEditor
                  name={name}
                  onRename={(next) =>
                    onSend({ type: "updateNpc", participantId: id, name: next })
                  }
                  onRemove={onRemove}
                  close={close}
                />
              )}
            </Popover>
          ) : (
            nameText
          )}
        </div>
      )}

      <div className={s.resources}>
        {character
          ? combatResources(character).map((resource) => (
              <ResourceValue
                {...resource}
                key={resource.key}
                resource={resource.key}
                owner={name}
                onEdit={
                  isGm
                    ? (next) =>
                        onEditResources(resourceEdit(character, resource, next))
                    : undefined
                }
              />
            ))
          : null}
        {health ? (
          <ResourceValue
            {...health}
            resource="health"
            label="Zdrowie"
            tone="danger"
            owner={name}
            onEdit={isGm ? setHealth : undefined}
          />
        ) : isGm && kind !== "character" ? (
          <AddHealth owner={name} onAdd={setHealth} />
        ) : null}
      </div>

      {character ? (
        <div className={s.defence}>
          <IconFact icon={Shield} label="Pancerz">
            {characterArmor(character)}
          </IconFact>
          <IconFact icon={Gauge} label="Szybkość">
            {characterSpeed(character)}
          </IconFact>
        </div>
      ) : null}

      <div className={s.statuses}>
        {unconscious ? (
          <ConditionMark tone="danger">Nieprzytomność</ConditionMark>
        ) : null}
        {statuses.map((status) => (
          <StatusMark
            key={status.id}
            status={status}
            onClick={isGm ? () => onEditStatus(status) : undefined}
          />
        ))}
        <EndedStatuses names={ended} />
        {isGm ? (
          <Button
            className={s.addStatus}
            size="compact-sm"
            variant="subtle"
            leftSection={<Plus size={13} />}
            onClick={onAddStatus}
            aria-label={`Dodaj status: ${name}`}
          >
            Status
          </Button>
        ) : null}
      </div>

      {isGm ? (
        <div className={s.actions}>
          {onTogglePlace ? (
            <IconButton
              id={placeButtonId(id)}
              size={40}
              tooltip={isBenched ? "Pokaż graczom" : "Schowaj pod stół"}
              aria-label={`${isBenched ? "Pokaż graczom" : "Schowaj pod stół"}: ${name}`}
              onClick={onTogglePlace}
            >
              {isBenched ? <Eye size={16} /> : <EyeOff size={16} />}
            </IconButton>
          ) : null}
          {combat ? (
            <IconButton
              // Keeps its place under the table, so the row has the same columns in both lists.
              className={isBenched ? s.noTurn : undefined}
              size={40}
              tooltip="Daj turę"
              aria-label={`Daj turę: ${name}`}
              disabled={isActive || !inCombat || isBenched}
              onClick={() => onSend({ type: "setTurn", participantId: id })}
            >
              <Play size={16} />
            </IconButton>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}
