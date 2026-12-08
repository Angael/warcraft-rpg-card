/**
 * Why: one character or NPC of a campaign, in the order of play: initiative, portrait, health, energy and
 * stamina, armor and speed, statuses. Everyone sees the same row; the GM gets the controls on it, a player
 * only the initiative of their own character.
 * Use in: CampaignPage. Keep out: sending actions and dialogs (callers pass handlers).
 */
import { characterSubtitle } from "@/components/characters/CharacterRow";
import { RACE_ART } from "@/components/shared/handbookArt";
import {
  characterArmor,
  characterSpeed,
} from "@/domain/character/combatSummary";
import type { Character } from "@/types/character";
import { isRaceId } from "@/types/enums";
import {
  Button,
  FactStrip,
  IconButton,
  PlainButton,
  Readout,
  Text,
  type Tone,
} from "@/ui";
import type {
  CampaignAction,
  CampaignStatus,
  Participant,
} from "@wrpg/campaign";
import {
  ArrowDown,
  ArrowUp,
  Dices,
  Play,
  Plus,
  Skull,
  Trash2,
  UserCheck,
  UserMinus,
} from "lucide-react";
import type { ReactNode } from "react";
import { NumberField } from "./NumberField";
import s from "./ParticipantRow.module.css";
import { ConditionMark, EndedStatuses, StatusMark } from "./StatusMark";

function Meter({
  label,
  current,
  max,
  tone,
  value = Math.floor(current),
}: {
  label: string;
  current: number;
  max: number;
  tone: Tone;
  /** Instead of the plain number (a field). */
  value?: ReactNode;
}) {
  return (
    <Readout
      className={s.meter}
      size="sm"
      label={label}
      value={value}
      amount={current}
      max={Math.floor(max)}
      tone={tone}
    />
  );
}

function CharacterMeters({ character }: { character: Character }) {
  const { health, energy, energyName, stamina, other } = character.resources;
  return (
    <>
      <Meter label="Zdrowie" {...health} tone="danger" />
      <Meter label={energyName.trim() || "Energia"} {...energy} tone="info" />
      <Meter label="Kondycja" {...stamina} tone="warning" />
      {other.name.trim() && other.max > 0 ? (
        <Meter
          label={other.name}
          current={other.current}
          max={other.max}
          tone="magic"
        />
      ) : null}
    </>
  );
}

export interface ParticipantRowProps {
  participant: Participant;
  name: string;
  /** Who plays it. */
  ownerName?: string;
  isMine?: boolean;
  /** Absent for NPCs and until the save is downloaded. */
  character?: Character;
  isGm: boolean;
  combat: boolean;
  isActive: boolean;
  isFirst: boolean;
  isLast: boolean;
  onSend: (action: CampaignAction) => void;
  /** Opens the character's sheet. */
  onOpen?: () => void;
  onAddStatus: () => void;
  onEditStatus: (status: CampaignStatus) => void;
  onRemove: () => void;
}

