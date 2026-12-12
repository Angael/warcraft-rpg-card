/**
 * Why: one character or creature of a campaign, in the order of play: initiative, portrait, name, resources,
 * armor and speed, statuses (one under another), then a character's own effects and counters (CombatEffectMarks). Initiative shows only outside combat, where it sorts the
 * order; in combat the order itself says it. The GM also has a note under each row. Everyone sees the same row. The GM edits on it what changes during play, a
 * player only the initiative of their own character.
 * `isTemplate` is the empty creature at the end of the GM's list: the same row, only with nothing in it yet.
 * Use in: CampaignPage, where GmBoard adds the handle and makes it movable.
 * Keep out: dragging, sending actions and dialogs (callers pass handlers), rare changes such as removing a
 * player (CampaignSettingsPage).
 */
import {
  characterArmor,
  characterSpeed,
} from "@/domain/character/combatSummary";
import type { Character } from "@/types/character";
import { Button, IconButton, PlainButton, Text, Tooltip, cx } from "@/ui";
import {
  type CampaignAction,
  MAX_INITIATIVE,
  MAX_NAME,
  MIN_INITIATIVE,
  type Participant,
  type ResourceValues,
} from "@wrpg/campaign";
import {
  Copy,
  Eye,
  EyeOff,
  Gauge,
  NotebookPen,
  Play,
  Plus,
  Shield,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { HEALTH, combatResources } from "../characterResources";
import { CombatEffectMarks } from "./CombatEffectMarks";
import type { BoardRowProps } from "./GmBoard";
import { GmNote } from "./GmNote";
import { IconFact } from "./IconFact";
import { NameField, NumberField } from "./InlineField";
import s from "./ParticipantRow.module.css";
import { CharacterPortrait, CreaturePortrait, nextKind } from "./Portrait";
import { ResourceValue } from "./ResourceValue";
import { ConditionMark, EndedStatuses, StatusMark } from "./StatusMark";
import { StatusPopover } from "./StatusPopover";

export const TEMPLATE_NAME = "Nowy sojusznik, NPC lub wróg";
/** The empty creature becomes real this long after the GM stops typing its name. */
const TEMPLATE_COMMIT_MS = 500;

/** The button that shows or hides a creature, found again after its row moved to the other list. */
export const placeButtonId = (participantId: string) =>
  `place-${participantId}`;

export interface ParticipantRowProps extends Partial<BoardRowProps> {
  participant: Participant;
  name: string;
  isMine?: boolean;
  /** A player's row in the GM's columns: the GM looking as a player sees the rows where they were. */
  gmLayout?: boolean;
  /** Absent for creatures and until the save is downloaded. */
  character?: Character;
  isGm: boolean;
  combat: boolean;
  isActive: boolean;
  onSend: (action: CampaignAction) => void;
  /** New current value of a character's resource. */
  onEditResources: (values: ResourceValues) => void;
  /** Opens the character's sheet. */
  onOpen?: () => void;
  /** Creatures only. */
  onRemove: () => void;
  /** Creatures only. Absent when the campaign has no room for another one. */
  onClone?: () => void;
}

export function ParticipantRow({
  participant,
  name,
  isMine = false,
  character,
  isGm,
  gmLayout = false,
  combat,
  isActive,
  isBenched = false,
  isTemplate = false,
  handle,
  onTogglePlace,
  ref,
  className,
  style,
  onSend,
  onEditResources,
  onOpen,
  onRemove,
  onClone,
}: ParticipantRowProps) {
  const { id, kind, initiative, inCombat, statuses, ended, health, gmNote } =
    participant;
  const [noteOpen, setNoteOpen] = useState(Boolean(gmNote));
  const hasNotes = isGm && !isTemplate;
  const unconscious =
    (character?.resources.health.current ?? health?.current ?? 1) <= 0;
  const canSetInitiative = isGm || isMine;
  const isEditable = isGm && kind !== "character";
  const label = isTemplate ? TEMPLATE_NAME : name;

  const nameText = (
    <span className={s.nameText}>
      {isEditable ? (
        <span className={s.name}>
          <NameField
            aria-label={`Nazwa: ${label}`}
            placeholder={TEMPLATE_NAME}
            value={name}
            maxLength={MAX_NAME}
            commitAfter={isTemplate ? TEMPLATE_COMMIT_MS : undefined}
            onCommit={(next) =>
              onSend({ type: "updateNpc", participantId: id, name: next })
            }
          />
        </span>
      ) : (
        <span className={s.name}>{name}</span>
      )}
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
      data-gm-layout={gmLayout || undefined}
      data-template={isTemplate || undefined}
      data-creature={kind !== "character" || undefined}
      data-active={isActive || undefined}
      data-out={!inCombat || undefined}
      data-combat={combat || undefined}
      aria-current={isActive ? "step" : undefined}
      aria-label={label}
    >
      {handle}
      {combat ? null : (
        <Tooltip label="Inicjatywa">
          <span
            className={s.initiative}
            tabIndex={canSetInitiative ? undefined : 0}
          >
            {canSetInitiative ? (
              <NumberField
                aria-label={`Inicjatywa: ${label}`}
                value={initiative}
                min={MIN_INITIATIVE}
                max={MAX_INITIATIVE}
                onCommit={(value) =>
                  onSend({
                    type: "setInitiative",
                    participantId: id,
                    initiative: value,
                  })
                }
              />
            ) : (
              <>
                <span className={s.srOnly}>Inicjatywa: </span>
                {initiative ?? ""}
              </>
            )}
          </span>
        </Tooltip>
      )}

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
            name={label}
            kind={kind}
            onToggleKind={
              isGm
                ? () =>
                    onSend({
                      type: "updateNpc",
                      participantId: id,
                      kind: nextKind(kind),
                    })
                : undefined
            }
          />
          {nameText}
        </div>
      )}

      <div className={s.resources}>
        {character
          ? combatResources(character).map((resource) => (
              <ResourceValue
                key={resource.key}
                face={resource}
                numbers={resource}
                owner={name}
                onEdit={
                  isGm
                    ? (next) =>
                        next &&
                        onEditResources({ [resource.key]: next.current })
                    : undefined
                }
              />
            ))
          : null}
        {isEditable ? (
          <ResourceValue
            face={HEALTH}
            numbers={health ?? null}
            owner={label}
            editableMax
            onEdit={(next) =>
              onSend({ type: "updateNpc", participantId: id, health: next })
            }
          />
        ) : health ? (
          // An ally's health, which players see too.
          <ResourceValue face={HEALTH} numbers={health} owner={label} />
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
            editor={
              isGm
                ? (button) => (
                    <StatusPopover
                      participant={{ id, name }}
                      status={status}
                      trigger={button}
                      onSend={onSend}
                    />
                  )
                : undefined
            }
          />
        ))}
        {character ? <CombatEffectMarks battle={character.battle} /> : null}
        <EndedStatuses names={ended} />
        {isGm && !isTemplate ? (
          <StatusPopover
            participant={{ id, name }}
            onSend={onSend}
            trigger={
              <Button
                className={s.addStatus}
                size="compact-sm"
                variant="subtle"
                leftSection={<Plus size={13} />}
                aria-label={`Dodaj status: ${name}`}
              >
                Status
              </Button>
            }
          />
        ) : null}
      </div>

      {isGm && !isTemplate ? (
        <div className={s.actions}>
          {isEditable ? (
            // Rarely used, so away from the play buttons, which stay in the same place in every row. Removing is
            // red and the farthest from them.
            <div className={s.manage}>
              <IconButton
                size={34}
                tone="danger"
                tooltip="Usuń"
                aria-label={`Usuń: ${name}`}
                onClick={onRemove}
              >
                <Trash2 size={16} />
              </IconButton>
              <IconButton
                size={34}
                tooltip="Klonuj"
                aria-label={`Klonuj: ${name}`}
                disabled={!onClone}
                onClick={onClone}
              >
                <Copy size={16} />
              </IconButton>
            </div>
          ) : null}
          <div className={s.play}>
            <IconButton
              size={34}
              tone={gmNote ? "accent" : "neutral"}
              className={gmNote ? undefined : s.quiet}
              tooltip={noteOpen ? "Zwiń notatkę" : "Notatka"}
              aria-label={`Notatka: ${name}`}
              aria-expanded={noteOpen}
              onClick={() => setNoteOpen(!noteOpen)}
            >
              <NotebookPen size={16} />
            </IconButton>
            {onTogglePlace ? (
              <IconButton
                id={placeButtonId(id)}
                size={34}
                tone={isBenched ? "info" : "neutral"}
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
                size={34}
                tone="success"
                tooltip="Daj turę"
                aria-label={`Daj turę: ${name}`}
                disabled={isActive || !inCombat || isBenched}
                onClick={() => onSend({ type: "setTurn", participantId: id })}
              >
                <Play size={16} />
              </IconButton>
            ) : null}
          </div>
        </div>
      ) : null}

      {hasNotes && noteOpen ? (
        <GmNote
          note={gmNote ?? ""}
          owner={name}
          onSave={(note) =>
            onSend({ type: "setGmNote", participantId: id, note })
          }
        />
      ) : null}
    </li>
  );
}
