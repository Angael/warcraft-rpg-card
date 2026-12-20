/**
 * Why: one character or creature of a campaign as a Warcraft unit frame: the portrait, then its name over its
 * resources; next to it the statuses, a character's own effects and counters (CombatEffectMarks) and, for the GM, a free private note. Initiative shows only outside combat,
 * where it sorts the order; in combat the order itself says it. The GM edits on it what changes during play, a
 * player only the initiative of their own character.
 * On the right is only what a fight needs every minute: give the turn, or (behind the GM's screen) show to the
 * players. The rest is under "⋯", with hiding, which is also the way to do it without dragging.
 * Use in: CampaignPage, where GmBoard adds the handle and makes it movable.
 * Keep out: dragging, sending actions and dialogs (callers pass handlers), rare changes such as removing a
 * player (CampaignSettingsPage).
 */
import {
  characterArmor,
  characterSpeed,
} from "@/domain/character/combatSummary";
import type { Character } from "@/types/character";
import {
  Button,
  IconButton,
  Menu,
  MenuDivider,
  MenuItem,
  PlainButton,
  Text,
  Tooltip,
  cx,
} from "@/ui";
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
  MoreHorizontal,
  NotebookPen,
  Play,
  Plus,
  Shield,
  Trash2,
} from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { isUnnamed } from "../addCreature";
import { HEALTH, combatResources } from "../characterResources";
import { CombatEffectMarks } from "./CombatEffectMarks";
import { ConditionMark } from "./ConditionMark";
import type { BoardRowProps } from "./GmBoard";
import { GmNote } from "./GmNote";
import { IconFact } from "./IconFact";
import { NameField, NumberField } from "./InlineField";
import s from "./ParticipantRow.module.css";
import { CharacterPortrait, CreaturePortrait, nextKind } from "./Portrait";
import { ResourceValue } from "./ResourceValue";
import { EndedStatuses, StatusMark, UnconsciousMark } from "./StatusMark";
import { StatusPopover } from "./StatusPopover";

/** The button that shows a creature or leads to hiding it, found again after its row moved to the other list. */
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

/** Enter in a name goes on to the next creature that still has the name it was added with. */
const focusNextUnnamed = (inside: HTMLElement | null) => {
  let next = inside?.closest("li")?.nextElementSibling;
  while (next && !next.matches("[data-unnamed]"))
    next = next.nextElementSibling;
  next?.querySelector<HTMLInputElement>("[data-name] input")?.focus();
};

