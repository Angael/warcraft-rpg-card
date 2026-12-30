import { POOL_NAMES } from "@/campaign/renewal/renewal";
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import {
  type GmBonusResource,
  resourceMaxBonus,
  setResourceMaxBonus,
} from "@/domain/character/mutations";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import type { CustomResource } from "@/types/schemas/resources";
import {
  Button,
  Checkbox,
  Group,
  IconButton,
  Stack,
  Text,
  TextInput,
} from "@/ui";
import { isChargeId } from "@wrpg/handbook";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import classes from "./GmBonusDialog.module.css";
/**
 * Why: resource maxima come from the rules; the only thing a player writes down is a bonus the GM gave.
 * Shows each maximum from the rules (read-only), its bonus and the result, plus the player's
 * own resources: a list of names and maxima the rules know nothing about.
 * Use in: SidebarResourcesPanel. Mount it only while open: drafts start from the character.
 * Keep out: typed-in maxima, modifier bookkeeping (domain/character/mutations/modifiers.ts).
 */
import { ResourceAppearancePicker } from "./ResourceAppearancePicker";

const RESOURCES: GmBonusResource[] = [
  "health",
  "energy",
  "rage",
  "stamina",
  "triumph",
  "runicPower",
  "destinyPoints",
];

/** One of the player's own resources while it is being edited: the maximum as typed. */
interface CustomDraft extends Omit<CustomResource, "max"> {
  max: string;
}

const savedCustom = (drafts: readonly CustomDraft[]): CustomResource[] =>
  drafts.flatMap(({ name, current, max: typed, ...rest }) => {
    const max = Math.floor(Number(typed) || 0);
    return name.trim() && max > 0
      ? [{ ...rest, name: name.trim(), max, current: Math.min(current, max) }]
      : [];
  });

const withBonuses = (
  character: Character,
  bonusOf: (resource: GmBonusResource) => number,
): Character =>
  RESOURCES.reduce(
    (next, resource) => setResourceMaxBonus(next, resource, bonusOf(resource)),
    character,
  );

export function GmBonusDialog({ onClose }: { onClose: () => void }) {
  const character = useCharacterStore((state) => state.character);
  const replaceCharacter = useCharacterStore((state) => state.replaceCharacter);

  const [bonuses, setBonuses] = useState(
    () =>
      Object.fromEntries(
        RESOURCES.map((resource) => [
          resource,
          String(resourceMaxBonus(character, resource) || ""),
        ]),
      ) as Record<GmBonusResource, string>,
  );

  const [custom, setCustom] = useState<CustomDraft[]>(() =>
    character.resources.custom
      .filter(({ id }) => !isChargeId(id))
      .map((resource) => ({ ...resource, max: String(resource.max) })),
  );
  const editCustom = (id: string, change: Partial<CustomDraft>) =>
    setCustom((drafts) =>
      drafts.map((draft) =>
        draft.id === id ? { ...draft, ...change } : draft,
      ),
    );

  const edited = withBonuses(character, (resource) =>
    Number(bonuses[resource]),
  );
  const fromRules = deriveCharacter(withBonuses(character, () => 0)).resources;
  const result = deriveCharacter(edited).resources;

  // Class resources only for a character that has them.
  const rows = RESOURCES.flatMap((resource) => {
    const rules = fromRules[resource];
    const total = result[resource];
    return rules &&
      total &&
      !(resource === "health" && result.health.replacedBy)
      ? [{ resource, rulesMax: rules.max, max: total.max }]
      : [];
  });

  const save = () => {
    replaceCharacter({
      ...edited,
      resources: {
        ...edited.resources,
        custom: [
          ...edited.resources.custom.filter(({ id }) => isChargeId(id)),
          ...savedCustom(custom),
        ],
      },
    });
    onClose();
  };

  const body = (
    <Stack gap="md">
      <Text size="sm" color="muted">
        Maksima liczą się same z zasad. Wpisz tu tylko to, co dodał MG.
      </Text>

      <Stack gap="sm">
        <div className={classes.row} aria-hidden>
          <span />
          <Text size="xs" color="muted">
            Bonus
          </Text>
          <Text size="xs" color="muted" className={classes.number}>
            Razem
          </Text>
        </div>
        {rows.map(({ resource, rulesMax, max }) => (
          <div key={resource} className={classes.row}>
            <div>
              <Text weight="semibold">{POOL_NAMES[resource]}</Text>
              <Text size="xs" color="muted">
                Z zasad: {rulesMax}
              </Text>
            </div>
            <TextInput
              type="number"
              step={1}
              placeholder="0"
              aria-label={`Bonus od MG: ${POOL_NAMES[resource]}`}
              value={bonuses[resource]}
              onChange={(event) => {
                const { value } = event.target;
                setBonuses((current) => ({ ...current, [resource]: value }));
              }}
            />
            <Text weight="bold" className={classes.number}>
              {max}
            </Text>
          </div>
        ))}
      </Stack>

      <Stack gap="xs">
        <Text weight="semibold">Własne zasoby</Text>
        <Text size="xs" color="muted">
          Liczniki, których aplikacja nie zna, np. od MG. Zmieniasz je
          samodzielnie na pasku. Ładunki zdolności, np. „Determinacja”, dodają
          się same.
        </Text>
        {custom.map(({ id, name, max, startsEmpty, icon, color }, index) => (
          <div key={id} className={classes.custom}>
            <ResourceAppearancePicker
              index={index}
              value={{ icon, color }}
              onChange={(change) => editCustom(id, change)}
            />
            <TextInput
              aria-label={`Nazwa zasobu ${index + 1}`}
              placeholder="Nazwa"
              value={name}
              onChange={(event) => editCustom(id, { name: event.target.value })}
            />
            <TextInput
              aria-label={`Maksimum zasobu ${index + 1}`}
              placeholder="Maks."
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              value={max}
              onChange={(event) => editCustom(id, { max: event.target.value })}
            />
            <IconButton
              variant="subtle"
              tone="danger"
              tooltip="Usuń zasób"
              onClick={() =>
                setCustom((drafts) => drafts.filter((draft) => draft.id !== id))
              }
            >
              <Trash2 size={16} />
            </IconButton>
            <Checkbox
              className={classes.startsEmpty}
              label="Zbierany w walce, na początku 0"
              checked={Boolean(startsEmpty)}
              onChange={(event) =>
                editCustom(id, {
                  startsEmpty: event.target.checked || undefined,
                })
              }
            />
          </div>
        ))}
        <Button
          variant="default"
          size="sm"
          leftSection={<Plus size={14} />}
          onClick={() =>
            setCustom((drafts) => [
              ...drafts,
              { id: Date.now().toString(36), name: "", current: 0, max: "" },
            ])
          }
        >
          Dodaj zasób
        </Button>
      </Stack>

      <Group justify="flex-end" gap="sm">
        <Button variant="default" onClick={onClose}>
          Anuluj
        </Button>
        <Button onClick={save}>Zapisz</Button>
      </Group>
    </Stack>
  );

  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      title="Bonusy od MG i własne zasoby"
      size="sm"
    >
      {body}
    </ResponsiveDialog>
  );
}
