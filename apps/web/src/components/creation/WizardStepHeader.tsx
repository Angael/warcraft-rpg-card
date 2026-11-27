import { Box, Group, Text } from "@/components/ui/primitives";
import { memo } from "react";
import classes from "../CharacterCreationWizard.module.css";

export const WIZARD_STEP_META = [
  { title: "Rasa", description: "Wybierz rasę" },
  { title: "Pochodzenie", description: "Wybierz pochodzenie" },
  { title: "Klasa", description: "Wybierz klasę" },
  { title: "Ścieżka", description: "Wybierz ścieżkę" },
  { title: "Cechy", description: "Rozdziel wartości bazowe" },
  { title: "Podsumowanie", description: "Sprawdź wybory i utwórz postać" },
] as const;

interface WizardStepHeaderProps {
  active: number;
  setActive: (index: number) => void;
}

export const WizardStepHeader = memo(function WizardStepHeader({
  active,
  setActive,
}: WizardStepHeaderProps) {
  return (
    <Group justify="space-between" align="flex-start" gap="md">
      <Box>
        <Text className={classes.stepLabel}>
          Krok {active + 1} z {WIZARD_STEP_META.length}
        </Text>
        <Text fw={700} size="lg">
          {WIZARD_STEP_META[active].title}
        </Text>
        <Text size="sm" c="dimmed">
          {WIZARD_STEP_META[active].description}
        </Text>
      </Box>
      <Group gap={6} className={classes.stepDots}>
        {WIZARD_STEP_META.map((step, index) => (
          <button
            type="button"
            key={step.title}
            className={[
              classes.stepDot,
              index === active ? classes.stepDotActive : "",
              index < active ? classes.stepDotComplete : "",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => {
              if (index <= active) setActive(index);
            }}
            aria-label={`Przejdź do kroku: ${step.title}`}
          />
        ))}
      </Group>
    </Group>
  );
});
