import { AbilityCard } from "@/components/abilities/AbilityCard";
import type { ResolvedAbility } from "@/lib/abilityCatalog";
import { Grid, ScrollArea, Stack, Text } from "@mantine/core";

export interface AbilityListItem {
  key: string;
  index: number;
  ability: ResolvedAbility;
  isModifiedOrCustom?: boolean;
  customTooltipLabel?: string;
}

export interface AbilityListGroup {
  key: string;
  label?: string;
  items: AbilityListItem[];
}

interface AbilityListProps {
  groups: AbilityListGroup[];
  mode?: "manage" | "battle";
  emptyMessage?: string;
  scrollAreaHeight?: number;
  onEdit?: (index: number) => void;
  onDelete?: (index: number) => void;
  onHelperNoteChange?: (index: number, value: string) => void;
}

function AbilityListInner({
  groups,
  mode = "manage",
  emptyMessage = "Brak zdolności.",
  onEdit,
  onDelete,
  onHelperNoteChange,
}: Omit<AbilityListProps, "scrollAreaHeight">) {
  const isBattleMode = mode === "battle";

  if (groups.every((group) => group.items.length === 0)) {
    return (
      <Text size="sm" c="dimmed" ta="center" py="md">
        {emptyMessage}
      </Text>
    );
  }

  return (
    <Stack gap={isBattleMode ? "md" : "lg"}>
      {groups.map((group) => {
        if (group.items.length === 0) return null;
        return (
          <Stack key={group.key} gap="xs">
            {group.label ? (
              <Text
                fw={700}
                size={isBattleMode ? "sm" : "lg"}
                c="dimmed"
                ta={isBattleMode ? "left" : "center"}
                mt={isBattleMode ? 0 : "md"}
                tt="uppercase"
                style={{ letterSpacing: "0.05em" }}
              >
                {group.label}
              </Text>
            ) : null}

            {isBattleMode ? (
              <Stack gap="sm">
                {group.items.map((item) => (
                  <AbilityCard
                    key={item.key}
                    ability={item.ability}
                    readOnly
                    variant="battle"
                  />
                ))}
              </Stack>
            ) : (
              <Grid gutter="md">
                {group.items.map((item) => (
                  <Grid.Col key={item.key} span={{ base: 12, md: 6 }}>
                    <AbilityCard
                      ability={item.ability}
                      isModifiedOrCustom={item.isModifiedOrCustom}
                      customTooltipLabel={item.customTooltipLabel}
                      onEdit={() => onEdit?.(item.index)}
                      onDelete={() => onDelete?.(item.index)}
                      onHelperNoteChange={(value) =>
                        onHelperNoteChange?.(item.index, value)
                      }
                    />
                  </Grid.Col>
                ))}
              </Grid>
            )}
          </Stack>
        );
      })}
    </Stack>
  );
}

export function AbilityList({ scrollAreaHeight, ...props }: AbilityListProps) {
  if (scrollAreaHeight) {
    return (
      <ScrollArea h={scrollAreaHeight} type="always" offsetScrollbars>
        <AbilityListInner {...props} />
      </ScrollArea>
    );
  }

  return <AbilityListInner {...props} />;
}
