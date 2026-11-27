import { Card, Group, Text } from "@/ui";
/**
 * Why: keep the success-level calculator isolated from the floating panel shell.
 * Use from: FloatingHelpers accordion content.
 * Keep out: panel visibility and unrelated helper utilities.
 */
import { NumberInput } from "@mantine/core";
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

      <Card
        surface="inset"
        padding="8px var(--sp-sm)"
        className={classes.result}
        withBorder={false}
      >
        {outcome ? (
          <Group justify="space-between" gap="xs" wrap="wrap">
            <Text size="sm" color="muted">
              Wynik
            </Text>
            <Text weight="black" size="sm">
              {outcome.label}: {outcome.degrees}
            </Text>
          </Group>
        ) : (
          <Text size="sm" color="muted">
            Uzupelnij oba pola liczbami.
          </Text>
        )}
      </Card>
    </div>
  );
}
