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
  Badge,
  Chip,
  ChipGroup,
  IconButton,
  PlainButton,
  Progress,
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
  Footprints,
  Play,
  Plus,
  Shield,
  Skull,
  Trash2,
  UserCheck,
  UserMinus,
} from "lucide-react";
import { NumberField } from "./NumberField";
import s from "./ParticipantRow.module.css";
import { EndedStatuses, StatusChip } from "./StatusChip";

function Meter({
  label,
  current,
  max,
  tone,
}: {
  label: string;
  current: number;
  max: number;
  tone: Tone;
}) {
  return (
    <div className={s.meter}>
      <span className={s.meterHead}>
        <span className={s.meterLabel}>{label}</span>
        <strong>
          {Math.floor(current)}/{Math.floor(max)}
        </strong>
      </span>
      <Progress
        value={max > 0 ? (current / max) * 100 : 0}
        tone={tone}
        aria-label={label}
      />
    </div>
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
        <span className={s.name}>{name}</span>
        <Text as="span" size="xs" color="muted" className={s.sub}>
          {isNpc
            ? "Postać mistrza gry"
            : [
                character &&
                  `${characterSubtitle(raceId, character.classId)} · poziom ${character.experience.level}`,
                isMine ? "Twoja postać" : ownerName,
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
        {canRoll ? (
          <>
            <NumberField
              size="sm"
              aria-label={`Inicjatywa: ${name}`}
              placeholder="Inic."
              value={initiative}
              onCommit={setInitiative}
              className={s.initiativeField}
            />
            {speed !== null && initiative === null ? (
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
          </>
        ) : (
          <strong className={s.initiativeValue}>{initiative ?? "–"}</strong>
        )}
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
          <div className={s.npcHealth}>
            <Meter label="Zdrowie" {...health} tone="danger" />
            <NumberField
              size="sm"
              aria-label={`Zdrowie: ${name}`}
              value={health.current}
              onCommit={(current) =>
                current === null
                  ? undefined
                  : onSend({ type: "setNpcHealth", participantId: id, current })
              }
              className={s.healthField}
            />
          </div>
        ) : null}
      </div>

      <ChipGroup className={s.tags}>
        {isActive ? (
          <Badge tone="accent" variant="filled">
            Tura
          </Badge>
        ) : null}
        {unconscious ? <Chip tone="danger">Nieprzytomność</Chip> : null}
        {inCombat ? null : <Chip>Poza walką</Chip>}
        {statuses.map((status) => (
          <StatusChip
            key={status.id}
            status={status}
            onClick={isGm ? () => onEditStatus(status) : undefined}
          />
        ))}
        <EndedStatuses names={ended} />
        {isGm ? (
          <Chip
            leftSection={<Plus size={13} />}
            onClick={onAddStatus}
            aria-label={`Dodaj status: ${name}`}
          >
            Status
          </Chip>
        ) : null}
        {character && speed !== null ? (
          <>
            <Chip leftSection={<Shield size={13} />} label="Pancerz">
              {characterArmor(character)}
            </Chip>
            <Chip leftSection={<Footprints size={13} />} label="Szybkość">
              {speed}
            </Chip>
          </>
        ) : null}
      </ChipGroup>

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
