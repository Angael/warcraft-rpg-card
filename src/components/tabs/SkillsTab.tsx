import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { SkillsTable } from "@/components/SkillsTable";
import { UiTile } from "@/components/UiTile";
import { getMaxRankForLevel } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Button, Stack, Switch } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { BookOpenCheck, ScrollText, Sword, WandSparkles } from "lucide-react";
import { useState } from "react";

export function SkillsTab() {
  const [skillPointsDetailsOpen, setSkillPointsDetailsOpen] = useState(false);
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
        title="Punkty umiejętności"
        titleIcon={<BookOpenCheck size={18} />}
        collapsible={false}
        rightSection={
          <Button
            variant="light"
            size="xs"
            onClick={() => setSkillPointsDetailsOpen((open) => !open)}
          >
            {skillPointsDetailsOpen ? "Ukryj szczegóły" : "Pokaż szczegóły"}
          </Button>
        }
      >
        <SkillPointsPanel
          detailsOpen={skillPointsDetailsOpen}
          onToggleDetails={() => setSkillPointsDetailsOpen((open) => !open)}
          showDetailsToggle={false}
        />
      </UiTile>

      <UiTile
        title="Umiejętności bitewne"
        titleIcon={<Sword size={18} />}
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
        titleIcon={<ScrollText size={18} />}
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
        titleIcon={<WandSparkles size={18} />}
        titleAddon={
          <Badge variant="light" color="gray" size="sm">
            maks. ranga: {advancedMax}
          </Badge>
        }
      >
        <SkillsTable categories={["advanced"]} showSectionTitles={false} />
      </UiTile>
    </Stack>
  );
}
