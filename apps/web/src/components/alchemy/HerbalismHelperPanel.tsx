/**
 * Why: the body of the alchemy tab: the Herbalizm counter, then ingredients, recipes and the book's quests as tabs.
 * Use in: AlchemyTab.
 */
import { HerbalismProgress } from "@/components/alchemy/HerbalismProgress";
import { IngredientsTab } from "@/components/alchemy/IngredientsTab";
import { QuestsTab } from "@/components/alchemy/QuestsTab";
import { RecipesTab } from "@/components/alchemy/RecipesTab";
import { hasFieldExperience } from "@/lib/alchemy/access";
import { useCharacterStore } from "@/store/characterStore";
import { Stack } from "@/ui";
import { Tabs } from "@mantine/core";
import { FlaskConical, Leaf, ScrollText } from "lucide-react";
import classes from "./HerbalismHelperPanel.module.css";

export function HerbalismHelperPanel() {
  const character = useCharacterStore((state) => state.character);
  const canUseQuestTab = hasFieldExperience(character);

  return (
    <Stack gap="md" className={classes.root}>
      <HerbalismProgress />

      <Tabs defaultValue="ingredients">
        <Tabs.List>
          <Tabs.Tab value="ingredients" leftSection={<Leaf size={14} />}>
            Składniki do zdobycia
          </Tabs.Tab>
          <Tabs.Tab value="recipes" leftSection={<FlaskConical size={14} />}>
            Mikstury
          </Tabs.Tab>
          {canUseQuestTab ? (
            <Tabs.Tab value="quests" leftSection={<ScrollText size={14} />}>
              Zadania księgi
            </Tabs.Tab>
          ) : null}
        </Tabs.List>

        <Tabs.Panel value="ingredients" pt="md">
          <IngredientsTab />
        </Tabs.Panel>

        <Tabs.Panel value="recipes" pt="md">
          <RecipesTab />
        </Tabs.Panel>

        {canUseQuestTab ? (
          <Tabs.Panel value="quests" pt="md">
            <QuestsTab />
          </Tabs.Panel>
        ) : null}
      </Tabs>
    </Stack>
  );
}
