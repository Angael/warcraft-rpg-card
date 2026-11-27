import { CharacteristicsGrid } from "@/components/CharacteristicsGrid";
import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { SkillsTable } from "@/components/SkillsTable";
import { UiTile } from "@/components/UiTile";
import { DefenseReactionsTile } from "@/components/stats/DefenseReactionsTile";
import { MovementStatsTile } from "@/components/stats/MovementStatsTile";
import { RangeStatsTile } from "@/components/stats/RangeStatsTile";
import { Stack } from "@/components/ui/primitives";
import { getMaxRankForLevel } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Button, Grid, Switch } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import {
  BookOpenCheck,
  ScrollText,
  Sword,
  Target,
  WandSparkles,
} from "lucide-react";
import { useState } from "react";

export function StatsTab() {
  const [skillPointsDetailsOpen, setSkillPointsDetailsOpen] = useState(false);
  const [showBattleUnlearned, setShowBattleUnlearned] = useState(false);
  const [showBasicUnlearned, setShowBasicUnlearned] = useState(false);

  const level = useCharacterStore((state) => state.character.experience.level);
  const isMobile = useMediaQuery("(max-width: 48em)");

  const battleMax = getMaxRankForLevel("battle", level);
  const basicMax = getMaxRankForLevel("basic", level);
  const advancedMax = getMaxRankForLevel("advanced", level);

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

      <Grid>
        <Grid.Col span={{ base: 12, xl: 5 }}>
          <Stack gap="lg">
            <UiTile
              title="Cechy"
              titleIcon={<Target size={18} />}
              collapsible={false}
            >
              <CharacteristicsGrid />
            </UiTile>

            <RangeStatsTile />
            <DefenseReactionsTile />
            <MovementStatsTile />
          </Stack>
        </Grid.Col>

        <Grid.Col span={{ base: 12, xl: 7 }}>
          <Stack gap="lg">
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
              collapsible={false}
            >
              <SkillsTable
                categories={["battle"]}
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
              collapsible={false}
            >
              <SkillsTable
                categories={["basic"]}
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
              collapsible={false}
            >
              <SkillsTable categories={["advanced"]} />
            </UiTile>
          </Stack>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
