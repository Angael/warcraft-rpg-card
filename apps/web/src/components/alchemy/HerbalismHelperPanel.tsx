/**
 * Why: the body of the alchemy tab: the Herbalizm counter, then ingredients and recipes as tabs.
 * Use in: AlchemyTab.
 */
import { HerbalismProgress } from "@/components/alchemy/HerbalismProgress";
import { IngredientsTab } from "@/components/alchemy/IngredientsTab";
import { RecipesTab } from "@/components/alchemy/RecipesTab";
import { Stack, Tabs } from "@/ui";
import { FlaskConical, Leaf } from "lucide-react";
import classes from "./HerbalismHelperPanel.module.css";

export function HerbalismHelperPanel() {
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
        ]}
      />
    </Stack>
  );
}
