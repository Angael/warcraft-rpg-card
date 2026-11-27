import { FormulaText } from "@/components/shared/FormulaText";
import { getMissingPathDecisionsUpToLevel } from "@/lib/classPathDecisions";
import { getClassTalentDefinitions } from "@/lib/classTalentData";
import {
  applyTalentDecisionSelection,
  buildTalentDecisionId,
  getMissingTalentDecisionsUpToLevel,
  replaceTalentDecisionRecord,
} from "@/lib/talentDecisions";
import { useCharacterStore } from "@/store/characterStore";
import type {
  PendingTalentDecision,
  TalentDecisionOption,
  TalentDecisionRecord,
  TalentTier,
} from "@/types/talentProgression";
import { Badge, Button, Card, Group, Stack, Text } from "@/ui";
import { Grid, Modal, Radio } from "@mantine/core";
import { memo, useMemo, useState } from "react";

const TALENT_LEVELS: readonly TalentTier[] = [5, 10, 15, 20, 25];

interface ModalState {
  decision: PendingTalentDecision;
  existingRecord: TalentDecisionRecord | null;
}

const getOptionForRecord = (
  record: TalentDecisionRecord,
  options: TalentDecisionOption[],
) =>
  options.find((option) => option.optionId === record.selectedOption.optionId);

