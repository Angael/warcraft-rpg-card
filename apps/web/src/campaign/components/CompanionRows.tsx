/**
 * Why: the mounts and summoned creatures that are with a character, right under it: Życie, Pancerz and Unik at a
 * glance, the rest one click away on the character's sheet. They act with their owner, so they have no place in the
 * order of turns. The GM changes their Życie; it is saved with the owner's character.
 * Use in: ParticipantRow.
 * Keep out: their whole stat block (PartyCompanions) and creatures the GM runs (they are participants themselves).
 */
import { CompanionPortrait } from "@/components/companions/CompanionDetails";
import { formulaValuesOf } from "@/domain/character/formulaValues";
import {
  companionHealth,
  companionView,
  statNumber,
} from "@/domain/companions/companionStats";
import type { Character } from "@/types/character";
import { PlainButton, Text } from "@/ui";
import { type ResourceValues, companionField } from "@wrpg/campaign";
import { Shield, Wind } from "lucide-react";
import { COMPANION_HEALTH } from "../characterResources";
import s from "./CompanionRows.module.css";
import { IconFact } from "./IconFact";
import { ResourceValue } from "./ResourceValue";

/** Hidden ones are nobody's business at the table. */
export const companionsAlong = ({ companions }: Character) =>
  companions.filter(({ active }) => active);

export function CompanionRows({
  character,
  owner,
  onEdit,
  onOpen,
}: {
  character: Character;
  owner: string;
  /** GM only. */
  onEdit?: (values: ResourceValues) => void;
  onOpen?: () => void;
}) {
  const along = companionsAlong(character);
  if (!along.length) return null;
  const values = formulaValuesOf(character);
  return (
    <ul className={s.list} aria-label={`Towarzysze: ${owner}`}>
      {along.map((companion) => {
        const view = companionView(companion, character.companions);
        const { name, block } = view;
        const health = companionHealth(companion, view, values);
        const dodge = statNumber(block.stats.dodge, values);
        return (
          <li key={companion.id} className={s.companion}>
            <CompanionPortrait image={view.image} className={s.portrait} />
            <span className={s.heading}>
              <PlainButton
                className={s.name}
                disabled={!onOpen}
                onClick={onOpen}
                aria-label={`${name}: pokaż statystyki`}
              >
                {name}
              </PlainButton>
              {character.riddenCompanionId === companion.id ? (
                <Text as="span" size="xs" color="muted">
                  w siodle
                </Text>
              ) : null}
            </span>
            <span className={s.facts}>
              {block.stats.armor ? (
                <IconFact icon={Shield} label="Pancerz">
                  {statNumber(block.stats.armor, values) ?? block.stats.armor}
                </IconFact>
              ) : null}
              {dodge === null ? null : (
                <IconFact icon={Wind} label="Unik">
                  {dodge}
                </IconFact>
              )}
            </span>
            {health ? (
              <div className={s.health}>
                <ResourceValue
                  face={COMPANION_HEALTH}
                  numbers={health}
                  owner={name}
                  onEdit={
                    onEdit &&
                    ((next) =>
                      next &&
                      onEdit({
                        [companionField(companion.id)]: next.current,
                      }))
                  }
                />
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
