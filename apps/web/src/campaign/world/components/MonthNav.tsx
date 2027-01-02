/**
 * Why: says which month the calendar shows and turns it: arrows around the month and the year, the month picked from twelve,
 * the year from the near ones or typed. Here the GM also makes the picked day today. Months and years with events are marked, because most are empty.
 * Use in: CampaignCalendarPage. Keep out: which day is picked, which turning never changes.
 */
import { plural } from "@/lib/plural";
import {
  Button,
  Group,
  IconButton,
  NumberInput,
  PlainButton,
  Popover,
  Stack,
  Text,
} from "@/ui";
import {
  MAX_YEAR,
  MIN_YEAR,
  type WorldEvent,
  dateOf,
  dayOf,
} from "@wrpg/campaign";
import {
  CalendarCheck2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { MONTHS, shortYear, yearMeaning } from "../worldText";
import s from "./MonthNav.module.css";

export interface ShownMonth {
  year: number;
  /** 1–12. */
  month: number;
}

const YEARS = 12;

function Cell({
  label,
  name = label,
  count,
  isShown,
  isNow,
  onPick,
}: {
  label: string;
  /** Read out instead of a shortened label. */
  name?: string;
  /** Events in it. */
  count: number;
  isShown: boolean;
  /** Today is in it. */
  isNow: boolean;
  onPick: () => void;
}) {
  return (
    <PlainButton
      className={s.cell}
      aria-pressed={isShown}
      aria-current={isNow ? "date" : undefined}
      aria-label={`${name}${count ? `, ${count} ${plural(count, "wydarzenie", "wydarzenia", "wydarzeń")}` : ""}`}
      data-marked={count > 0 || undefined}
      onClick={onPick}
    >
      {label}
    </PlainButton>
  );
}

function YearPicker({
  year: shown,
  thisYear,
  countIn,
  onPick,
}: {
  year: number;
  thisYear: number;
  countIn: (year: number) => number;
  onPick: (year: number) => void;
}) {
  const [from, setFrom] = useState(shown - 4);
  const [draft, setDraft] = useState(shown);
  const years = Array.from({ length: YEARS }, (_, i) => from + i);
  return (
    <Stack gap="sm">
      <div className={s.years}>
        <IconButton
          tooltip="Wcześniejsze lata"
          disabled={from <= MIN_YEAR}
          onClick={() => setFrom(from - YEARS)}
        >
          <ChevronLeft size={18} />
        </IconButton>
        <div className={s.cells}>
          {years.map((year) =>
            year < MIN_YEAR || year > MAX_YEAR ? (
              <span key={year} />
            ) : (
              <Cell
                key={year}
                label={year < 0 ? `−${-year}` : String(year)}
                name={shortYear(year)}
                count={countIn(year)}
                isShown={year === shown}
                isNow={year === thisYear}
                onPick={() => onPick(year)}
              />
            ),
          )}
        </div>
        <IconButton
          tooltip="Późniejsze lata"
          disabled={from + YEARS > MAX_YEAR}
          onClick={() => setFrom(from + YEARS)}
        >
          <ChevronRight size={18} />
        </IconButton>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onPick(draft);
        }}
      >
        <Group gap="sm" align="flex-end" wrap="nowrap">
          <NumberInput
            label="Inny rok"
            className={s.typed}
            value={draft}
            min={MIN_YEAR}
            max={MAX_YEAR}
            onChange={setDraft}
          />
          <Button type="submit">Pokaż</Button>
        </Group>
      </form>
      <Text size="xs" color="muted">
        {yearMeaning(draft)}. Lata przed Portalem wpisz z minusem.
      </Text>
    </Stack>
  );
}

export function MonthNav({
  year,
  month,
  today,
  events,
  onShow,
  onToday,
  onMakeToday,
}: ShownMonth & {
  today: number;
  events: readonly WorldEvent[];
  onShow: (shown: ShownMonth) => void;
  onToday: () => void;
  /** Absent: not the GM, or the picked day is today already. */
  onMakeToday?: () => void;
}) {
  const now = dateOf(today);
  const dates = events.map(({ day }) => dateOf(day));
  const turn = (by: number) => {
    const next = dateOf(dayOf({ year, month: month + by, date: 1 }));
    onShow({ year: next.year, month: next.month });
  };
  return (
    <div className={s.nav}>
      <div className={s.box}>
        <IconButton
          className={s.turn}
          tooltip="Poprzedni miesiąc"
          disabled={year === MIN_YEAR && month === 1}
          onClick={() => turn(-1)}
        >
          <ChevronLeft size={20} />
        </IconButton>
        <Popover
          title="Miesiąc"
          width={340}
          placement="bottom-start"
          trigger={
            <PlainButton
              className={`${s.value} ${s.month}`}
              aria-label={`Miesiąc: ${MONTHS[month - 1]}`}
            >
              {MONTHS[month - 1]}
              <ChevronDown size={16} aria-hidden />
            </PlainButton>
          }
        >
          {(close) => (
            <div className={s.cells}>
              {MONTHS.map((name, i) => (
                <Cell
                  key={name}
                  label={name}
                  count={
                    dates.filter((at) => at.year === year && at.month === i + 1)
                      .length
                  }
                  isShown={month === i + 1}
                  isNow={now.year === year && now.month === i + 1}
                  onPick={() => {
                    onShow({ year, month: i + 1 });
                    close();
                  }}
                />
              ))}
            </div>
          )}
        </Popover>
        <IconButton
          className={s.turn}
          tooltip="Następny miesiąc"
          disabled={year === MAX_YEAR && month === 12}
          onClick={() => turn(1)}
        >
          <ChevronRight size={20} />
        </IconButton>
      </div>
      <div className={s.box}>
        <IconButton
          className={s.turn}
          tooltip="Poprzedni rok"
          disabled={year <= MIN_YEAR}
          onClick={() => onShow({ year: year - 1, month })}
        >
          <ChevronLeft size={20} />
        </IconButton>
        <Popover
          title="Rok"
          width={340}
          placement="bottom-start"
          trigger={
            <PlainButton
              className={s.value}
              aria-label={`Rok: ${shortYear(year)}`}
            >
              {shortYear(year)}
              <ChevronDown size={16} aria-hidden />
            </PlainButton>
          }
        >
          {(close) => (
            <YearPicker
              year={year}
              thisYear={now.year}
              countIn={(at) => dates.filter((date) => date.year === at).length}
              onPick={(next) => {
                onShow({ year: next, month });
                close();
              }}
            />
          )}
        </Popover>
        <IconButton
          className={s.turn}
          tooltip="Następny rok"
          disabled={year >= MAX_YEAR}
          onClick={() => onShow({ year: year + 1, month })}
        >
          <ChevronRight size={20} />
        </IconButton>
      </div>
      <Button variant="default" onClick={onToday}>
        Dziś
      </Button>
      {onMakeToday ? (
        <Button
          variant="default"
          leftSection={<CalendarCheck2 size={16} />}
          onClick={onMakeToday}
        >
          Ustaw jako dziś
        </Button>
      ) : null}
    </div>
  );
}
