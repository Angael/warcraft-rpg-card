/**
 * Why: keep the success-level calculator isolated from the helpers panel shell.
 * Use from: FloatingHelpers.
 * Keep out: panel visibility and unrelated helper utilities.
 */
import { Card, NumberInput, Text } from "@/ui";
import { useState } from "react";
import s from "./Helpers.module.css";

type TestOutcome = {
  label: "Sukces" | "Porażka";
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
    label: "Porażka",
    degrees: Math.floor((roll - target - 1) / 10) + 1,
  };
};

export function SuccessLevelsHelper() {
  const [roll, setRoll] = useState(40);
  const [target, setTarget] = useState(55);
  const outcome = calculateOutcome(roll, target);

  return (
    <div className={s.stack}>
      <div className={s.pair}>
        <NumberInput
          label="Wynik rzutu"
          min={0}
          max={100}
          value={roll}
          onChange={setRoll}
        />
        <NumberInput
          label="Wymagany check"
          min={0}
          max={100}
          value={target}
          onChange={setTarget}
        />
      </div>

      <Card surface="inset" padding="sm">
        <div className={s.result}>
          <Text size="sm" color="muted">
            Wynik
          </Text>
          <Text
            weight="black"
            size="sm"
            color={outcome.label === "Sukces" ? "success" : "danger"}
          >
            {outcome.label}: {outcome.degrees}
          </Text>
        </div>
      </Card>
    </div>
  );
}
