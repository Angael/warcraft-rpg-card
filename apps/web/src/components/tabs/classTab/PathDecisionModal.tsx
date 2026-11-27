import {
  EffectsList,
  OptionBadges,
} from "@/components/tabs/classTab/OptionEffects";
import type {
  PathDecisionOption,
  PendingPathDecision,
} from "@/types/classProgression";
import { CHARACTERISTICS } from "@/types/enums";
import { Badge, Button, Card, Group, Stack, Text } from "@/ui";
import { Checkbox, Modal, Radio, Select } from "@mantine/core";

interface PathDecisionModalProps {
  opened: boolean;
  onClose: () => void;
  activeDecision: PendingPathDecision | null;
  pathName: string;
  prompt: string;
  selectedOptionIds: string[];
  setSelectedOptionIds: (ids: string[]) => void;
  selectedParametersByOption: Record<string, Record<string, string>>;
  updateSelectedParameter: (
    optionId: string,
    parameterId: string,
    value: string | null,
  ) => void;
  selectedOptions: PathDecisionOption[];
  canSubmitDecision: boolean;
  submitDecision: () => void;
}

export const PathDecisionModal = ({
  opened,
  onClose,
  activeDecision,
  pathName,
  prompt,
  selectedOptionIds,
  setSelectedOptionIds,
  selectedParametersByOption,
  updateSelectedParameter,
  selectedOptions,
  canSubmitDecision,
  submitDecision,
}: PathDecisionModalProps) => (
  <Modal
    opened={opened}
    onClose={onClose}
    title="Decyzja ścieżki"
    centered
    size="lg"
  >
    {activeDecision ? (
      <Stack gap="md">
        <Group gap={8}>
          <Badge variant="light">Poziom {activeDecision.level}</Badge>
          <Badge variant="outline">{pathName}</Badge>
        </Group>
        <Text size="sm" weight="semibold">
          {prompt}
        </Text>

        {activeDecision.chooseCount === 1 ? (
          <Radio.Group
            value={selectedOptionIds[0] ?? ""}
            onChange={(value) => setSelectedOptionIds(value ? [value] : [])}
          >
            <Stack gap={8}>
              {activeDecision.options.map((option) => (
                <Radio
                  key={option.optionId}
                  value={option.optionId}
                  label={
                    <Stack gap={4}>
                      <Group justify="space-between" align="center">
                        <Text size="sm" weight="semibold">
                          {option.title}
                        </Text>
                        <OptionBadges option={option} />
                      </Group>
                      <EffectsList
                        option={option}
                        keyPrefix={option.optionId}
                      />
                    </Stack>
                  }
                />
              ))}
            </Stack>
          </Radio.Group>
        ) : (
          <Checkbox.Group
            value={selectedOptionIds}
            onChange={(values) =>
              setSelectedOptionIds(values.slice(0, activeDecision.chooseCount))
            }
          >
            <Stack gap={8}>
              {activeDecision.options.map((option) => (
                <Checkbox
                  key={option.optionId}
                  value={option.optionId}
                  label={
                    <Stack gap={4}>
                      <Group justify="space-between" align="center">
                        <Text size="sm" weight="semibold">
                          {option.title}
                        </Text>
                        <OptionBadges option={option} />
                      </Group>
                      <EffectsList
                        option={option}
                        keyPrefix={option.optionId}
                      />
                    </Stack>
                  }
                />
              ))}
            </Stack>
          </Checkbox.Group>
        )}

        {selectedOptions.map((option) => {
          if (!option.parameters || option.parameters.length === 0) return null;
          return (
            <Card
              surface="inset"
              key={`params-${option.optionId}`}
              padding="sm"
            >
              <Stack gap="xs">
                <Text size="sm" weight="semibold">
                  Parametry: {option.title}
                </Text>
                {option.parameters.map((parameter) => (
                  <Select
                    key={`${option.optionId}-${parameter.parameterId}`}
                    label={parameter.label}
                    placeholder="Wybierz"
                    data={CHARACTERISTICS}
                    value={
                      selectedParametersByOption[option.optionId]?.[
                        parameter.parameterId
                      ] ?? null
                    }
                    onChange={(value) =>
                      updateSelectedParameter(
                        option.optionId,
                        parameter.parameterId,
                        value,
                      )
                    }
                    searchable={false}
                    clearable={false}
                  />
                ))}
              </Stack>
            </Card>
          );
        })}

        <Text size="xs" color="muted">
          Wymagany wybór: {activeDecision.chooseCount}
        </Text>
        <Group justify="flex-end">
          <Button variant="default" onClick={onClose}>
            Anuluj
          </Button>
          <Button disabled={!canSubmitDecision} onClick={submitDecision}>
            Zapisz decyzję
          </Button>
        </Group>
      </Stack>
    ) : null}
  </Modal>
);
