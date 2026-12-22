/**
 * Why: a question in a tooltip right beside the button it is about ("Usunąć? [Usuń]"), for something small done often,
 * where a dialog in the middle of the screen is too much. The answer has the focus, so Enter confirms; Esc or a press
 * outside is a no. With `skip` the button acts at once: the same question was answered a moment ago.
 * Use in: removing one of many (RemoveButton). Keep out: what needs an explanation or cannot be made again (Dialog).
 */
import {
  FloatingFocusManager,
  FloatingPortal,
  type Placement,
  autoUpdate,
  flip,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { type ReactElement, cloneElement, useRef, useState } from "react";
import s from "./ConfirmTip.module.css";
import { Button } from "./Surface";
import type { Tone } from "./styleProps";

export interface ConfirmTipProps {
  /** A single button-like element, without `onClick`. */
  trigger: ReactElement;
  question: string;
  /** The answer that does it. */
  confirm: string;
  tone?: Tone;
  placement?: Placement;
  /** Do it without asking. */
  skip?: boolean;
  onConfirm: () => void;
}

export function ConfirmTip({
  trigger,
  question,
  confirm,
  tone = "danger",
  placement = "left",
  skip = false,
  onConfirm,
}: ConfirmTipProps) {
  const [open, setOpen] = useState(false);
  const answer = useRef<HTMLButtonElement>(null);
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(6),
      flip({ padding: 8, fallbackAxisSideDirection: "start" }),
      shift({ padding: 8 }),
    ],
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useClick(context, { enabled: !skip }),
    useDismiss(context),
    useRole(context, { role: "dialog" }),
  ]);
  const { props } = trigger as ReactElement<Record<string, unknown>>;
  return (
    <>
      {cloneElement(
        trigger as ReactElement<Record<string, unknown>>,
        getReferenceProps({
          ref: refs.setReference,
          ...props,
          ...(skip ? { onClick: onConfirm } : null),
          "data-open": open || undefined,
        } as Record<string, unknown>),
      )}
      {open ? (
        <FloatingPortal>
          <FloatingFocusManager
            context={context}
            modal={false}
            initialFocus={answer}
          >
            <div
              ref={refs.setFloating}
              className={s.tip}
              style={floatingStyles}
              aria-label={question}
              {...getFloatingProps()}
            >
              {question}
              <Button
                ref={answer}
                size="compact-md"
                tone={tone}
                onClick={() => {
                  setOpen(false);
                  onConfirm();
                }}
              >
                {confirm}
              </Button>
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      ) : null}
    </>
  );
}
