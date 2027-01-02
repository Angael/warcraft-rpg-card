/**
 * Why: a date of the campaign's calendar as three short fields: day, month and the year of the Portal. The browser's own date
 * field cannot hold the year 33 (or −10 000), nor leave out a weekday of our world.
 * Use in: the event editor, pinning a note and going to a date. It changes with every key, so callers keep a draft and
 * apply it with a button.
 */
import { NumberInput, Select } from "@/ui";
import { MAX_YEAR, MIN_YEAR, dateOf, dayIn, daysInMonth } from "@wrpg/campaign";
import { MONTHS_OF } from "../worldText";
import s from "./DateField.module.css";

const MONTH_OPTIONS = MONTHS_OF.map((label, i) => ({
  value: String(i + 1),
  label,
}));

export function DateField({
  label,
  day,
  onChange,
}: {
  /** Names the group of fields. */
  label: string;
  day: number;
  onChange: (day: number) => void;
}) {
  const at = dateOf(day);
  const change = (part: Partial<typeof at>) =>
    onChange(dayIn({ ...at, ...part }));
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset draws its legend in the border and cannot be a flex row
    <div role="group" aria-label={label} className={s.fields}>
      <NumberInput
        label="Dzień"
        className={s.day}
        value={at.date}
        min={1}
        max={daysInMonth(at.year, at.month)}
        onChange={(date) => change({ date })}
      />
      <Select
        label="Miesiąc"
        className={s.month}
        value={String(at.month)}
        options={MONTH_OPTIONS}
        onChange={(month) => change({ month: Number(month) })}
      />
      <NumberInput
        label="Rok"
        className={s.year}
        value={at.year}
        min={MIN_YEAR}
        max={MAX_YEAR}
        onChange={(year) => change({ year })}
      />
    </div>
  );
}
