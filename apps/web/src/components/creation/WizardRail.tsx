/**
 * Why: where the player is in the wizard, who the character already is and the way back and on: each
 * finished step shows its pick, so the row slowly turns into the character. A finished step can be
 * opened again; the arrows at the ends go one step.
 * Use in: CharacterCreationWizard.
 */
import { Button, IconButton, PlainButton } from "@/ui";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { OptionPicture } from "./OptionPicture";
import s from "./WizardRail.module.css";

export interface RailStep {
  title: string;
  /** The picked option, or a short text for steps without one. */
  pick?: { id: string; name: string };
  /** The step has nothing to pick for this character. */
  skipped?: boolean;
}

interface WizardRailProps {
  steps: readonly RailStep[];
  active: number;
  canOpen: (index: number) => boolean;
  onOpen: (index: number) => void;
  /** Unset on the first step. */
  onBack?: () => void;
  onNext: () => void;
  /** What the step still needs; the way on is closed. */
  missing: string | null;
  /** The last step ends the wizard. */
  onCreate?: () => void;
}

export function WizardRail({
  steps,
  active,
  canOpen,
  onOpen,
  onBack,
  onNext,
  missing,
  onCreate,
}: WizardRailProps) {
  return (
    <nav
      aria-label="Kroki kreatora"
      className={s.nav}
      data-last={onCreate ? true : undefined}
    >
      <IconButton
        variant="light"
        size={48}
        className={s.arrow}
        tooltip={null}
        aria-label="Wstecz"
        disabled={!onBack}
        onClick={onBack}
      >
        <ChevronLeft size={26} />
      </IconButton>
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
      {onCreate ? (
        <Button
          size="md"
          tone="success"
          className={s.create}
          onClick={onCreate}
        >
          Utwórz postać
        </Button>
      ) : (
        <IconButton
          variant="filled"
          tone="accent"
          size={48}
          className={s.arrow}
          tooltip={null}
          aria-label="Dalej"
          disabled={Boolean(missing)}
          onClick={onNext}
        >
          <ChevronRight size={26} />
        </IconButton>
      )}
    </nav>
  );
}
