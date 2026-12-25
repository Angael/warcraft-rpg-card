/**
 * The player's bonuses to one companion: a switch for each, with what it changes, and the way to add or edit one.
 * Used by CompanionCard, also in a fight, where bonuses come and go.
 */
import {
  bonusesFor,
  describeCompanionBonus,
} from "@/domain/companions/companionBonuses";
import { createId } from "@/lib/createId";
import { useCharacterStore } from "@/store/characterStore";
import type { Companion, CompanionBonus } from "@/types/companions";
import { Button, IconButton, Switch, Text } from "@/ui";
import { Pencil, Plus } from "lucide-react";
import { useState } from "react";
import { CompanionBonusDialog, KIND_SCOPES } from "./CompanionBonusDialog";
import s from "./CompanionCard.module.css";

export function CompanionBonuses({
  companion,
  name,
}: { companion: Companion; name: string }) {
  const all = useCharacterStore((state) => state.character.companionBonuses);
  const save = useCharacterStore((state) => state.saveCompanionBonus);
  const remove = useCharacterStore((state) => state.removeCompanionBonus);
  const [edited, setEdited] = useState<CompanionBonus | null>(null);
  const bonuses = bonusesFor(companion, all);
  return (
    <section className={s.bonuses} aria-label={`Premie: ${name}`}>
      <div className={s.sectionHead}>
        <Text as="span" size="xs" weight="semibold" color="muted">
          Premie
        </Text>
        <Button
          size="compact-sm"
          variant="light"
          leftSection={<Plus size={14} />}
          onClick={() =>
            setEdited({
              id: createId(),
              name: "",
              active: true,
              scope: { companionId: companion.id },
              changes: {},
              text: "",
            })
          }
        >
          Dodaj premię
        </Button>
      </div>
      {bonuses.length ? (
        <ul>
          {bonuses.map((bonus) => (
            <li key={bonus.id} data-off={!bonus.active || undefined}>
              <Switch
                aria-label={bonus.name}
                checked={bonus.active}
                onChange={() => save({ ...bonus, active: !bonus.active })}
                label={
                  <span className={s.bonus}>
                    <b>{bonus.name}</b>
                    <small>
                      {describeCompanionBonus(bonus)}
                      {"kind" in bonus.scope
                        ? ` · ${KIND_SCOPES[bonus.scope.kind].toLocaleLowerCase("pl")}`
                        : ""}
                    </small>
                  </span>
                }
              />
              <IconButton
                tooltip="Edytuj premię"
                aria-label={`Edytuj premię: ${bonus.name}`}
                onClick={() => setEdited(bonus)}
              >
                <Pencil size={15} />
              </IconButton>
            </li>
          ))}
        </ul>
      ) : null}
      {edited ? (
        <CompanionBonusDialog
          bonus={edited}
          companion={companion}
          companionName={name}
          onClose={() => setEdited(null)}
          onSave={(bonus) => {
            save(bonus);
            setEdited(null);
          }}
          onRemove={
            bonuses.some(({ id }) => id === edited.id)
              ? () => {
                  remove(edited.id);
                  setEdited(null);
                }
              : undefined
          }
        />
      ) : null}
    </section>
  );
}