export const TalentsTable = memo(function TalentsTable() {
  const character = useCharacterStore((state) => state.character);
  const replaceCharacter = useCharacterStore((state) => state.replaceCharacter);

  const level = character.experience.level;
  const unlockedTiers = TALENT_LEVELS.filter((tier) => tier <= level);
  const definitions = useMemo(
    () => getClassTalentDefinitions(character.classId),
    [character.classId],
  );

  const historyByDecisionId = useMemo(() => {
    const map = new Map<string, TalentDecisionRecord>();
    for (const record of character.talentDecisionHistory) {
      map.set(record.decisionId, record);
    }
    return map;
  }, [character.talentDecisionHistory]);

  const pendingByDecisionId = useMemo(() => {
    const map = new Map<string, PendingTalentDecision>();
    for (const decision of character.pendingTalentDecisions) {
      map.set(decision.decisionId, decision);
    }
    return map;
  }, [character.pendingTalentDecisions]);

  const [modalState, setModalState] = useState<ModalState | null>(null);
  const [selectedOptionId, setSelectedOptionId] = useState("");

  const openDecisionModal = (
    decision: PendingTalentDecision,
    existingRecord: TalentDecisionRecord | null,
  ) => {
    setModalState({ decision, existingRecord });
    setSelectedOptionId(existingRecord?.selectedOption.optionId ?? "");
  };

  const closeModal = () => {
    setModalState(null);
    setSelectedOptionId("");
  };

  const submitDecision = () => {
    if (!modalState || !selectedOptionId) return;

    const { decision, existingRecord } = modalState;
    const nextCharacter = existingRecord
      ? replaceTalentDecisionRecord(
          character,
          decision,
          existingRecord,
          selectedOptionId,
        )
      : applyTalentDecisionSelection(character, decision, selectedOptionId);

    replaceCharacter({
      ...nextCharacter,
      pendingPathDecisions: getMissingPathDecisionsUpToLevel(nextCharacter),
      pendingTalentDecisions: getMissingTalentDecisionsUpToLevel(nextCharacter),
    });
    closeModal();
  };

  if (definitions.length === 0) {
    return (
      <Text size="sm" color="muted">
        Brak zdefiniowanych talentów dla tej klasy.
      </Text>
    );
  }

  return (
    <Stack gap="sm">
      <Text size="sm" color="muted">
        Talenty: 1 wybór na każdy próg 5 poziomów (od poziomu 5 do 25).
      </Text>
      {unlockedTiers.length === 0 ? (
        <Text size="sm" color="muted">
          Na obecnym poziomie brak dostępnych talentów.
        </Text>
      ) : null}

      <Grid gutter="md">
        {unlockedTiers.map((tier) => {
          const definition = definitions.find((entry) => entry.tier === tier);
          const decisionId = buildTalentDecisionId(character.classId, tier);
          const existingRecord = historyByDecisionId.get(decisionId) ?? null;
          const pendingDecision = pendingByDecisionId.get(decisionId) ?? null;

          if (!definition) {
            return (
              <Grid.Col key={tier} span={{ base: 12, md: 6 }}>
                <Card surface="inset" padding="md">
                  <Stack gap="sm">
                    <Text weight="bold">Talent {tier} lvl</Text>
                    <Text size="sm" color="muted">
                      Brak danych talentów dla tego progu.
                    </Text>
                  </Stack>
                </Card>
              </Grid.Col>
            );
          }

          const option = existingRecord
            ? getOptionForRecord(existingRecord, definition.options)
            : null;

          const decisionForModal: PendingTalentDecision = pendingDecision ?? {
            decisionId,
            classId: character.classId,
            tier,
            chooseCount: 1,
            options: definition.options,
          };

          return (
            <Grid.Col key={tier} span={{ base: 12, md: 6 }}>
              <Card surface="inset" padding="md">
                <Stack gap="sm">
                  <Group justify="space-between" align="flex-start">
                    <Stack gap={2}>
                      <Text weight="bold">Talent {tier} lvl</Text>
                      <Badge
                        size="sm"
                        variant="light"
                        tone={existingRecord ? "success" : "warning"}
                      >
                        {existingRecord ? "Wybrano" : "Do wyboru"}
                      </Badge>
                    </Stack>
                    <Button
                      size="xs"
                      variant={existingRecord ? "light" : "filled"}
                      onClick={() =>
                        openDecisionModal(decisionForModal, existingRecord)
                      }
                    >
                      {existingRecord ? "Zmień" : "Wybierz"}
                    </Button>
                  </Group>

                  {option ? (
                    <Stack gap={6}>
                      <Group gap={6}>
                        <Text weight="semibold">{option.title}</Text>
                        <Badge
                          size="xs"
                          variant="outline"
                          tone={option.isPassive ? "info" : "success"}
                        >
                          {option.isPassive ? "Pasywna" : "Aktywna"}
                        </Badge>
                      </Group>
                      <Text
                        size="sm"
                        color="muted"
                        style={{ whiteSpace: "pre-wrap" }}
                      >
                        <FormulaText text={option.description} />
                      </Text>
                    </Stack>
                  ) : (
                    <Text size="sm" color="muted">
                      Nie wybrano jeszcze talentu.
                    </Text>
                  )}
                </Stack>
              </Card>
            </Grid.Col>
          );
        })}
      </Grid>

      <Modal
        opened={Boolean(modalState)}
        onClose={closeModal}
        title={
          modalState
            ? `Talent ${modalState.decision.tier} lvl`
            : "Wybór talentu"
        }
        centered
      >
        {modalState ? (
          <Stack gap="md">
            <Text size="sm" color="muted">
              {
                getClassTalentDefinitions(modalState.decision.classId).find(
                  (entry) => entry.tier === modalState.decision.tier,
                )?.prompt
              }
            </Text>
            <Radio.Group
              value={selectedOptionId}
              onChange={(value) => setSelectedOptionId(value)}
            >
              <Stack gap="sm">
                {modalState.decision.options.map((option) => (
                  <Card surface="inset" key={option.optionId} padding="sm">
                    <Stack gap={6}>
                      <Group justify="space-between" align="flex-start">
                        <Radio
                          value={option.optionId}
                          label={option.title}
                          styles={{ label: { fontWeight: 600 } }}
                        />
                        <Badge
                          size="xs"
                          variant="outline"
                          tone={option.isPassive ? "info" : "success"}
                        >
                          {option.isPassive ? "Pasywna" : "Aktywna"}
                        </Badge>
                      </Group>
                      <Text
                        size="sm"
                        color="muted"
                        style={{ whiteSpace: "pre-wrap" }}
                      >
                        <FormulaText text={option.description} />
                      </Text>
                    </Stack>
                  </Card>
                ))}
              </Stack>
            </Radio.Group>
            <Group justify="flex-end">
              <Button variant="default" onClick={closeModal}>
                Anuluj
              </Button>
              <Button disabled={!selectedOptionId} onClick={submitDecision}>
                Zapisz wybór
              </Button>
            </Group>
          </Stack>
        ) : null}
      </Modal>
    </Stack>
  );
});
