/**
 * Why: the backpack: one free-text page, edited in place, plus the alchemy stock kept by the Alchemy tab.
 * What the sheet reads in the text is highlighted (`lib/backpackNotes`): weights ("0,5 j", counted in the
 * load), formulas ("INT/15", "1/10 INT", "STR", shown as this character's number while reading) and item
 * bonuses ("+7 INT"). Notes never change the manual equipment totals shown below them.
 * Use in: EquipmentTab, BattleTab.
 */
import { AlchemyInventoryList } from "@/components/alchemy/AlchemyInventoryList";
import {
  FormulaBreakdown,
  useFormulaValues,
} from "@/components/shared/FormulaText";
import { type BackpackToken, parseBackpackNotes } from "@/lib/backpackNotes";
import { useCharacterStore } from "@/store/characterStore";
import { CHARACTERISTICS } from "@/types/enums";
import {
  Group,
  NumberStepper,
  Stack,
  Text,
  TextPad,
  type TextPadMark,
  UiTile,
} from "@/ui";
import { Backpack } from "lucide-react";
import { useCallback, useMemo } from "react";

const decimal = (n: number) => String(n).replace(".", ",");

function backpackMarks(tokens: BackpackToken[]): TextPadMark[] {
  return tokens.map((token): TextPadMark => {
    const range = { start: token.start, end: token.end };
    if (token.kind === "weight")
      return {
        ...range,
        tone: "info",
        tooltip: `Waga ${decimal(token.weight)} j, liczona do obciążenia`,
      };
    if (token.kind === "bonus")
      return {
        ...range,
        tone: "magic",
        tooltip: `${token.amount < 0 ? "−" : "+"}${Math.abs(token.amount)} ${token.label} (${token.token}). Sam wpis nie zmienia statystyk.`,
      };
    return {
      ...range,
      tone: "accent",
      display: token.segment.result,
      tooltip: <FormulaBreakdown segment={token.segment} />,
    };
  });
}

// A save has one total per stat and no link between that total and individual items.
function BackpackBonuses({ tokens }: { tokens: BackpackToken[] }) {
  const stats = useCharacterStore((state) => state.character.characteristics);
  const update = useCharacterStore((state) => state.updateCharacteristic);
  const um = useCharacterStore(
    (state) => state.character.abilities.bumBonusFromEquipment,
  );
  const setUm = useCharacterStore((state) => state.updateBumBonusFromEquipment);
  const bonuses = tokens.filter((token) => token.kind === "bonus");
  if (!bonuses.length) return null;

  return (
    <Stack gap="xs">
      <Text size="sm" weight="semibold">
        Bonusy z ekwipunku
      </Text>
      <Text size="sm" color="muted">
        Podświetlone bonusy nie doliczają się automatycznie. Tutaj ustawisz
        łączny bonus z używanych przedmiotów bezpośrednio na karcie.
      </Text>
      {([...CHARACTERISTICS, "UM", "MBB", "MBS", "SM"] as const).map((stat) => {
        const entries = bonuses.filter((b) => b.token === stat);
        if (!entries.length) return null;
        return (
          <Group key={stat} justify="space-between" gap="xs">
            <Text size="sm">
              <b>{stat}</b> · w plecaku:{" "}
              {entries
                .map((b) => (b.amount >= 0 ? `+${b.amount}` : String(b.amount)))
                .join(", ")}
            </Text>
            {stat === "MBB" || stat === "MBS" || stat === "SM" ? (
              <Text size="xs" color="muted">
                Tylko notatka
              </Text>
            ) : (
              <Group gap="xs">
                <Text size="xs" color="muted">
                  Na karcie
                </Text>
                {stat === "UM" ? (
                  <NumberStepper
                    label="Bonus UM z ekwipunku"
                    min={0}
                    value={um ?? 0}
                    onChange={setUm}
                  />
                ) : (
                  <NumberStepper
                    label={`${stat} ekwipunek`}
                    value={stats[stat].equipment}
                    onChange={(equipment) => update(stat, { equipment })}
                  />
                )}
              </Group>
            )}
          </Group>
        );
      })}
    </Stack>
  );
}

export function InventoryTile() {
  const inventoryNotes = useCharacterStore(
    (state) => state.character.equipment.inventoryNotes,
  );
  const updateInventoryNotes = useCharacterStore(
    (state) => state.updateInventoryNotes,
  );
  const values = useFormulaValues();
  const tokens = useMemo(
    () => parseBackpackNotes(inventoryNotes, values),
    [inventoryNotes, values],
  );
  const marks = useCallback(() => backpackMarks(tokens), [tokens]);

  return (
    <UiTile
      title="Plecak"
      titleIcon={<Backpack size={18} />}
      collapsible={false}
    >
      <Stack gap="sm">
        <TextPad
          label="Przedmioty i ekwipunek"
          hideLabel
          placeholder="Przedmioty, zasoby, notatki… Waga wpisana jako „0,5 j” liczy się do obciążenia; „INT/15” albo „1/10 INT” pokaże wynik."
          minRows={6}
          value={inventoryNotes}
          onChange={updateInventoryNotes}
          marks={marks}
        />
        <BackpackBonuses tokens={tokens} />
        <AlchemyInventoryList />
      </Stack>
    </UiTile>
  );
}
