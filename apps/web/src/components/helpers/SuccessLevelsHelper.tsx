/**
 * Why: keep the success-level calculator isolated from the helpers panel shell.
 * Use from: HelpersButton.
 * Keep out: panel visibility and unrelated helper utilities.
 */
import { NumberInput, Text } from "@/ui";
import { useState } from "react";
import { HelperSection } from "./HelperSection";
import s from "./Helpers.module.css";
import { testOutcome } from "./helperMath";

export function SuccessLevelsHelper() {
  const [roll, setRoll] = useState(40);
  const [target, setTarget] = useState(55);
  const outcome = testOutcome(roll, target);

  return (
    <HelperSection
      title="Poziomy sukcesu"
      result={
        <Text
          as="span"
          weight="black"
          color={outcome.isSuccess ? "success" : "danger"}
        >
          {outcome.isSuccess ? "Sukces" : "Porażka"}: {outcome.degrees}
        </Text>
      }
    >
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
    </HelperSection>
  );
}
