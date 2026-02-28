import { IngredientsTab } from "@/components/alchemy/IngredientsTab";
import { QuestsTab } from "@/components/alchemy/QuestsTab";
import { RecipesTab } from "@/components/alchemy/RecipesTab";
import { hasFieldExperience } from "@/lib/alchemy/access";
import { useCharacterStore } from "@/store/characterStore";
import { Group, NumberInput, Stack, Tabs, Text, Tooltip } from "@mantine/core";
import { FlaskConical, Info, Leaf, ScrollText } from "lucide-react";
import classes from "./HerbalismHelperPanel.module.css";

export function HerbalismHelperPanel() {
  const character = useCharacterStore((state) => state.character);
  const alchemy = character.alchemy;
  const canUseQuestTab = hasFieldExperience(character);
  const setPrepSpentTotal = useCharacterStore(
    (state) => state.setAlchemyHerbalismPrepSpentTotal,
  );

  return (
    <Stack gap="md" className={classes.root}>
      <div className={classes.hero}>
        <Stack gap={4}>
          <Text fw={800} className={classes.heroTitle}>
            Alchemia
          </Text>
          <Text size="sm" className={classes.heroSubtitle}>
            Ten panel śledzi składniki, znane receptury, warzenie mikstur i
            zadania alchemiczne.
          </Text>
        </Stack>

        <div className={classes.prepInputWrap}>
          <Group gap={6} align="center" wrap="nowrap">
            <Text size="xs" fw={700} tt="uppercase" c="dimmed">
              Punkty Przygotowania zużyte na Herbalizm
            </Text>
            <Tooltip
              multiline
              maw={420}
              events={{ hover: true, focus: true, touch: true }}
              withArrow
              label={
                "Wpisz łączną liczbę Punktów Przygotowania wydanych na poszukiwania Herbalizmu. " +
                "Każde użycie Herbalizmu kosztuje 1 Punkt Przygotowania i trwa 1 godzinę. " +
                "Ten licznik służy do odblokowywania zadań Zielarza (10/20/40/80)."
              }
            >
              <Info size={14} className={classes.infoIcon} />
            </Tooltip>
          </Group>
          <NumberInput
            min={0}
            value={alchemy.herbalismPrepSpentTotal}
            onChange={(value) => setPrepSpentTotal(Number(value) || 0)}
            className={classes.prepInput}
          />
        </div>
      </div>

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
