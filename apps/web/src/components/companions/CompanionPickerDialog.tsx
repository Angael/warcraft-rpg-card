/**
 * Picks a creature from the handbook or starts an own one. Mounts are compared in a table, summoned creatures
 * and beasts are searched by name, section or the ability that calls them.
 * Used by CompanionsTile.
 */
import { MountTable } from "@/components/shared/MountTable";
import {
  CATALOG_SUMMONS,
  type CatalogCreature,
} from "@/domain/companions/creatureCatalog";
import { fuzzySearch } from "@/lib/fuzzy";
import type { CompanionKind } from "@/types/companions";
import {
  Button,
  Dialog,
  EmptyState,
  Group,
  PlainButton,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Title,
} from "@/ui";
import { PencilRuler, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { CompanionPortrait } from "./CompanionDetails";
import s from "./CompanionPickerDialog.module.css";

const ALL = "";
const GROUPS = [...new Set(CATALOG_SUMMONS.map(({ group }) => group))];

function SummonPicker({
  onPick,
}: { onPick: (creature: CatalogCreature) => void }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(ALL);
  const groups = useMemo(() => {
    const pool = CATALOG_SUMMONS.filter(
      (creature) => group === ALL || creature.group === group,
    );
    const found = query.trim()
      ? fuzzySearch(pool, query, (creature) => [
          creature.name,
          creature.group,
          creature.summonedBy,
        ])
      : pool;
    return GROUPS.map((name) => ({
      name,
      creatures: found.filter((creature) => creature.group === name),
    })).filter(({ creatures }) => creatures.length);
  }, [query, group]);

  return (
    <Stack gap="md">
      <div className={s.filters}>
        <TextInput
          aria-label="Szukaj istoty"
          placeholder="Szukaj: imp, żywiołak, Armia Szkieletów…"
          leftSection={<Search size={15} />}
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />
        <Select
          aria-label="Dział"
          value={group}
          onChange={setGroup}
          options={[
            { value: ALL, label: "Wszystkie działy" },
            ...GROUPS.map((value) => ({ value, label: value })),
          ]}
        />
      </div>
      {groups.length ? null : (
        <EmptyState size="sm" title="Nie ma takiej istoty w podręczniku">
          Możesz dodać własną.
        </EmptyState>
      )}
      {groups.map(({ name, creatures }) => (
        <section key={name} className={s.group}>
          <Title order={4}>{name}</Title>
          <SimpleGrid minColWidth={250} keepEmptyColumns spacing="xs">
            {creatures.map((creature) => (
              <PlainButton
                key={creature.id}
                className={s.creature}
                onClick={() => onPick(creature)}
              >
                <CompanionPortrait image={creature.image} />
                <span className={s.text}>
                  <b>{creature.name}</b>
                  <small>
                    {[
                      creature.block.stats.health &&
                        `Życie ${creature.block.stats.health.replace(/\s*\[.*$/, "")}`,
                      creature.block.size.toLocaleLowerCase("pl"),
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </small>
                </span>
              </PlainButton>
            ))}
          </SimpleGrid>
        </section>
      ))}
    </Stack>
  );
}

export function CompanionPickerDialog({
  kind,
  onClose,
  onPick,
  onCustom,
}: {
  kind: CompanionKind;
  onClose: () => void;
  onPick: (creature: CatalogCreature) => void;
  onCustom: () => void;
}) {
  const isMount = kind === "mount";
  return (
    <Dialog
      opened
      onClose={onClose}
      size="xl"
      title={isMount ? "Nowy wierzchowiec" : "Nowy przyzwaniec lub towarzysz"}
    >
      <Stack gap="md">
        <Group justify="space-between" gap="sm">
          <Text size="sm" color="muted">
            {isMount
              ? "Wybierz z podręcznika. Nagłówek kolumny sortuje."
              : "Wybierz z podręcznika. Wartości zależne od postaci policzą się same."}
          </Text>
          <Button
            variant="light"
            size="compact-md"
            leftSection={<PencilRuler size={15} />}
            onClick={onCustom}
          >
            {isMount ? "Własny wierzchowiec" : "Własna istota"}
          </Button>
        </Group>
        {isMount ? (
          <MountTable
            renderName={(mount, content) => (
              <PlainButton
                aria-label={`Wybierz: ${mount.name}`}
                onClick={() => onPick(mount)}
              >
                {content}
              </PlainButton>
            )}
          />
        ) : (
          <SummonPicker onPick={onPick} />
        )}
      </Stack>
    </Dialog>
  );
}
