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
import { Stack, Tabs } from "@/ui";
import { FlaskConical, Leaf, ScrollText } from "lucide-react";
import classes from "./HerbalismHelperPanel.module.css";

export function HerbalismHelperPanel() {
  const character = useCharacterStore((state) => state.character);
  const canUseQuestTab = hasFieldExperience(character);

  return (
    <Stack gap="md" className={classes.root}>
      <HerbalismProgress />

      <Tabs
        aria-label="Alchemia"
        tabs={[
          {
            value: "ingredients",
            label: "Składniki",
            icon: <Leaf size={14} />,
            content: <IngredientsTab />,
          },
          {
            value: "recipes",
            label: "Mikstury",
            icon: <FlaskConical size={14} />,
            content: <RecipesTab />,
          },
          ...(canUseQuestTab
            ? [
                {
                  value: "quests",
                  label: "Zadania księgi",
                  icon: <ScrollText size={14} />,
                  content: <QuestsTab />,
                },
              ]
            : []),
        ]}
      />
    </Stack>
  );
}
