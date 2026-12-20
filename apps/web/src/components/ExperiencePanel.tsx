import { ExperienceSummary } from "@/components/experience/ExperienceSummary";
import { PuBreakdownDialog } from "@/components/skillPoints/PuBreakdownDialog";
/**
 * Why: connects the Experience tile (ExperienceSummary, a pure view) to the store, and owns its modals:
 * set level/XP, add session XP, PU breakdown (PuBreakdownDialog, shared with the floating PuDock).
 * Use in: the Info tab. XP maths lives in @/lib/calculations, PU pools in @/lib/puSpending.
 */
import { experienceRateBonus } from "@/domain/character/combatSummary";
import { openDecisions } from "@/domain/character/grantPicks";
import {
  applyExperienceCoefficient,
  calculateExperienceCoefficient,
  calculateLevelUps,
  calculateXPForNextLevel,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { calculatePuPools } from "@/lib/puSpending";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Button,
  Dialog,
  Group,
  NumberInput,
  Stack,
  Text,
  Tooltip,
} from "@/ui";
import { memo, useMemo, useState } from "react";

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

  const xpBonus = experienceRateBonus(character);
  const expCoefficient = calculateExperienceCoefficient(intTotal, xpBonus);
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

    // Path and talent picks above the level stay saved and give nothing until it is reached
    // again; open decisions are derived from the level (domain/engine/progression.ts).
    const updated = {
      ...character,
      experience: {
        ...character.experience,
        level: normalizedLevel,
        currentXP: nextXP,
      },
    };

    replaceCharacter(updated);
    setIsSetModalOpen(false);
  };

  const addExperience = () => {
    const rawXP = Math.max(0, Math.floor(addRawXPDraft));
    const effectiveXP = applyExperienceCoefficient(rawXP, intTotal, xpBonus);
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

    replaceCharacter(updated);
    setIsAddModalOpen(false);
  };

  const addModalEffectiveXP = applyExperienceCoefficient(
    addRawXPDraft,
    intTotal,
    xpBonus,
  );
  const addModalProjected = calculateLevelUps(
    experience.level,
    experience.currentXP,
    addModalEffectiveXP,
  );
  const addModalLevelsGained = addModalProjected.newLevel - experience.level;

  const puPools = calculatePuPools(character);
  const open = useMemo(() => openDecisions(character), [character]);

  return (
    <>
      <ExperienceSummary
        level={experience.level}
        currentXP={experience.currentXP}
        nextLevelXP={nextLevelXP}
        generalPu={puPools.general.remaining}
        basicPu={puPools.basic.remaining}
        pendingPathDecisions={open.path}
        pendingTalentDecisions={open.talent}
        pendingStartingDecisions={open.starting}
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

      <Dialog
        opened={isSetModalOpen}
        onClose={() => setIsSetModalOpen(false)}
        title="Ustaw doświadczenie"
        size="sm"
      >
        <Stack gap="md">
          <NumberInput
            label="Poziom"
            min={1}
            max={25}
            value={setLevelDraft}
            onChange={setSetLevelDraft}
          />
          <NumberInput
            label="Punkty doświadczenia"
            min={0}
            value={setCurrentXPDraft}
            onChange={setSetCurrentXPDraft}
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={() => setIsSetModalOpen(false)}>
              Anuluj
            </Button>
            <Button onClick={saveSetExperience}>Zapisz</Button>
          </Group>
        </Stack>
      </Dialog>

      <Dialog
        opened={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Dodaj doświadczenie"
        size="sm"
      >
        <Stack gap="md">
          <NumberInput
            label="Surowe PD z sesji"
            autoFocus
            min={0}
            value={addRawXPDraft}
            onChange={setAddRawXPDraft}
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
      </Dialog>
    </>
  );
});
