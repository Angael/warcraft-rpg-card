import { Group, Text } from "@/components/ui/primitives";
/**
 * Why: keep the success-level calculator isolated from the floating panel shell.
 * Use from: FloatingHelpers accordion content.
 * Keep out: panel visibility and unrelated helper utilities.
 */
import { NumberInput, Paper } from "@mantine/core";
import { useState } from "react";
import classes from "./FloatingHelpers.module.css";

type TestOutcome = {
  label: "Sukces" | "Porazka";
  degrees: number;
};

const calculateOutcome = (roll: number, target: number): TestOutcome => {
  if (roll <= target) {
    return {
      label: "Sukces",
      degrees: Math.floor((target - roll) / 10) + 1,
    };
  }

  return {
    label: "Porazka",
    degrees: Math.floor((roll - target - 1) / 10) + 1,
  };
};

export function SuccessLevelsHelper() {
  const [roll, setRoll] = useState<number | string>(40);
  const [target, setTarget] = useState<number | string>(55);

  const hasValidInputs =
    Number.isFinite(Number(roll)) && Number.isFinite(Number(target));
  const outcome = hasValidInputs
    ? calculateOutcome(Number(roll), Number(target))
    : null;

  return (
    <div className={classes.sectionStack}>
      <Group grow>
        <NumberInput
          label="Wynik rzutu"
          min={0}
          max={100}
          value={roll}
          onChange={setRoll}
          clampBehavior="strict"
        />
        <NumberInput
          label="Wymagany check"
          min={0}
          max={100}
          value={target}
          onChange={setTarget}
          clampBehavior="strict"
        />
      </Group>

      <Paper radius="md" px="sm" py={8} className={classes.result}>
        {outcome ? (
          <Group justify="space-between" gap="xs" wrap="wrap">
            <Text size="sm" c="dimmed">
              Wynik
            </Text>
            <Text fw={800} size="sm">
              {outcome.label}: {outcome.degrees}
            </Text>
          </Group>
        ) : (
          <Text size="sm" c="dimmed">
            Uzupelnij oba pola liczbami.
          </Text>
        )}
      </Paper>
    </div>
  );
}
