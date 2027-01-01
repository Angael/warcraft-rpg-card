import { AbilitiesTable } from "@/components/AbilitiesTable";
import { MagicSkillStat } from "@/components/stats/MagicSkillStat";
import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import { useCharacterStore } from "@/store/characterStore";
import { FactStrip, Readout, UiTile } from "@/ui";
import { Sparkles } from "lucide-react";
import { useMemo } from "react";
import s from "./AbilitiesTab.module.css";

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
    <UiTile
      className={s.tile}
      title="Zdolności"
      titleIcon={<Sparkles size={18} />}
      rightSection={
        <FactStrip>
          <MagicSkillStat />
          <Readout label="Wykorzystane PU" value={totalPuUsed} align="end" />
        </FactStrip>
      }
    >
      <AbilitiesTable />
    </UiTile>
  );
}
