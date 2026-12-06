/**
 * Why: resource maxima come from the rules; the only thing a player writes down is a bonus the GM gave.
 * Shows each maximum from the rules (read-only), its bonus and the result, plus the custom extra resource.
 * Use in: SidebarResourcesPanel. Mount it only while open: drafts start from the character.
 * Keep out: typed-in maxima, modifier bookkeeping (domain/character/mutations/modifiers.ts).
 */
import {
  type GmBonusResource,
  resourceMaxBonus,
  setResourceMaxBonus,
} from "@/domain/character/mutations";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import {
  Button,
  Dialog,
  Group,
  Sheet,
  Stack,
  Switch,
  Text,
  TextInput,
} from "@/ui";
import { useState } from "react";
import classes from "./GmBonusDialog.module.css";

const RESOURCES: GmBonusResource[] = [
  "health",
  "energy",
  "stamina",
  "destinyPoints",
];

const withBonuses = (
  character: Character,
  bonusOf: (resource: GmBonusResource) => number,
): Character =>
  RESOURCES.reduce(
    (next, resource) => setResourceMaxBonus(next, resource, bonusOf(resource)),
    character,
  );

const sameName = (a: string, b: string) =>
  a.trim().toLocaleLowerCase("pl-PL") === b.trim().toLocaleLowerCase("pl-PL");

export function GmBonusDialog({ onClose }: { onClose: () => void }) {
  const isMobile = useMediaQuery("(max-width: 992px)");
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

  // The class resource (Triumf) sits in the same slot but belongs to the rules, so it's not a custom one.
  const { other } = character.resources;
  const classResourceName =
    deriveCharacter(character).resources.classResource.name;
  const otherIsCustom =
    other.name.trim().length > 0 &&
    other.max > 0 &&
    !(classResourceName && sameName(other.name, classResourceName));
  const [customEnabled, setCustomEnabled] = useState(otherIsCustom);
  const [customName, setCustomName] = useState(otherIsCustom ? other.name : "");
  const [customMax, setCustomMax] = useState(
    otherIsCustom ? String(other.max) : "",
  );

  const edited = withBonuses(character, (resource) =>
    Number(bonuses[resource]),
  );
  const fromRules = deriveCharacter(withBonuses(character, () => 0)).resources;
  const result = deriveCharacter(edited).resources;

  const labels: Record<GmBonusResource, string> = {
    health: "Zdrowie",
    energy: character.resources.energyName.trim() || "Energia",
    stamina: "Kondycja",
    destinyPoints: "Przeznaczenie",
  };

  const save = () => {
    const name = customName.trim();
    const max = Math.max(0, Math.floor(Number(customMax) || 0));
    let nextOther = other;
    if (customEnabled && name && max > 0) {
      nextOther = {
        name,
        max,
        current: otherIsCustom ? Math.min(other.current, max) : 0,
      };
    } else if (otherIsCustom) {
      nextOther = { name: "", current: 0, max: 0 };
    }
    replaceCharacter({
      ...edited,
      resources: { ...edited.resources, other: nextOther },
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
        {RESOURCES.map((resource) => (
          <div key={resource} className={classes.row}>
            <div>
              <Text weight="semibold">{labels[resource]}</Text>
              <Text size="xs" color="muted">
                Z zasad: {fromRules[resource].max}
              </Text>
            </div>
            <TextInput
              type="number"
              step={1}
              placeholder="0"
              aria-label={`Bonus od MG: ${labels[resource]}`}
              value={bonuses[resource]}
              onChange={(event) => {
                const { value } = event.target;
                setBonuses((current) => ({ ...current, [resource]: value }));
              }}
            />
            <Text weight="bold" className={classes.number}>
              {result[resource].max}
            </Text>
          </div>
        ))}
      </Stack>

      <Switch
        label="Własny dodatkowy zasób"
        checked={customEnabled}
        onChange={(event) => setCustomEnabled(event.target.checked)}
      />
      {customEnabled ? (
        <div className={classes.other}>
          <TextInput
            label="Nazwa"
            value={customName}
            onChange={(event) => setCustomName(event.target.value)}
          />
          <TextInput
            label="Maks"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            value={customMax}
            onChange={(event) => setCustomMax(event.target.value)}
          />
        </div>
      ) : null}

      <Group justify="flex-end" gap="sm">
        <Button variant="default" onClick={onClose}>
          Anuluj
        </Button>
        <Button onClick={save}>Zapisz</Button>
      </Group>
    </Stack>
  );

  return isMobile ? (
    <Sheet opened onClose={onClose} title="Bonusy od MG">
      {body}
    </Sheet>
  ) : (
    <Dialog opened onClose={onClose} title="Bonusy od MG" size="sm">
      {body}
    </Dialog>
  );
}
