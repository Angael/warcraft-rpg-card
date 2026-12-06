import { ALCHEMY_QUESTS } from "@/domain/alchemy/handbookAlchemy";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Button, Group, Stack, Text } from "@/ui";
import classes from "./HerbalismHelperPanel.module.css";

export function QuestsTab() {
  const alchemy = useCharacterStore((state) => state.character.alchemy);
  const setQuestCompleted = useCharacterStore(
    (state) => state.setAlchemyQuestCompleted,
  );

  return (
    <Stack gap="sm">
      {ALCHEMY_QUESTS.map((quest) => {
        const completed = alchemy.completedQuestIds.includes(quest.id);

        return (
          <div
            key={quest.id}
            className={classes.questCard}
            data-testid="alchemy-quest"
          >
            <Group justify="space-between" align="start" wrap="wrap">
              <Stack gap={2}>
                <Text weight="bold">{quest.name}</Text>
                <Text size="xs" color="muted">
                  {quest.requirementText}
                </Text>
                <Text size="sm">Nagroda: {quest.rewardText}</Text>
              </Stack>
              <Button
                size="xs"
                variant={completed ? "filled" : "default"}
                tone={completed ? "success" : "neutral"}
                onClick={() => setQuestCompleted(quest.id, !completed)}
              >
                {completed ? "Ukończone" : "Oznacz jako ukończone"}
              </Button>
            </Group>

            {completed ? (
              <Badge size="sm" tone="success" variant="light">
                Perk aktywny
              </Badge>
            ) : null}
          </div>
        );
      })}
    </Stack>
  );
}
