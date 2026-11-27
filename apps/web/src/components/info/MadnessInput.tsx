import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { Box, Group, Stack, Text } from "@/ui";
// Number input for Szaleństwo points with handbook milestones (p. 495):
// Mania at 33, 2 Manie / choroba psychiczna at 66, Próg Obłędu at 100 (base),
// plus an extra d100 on madness tests per full 50 points. Display-only hints;
// no rules are enforced here.
import { BetterTooltip } from "@/ui/legacy/BetterTooltip";
import { Badge, NumberInput } from "@mantine/core";

const BASE_INSANITY_THRESHOLD = 100;

const MILESTONES = [
  { value: 33, label: "Mania" },
  { value: 66, label: "2 Manie / choroba" },
  { value: BASE_INSANITY_THRESHOLD, label: "Próg Obłędu" },
] as const;

interface MadnessInputProps {
  value: number;
  onChange: (value: number) => void;
}

export function MadnessInput({ value, onChange }: MadnessInputProps) {
  const extraDice = Math.floor(value / 50);
  const overThreshold = value - BASE_INSANITY_THRESHOLD;
  const fill = Math.min(value / BASE_INSANITY_THRESHOLD, 1) * 100;
  const tone =
    value >= BASE_INSANITY_THRESHOLD
      ? "danger"
      : value >= 66
        ? "accent"
        : value >= 33
          ? "warning"
          : "success";

  return (
    <Stack gap={6}>
      <Group align="flex-end" gap="md" wrap="nowrap">
        <NumberInput
          label={
            <BetterTooltip label={GAME_TOOLTIPS.szalenstwo} multiline maw={460}>
              <Text span style={{ cursor: "help" }}>
                Szaleństwo
              </Text>
            </BetterTooltip>
          }
          value={value}
          min={0}
          step={1}
          allowDecimal={false}
          allowNegative={false}
          clampBehavior="strict"
          w={140}
          onChange={(next) =>
            onChange(Math.max(0, Math.floor(Number(next) || 0)))
          }
        />
        <Group style={{ paddingBottom: 6 }} gap={6} wrap="wrap">
          {overThreshold >= 0 ? (
            <Badge color="red" variant="light">
              Obłęd: −{5 + overThreshold}% do akcji
            </Badge>
          ) : null}
          {extraDice > 0 ? (
            <Badge color="grape" variant="light">
              +{extraDice}× d100 w teście
            </Badge>
          ) : null}
        </Group>
      </Group>

      <Box
        pos="relative"
        h={8}
        style={{
          borderRadius: 4,
          background: "var(--border-strong)",
        }}
      >
        <Box
          h="100%"
          w={`${fill}%`}
          style={{
            borderRadius: 4,
            background: `var(--tone-${tone})`,
            transition: "width 150ms ease",
          }}
        />
        {MILESTONES.slice(0, 2).map((m) => (
          <Box
            key={m.value}
            pos="absolute"
            top={-2}
            left={`${m.value}%`}
            w={2}
            h={12}
            style={{ background: "var(--text-muted)" }}
          />
        ))}
      </Box>
      <Box pos="relative" h={16}>
        {MILESTONES.map((m) => (
          <Text
            key={m.value}
            size="xs"
            c={value >= m.value ? tone : "muted"}
            pos="absolute"
            left={`${m.value}%`}
            style={{
              transform:
                m.value === BASE_INSANITY_THRESHOLD
                  ? "translateX(-100%)"
                  : "translateX(-50%)",
              whiteSpace: "nowrap",
            }}
          >
            {m.value} · {m.label}
          </Text>
        ))}
      </Box>
    </Stack>
  );
}
