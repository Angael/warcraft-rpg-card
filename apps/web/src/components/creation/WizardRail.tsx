/**
 * Why: where the player is in the wizard and who the character already is: each finished step shows its
 * pick, so the row slowly turns into the character. A finished step can be opened again.
 * Use in: CharacterCreationWizard.
 */
import { PlainButton } from "@/ui";
import { OptionPicture } from "./OptionPicture";
import s from "./WizardRail.module.css";

export interface RailStep {
  title: string;
  /** The picked option, or a short text for steps without one. */
  pick?: { id: string; name: string };
  /** The step has nothing to pick for this character. */
  skipped?: boolean;
}

export function WizardRail({
  steps,
  active,
  canOpen,
  onOpen,
}: {
  steps: readonly RailStep[];
  active: number;
  canOpen: (index: number) => boolean;
  onOpen: (index: number) => void;
}) {
  return (
    <nav aria-label="Kroki kreatora">
      <ol className={s.rail}>
        {steps.map(({ title, pick, skipped }, index) => (
          <li
            key={title}
            className={s.step}
            data-done={index < active || undefined}
            data-active={index === active || undefined}
            data-skipped={skipped || undefined}
          >
            <PlainButton
              className={s.button}
              aria-current={index === active ? "step" : undefined}
              aria-label={`Krok ${index + 1}: ${title}${pick ? `, ${pick.name}` : ""}`}
              disabled={skipped || !canOpen(index)}
              onClick={() => onOpen(index)}
            >
              {pick ? (
                <OptionPicture {...pick} className={s.medal} />
              ) : (
                <span className={s.medal}>{index + 1}</span>
              )}
              <span className={s.text}>
                <span className={s.title}>{title}</span>
                <span className={s.pick}>
                  {pick?.name ?? (skipped ? "nie dotyczy" : "")}
                </span>
              </span>
            </PlainButton>
          </li>
        ))}
      </ol>
    </nav>
  );
}
