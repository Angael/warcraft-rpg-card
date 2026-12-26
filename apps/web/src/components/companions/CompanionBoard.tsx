/**
 * The character's mounts, summoned creatures and pets together: each a card; hidden ones are short rows at the
 * bottom that come back with one click.
 * Used by CompanionsTab.
 */
import type { CompanionOffers } from "@/campaign/companionOffers";
import { useFormulaValues } from "@/components/shared/FormulaText";
import {
  companionView,
  createCompanionBlock,
  statNumber,
} from "@/domain/companions/companionStats";
import {
  type CatalogCreature,
  HEAVIEST_ARMORS,
  UNDEAD_MOUNT_ID,
} from "@/domain/companions/creatureCatalog";
import { createId } from "@/lib/createId";
import { useCharacterStore } from "@/store/characterStore";
import type { Companion, CompanionKind } from "@/types/companions";
import { Button, Card, EmptyState, IconButton, Stack, Text, Title } from "@/ui";
import { PawPrint, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import s from "./CompanionBoard.module.css";
import { CompanionCard } from "./CompanionCard";
import { CompanionCreateDialog } from "./CompanionCreateDialog";
import { CompanionPortrait } from "./CompanionDetails";
import { CompanionPickerDialog } from "./CompanionPickerDialog";

/** The player decides what their own mount can wear, so it may be anything. */
const ownBlock = (kind: CompanionKind) => ({
  ...createCompanionBlock(),
  ...(kind === "mount"
    ? { stats: { heaviestArmor: HEAVIEST_ARMORS.at(-1) } }
    : {}),
});

const newCompanion = (
  kind: CompanionKind,
  creature?: CatalogCreature,
): Companion => ({
  id: createId(),
  kind,
  ...(creature ? { creatureId: creature.id } : { block: ownBlock(kind) }),
  name: "",
  health: null,
  active: true,
  note: "",
});

export function CompanionBoard({
  offers = null,
}: {
  /** Null outside a campaign: then there is nobody to hand a companion to. */
  offers?: CompanionOffers | null;
}) {
  const companions = useCharacterStore((state) => state.character.companions);
  const addCompanion = useCharacterStore((state) => state.addCompanion);
  const updateCompanion = useCharacterStore((state) => state.updateCompanion);
  const removeCompanion = useCharacterStore((state) => state.removeCompanion);
  const values = useFormulaValues();
  const [picking, setPicking] = useState(false);
  const [created, setCreated] = useState<Companion | null>(null);

  const shown = companions.filter(({ active }) => active);
  const hidden = companions.filter(({ active }) => !active);
  const addButton = (
    <Button
      size="compact-md"
      variant="light"
      leftSection={<Plus size={15} />}
      onClick={() => setPicking(true)}
    >
      Dodaj towarzysza
    </Button>
  );

  return (
    <Stack gap="md">
      {companions.length ? (
        <header className={s.header}>
          <div>
            <Title order={2}>Towarzysze</Title>
            {shown.length ? (
              <Text size="sm" color="muted">
                Kliknij liczbę na karcie, żeby ją zmienić.
              </Text>
            ) : null}
          </div>
          {addButton}
        </header>
      ) : (
        <Card>
          <EmptyState
            icon={<PawPrint size={28} />}
            title="Nikt ci nie towarzyszy"
            action={addButton}
          >
            Wierzchowce, żywiołaki, demony, zwierzęcy towarzysz: z podręcznika
            albo własne.
          </EmptyState>
        </Card>
      )}
      {shown.length ? (
        <div className={s.cards}>
          {shown.map((companion) => {
            const { id } = companion;
            const toName = offers?.offeredTo(id);
            return (
              <CompanionCard
                key={id}
                companion={companion}
                onDuplicate={() =>
                  addCompanion({
                    ...structuredClone(companion),
                    id: createId(),
                    health: null,
                    note: "",
                  })
                }
                recipients={offers?.recipients}
                onGive={(toId) => offers?.give(id, toId)}
                offer={
                  offers && toName
                    ? { toName, onCancel: () => offers.cancel(id) }
                    : undefined
                }
              />
            );
          })}
        </div>
      ) : null}
      {hidden.length ? (
        <Card component="section" className={s.hidden}>
          <Title order={4}>Ukryci</Title>
          <ul>
            {hidden.map((companion) => {
              const { name, kindName, block, image } = companionView(
                companion,
                companions,
              );
              const max = statNumber(block.stats.health, values);
              return (
                <li key={companion.id}>
                  <CompanionPortrait image={image} className={s.thumb} />
                  <span className={s.name}>
                    <b>{name}</b>
                    <small>
                      {[
                        kindName,
                        max !== null &&
                          `Życie ${companion.health ?? max}/${max}`,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </small>
                  </span>
                  <Button
                    size="compact-sm"
                    variant="light"
                    aria-label={`Przywróć: ${name}`}
                    onClick={() =>
                      updateCompanion(companion.id, { active: true })
                    }
                  >
                    Przywróć
                  </Button>
                  <IconButton
                    tooltip="Usuń"
                    aria-label={`Usuń: ${name}`}
                    onClick={() => removeCompanion(companion.id)}
                  >
                    <Trash2 size={15} />
                  </IconButton>
                </li>
              );
            })}
          </ul>
        </Card>
      ) : null}

      {picking ? (
        <CompanionPickerDialog
          onClose={() => setPicking(false)}
          onCustom={(kind) => {
            setPicking(false);
            setCreated(newCompanion(kind));
          }}
          onPick={(kind, creature) => {
            setPicking(false);
            const companion = newCompanion(kind, creature);
            // Its numbers depend on the mount it was, so ask at once.
            if (creature.id === UNDEAD_MOUNT_ID) setCreated(companion);
            else addCompanion(companion);
          }}
        />
      ) : null}
      {created ? (
        <CompanionCreateDialog
          companion={created}
          onClose={() => setCreated(null)}
          onSave={(companion) => {
            addCompanion(companion);
            setCreated(null);
          }}
        />
      ) : null}
    </Stack>
  );
}
