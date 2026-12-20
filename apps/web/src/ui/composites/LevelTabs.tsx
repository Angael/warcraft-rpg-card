/**
 * Why: a level track as the tabbed edge of a book. A column of level tabs (picked, waiting for a pick,
 * granted, later) runs down the left; the selected tab's page fills the right with whatever the caller
 * puts there (the picked cards, the options to pick from, a preview) and its one action. Narrow
 * containers put the tabs across the top. Starts on the first level waiting for a pick, else the next one.
 * Motion only when the player switches tabs (the page turns); a plain mount is static.
 * Use in: level tracks such as the class tab's path decisions and talents.
 * Keep out: domain data; callers pass titles, captions and the page content.
 */
import { ArrowRight, Check, LockKeyhole, Plus } from "lucide-react";
import { type ReactNode, useId, useState } from "react";
import { PlainButton } from "../primitives";
import s from "./LevelTabs.module.css";

export type LevelStepState = "done" | "pending" | "auto" | "locked";

const statusIcons = {
  auto: Check,
  done: Check,
  pending: Plus,
  locked: LockKeyhole,
};

export interface LevelStep {
  key: string;
  /** The level, shown in the panel with the track's `unit`. */
  at: number;
  state: LevelStepState;
  /** The page heading: the picked name(s), or what the level offers. */
  title: ReactNode;
  /** The page body. */
  content?: ReactNode;
  /** Optional status above the title. */
  caption?: string;
  action?: { label: ReactNode; onClick: () => void; "aria-label"?: string };
  testId?: string;
}

export interface LevelTabsProps {
  steps: readonly LevelStep[];
  /** Where the character is (same scale as `at`). */
  current: number;
  unit?: string;
  "aria-label"?: string;
}

const defaultCaption = (step: LevelStep) =>
  ({
    done: "wybrane",
    pending: "czeka na wybór",
    auto: "przyznane",
    locked: null,
  })[step.state];

export function LevelTabs({
  steps,
  current,
  unit = "lvl",
  "aria-label": ariaLabel,
}: LevelTabsProps) {
  const id = useId();
  const [selectedKey, setSelectedKey] = useState<string | undefined>();
  const selected =
    steps.find((step) => step.key === selectedKey) ??
    steps.find((step) => step.state === "pending") ??
    steps.find((step) => step.at > current) ??
    steps.at(-1);
  const caption = selected && (selected.caption ?? defaultCaption(selected));
  const tabId = (step: LevelStep) => `${id}-tab-${step.key}`;
  return (
    <div className={s.book}>
      <div className={s.inner}>
        <div className={s.tabs} role="tablist" aria-label={ariaLabel}>
          {steps.map((step) => {
            const Status = statusIcons[step.state];
            return (
              <PlainButton
                key={step.key}
                id={tabId(step)}
                role="tab"
                aria-selected={step === selected}
                aria-controls={`${id}-page`}
                aria-label={`${step.at} ${unit}: ${step.caption ?? defaultCaption(step) ?? "zablokowane"}`}
                className={s.tab}
                data-state={step.state}
                data-testid={step.testId}
                onClick={() => setSelectedKey(step.key)}
              >
                <span className={s.tabAt}>{step.at}</span>
                <span className={s.tabUnit}>
                  <Status size={12} strokeWidth={2.5} aria-hidden />
                  {unit}
                </span>
              </PlainButton>
            );
          })}
        </div>
        {selected ? (
          <section
            key={selected.key}
            id={`${id}-page`}
            role="tabpanel"
            aria-labelledby={tabId(selected)}
            className={s.page}
            data-state={selected.state}
            data-turned={selectedKey !== undefined || undefined}
          >
            <header className={s.pageHead}>
              <span className={s.kicker}>
                {selected.at} {unit}
                {caption && <> · {caption}</>}
              </span>
              <h4 className={s.title}>{selected.title}</h4>
              {selected.action ? (
                <PlainButton
                  className={s.action}
                  onClick={selected.action.onClick}
                  aria-label={selected.action["aria-label"]}
                >
                  {selected.action.label}
                  <ArrowRight size={14} aria-hidden />
                </PlainButton>
              ) : null}
            </header>
            {selected.content ? (
              <div className={s.body}>{selected.content}</div>
            ) : null}
          </section>
        ) : null}
      </div>
    </div>
  );
}
