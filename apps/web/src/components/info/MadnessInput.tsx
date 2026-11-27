// Number input for Szaleństwo points with handbook milestones (p. 495):
// Mania at 33, 2 Manie / choroba psychiczna at 66, Próg Obłędu at 100 (base),
// plus an extra d100 on madness tests per full 50 points. Display-only hints;
// no rules are enforced here.
import { BetterTooltip } from "@/components/ui/BetterTooltip";
import { Box, Group, Stack, Text } from "@/components/ui/primitives";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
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
  const color =
    value >= BASE_INSANITY_THRESHOLD
      ? "red"
      : value >= 66
        ? "orange"
        : value >= 33
          ? "yellow"
          : "teal";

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
        <Group gap={6} pb={6} wrap="wrap">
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
          background: "var(--mantine-color-default-border)",
        }}
      >
        <Box
          h="100%"
          w={`${fill}%`}
          bg={`${color}.6`}
          style={{ borderRadius: 4, transition: "width 150ms ease" }}
        />
        {MILESTONES.slice(0, 2).map((m) => (
          <Box
            key={m.value}
            pos="absolute"
            top={-2}
            left={`${m.value}%`}
            w={2}
            h={12}
            bg="var(--mantine-color-dimmed)"
          />
        ))}
      </Box>
      <Box pos="relative" h={16}>
        {MILESTONES.map((m) => (
          <Text
            key={m.value}
            size="xs"
            c={value >= m.value ? `${color}.6` : "dimmed"}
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
