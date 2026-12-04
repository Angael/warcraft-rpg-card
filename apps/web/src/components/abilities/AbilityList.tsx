import { AbilityCard } from "@/components/abilities/AbilityCard";
import type { DerivedAbilityView } from "@/components/abilities/derivedAbilityView";
import type { ResolvedAbility } from "@/lib/abilityCatalog";
import { Stack, Text } from "@/ui";
import { Grid, ScrollArea } from "@mantine/core";
import { memo } from "react";

export interface AbilityListItem {
  key: string;
  index: number;
  ability: ResolvedAbility;
  isModifiedOrCustom?: boolean;
  customTooltipLabel?: string;
  /** Engine view (#35): effective name, mechanics, modifications, legacy mark. */
  derived?: DerivedAbilityView;
  /** The player's own description replaces the rule text (mechanics still from the engine). */
  playerDescription?: boolean;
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
}

const AbilityListInner = memo(function AbilityListInner({
  groups,
  mode = "manage",
  emptyMessage = "Brak zdolności.",
  onEdit,
}: Omit<AbilityListProps, "scrollAreaHeight">) {
  const isBattleMode = mode === "battle";

  if (groups.every((group) => group.items.length === 0)) {
    return (
      <Text
        size="sm"
        color="muted"
        align="center"
        style={{ paddingBlock: "var(--sp-md)" }}
      >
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
                weight="bold"
                size={isBattleMode ? "sm" : "lg"}
                color="muted"
                align={isBattleMode ? "left" : "center"}
                uppercase
                style={{
                  marginTop: isBattleMode ? 0 : "var(--sp-md)",
                  letterSpacing: "0.05em",
                }}
              >
                {group.label}
              </Text>
            ) : null}

            {isBattleMode ? (
              <Stack gap="sm">
                {group.items.map((item) => (
                  <AbilityCard
                    key={item.key}
                    abilityIndex={item.index}
                    ability={item.ability}
                    derived={item.derived}
                    playerDescription={item.playerDescription}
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
                      abilityIndex={item.index}
                      ability={item.ability}
                      derived={item.derived}
                      playerDescription={item.playerDescription}
                      readOnly={item.index < 0}
                      isModifiedOrCustom={item.isModifiedOrCustom}
                      customTooltipLabel={item.customTooltipLabel}
                      onEdit={onEdit}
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
});

export const AbilityList = memo(function AbilityList({
  scrollAreaHeight,
  ...props
}: AbilityListProps) {
  if (scrollAreaHeight) {
    return (
      <ScrollArea h={scrollAreaHeight} type="always" offsetScrollbars>
        <AbilityListInner {...props} />
      </ScrollArea>
    );
  }

  return <AbilityListInner {...props} />;
});