/** The creature's rare actions. */
function MoreActions({
  id,
  name,
  onHide,
  onClone,
  onRemove,
}: {
  id?: string;
  name: string;
  /** On the table only. */
  onHide?: () => void;
  onClone?: () => void;
  onRemove: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Menu
      opened={open}
      onChange={setOpen}
      placement="bottom-end"
      width={220}
      trigger={
        <IconButton
          id={id}
          size={34}
          tooltip={null}
          aria-label={`Więcej: ${name}`}
        >
          <MoreHorizontal size={18} />
        </IconButton>
      }
    >
      {onHide ? (
        <MenuItem leftSection={<EyeOff size={16} />} onSelect={onHide}>
          Schowaj za ekran
        </MenuItem>
      ) : null}
      <MenuItem
        leftSection={<Copy size={16} />}
        disabled={!onClone}
        onSelect={() => onClone?.()}
      >
        Klonuj
      </MenuItem>
      <MenuDivider />
      <MenuItem
        leftSection={<Trash2 size={16} />}
        tone="danger"
        onSelect={onRemove}
      >
        Usuń
      </MenuItem>
    </Menu>
  );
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
  const nameBox = useRef<HTMLSpanElement>(null);
  const note = useRef<HTMLTextAreaElement>(null);
  /** Narrow rows have no empty note field, only a button that opens it. */
  const [noteOpen, setNoteOpen] = useState(false);
  const unconscious =
    (character?.resources.health.current ??
      health?.current ??
      participant.condition ??
      1) <= 0;
  const canSetInitiative = isGm || isMine;
  const isEditable = isGm && kind !== "character";

  return (
    <li
      ref={ref}
      className={cx(s.row, className)}
      style={style}
      data-gm={isGm || undefined}
      data-gm-layout={gmLayout || undefined}
      data-creature={kind !== "character" || undefined}
      data-bare={!(unconscious || statuses.length || ended.length) || undefined}
      data-unnamed={(isEditable && isUnnamed(name)) || undefined}
      data-active={isActive || undefined}
      data-out={!inCombat || undefined}
      data-combat={combat || undefined}
      aria-current={isActive ? "step" : undefined}
      aria-label={name}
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
                aria-label={`Inicjatywa: ${name}`}
                value={initiative}
                placeholder="d20"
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

      <div className={s.unit}>
        <div className={s.portrait}>
          {kind === "character" ? (
            // The name next to it is the same button, for the keyboard and screen readers.
            <PlainButton
              aria-hidden
              tabIndex={-1}
              disabled={!onOpen}
              onClick={onOpen}
            >
              <CharacterPortrait name={name} character={character} />
            </PlainButton>
          ) : (
            <CreaturePortrait
              name={name}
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
          )}
        </div>

        <div className={s.nameLine} data-name>
          {kind === "character" ? (
            <PlainButton
              className={s.name}
              disabled={!onOpen}
              onClick={onOpen}
              aria-label={`${name}: pokaż kartę`}
            >
              {name}
            </PlainButton>
          ) : isEditable ? (
            <span ref={nameBox} className={s.nameEdit}>
              <NameField
                aria-label={`Nazwa: ${name}`}
                value={name}
                maxLength={MAX_NAME}
                onCommit={(next) =>
                  onSend({ type: "updateNpc", participantId: id, name: next })
                }
                onEnter={() => focusNextUnnamed(nameBox.current)}
              />
            </span>
          ) : (
            <span className={s.name}>{name}</span>
          )}
          {inCombat ? null : (
            <Text as="span" size="xs" color="muted" className={s.out}>
              poza walką
            </Text>
          )}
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
              owner={name}
              editableMax
              onEdit={(next) =>
                onSend({ type: "updateNpc", participantId: id, health: next })
              }
            />
          ) : health ? (
            // An ally's health, which players see too.
            <ResourceValue face={HEALTH} numbers={health} owner={name} />
          ) : participant.condition !== undefined ? (
            // Any other creature: players judge its health by the colour alone.
            <ConditionMark condition={participant.condition} name={name} />
          ) : null}
        </div>
      </div>

      <div className={s.statuses}>
        {unconscious ? <UnconsciousMark /> : null}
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
        {isGm ? (
          <>
            <StatusPopover
              participant={{ id, name }}
              onSend={onSend}
              trigger={
                <Button
                  className={s.add}
                  size="compact-sm"
                  variant="subtle"
                  tone="neutral"
                  leftSection={<Plus size={13} />}
                  aria-label={`Dodaj status: ${name}`}
                >
                  Status
                </Button>
              }
            />
            {gmNote || noteOpen ? null : (
              <Button
                className={cx(s.add, s.addNote)}
                size="compact-sm"
                variant="subtle"
                tone="neutral"
                leftSection={<NotebookPen size={13} />}
                aria-label={`Dodaj notatkę: ${name}`}
                onClick={() => {
                  flushSync(() => setNoteOpen(true));
                  note.current?.focus();
                }}
              >
                Notatka
              </Button>
            )}
          </>
        ) : null}
      </div>

      {isGm ? (
        <div
          className={s.note}
          data-empty={!(gmNote || noteOpen) || undefined}
          onBlur={() => setNoteOpen(false)}
        >
          <GmNote
            ref={note}
            note={gmNote ?? ""}
            owner={name}
            onSave={(text) =>
              onSend({ type: "setGmNote", participantId: id, note: text })
            }
          />
        </div>
      ) : null}

      {isGm ? (
        <div className={s.actions}>
          {isBenched && onTogglePlace ? (
            <IconButton
              id={placeButtonId(id)}
              size={34}
              tone="accent"
              tooltip="Pokaż graczom"
              aria-label={`Pokaż graczom: ${name}`}
              onClick={onTogglePlace}
            >
              <Eye size={18} />
            </IconButton>
          ) : combat ? (
            <IconButton
              size={34}
              tone="success"
              tooltip="Daj turę"
              aria-label={`Daj turę: ${name}`}
              disabled={isActive || !inCombat}
              onClick={() => onSend({ type: "setTurn", participantId: id })}
            >
              <Play size={17} />
            </IconButton>
          ) : null}
          {isEditable ? (
            <span className={s.more}>
              <MoreActions
                id={isBenched ? undefined : placeButtonId(id)}
                name={name}
                onHide={isBenched ? undefined : onTogglePlace}
                onClone={onClone}
                onRemove={onRemove}
              />
            </span>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}
