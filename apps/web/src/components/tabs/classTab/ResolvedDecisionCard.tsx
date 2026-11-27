import {
  EffectsList,
  OptionBadges,
} from "@/components/tabs/classTab/OptionEffects";
import type { ClassPathDecisionDefinition } from "@/data/paths/types";
import type {
  PathDecisionRecord,
  PendingPathDecision,
} from "@/types/classProgression";
import { Badge, Button, Card, Group, Stack, Text } from "@/ui";

interface ResolvedDecisionCardProps {
  decision: ClassPathDecisionDefinition;
  record: PathDecisionRecord | null;
  pending: PendingPathDecision | null;
  pathName: string;
  onEdit: (pending: PendingPathDecision, record: PathDecisionRecord) => void;
  onDelete: (record: PathDecisionRecord) => void;
  onMake: (pending: PendingPathDecision) => void;
}

export const ResolvedDecisionCard = ({
  decision,
  record,
  pending,
  pathName,
  onEdit,
  onDelete,
  onMake,
}: ResolvedDecisionCardProps) => (
  <Card surface="inset" padding="sm">
    <Stack gap="sm">
      <Group justify="space-between" align="center">
        <Group gap={8}>
          <Badge variant="light">Poziom {decision.level}</Badge>
          <Badge variant="outline">{pathName}</Badge>
        </Group>
        {record ? (
          <Group gap="xs">
            <Button
              size="xs"
              variant="default"
              onClick={() => {
                if (!pending) return;
                onEdit(pending, record);
              }}
            >
              Zmień
            </Button>
            <Button
              size="xs"
              tone="danger"
              variant="light"
              onClick={() => onDelete(record)}
            >
              Usuń
            </Button>
          </Group>
        ) : null}
      </Group>

      <Text size="sm">{decision.prompt}</Text>

      {!record ? (
        <Group style={{ paddingBlock: "var(--sp-sm)" }} justify="center">
          <Button
            onClick={() => {
              if (!pending) return;
              onMake(pending);
            }}
          >
            Podejmij decyzję
          </Button>
        </Group>
      ) : (
        <Stack gap={6}>
          {record.selectedOptions.map((option) => {
            const sourceOption = decision.options.find(
              (candidate) => candidate.optionId === option.optionId,
            );

            return (
              <Card
                surface="inset"
                key={`${record.decisionId}-${option.optionId}`}
                padding="xs"
              >
                <Stack gap={4}>
                  <Group justify="space-between" align="center">
                    <Text size="sm" weight="semibold">
                      {sourceOption?.title ?? option.optionId}
                    </Text>
                    {sourceOption ? (
                      <OptionBadges option={sourceOption} />
                    ) : null}
                  </Group>
                  {sourceOption ? (
                    <EffectsList
                      option={sourceOption}
                      keyPrefix={`${record.decisionId}-${option.optionId}`}
                    />
                  ) : null}
                  {Object.entries(option.selectedParameters).length > 0 ? (
                    <Group gap={6}>
                      {Object.entries(option.selectedParameters).map(
                        ([parameterId, selected]) => (
                          <Badge
                            key={`${record.decisionId}-${option.optionId}-${parameterId}`}
                            size="xs"
                            variant="outline"
                          >
                            {sourceOption?.parameters?.find(
                              (parameter) =>
                                parameter.parameterId === parameterId,
                            )?.label ?? parameterId}
                            : {selected}
                          </Badge>
                        ),
                      )}
                    </Group>
                  ) : null}
                </Stack>
              </Card>
            );
          })}
        </Stack>
      )}
    </Stack>
  </Card>
);
