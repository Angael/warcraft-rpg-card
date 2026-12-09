/**
 * Why: switch between a few sibling sections of one panel. Every section stays mounted, so a search typed in one
 * tab is still there after a look at another. Arrows and Home/End move between tabs. On phones the icons go, so the
 * labels fit one row.
 * Use in: sections with their own content (ingredients, recipes, quests). Filtering one list: Segmented. Pages: routes.
 */
import { type KeyboardEvent, type ReactNode, useId, useState } from "react";
import s from "./Tabs.module.css";

export type TabItem<V extends string> = {
  value: V;
  label: string;
  icon?: ReactNode;
  content: ReactNode;
};

export type TabsProps<V extends string> = {
  "aria-label": string;
  tabs: readonly TabItem<V>[];
  /** The first tab when left out. */
  defaultValue?: V;
};

export function Tabs<V extends string>({
  tabs,
  defaultValue,
  ...aria
}: TabsProps<V>) {
  const id = useId();
  const [picked, setPicked] = useState(defaultValue);
  // The picked tab may disappear (a section the character lost).
  const active = tabs.find((tab) => tab.value === picked) ?? tabs[0];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = tabs.findIndex((tab) => tab.value === active?.value);
    const next = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setPicked(tabs[next]?.value);
    event.currentTarget
      .querySelectorAll<HTMLElement>("[role=tab]")
      [next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label={aria["aria-label"]}
        className={s.list}
        onKeyDown={onKeyDown}
      >
        {tabs.map((tab) => {
          const selected = tab === active;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              id={`${id}-tab-${tab.value}`}
              aria-controls={`${id}-panel-${tab.value}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className={s.tab}
              onClick={() => setPicked(tab.value)}
            >
              {tab.icon ? (
                <span className={s.icon} aria-hidden>
                  {tab.icon}
                </span>
              ) : null}
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.value}
          role="tabpanel"
          id={`${id}-panel-${tab.value}`}
          aria-labelledby={`${id}-tab-${tab.value}`}
          hidden={tab !== active}
          className={s.panel}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
