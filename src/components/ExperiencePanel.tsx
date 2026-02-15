import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import {
  applyExperienceCoefficient,
  calculateExperienceCoefficient,
  calculateLevelUps,
  calculateXPForNextLevel,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Button,
  Card,
  Group,
  Modal,
  NumberInput,
  Progress,
  Stack,
  Text,
  Tooltip,
} from "@mantine/core";
import { memo, useState } from "react";

export const ExperiencePanel = memo(function ExperiencePanel() {
  const experience = useCharacterStore((state) => state.character.experience);
  const updateExperience = useCharacterStore((state) => state.updateExperience);
  const intTotal = useCharacterStore((state) =>
    state.getCharacteristicTotal("INT"),
  );

  const [isSetModalOpen, setIsSetModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [setLevelDraft, setSetLevelDraft] = useState(1);
  const [setCurrentXPDraft, setSetCurrentXPDraft] = useState(0);
  const [addRawXPDraft, setAddRawXPDraft] = useState(0);

  const expCoefficient = calculateExperienceCoefficient(intTotal);
  const nextLevelXP = calculateXPForNextLevel(experience.level);

  const openSetModal = () => {
    setSetLevelDraft(experience.level);
    setSetCurrentXPDraft(experience.currentXP);
    setIsSetModalOpen(true);
  };

  const openAddModal = () => {
    setAddRawXPDraft(experience.sessionRawXP);
    setIsAddModalOpen(true);
  };

  const saveSetExperience = () => {
    const normalizedLevel = Math.min(
      25,
      Math.max(1, Math.floor(setLevelDraft)),
    );
    updateExperience({
      level: normalizedLevel,
      currentXP: Math.max(0, Math.floor(setCurrentXPDraft)),
    });
    setIsSetModalOpen(false);
  };

  const addExperience = () => {
    const rawXP = Math.max(0, Math.floor(addRawXPDraft));
    const effectiveXP = applyExperienceCoefficient(rawXP, intTotal);
    if (effectiveXP <= 0) return;
    const projected = calculateLevelUps(
      experience.level,
      experience.currentXP,
      effectiveXP,
    );
    updateExperience({
      level: projected.newLevel,
      currentXP: projected.remainingXP,
      sessionRawXP: 0,
    });
    setIsAddModalOpen(false);
  };

  const addModalEffectiveXP = applyExperienceCoefficient(
    addRawXPDraft,
    intTotal,
  );
  const addModalProjected = calculateLevelUps(
    experience.level,
    experience.currentXP,
    addModalEffectiveXP,
  );
  const addModalLevelsGained = addModalProjected.newLevel - experience.level;

  return (
    <>
      <Card withBorder padding="md">
        <Stack gap="sm">
          <Group justify="space-between" align="center">
            <Group gap="xs">
              <Text fw={700}>Poziom {experience.level}</Text>
              <Text size="sm" c="dimmed">
                &middot; Wsp.:{" "}
                <Tooltip
                  label={GAME_TOOLTIPS.wspolczynnikDoswiadczenia}
                  multiline
                  maw={460}
                  withArrow
                >
                  <Text span style={{ cursor: "help" }}>
                    {expCoefficient}%
                  </Text>
                </Tooltip>
              </Text>
            </Group>
            <Group gap="xs">
              <Button
                size="compact-xs"
                variant="default"
                onClick={openSetModal}
              >
                Ustaw
              </Button>
              <Button size="compact-xs" onClick={openAddModal}>
                Dodaj PD
              </Button>
            </Group>
          </Group>

          <div>
            <Group justify="space-between" className="mb-1">
              <Text size="xs" c="dimmed">
                Do poziomu {experience.level + 1}
              </Text>
              <Text size="xs" c="dimmed">
                {experience.currentXP} / {nextLevelXP} PD
              </Text>
            </Group>
            <Progress
              value={Math.min(100, (experience.currentXP / nextLevelXP) * 100)}
              size="md"
              radius="md"
              color="blue"
            />
          </div>

          <SkillPointsPanel />
        </Stack>
      </Card>

      <Modal
        opened={isSetModalOpen}
        onClose={() => setIsSetModalOpen(false)}
        title="Ustaw doświadczenie"
        centered
      >
        <Stack gap="md">
          <NumberInput
            label="Poziom"
            min={1}
            max={25}
            value={setLevelDraft}
            onChange={(value) =>
              setSetLevelDraft(Math.floor(Number(value) || 1))
            }
          />
          <NumberInput
            label="Punkty doświadczenia"
            min={0}
            value={setCurrentXPDraft}
            onChange={(value) =>
              setSetCurrentXPDraft(Math.floor(Number(value) || 0))
            }
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={() => setIsSetModalOpen(false)}>
              Anuluj
            </Button>
            <Button onClick={saveSetExperience}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>

      <Modal
        opened={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Dodaj doświadczenie"
        centered
      >
        <Stack gap="md">
          <NumberInput
            label="Surowe PD z sesji"
            min={0}
            value={addRawXPDraft}
            onChange={(value) =>
              setAddRawXPDraft(Math.floor(Number(value) || 0))
            }
          />
          <Group justify="space-between">
            <Text size="sm" c="dimmed">
              Po mnożniku: {addModalEffectiveXP} PD
            </Text>
            {addModalLevelsGained > 0 ? (
              <Badge variant="filled" color="green">
                +{addModalLevelsGained} poziom
                {addModalLevelsGained === 1 ? "" : "y"}
              </Badge>
            ) : null}
          </Group>
          {addRawXPDraft > 0 ? (
            <Text size="xs" c="dimmed">
              Po dodaniu: poziom {addModalProjected.newLevel},{" "}
              {addModalProjected.remainingXP} PD
            </Text>
          ) : null}
          <Group justify="flex-end">
            <Button variant="default" onClick={() => setIsAddModalOpen(false)}>
              Anuluj
            </Button>
            <Button disabled={addRawXPDraft <= 0} onClick={addExperience}>
              Dodaj doświadczenie
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
});
