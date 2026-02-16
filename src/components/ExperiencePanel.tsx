import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import {
  applyExperienceCoefficient,
  calculateExperienceCoefficient,
  calculateLevelUps,
  calculateXPForNextLevel,
} from "@/lib/calculations";
import {
  applyPathDecisionSelection,
  buildPendingPathDecisions,
} from "@/lib/classPathDecisions";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Group,
  Modal,
  NumberInput,
  Progress,
  Radio,
  Stack,
  Text,
  Tooltip,
} from "@mantine/core";
import { memo, useState } from "react";

export const ExperiencePanel = memo(function ExperiencePanel() {
  const experience = useCharacterStore((state) => state.character.experience);
  const character = useCharacterStore((state) => state.character);
  const updateExperience = useCharacterStore((state) => state.updateExperience);
  const replaceCharacter = useCharacterStore((state) => state.replaceCharacter);
  const setPendingPathDecisions = useCharacterStore(
    (state) => state.setPendingPathDecisions,
  );
  const intTotal = useCharacterStore((state) =>
    state.getCharacteristicTotal("INT"),
  );

  const [isSetModalOpen, setIsSetModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [setLevelDraft, setSetLevelDraft] = useState(1);
  const [setCurrentXPDraft, setSetCurrentXPDraft] = useState(0);
  const [addRawXPDraft, setAddRawXPDraft] = useState(0);
  const [isPathDecisionModalOpen, setIsPathDecisionModalOpen] = useState(false);
  const [selectedPathOptionIds, setSelectedPathOptionIds] = useState<string[]>(
    [],
  );
  const [stagedLevelCommit, setStagedLevelCommit] = useState<{
    level: number;
    currentXP: number;
  } | null>(null);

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
    const nextXP = Math.max(0, Math.floor(setCurrentXPDraft));
    const pendingDecisions = buildPendingPathDecisions(
      character,
      experience.level,
      normalizedLevel,
    );
    if (pendingDecisions.length > 0) {
      setPendingPathDecisions(pendingDecisions);
      setSelectedPathOptionIds([]);
      setStagedLevelCommit({ level: normalizedLevel, currentXP: nextXP });
      setIsPathDecisionModalOpen(true);
      setIsSetModalOpen(false);
      return;
    }
    updateExperience({ level: normalizedLevel, currentXP: nextXP });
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
    const pendingDecisions = buildPendingPathDecisions(
      character,
      experience.level,
      projected.newLevel,
    );
    if (pendingDecisions.length > 0) {
      setPendingPathDecisions(pendingDecisions);
      setSelectedPathOptionIds([]);
      setStagedLevelCommit({
        level: projected.newLevel,
        currentXP: projected.remainingXP,
      });
      setIsPathDecisionModalOpen(true);
      setIsAddModalOpen(false);
      return;
    }
    updateExperience({
      level: projected.newLevel,
      currentXP: projected.remainingXP,
      sessionRawXP: 0,
    });
    setIsAddModalOpen(false);
  };

  const activePathDecision = character.pendingPathDecisions[0] ?? null;
  const renderDecisionOptionLabel = (option: {
    title: string;
    description: string;
    manualOnly?: boolean;
  }) => (
    <Stack gap={4}>
      <Group gap={6}>
        <Text size="sm" fw={600}>
          {option.title}
        </Text>
        <Badge
          size="xs"
          variant={option.manualOnly ? "light" : "filled"}
          color={option.manualOnly ? "orange" : "teal"}
        >
          {option.manualOnly ? "Wymaga manualnej zmiany" : "Zaaplikowane"}
        </Badge>
      </Group>
      <Text size="xs" c="dimmed" style={{ whiteSpace: "pre-wrap" }}>
        {option.description}
      </Text>
    </Stack>
  );

  const commitPathDecision = () => {
    if (!activePathDecision) return;
    if (selectedPathOptionIds.length !== activePathDecision.chooseCount) return;

    const nextCharacter = applyPathDecisionSelection(
      character,
      activePathDecision,
      selectedPathOptionIds,
    );

    if (nextCharacter.pendingPathDecisions.length === 0 && stagedLevelCommit) {
      replaceCharacter({
        ...nextCharacter,
        experience: {
          ...nextCharacter.experience,
          level: stagedLevelCommit.level,
          currentXP: stagedLevelCommit.currentXP,
          sessionRawXP: 0,
        },
      });
      setStagedLevelCommit(null);
      setIsPathDecisionModalOpen(false);
      setSelectedPathOptionIds([]);
      return;
    }

    replaceCharacter(nextCharacter);
    setSelectedPathOptionIds([]);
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

      <Modal
        opened={isPathDecisionModalOpen}
        onClose={() => {}}
        withCloseButton={false}
        title="Decyzja ścieżki klasy"
        centered
      >
        {activePathDecision ? (
          <Stack gap="md">
            <Text size="sm" fw={600}>
              {activePathDecision.pathName} — poziom {activePathDecision.level}
            </Text>
            <Text size="sm">{activePathDecision.prompt}</Text>
            <Group gap="xs">
              <Badge size="xs" color="teal">
                Zaaplikowane
              </Badge>
              <Text size="xs" c="dimmed">
                Zmiany zostaną zapisane przez aplikację.
              </Text>
            </Group>
            <Group gap="xs">
              <Badge size="xs" variant="light" color="orange">
                Wymaga manualnej zmiany
              </Badge>
              <Text size="xs" c="dimmed">
                Zmiany musisz śledzić samodzielnie (tekst informacyjny).
              </Text>
            </Group>
            {activePathDecision.chooseCount === 1 ? (
              <Radio.Group
                value={selectedPathOptionIds[0] ?? ""}
                onChange={(value) =>
                  setSelectedPathOptionIds(value ? [value] : [])
                }
              >
                <Stack gap={8}>
                  {activePathDecision.options.map((option) => (
                    <Radio
                      key={option.optionId}
                      value={option.optionId}
                      label={renderDecisionOptionLabel(option)}
                    />
                  ))}
                </Stack>
              </Radio.Group>
            ) : (
              <Checkbox.Group
                value={selectedPathOptionIds}
                onChange={(values) =>
                  setSelectedPathOptionIds(
                    values.slice(0, activePathDecision.chooseCount),
                  )
                }
              >
                <Stack gap={8}>
                  {activePathDecision.options.map((option) => (
                    <Checkbox
                      key={option.optionId}
                      value={option.optionId}
                      label={renderDecisionOptionLabel(option)}
                    />
                  ))}
                </Stack>
              </Checkbox.Group>
            )}
            <Text size="xs" c="dimmed">
              Wymagany wybór: {activePathDecision.chooseCount}
            </Text>
            <Group justify="space-between">
              <Button
                variant="default"
                color="red"
                onClick={() => {
                  setPendingPathDecisions([]);
                  setStagedLevelCommit(null);
                  setIsPathDecisionModalOpen(false);
                  setSelectedPathOptionIds([]);
                }}
              >
                Anuluj awans
              </Button>
              <Button
                disabled={
                  selectedPathOptionIds.length !==
                  activePathDecision.chooseCount
                }
                onClick={commitPathDecision}
              >
                Potwierdź wybór
              </Button>
            </Group>
          </Stack>
        ) : (
          <Stack gap="md">
            <Text size="sm" c="dimmed">
              Brak oczekujących decyzji.
            </Text>
            <Group justify="flex-end">
              <Button
                onClick={() => {
                  setIsPathDecisionModalOpen(false);
                  setStagedLevelCommit(null);
                }}
              >
                Zamknij
              </Button>
            </Group>
          </Stack>
        )}
      </Modal>
    </>
  );
});
