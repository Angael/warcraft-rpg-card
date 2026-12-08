import { AbilitiesTable } from "@/components/AbilitiesTable";
import { MagicSkillsPanel } from "@/components/MagicSkillsPanel";
import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import { useCharacterStore } from "@/store/characterStore";
import { Readout, Stack, UiTile } from "@/ui";
import { Sparkles } from "lucide-react";
import { useMemo } from "react";

export function AbilitiesTab() {
  const abilities = useCharacterStore(
    (state) => state.character.abilities.abilities,
  );

  const totalPuUsed = useMemo(
    () =>
      abilities.reduce(
        (sum, ability) => sum + Math.max(0, resolveAbility(ability).puCost),
        0,
      ),
    [abilities],
  );
  return (
    <Stack gap="lg">
      <MagicSkillsPanel />

      <UiTile
        title="Zdolności"
        titleIcon={<Sparkles size={18} />}
        description="Zarządzaj aktywnymi i pasywnymi zdolnościami postaci."
        rightSection={
          <Readout label="Wykorzystane PU" value={totalPuUsed} align="end" />
        }
      >
        <AbilitiesTable />
      </UiTile>
    </Stack>
  );
}