export function ParticipantRow({
  participant,
  name,
  ownerName,
  isMine = false,
  character,
  isGm,
  combat,
  isActive,
  isFirst,
  isLast,
  onSend,
  onOpen,
  onAddStatus,
  onEditStatus,
  onRemove,
}: ParticipantRowProps) {
  const { id, initiative, inCombat, statuses, ended, health } = participant;
  const isNpc = participant.kind === "npc";
  const raceId = character?.raceId;
  const portrait =
    character?.characterImageUrl ||
    (raceId && isRaceId(raceId) ? RACE_ART[raceId].src : "");
  const unconscious =
    (character?.resources.health.current ?? health?.current ?? 1) <= 0;
  const speed = character ? characterSpeed(character) : null;
  const canRoll = isGm || isMine;

  const setInitiative = (value: number | null) =>
    onSend({ type: "setInitiative", participantId: id, initiative: value });

  const identity = (
    <>
      <span className={s.portrait} aria-hidden>
        {portrait ? (
          <img src={portrait} alt="" loading="lazy" />
        ) : isNpc ? (
          <Skull size={22} />
        ) : (
          name.charAt(0).toUpperCase()
        )}
      </span>
      <span className={s.identityText}>
        {isActive ? <span className={s.turn}>Tura</span> : null}
        <span className={s.name}>{name}</span>
        <Text as="span" size="xs" color="muted" className={s.sub}>
          {[
            character &&
              `${characterSubtitle(raceId, character.classId)} · poziom ${character.experience.level}`,
            isNpc ? "Postać mistrza gry" : isMine ? "Twoja postać" : ownerName,
            inCombat ? null : "poza walką",
          ]
            .filter(Boolean)
            .join(" · ")}
        </Text>
      </span>
    </>
  );

  return (
    <li
      className={s.row}
      data-active={isActive || undefined}
      data-out={!inCombat || undefined}
      aria-current={isActive ? "step" : undefined}
      aria-label={name}
    >
      <div className={s.initiative}>
        <Readout
          label="Inic."
          value={
            canRoll ? (
              <NumberField
                aria-label={`Inicjatywa: ${name}`}
                value={initiative}
                onCommit={setInitiative}
              />
            ) : (
              (initiative ?? "–")
            )
          }
        />
        {canRoll && speed !== null && initiative === null ? (
          <IconButton
            size="sm"
            tooltip={`Rzuć inicjatywę: 1d20 + ${speed} (Szybkość)`}
            onClick={() =>
              setInitiative(1 + Math.floor(Math.random() * 20) + speed)
            }
          >
            <Dices size={16} />
          </IconButton>
        ) : null}
      </div>

      {onOpen ? (
        <PlainButton
          className={s.identity}
          onClick={onOpen}
          aria-label={`${name}: pokaż kartę`}
        >
          {identity}
        </PlainButton>
      ) : (
        <div className={s.identity}>{identity}</div>
      )}

      <div className={s.meters}>
        {character ? <CharacterMeters character={character} /> : null}
        {health ? (
          <Meter
            label="Zdrowie"
            {...health}
            tone="danger"
            value={
              <NumberField
                aria-label={`Zdrowie: ${name}`}
                value={health.current}
                onCommit={(current) => {
                  if (current !== null)
                    onSend({
                      type: "setNpcHealth",
                      participantId: id,
                      current,
                    });
                }}
              />
            }
          />
        ) : null}
      </div>

      {character && speed !== null ? (
        <FactStrip className={s.defence}>
          <Readout
            size="sm"
            label="Pancerz"
            value={characterArmor(character)}
          />
          <Readout size="sm" label="Szybkość" value={speed} />
        </FactStrip>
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
          {combat ? (
            <IconButton
              size="sm"
              tooltip="Daj turę"
              aria-label={`Daj turę: ${name}`}
              disabled={isActive || !inCombat}
              onClick={() => onSend({ type: "setTurn", participantId: id })}
            >
              <Play size={16} />
            </IconButton>
          ) : null}
          <IconButton
            size="sm"
            tooltip="Wyżej w kolejce"
            aria-label={`Wyżej: ${name}`}
            disabled={isFirst}
            onClick={() => onSend({ type: "move", participantId: id, by: -1 })}
          >
            <ArrowUp size={16} />
          </IconButton>
          <IconButton
            size="sm"
            tooltip="Niżej w kolejce"
            aria-label={`Niżej: ${name}`}
            disabled={isLast}
            onClick={() => onSend({ type: "move", participantId: id, by: 1 })}
          >
            <ArrowDown size={16} />
          </IconButton>
          <IconButton
            size="sm"
            tooltip={inCombat ? "Pomijaj w kolejce" : "Wraca do kolejki"}
            onClick={() =>
              onSend({
                type: "setInCombat",
                participantId: id,
                inCombat: !inCombat,
              })
            }
          >
            {inCombat ? <UserMinus size={16} /> : <UserCheck size={16} />}
          </IconButton>
          <IconButton
            size="sm"
            tone="danger"
            tooltip={isNpc ? "Usuń" : "Usuń z kampanii"}
            aria-label={`Usuń: ${name}`}
            onClick={onRemove}
          >
            <Trash2 size={16} />
          </IconButton>
        </div>
      ) : null}
    </li>
  );
}
