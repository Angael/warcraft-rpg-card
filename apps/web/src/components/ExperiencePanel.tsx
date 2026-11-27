import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { UiTile } from "@/components/UiTile";
import { BetterTooltip } from "@/components/ui/BetterTooltip";
import { Group, Stack, Text } from "@/components/ui/primitives";
import {
  applyExperienceCoefficient,
  calculateExperienceCoefficient,
  calculateLevelUps,
  calculateXPForNextLevel,
} from "@/lib/calculations";
import {
  getMissingPathDecisionsUpToLevel,
  prunePathDecisionsAboveLevel,
} from "@/lib/classPathDecisions";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import {
  getMissingTalentDecisionsUpToLevel,
  pruneTalentDecisionsAboveLevel,
} from "@/lib/talentDecisions";
import { useCharacterStore } from "@/store/characterStore";
import {
  Alert,
  Badge,
  Button,
  Modal,
  NumberInput,
  Progress,
} from "@mantine/core";
import { Hourglass } from "lucide-react";
import { memo, useState } from "react";

export const ExperiencePanel = memo(function ExperiencePanel() {
  const experience = useCharacterStore((state) => state.character.experience);
  const character = useCharacterStore((state) => state.character);
  const replaceCharacter = useCharacterStore((state) => state.replaceCharacter);
  const intTotal = useCharacterStore((state) =>
    state.getCharacteristicTotal("INT"),
  );

  const [isSetModalOpen, setIsSetModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSkillDetailsOpen, setIsSkillDetailsOpen] = useState(false);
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
    const nextXP = Math.max(0, Math.floor(setCurrentXPDraft));

    if (normalizedLevel < experience.level) {
      const afterPathPrune = prunePathDecisionsAboveLevel(
        character,
        normalizedLevel,
      );
      const pruned = pruneTalentDecisionsAboveLevel(
        afterPathPrune,
        normalizedLevel,
      );
      const updated = {
        ...pruned,
        experience: {
          ...pruned.experience,
          level: normalizedLevel,
          currentXP: nextXP,
        },
      };
      replaceCharacter({
        ...updated,
        pendingPathDecisions: getMissingPathDecisionsUpToLevel(updated),
        pendingTalentDecisions: getMissingTalentDecisionsUpToLevel(updated),
      });
      setIsSetModalOpen(false);
      return;
    }

    const updated = {
      ...character,
      experience: {
        ...character.experience,
        level: normalizedLevel,
        currentXP: nextXP,
      },
    };

    replaceCharacter({
      ...updated,
      pendingPathDecisions: getMissingPathDecisionsUpToLevel(updated),
      pendingTalentDecisions: getMissingTalentDecisionsUpToLevel(updated),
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

    const updated = {
      ...character,
      experience: {
        ...character.experience,
        level: projected.newLevel,
        currentXP: projected.remainingXP,
        sessionRawXP: 0,
      },
    };

    replaceCharacter({
      ...updated,
      pendingPathDecisions: getMissingPathDecisionsUpToLevel(updated),
      pendingTalentDecisions: getMissingTalentDecisionsUpToLevel(updated),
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
      <UiTile
        title="Doświadczenie"
        titleIcon={<Hourglass size={18} />}
        collapsible={false}
        rightSection={
          <Button
            variant="light"
            size="xs"
            onClick={() => setIsSkillDetailsOpen((open) => !open)}
          >
            {isSkillDetailsOpen ? "Ukryj szczegóły" : "Pokaż szczegóły"}
          </Button>
        }
      >
        <Stack gap="sm">
          {character.pendingPathDecisions.length > 0 ? (
            <Alert
              color="yellow"
              variant="light"
              title="Bonusy ze ścieżki klasowej"
            >
              <Stack gap={6}>
                <Text size="sm">
                  Masz {character.pendingPathDecisions.length} bonus(y) ze
                  ścieżki klasowej do wyboru. Decyzje podejmiesz w zakładce
                  Klasa.
                </Text>
                <Group>
                  <Button
                    size="compact-sm"
                    variant="light"
                    onClick={() => {
                      window.history.pushState(null, "", "/class");
                      window.dispatchEvent(new PopStateEvent("popstate"));
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Otwórz zakładkę Klasa
                  </Button>
                </Group>
              </Stack>
            </Alert>
          ) : null}
          {character.pendingTalentDecisions.length > 0 ? (
            <Alert color="yellow" variant="light" title="Talenty do wyboru">
              <Stack gap={6}>
                <Text size="sm">
                  Masz {character.pendingTalentDecisions.length} talent(y) do
                  wyboru. Decyzje podejmiesz w zakładce Klasa.
                </Text>
                <Group>
                  <Button
                    size="compact-sm"
                    variant="light"
                    onClick={() => {
                      window.history.pushState(null, "", "/class");
                      window.dispatchEvent(new PopStateEvent("popstate"));
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Otwórz zakładkę Klasa
                  </Button>
                </Group>
              </Stack>
            </Alert>
          ) : null}

          <Group justify="space-between" align="center">
            <Group gap="xs">
              <Text fw={700}>Poziom {experience.level}</Text>
              <Text size="sm" c="dimmed">
                &middot; Wsp.:{" "}
                <BetterTooltip
                  label={GAME_TOOLTIPS.wspolczynnikDoswiadczenia}
                  multiline
                  maw={460}
                >
                  <Text span style={{ cursor: "help" }}>
                    {expCoefficient}%
                  </Text>
                </BetterTooltip>
              </Text>
            </Group>
            <Group gap="xs">
              <Button size="xs" variant="default" onClick={openSetModal}>
                Ustaw
              </Button>
              <Button size="xs" onClick={openAddModal}>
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
                {Number(experience.currentXP.toFixed(2))} / {nextLevelXP} PD
              </Text>
            </Group>
            <Progress
              value={Math.min(100, (experience.currentXP / nextLevelXP) * 100)}
              size="md"
              radius="md"
              color="blue"
            />
          </div>

          <SkillPointsPanel
            detailsOpen={isSkillDetailsOpen}
            onToggleDetails={() => setIsSkillDetailsOpen((open) => !open)}
            showDetailsToggle={false}
          />
        </Stack>
      </UiTile>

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
