/**
 * Why: money as coins. The amounts change often but by little, so each number is the field itself: it reads as
 * text and is typed over in place. Loot and shopping (several coins at once) go through the ± popover.
 * Use in: EquipmentTab.
 */
import { useCharacterStore } from "@/store/characterStore";
import {
  Button,
  Group,
  NumberInput,
  Popover,
  SimpleGrid,
  Stack,
  UiTile,
} from "@/ui";
import { Coins, Diff } from "lucide-react";
import { useState } from "react";
import s from "./PurseTile.module.css";

const COINS = [
  { key: "gold", label: "Złoto" },
  { key: "silver", label: "Srebro" },
  { key: "copper", label: "Miedź" },
] as const;

const NOTHING = { gold: 0, silver: 0, copper: 0 };

function PurseChange({ close }: { close: () => void }) {
  const currency = useCharacterStore(
    (state) => state.character.equipment.currency,
  );
  const updateCurrency = useCharacterStore((state) => state.updateCurrency);
  const [amount, setAmount] = useState(NOTHING);
  const empty = COINS.every(({ key }) => amount[key] === 0);

  const apply = (direction: 1 | -1) => {
    updateCurrency({
      gold: Math.max(0, currency.gold + direction * amount.gold),
      silver: Math.max(0, currency.silver + direction * amount.silver),
      copper: Math.max(0, currency.copper + direction * amount.copper),
    });
    close();
  };

  return (
    <Stack gap="sm">
      <SimpleGrid cols={3} spacing="xs">
        {COINS.map(({ key, label }) => (
          <NumberInput
            key={key}
            label={label}
            min={0}
            value={amount[key]}
            onChange={(next) => setAmount({ ...amount, [key]: next })}
          />
        ))}
      </SimpleGrid>
      <Group grow gap="xs">
        <Button variant="default" disabled={empty} onClick={() => apply(-1)}>
          Odejmij
        </Button>
        <Button disabled={empty} onClick={() => apply(1)}>
          Dodaj
        </Button>
      </Group>
    </Stack>
  );
}

export function PurseTile() {
  const currency = useCharacterStore(
    (state) => state.character.equipment.currency,
  );
  const updateCurrency = useCharacterStore((state) => state.updateCurrency);

  return (
    <UiTile
      title="Waluta"
      titleIcon={<Coins size={18} />}
      collapsible={false}
      rightSection={
        <Popover
          title="Zmień walutę"
          placement="bottom-end"
          focusField
          trigger={
            <Button
              size="compact-sm"
              variant="light"
              leftSection={<Diff size={14} />}
            >
              Dodaj / odejmij
            </Button>
          }
        >
          {(close) => <PurseChange close={close} />}
        </Popover>
      }
    >
      <div className={s.purse}>
        {COINS.map(({ key, label }) => (
          <label key={key} className={s.coin} data-metal={key}>
            <i aria-hidden />
            <span className={s.amount}>
              <NumberInput
                variant="inline"
                aria-label={label}
                min={0}
                value={currency[key]}
                onChange={(next) => updateCurrency({ [key]: next })}
              />
            </span>
            <span className={s.metal}>{label}</span>
          </label>
        ))}
      </div>
    </UiTile>
  );
}
