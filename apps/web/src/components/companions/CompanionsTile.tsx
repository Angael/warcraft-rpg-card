import { useFormulaValues } from "@/components/shared/FormulaText";
/**
 * The character's mounts, or their summoned creatures and pets: those along as cards, the rest as short rows
 * (a mount in the stable, a dismissed demon) that come back with one click.
 * Used by CompanionsTab.
 */
import {
  companionView,
  createCompanionBlock,
  statNumber,
} from "@/domain/companions/companionStats";
import {
  type CatalogCreature,
  UNDEAD_MOUNT_ID,
} from "@/domain/companions/creatureCatalog";
import { createId } from "@/lib/createId";
import { useCharacterStore } from "@/store/characterStore";
import type { Companion, CompanionKind } from "@/types/companions";
import { Button, EmptyState, IconButton, Stack, Text, UiTile } from "@/ui";
import { PawPrint, Plus, Sparkles, Trash2 } from "lucide-react";
import { useState } from "react";
import { CompanionCard, CompanionPortrait } from "./CompanionCard";
import { CompanionEditorDialog } from "./CompanionEditorDialog";
import { CompanionPickerDialog } from "./CompanionPickerDialog";
import s from "./CompanionsTile.module.css";

const TEXTS = {
  mount: {
    title: "Wierzchowce",
    add: "Dodaj wierzchowca",
    away: "W stajni",
    back: "Zabierz",
    empty: "Nie masz wierzchowca",
    hint: "Wybierz go z podręcznika albo opisz własnego. Po dosiądnięciu karta sama zmieni Unik i ruch.",
  },
  summon: {
    title: "Przyzwańce i towarzysze",
    add: "Dodaj istotę",
    away: "Odwołane",
    back: "Przywołaj",
    empty: "Nikt ci nie towarzyszy",
    hint: "Żywiołaki, demony, szkielety, zwierzęcy towarzysz: z podręcznika albo własne.",
  },
} as const;

const newCompanion = (
  kind: CompanionKind,
  creature?: CatalogCreature,
): Companion => ({
  id: createId(),
  kind,
  ...(creature
    ? { creatureId: creature.id }
    : { block: createCompanionBlock() }),
  name: "",
  health: null,
  active: true,
  note: "",
});

export function CompanionsTile({ kind }: { kind: CompanionKind }) {
  const companions = useCharacterStore((state) => state.character.companions);
  const addCompanion = useCharacterStore((state) => state.addCompanion);
  const bonuses = useCharacterStore(
    (state) => state.character.companionBonuses,
  );
  const duplicateCompanion = useCharacterStore(
    (state) => state.duplicateCompanion,
  );
  const updateCompanion = useCharacterStore((state) => state.updateCompanion);
  const removeCompanion = useCharacterStore((state) => state.removeCompanion);
  const values = useFormulaValues();
  const [picking, setPicking] = useState(false);
  const [edited, setEdited] = useState<{
    companion: Companion;
    isNew: boolean;
  } | null>(null);

  const texts = TEXTS[kind];
  const own = companions.filter((companion) => companion.kind === kind);
  const along = own.filter(({ active }) => active);
  const away = own.filter(({ active }) => !active);
  const Icon = kind === "mount" ? PawPrint : Sparkles;
  const addButton = (
    <Button
      size="compact-sm"
      variant="light"
      leftSection={<Plus size={14} />}
      onClick={() => setPicking(true)}
    >
      {texts.add}
    </Button>
  );

  return (
    <UiTile
      title={texts.title}
      titleIcon={<Icon size={18} />}
      collapsible={false}
      rightSection={own.length ? addButton : undefined}
    >
      {own.length ? null : (
        <EmptyState
          size="sm"
          icon={<Icon size={28} />}
          title={texts.empty}
          action={addButton}
        >
          {texts.hint}
        </EmptyState>
      )}
      <Stack gap="sm">
        {along.map((companion) => (
          <CompanionCard
            key={companion.id}
            companion={companion}
            onEdit={() => setEdited({ companion, isNew: false })}
            onDuplicate={() => duplicateCompanion(companion.id)}
          />
        ))}
        {away.length ? (
          <section className={s.away}>
            <Text size="xs" weight="semibold" color="muted">
              {texts.away}
            </Text>
            <ul>
              {away.map((companion) => {
                const { name, kindName, block, image } = companionView(
                  companion,
                  bonuses,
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
                      aria-label={`${texts.back}: ${name}`}
                      onClick={() =>
                        // A creature called again comes fresh; a mount keeps its wounds.
                        updateCompanion(companion.id, {
                          active: true,
                          ...(kind === "summon" ? { health: null } : {}),
                        })
                      }
                    >
                      {texts.back}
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
          </section>
        ) : null}
      </Stack>

      {picking ? (
        <CompanionPickerDialog
          kind={kind}
          onClose={() => setPicking(false)}
          onCustom={() => {
            setPicking(false);
            setEdited({ companion: newCompanion(kind), isNew: true });
          }}
          onPick={(creature) => {
            setPicking(false);
            const companion = newCompanion(kind, creature);
            // Its numbers depend on the mount it was, so ask at once.
            if (creature.id === UNDEAD_MOUNT_ID)
              setEdited({ companion, isNew: true });
            else addCompanion(companion);
          }}
        />
      ) : null}
      {edited ? (
        <CompanionEditorDialog
          companion={edited.companion}
          isNew={edited.isNew}
          onClose={() => setEdited(null)}
          onSave={(companion) => {
            if (edited.isNew) addCompanion(companion);
            else updateCompanion(companion.id, companion);
            setEdited(null);
          }}
        />
      ) : null}
    </UiTile>
  );
}
