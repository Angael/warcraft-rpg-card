import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { Badge, Box, Group, Stack, Text, Tooltip } from "@/ui";
// Number input for Szaleństwo points with handbook milestones (p. 495):
// Mania at 33, 2 Manie / choroba psychiczna at 66, Próg Obłędu at 100 (base),
// plus an extra d100 on madness tests per full 50 points. Display-only hints;
// no rules are enforced here.
import { NumberInput } from "@mantine/core";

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
            <Tooltip label={GAME_TOOLTIPS.szalenstwo} width={460}>
              <Text as="span" style={{ cursor: "help" }}>
                Szaleństwo
              </Text>
            </Tooltip>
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
            <Badge tone="danger" variant="light">
              Obłęd: −{5 + overThreshold}% do akcji
            </Badge>
          ) : null}
          {extraDice > 0 ? (
            <Badge tone="magic" variant="light">
              +{extraDice}× d100 w teście
            </Badge>
          ) : null}
        </Group>
      </Group>

      <Box
        style={{
          position: "relative",
          height: 8,
          borderRadius: 4,
          background: "var(--border-strong)",
        }}
      >
        <Box
          style={{
            height: "100%",
            width: `${fill}%`,
            borderRadius: 4,
            background: `var(--tone-${tone})`,
            transition: "width 150ms ease",
          }}
        />
        {MILESTONES.slice(0, 2).map((m) => (
          <Box
            key={m.value}
            style={{
              position: "absolute",
              top: -2,
              left: `${m.value}%`,
              width: 2,
              height: 12,
              background: "var(--text-muted)",
            }}
          />
        ))}
      </Box>
      <Box style={{ position: "relative", height: 16 }}>
        {MILESTONES.map((m) => (
          <Text
            key={m.value}
            size="xs"
            color={value >= m.value ? tone : "muted"}
            style={{
              position: "absolute",
              left: `${m.value}%`,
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
