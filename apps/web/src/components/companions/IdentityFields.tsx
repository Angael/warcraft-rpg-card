/**
 * Who a companion is: its name, for the player's own creature also its kind and size, for a bone mount whose bones
 * it is (its numbers depend on that).
 * Used by CompanionCard (the popover on the name) and CompanionCreateDialog; the summoning popover asks only for bones.
 */
import {
  LIVING_MOUNTS,
  UNDEAD_MOUNT_ID,
  getCatalogCreature,
} from "@/domain/companions/creatureCatalog";
import type { Companion } from "@/types/companions";
import { SIZES } from "@/types/enums";
import { Select, SimpleGrid, Stack, TextInput } from "@/ui";

/** Whose bones a bone mount is made of. */
export function BonesSelect({
  value,
  onChange,
}: { value: string | undefined; onChange: (id: string | undefined) => void }) {
  return (
    <Select
      label="Czym był za życia"
      value={value ?? ""}
      onChange={(id) => onChange(id || undefined)}
      options={[
        { value: "", label: "Wybierz wierzchowca" },
        ...LIVING_MOUNTS.map(({ id, name, mount }) => ({
          value: id,
          label: name,
          group: mount.group,
        })),
      ]}
    />
  );
}

export function IdentityFields({
  companion,
  onChange,
  onEnter,
}: {
  companion: Companion;
  onChange: (change: Partial<Companion>) => void;
  onEnter?: () => void;
}) {
  const { block, creatureId } = companion;
  const creature = getCatalogCreature(creatureId);
  const isMount = companion.kind === "mount";
  // A size may be written in another gender or be larger than a character's.
  const sizes = [
    ...new Set([block?.size ?? "", ...SIZES, "Bardzo duży", "Ogromny"]),
  ]
    .filter(Boolean)
    .map((value) => ({ value, label: value }));
  return (
    <Stack gap="sm">
      <TextInput
        label="Imię"
        placeholder={creature?.name ?? (isMount ? "Np. Widmo" : "Np. Zgryz")}
        value={companion.name}
        onChange={(event) => onChange({ name: event.currentTarget.value })}
        onKeyDown={(event) => {
          if (event.key === "Enter") onEnter?.();
        }}
      />
      {creature?.id === UNDEAD_MOUNT_ID ? (
        <BonesSelect
          value={companion.baseCreatureId}
          onChange={(baseCreatureId) => onChange({ baseCreatureId })}
        />
      ) : null}
      {block ? (
        <SimpleGrid minColWidth={130} spacing="sm">
          <TextInput
            label="Rodzaj"
            placeholder={isMount ? "Wierzchowiec bojowy" : "Żywiołak, demon…"}
            value={block.type}
            onChange={(event) =>
              onChange({ block: { ...block, type: event.currentTarget.value } })
            }
          />
          <Select
            label="Rozmiar"
            value={block.size}
            onChange={(size) => onChange({ block: { ...block, size } })}
            options={[{ value: "", label: "Nie podano" }, ...sizes]}
          />
        </SimpleGrid>
      ) : null}
    </Stack>
  );
}
