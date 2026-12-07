/**
 * Why: the numbers of the character, laid out to be read at the table: characteristics, what follows from them,
 * skills. Editing is one click away on each piece and never moves the page.
 */
import { CharacteristicsTile } from "@/components/stats/CharacteristicsTile";
import { DerivedStatsTile } from "@/components/stats/DerivedStatsTile";
import { SkillsTile } from "@/components/stats/SkillsTile";
import { Stack } from "@/ui";
import { ScrollText, Sword, WandSparkles } from "lucide-react";
import s from "./StatsTab.module.css";

export function StatsTab() {
  return (
    <Stack gap="md">
      <CharacteristicsTile />
      <DerivedStatsTile />
      <div className={s.skills}>
        <Stack gap="md">
          <SkillsTile
            category="battle"
            title="Umiejętności bitewne"
            icon={<Sword size={18} />}
          />
          <SkillsTile
            category="advanced"
            title="Zaawansowane"
            icon={<WandSparkles size={18} />}
          />
        </Stack>
        <SkillsTile
          category="basic"
          title="Umiejętności podstawowe"
          icon={<ScrollText size={18} />}
        />
      </div>
    </Stack>
  );
}
