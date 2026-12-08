/**
 * Why: the numbers of the character, laid out to be read at the table: characteristics, what follows from them,
 * skills. Editing is one click away on each piece and never moves the page.
 */
import { CharacteristicsTile } from "@/components/stats/CharacteristicsTile";
import { DerivedStatsTile } from "@/components/stats/DerivedStatsTile";
import { SkillList } from "@/components/stats/SkillList";
import { Stack, UiTile } from "@/ui";
import { ScrollText, Sword, WandSparkles } from "lucide-react";
import s from "./StatsTab.module.css";

export function StatsTab() {
  return (
    <Stack gap="md">
      <CharacteristicsTile />
      <DerivedStatsTile />
      <div className={s.skills}>
        <Stack gap="md">
          <UiTile
            title="Umiejętności bitewne"
            titleIcon={<Sword size={18} />}
            collapsible={false}
          >
            <SkillList category="battle" />
          </UiTile>
          <UiTile
            title="Zaawansowane"
            titleIcon={<WandSparkles size={18} />}
            collapsible={false}
          >
            <SkillList category="advanced" />
          </UiTile>
        </Stack>
        <UiTile
          title="Umiejętności podstawowe"
          titleIcon={<ScrollText size={18} />}
          collapsible={false}
        >
          <SkillList category="basic" />
        </UiTile>
      </div>
    </Stack>
  );
}
