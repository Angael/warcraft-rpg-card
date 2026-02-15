import { SkillsTable } from "@/components/SkillsTable";
import { TalentsTable } from "@/components/TalentsTable";
import { UiTile } from "@/components/UiTile";
import { getMaxRankForLevel } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Stack, Switch } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useState } from "react";

export function SkillsTab() {
  const [showBattleUnlearned, setShowBattleUnlearned] = useState(false);
  const [showBasicUnlearned, setShowBasicUnlearned] = useState(false);
  const level = useCharacterStore((state) => state.character.experience.level);

  const battleMax = getMaxRankForLevel("battle", level);
  const basicMax = getMaxRankForLevel("basic", level);
  const advancedMax = getMaxRankForLevel("advanced", level);

  const isMobile = useMediaQuery("(max-width: 48em)");

  return (
    <Stack gap="lg">
      <UiTile
        title="Umiejętności bitewne"
        titleAddon={
          <Badge variant="light" color="gray" size="sm">
            maks. ranga: {battleMax}
          </Badge>
        }
        rightSection={
          !isMobile && (
            <Switch
              label="Zobacz wszystkie efekty"
              checked={showBattleUnlearned}
              onChange={(event) =>
                setShowBattleUnlearned(event.currentTarget.checked)
              }
            />
          )
        }
      >
        <SkillsTable
          categories={["battle"]}
          showSectionTitles={false}
          showUnlearnedEffects={showBattleUnlearned}
        />
      </UiTile>

      <UiTile
        title="Umiejętności podstawowe"
        titleAddon={
          <Badge variant="light" color="gray" size="sm">
            maks. ranga: {basicMax}
          </Badge>
        }
        rightSection={
          !isMobile && (
            <Switch
              label="Zobacz wszystkie efekty"
              checked={showBasicUnlearned}
              onChange={(event) =>
                setShowBasicUnlearned(event.currentTarget.checked)
              }
            />
          )
        }
      >
        <SkillsTable
          categories={["basic"]}
          showSectionTitles={false}
          showUnlearnedEffects={showBasicUnlearned}
        />
      </UiTile>

      <UiTile
        title="Umiejętności zaawansowane"
        titleAddon={
          <Badge variant="light" color="gray" size="sm">
            maks. ranga: {advancedMax}
          </Badge>
        }
      >
        <SkillsTable categories={["advanced"]} showSectionTitles={false} />
      </UiTile>

      <UiTile
        title="Talenty"
        description="Proste sloty talentów dostępne co 5 poziomów."
        collapsible={false}
      >
        <TalentsTable />
      </UiTile>
    </Stack>
  );
}
