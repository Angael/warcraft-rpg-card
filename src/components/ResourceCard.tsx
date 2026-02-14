import type { Resource } from "@/types/schemas";
import { Group, NumberInput, Progress, Text, Tooltip } from "@mantine/core";
import { memo } from "react";
import type { ReactNode } from "react";

interface ResourceCardProps {
  title: string;
  resource: Resource;
  color: string;
  onUpdate: (updates: Partial<Resource>) => void;
  titleSuffix?: ReactNode;
  titleTooltip?: string;
  hasMax?: boolean;
  showProgress?: boolean;
}

export const ResourceCard = memo(function ResourceCard({
  title,
  resource,
  color,
  onUpdate,
  titleSuffix,
  titleTooltip,
  hasMax = true,
  showProgress = true,
}: ResourceCardProps) {
  const percentage =
    resource.max > 0
      ? Math.min(100, (resource.current / resource.max) * 100)
      : 0;
  const overMax = hasMax && resource.current > resource.max;

  return (
    <div>
      <Group justify="space-between" className="mb-1">
        <Group gap={4} wrap="nowrap">
          {titleTooltip ? (
            <Tooltip label={titleTooltip} multiline maw={460} withArrow>
              <Text size="sm" fw={600} style={{ cursor: "help" }}>
                {title}
              </Text>
            </Tooltip>
          ) : (
            <Text size="sm" fw={600}>
              {title}
            </Text>
          )}
          {titleSuffix}
        </Group>
        {hasMax ? (
          <Text size="xs" c="dimmed">
            maks. {resource.max}
          </Text>
        ) : null}
      </Group>
      {showProgress ? (
        <Progress
          value={percentage}
          size="xl"
          radius="md"
          color={overMax ? "orange" : color}
          className="mb-2"
        />
      ) : null}
      <NumberInput
        size="xs"
        min={0}
        step={1}
        value={resource.current}
        onChange={(value) =>
          onUpdate({ current: Math.max(0, Math.floor(Number(value) || 0)) })
        }
        styles={{ input: { textAlign: "center" } }}
        error={overMax ? "Ponad maks." : undefined}
      />
    </div>
  );
});
