import { Group, Stack, Text } from "@/components/ui/primitives";
import { ALCHEMY_QUESTS_BY_ID } from "@/data/alchemy";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Button } from "@mantine/core";
import classes from "./HerbalismHelperPanel.module.css";

const QUESTS = Object.values(ALCHEMY_QUESTS_BY_ID);

export function QuestsTab() {
  const alchemy = useCharacterStore((state) => state.character.alchemy);
  const setQuestCompleted = useCharacterStore(
    (state) => state.setAlchemyQuestCompleted,
  );

  return (
    <Stack gap="sm">
      {QUESTS.map((quest) => {
        const completed = alchemy.completedQuestIds.includes(quest.id);
        const isUnlockedPerk =
          quest.reward?.perkId &&
          alchemy.unlockedPerkIds.includes(quest.reward.perkId);

        return (
          <div key={quest.id} className={classes.questCard}>
            <Group justify="space-between" align="start" wrap="wrap">
              <Stack gap={2}>
                <Text fw={700}>{quest.name}</Text>
                <Text size="xs" c="dimmed">
                  {quest.requirementText}
                </Text>
                <Text size="sm">Nagroda: {quest.rewardText}</Text>
              </Stack>
              <Button
                size="xs"
                variant={completed ? "filled" : "default"}
                color={completed ? "teal" : "gray"}
                onClick={() => setQuestCompleted(quest.id, !completed)}
              >
                {completed ? "Ukończone" : "Oznacz jako ukończone"}
              </Button>
            </Group>

            {isUnlockedPerk ? (
              <Badge size="sm" color="teal" variant="light">
                Perk aktywny
              </Badge>
            ) : null}
          </div>
        );
      })}
    </Stack>
  );
}
