/**
 * Why: connects the Experience tile (ExperienceSummary, a pure view) to the store, and owns its modals:
 * set level/XP, add session XP, PU breakdown (PuBreakdownDialog, shared with the floating PuDock).
 * Use in: the Info tab. XP maths lives in @/lib/calculations, PU pools in @/lib/puSpending.
 */
import { ExperienceSummary } from "@/components/experience/ExperienceSummary";
import { PuBreakdownDialog } from "@/components/skillPoints/PuBreakdownDialog";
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
import { calculatePuPools } from "@/lib/puSpending";
import {
  getMissingTalentDecisionsUpToLevel,
  pruneTalentDecisionsAboveLevel,
} from "@/lib/talentDecisions";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Button, Group, Stack, Text, Tooltip } from "@/ui";
import { Modal, NumberInput } from "@mantine/core";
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

  const puPools = calculatePuPools(character);

  return (
    <>
      <ExperienceSummary
        level={experience.level}
        currentXP={experience.currentXP}
        nextLevelXP={nextLevelXP}
        generalPu={puPools.general.remaining}
        basicPu={puPools.basic.remaining}
        pendingPathDecisions={character.pendingPathDecisions.length}
        pendingTalentDecisions={character.pendingTalentDecisions.length}
        onSetExperience={openSetModal}
        onAddExperience={openAddModal}
        onOpenPuDetails={() => setIsSkillDetailsOpen(true)}
        onOpenClassTab={() => {
          window.history.pushState(null, "", "/class");
          window.dispatchEvent(new PopStateEvent("popstate"));
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      <PuBreakdownDialog
        opened={isSkillDetailsOpen}
        onClose={() => setIsSkillDetailsOpen(false)}
      />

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
            <Text size="sm" color="muted">
              Po mnożniku{" "}
              <Tooltip
                label={GAME_TOOLTIPS.wspolczynnikDoswiadczenia}
                width={460}
              >
                <Text as="span" tabIndex={0} style={{ cursor: "help" }}>
                  ({expCoefficient}%)
                </Text>
              </Tooltip>
              : {addModalEffectiveXP} PD
            </Text>
            {addModalLevelsGained > 0 ? (
              <Badge variant="filled" tone="success">
                +{addModalLevelsGained} poziom
                {addModalLevelsGained === 1 ? "" : "y"}
              </Badge>
            ) : null}
          </Group>
          {addRawXPDraft > 0 ? (
            <Text size="xs" color="muted">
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
