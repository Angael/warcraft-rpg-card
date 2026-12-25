/**
 * Edits a companion's stat block, and names a new one. A handbook creature keeps the handbook's numbers until the
 * player changes one. Passing changes ("+5") belong to CompanionModificationsDialog, the name to the card.
 * Used by CompanionsTile; nothing is saved before „Zapisz”.
 */
import {
  companionBlock,
  companionView,
  createCompanionBlock,
} from "@/domain/companions/companionStats";
import {
  HEAVIEST_ARMORS,
  LIVING_MOUNTS,
  UNDEAD_MOUNT_ID,
  getCatalogCreature,
} from "@/domain/companions/creatureCatalog";
import type {
  Companion,
  CompanionAbility,
  CompanionBlock,
  CompanionStatKey,
} from "@/types/companions";
import { CHARACTERISTICS, SIZES } from "@/types/enums";
import {
  Button,
  Dialog,
  Group,
  IconButton,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from "@/ui";
import { PencilRuler, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import s from "./CompanionEditorDialog.module.css";

const FIELDS: readonly [CompanionStatKey, string][] = [
  ["health", "Życie"],
  ["armor", "Pancerz"],
  ["courage", "Odwaga"],
  ["reactions", "Akcje reakcji"],
  ["stamina", "Kondycja"],
  ["move", "Ruch"],
  ["charge", "Szarża"],
  ["run", "Bieg"],
  ["dodge", "Unik"],
  ["parry", "Parada"],
  ["endurance", "Wytrzymałość"],
  ["focus", "Koncentracja"],
  ["perception", "Spostrzegawczość"],
  ["stealth", "Ukrycie"],
];

function BlockForm({
  block,
  isMount,
  onChange,
}: {
  block: CompanionBlock;
  isMount: boolean;
  onChange: (block: CompanionBlock) => void;
}) {
  const setStat = (key: CompanionStatKey, value: string) =>
    onChange({ ...block, stats: { ...block.stats, [key]: value } });
  const setAbility = (index: number, change: Partial<CompanionAbility>) =>
    onChange({
      ...block,
      abilities: block.abilities.map((ability, at) =>
        at === index ? { ...ability, ...change } : ability,
      ),
    });
  const stat = (key: CompanionStatKey, label: string, placeholder?: string) => (
    <TextInput
      key={key}
      label={label}
      placeholder={placeholder}
      value={block.stats[key] ?? ""}
      onChange={(event) => setStat(key, event.currentTarget.value)}
    />
  );
  // A handbook size may be written in another gender or be larger than a character's.
  const sizes = [...new Set([block.size, ...SIZES, "Bardzo duży", "Ogromny"])]
    .filter(Boolean)
    .map((value) => ({ value, label: value }));
  return (
    <Stack gap="md">
      <SimpleGrid minColWidth={180} spacing="sm">
        <TextInput
          label="Rodzaj"
          placeholder={isMount ? "Wierzchowiec bojowy" : "Żywiołak, demon…"}
          value={block.type}
          onChange={(event) =>
            onChange({ ...block, type: event.currentTarget.value })
          }
        />
        <Select
          label="Rozmiar"
          value={block.size}
          onChange={(size) => onChange({ ...block, size })}
          options={[{ value: "", label: "Nie podano" }, ...sizes]}
        />
      </SimpleGrid>
      <Text size="sm" color="muted">
        Wpisz liczbę albo wzór z cechami właściciela, np. „20 + 1/2 SPT”. Puste
        pola znikają z karty.
      </Text>
      <SimpleGrid minColWidth={120} spacing="sm">
        {FIELDS.map(([key, label]) => stat(key, label))}
      </SimpleGrid>
      <SimpleGrid minColWidth={180} spacing="sm">
        {stat("attack", "Atak podstawowy", "1d6+2 [fizyczne], 45%")}
        {isMount ? (
          <>
            {stat("capacity", "Udźwig", "7 j.")}
            <Select
              label="Najcięższy pancerz"
              value={block.stats.heaviestArmor ?? ""}
              onChange={(value) => setStat("heaviestArmor", value)}
              options={[
                { value: "", label: "Nie nosi zbroi" },
                ...HEAVIEST_ARMORS.map((value) => ({ value, label: value })),
              ]}
            />
          </>
        ) : null}
      </SimpleGrid>
      <div className={s.characteristics}>
        {CHARACTERISTICS.map((characteristic) => (
          <TextInput
            key={characteristic}
            label={characteristic}
            value={block.characteristics[characteristic] ?? ""}
            onChange={(event) =>
              onChange({
                ...block,
                characteristics: {
                  ...block.characteristics,
                  [characteristic]: event.currentTarget.value,
                },
              })
            }
          />
        ))}
      </div>
      <Stack gap="sm">
        <Group justify="space-between">
          <Title order={4}>Cechy i zdolności</Title>
          <Button
            size="compact-sm"
            variant="light"
            leftSection={<Plus size={14} />}
            onClick={() =>
              onChange({
                ...block,
                abilities: [...block.abilities, { name: "", text: "" }],
              })
            }
          >
            Dodaj
          </Button>
        </Group>
        {block.abilities.map((ability, index) => (
          <div key={index} className={s.ability}>
            <TextInput
              aria-label={`Nazwa cechy ${index + 1}`}
              placeholder="Nazwa"
              value={ability.name}
              onChange={(event) =>
                setAbility(index, { name: event.currentTarget.value })
              }
            />
            <Textarea
              aria-label={`Opis cechy ${index + 1}`}
              placeholder="Co robi"
              minRows={1}
              value={ability.text}
              onChange={(event) =>
                setAbility(index, { text: event.currentTarget.value })
              }
            />
            <IconButton
              tooltip="Usuń cechę"
              tone="danger"
              onClick={() =>
                onChange({
                  ...block,
                  abilities: block.abilities.filter((_, at) => at !== index),
                })
              }
            >
              <Trash2 size={15} />
            </IconButton>
          </div>
        ))}
      </Stack>
    </Stack>
  );
}

/** Empty fields and abilities are not values. */
const tidyBlock = (block: CompanionBlock): CompanionBlock => {
  const filled = <K extends string>(record: Partial<Record<K, string>>) =>
    Object.fromEntries(
      Object.entries<string | undefined>(record).flatMap(([key, value]) =>
        value?.trim() ? [[key, value.trim()]] : [],
      ),
    ) as Partial<Record<K, string>>;
  return {
    ...block,
    stats: filled(block.stats),
    characteristics: filled(block.characteristics),
    abilities: block.abilities.filter(({ name, text }) =>
      `${name}${text}`.trim(),
    ),
  };
};

export function CompanionEditorDialog({
  companion,
  isNew = false,
  onClose,
  onSave,
}: {
  companion: Companion;
  isNew?: boolean;
  onClose: () => void;
  onSave: (companion: Companion) => void;
}) {
  const creature = getCatalogCreature(companion.creatureId);
  const undead = creature?.id === UNDEAD_MOUNT_ID;
  const own = !creature;
  const [draft, setDraft] = useState<Companion>(() =>
    // A bone mount first says whose bones they are: its numbers depend on it.
    isNew || undead
      ? companion
      : { ...companion, block: structuredClone(companionBlock(companion)) },
  );
  const change = (next: Partial<Companion>) => setDraft({ ...draft, ...next });
  const isMount = draft.kind === "mount";

  const save = () => {
    const block = tidyBlock(draft.block ?? createCompanionBlock());
    const handbook = tidyBlock(companionBlock({ ...draft, block: undefined }));
    onSave({
      ...draft,
      name: draft.name.trim(),
      block:
        own ||
        (draft.block && JSON.stringify(block) !== JSON.stringify(handbook))
          ? block
          : undefined,
    });
  };

  return (
    <Dialog
      opened
      onClose={onClose}
      size={draft.block || own ? "lg" : "sm"}
      title={
        isNew && own
          ? isMount
            ? "Własny wierzchowiec"
            : "Własna istota"
          : isNew
            ? companionView(companion).name
            : `Statystyki: ${companionView(companion).name}`
      }
      footer={
        <>
          <Button variant="default" onClick={onClose}>
            Anuluj
          </Button>
          <Button onClick={save}>Zapisz</Button>
        </>
      }
    >
      <Stack gap="md">
        {isNew ? (
          <TextInput
            label="Imię"
            placeholder={
              creature?.name ?? (isMount ? "Np. Widmo" : "Np. Zgryz")
            }
            autoFocus
            value={draft.name}
            onChange={(event) => change({ name: event.currentTarget.value })}
          />
        ) : null}
        {undead && !draft.block ? (
          <Select
            label="Czym był za życia"
            value={draft.baseCreatureId ?? ""}
            onChange={(id) => change({ baseCreatureId: id || undefined })}
            options={[
              { value: "", label: "Wybierz wierzchowca" },
              ...LIVING_MOUNTS.map(({ id, name, mount }) => ({
                value: id,
                label: name,
                group: mount.group,
              })),
            ]}
          />
        ) : null}
        {draft.block ? (
          <BlockForm
            block={draft.block}
            isMount={isMount}
            onChange={(block) => change({ block })}
          />
        ) : null}
        {own ? null : draft.block ? (
          <Button
            variant="subtle"
            size="compact-md"
            style={{ justifySelf: "start", alignSelf: "flex-start" }}
            leftSection={<RotateCcw size={15} />}
            onClick={() => change({ block: undefined })}
          >
            Przywróć wartości z podręcznika
          </Button>
        ) : (
          <Button
            variant="light"
            size="compact-md"
            style={{ alignSelf: "flex-start" }}
            leftSection={<PencilRuler size={15} />}
            onClick={() =>
              change({ block: structuredClone(companionBlock(draft)) })
            }
          >
            Zmień statystyki
          </Button>
        )}
      </Stack>
    </Dialog>
  );
}
