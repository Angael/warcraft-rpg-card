/**
 * Why: says which month the calendar shows and turns it: arrows around the month and the year, the month picked from twelve,
 * the year typed or from one long list. Here the GM also makes the picked day today. Months and years with events are marked, because most are empty.
 * Use in: CampaignCalendarPage. Keep out: which day is picked, which turning never changes.
 */
import { plural } from "@/lib/plural";
import {
  Button,
  IconButton,
  NumberInput,
  PlainButton,
  Popover,
  ScrollShade,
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
import { useLayoutEffect, useRef, useState } from "react";
import { MONTHS, shortYear } from "../worldText";
import s from "./MonthNav.module.css";

export interface ShownMonth {
  year: number;
  /** 1–12. */
  month: number;
}

function Cell({
  label,
  name = label,
  count,
  isShown,
  isNow,
  tabIndex,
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
  tabIndex?: number;
  onPick: () => void;
}) {
  return (
    <PlainButton
      className={s.cell}
      tabIndex={tabIndex}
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

const COLUMNS = 3;
/** Height of a row of years in px, the same as in `.yearRows`. */
const ROW = 48;
/** Rows drawn above and below the first one in view: more than fit, so scrolling shows no gaps. */
const ROWS_BEFORE = 6;
const ROWS_AFTER = 14;
const ROW_COUNT = Math.ceil((MAX_YEAR - MIN_YEAR + 1) / COLUMNS);
const rowOf = (year: number) => Math.floor((year - MIN_YEAR) / COLUMNS);

/** Every year there is, in one scroll. Only the rows near the view are in the DOM. */
function YearList({
  at,
  year: shown,
  thisYear,
  countIn,
  onPick,
}: {
  /** The year it is scrolled to. */
  at: number;
  year: number;
  thisYear: number;
  countIn: (year: number) => number;
  onPick: (year: number) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const atRow = rowOf(at);
  const [topRow, setTopRow] = useState(atRow);

  useLayoutEffect(() => {
    const area = scroller.current;
    if (!area) return;
    const look = () => setTopRow(Math.floor(area.scrollTop / ROW));
    area.addEventListener("scroll", look, { passive: true });
    return () => area.removeEventListener("scroll", look);
  }, []);
  useLayoutEffect(() => {
    const area = scroller.current;
    if (!area) return;
    area.scrollTop = atRow * ROW - (area.clientHeight - ROW) / 2;
    setTopRow(Math.floor(area.scrollTop / ROW));
  }, [atRow]);

  const first = Math.max(0, topRow - ROWS_BEFORE);
  const last = Math.min(ROW_COUNT, topRow + ROWS_AFTER);
  const from = MIN_YEAR + first * COLUMNS;
  const to = Math.min(MAX_YEAR, MIN_YEAR + last * COLUMNS - 1);
  return (
    <ScrollShade className={s.years} scrollerRef={scroller}>
      <div className={s.allYears} style={{ height: ROW_COUNT * ROW }}>
        <div className={s.yearRows} style={{ top: first * ROW }}>
          {Array.from({ length: to - from + 1 }, (_, i) => from + i).map(
            (year) => (
              <Cell
                key={year}
                label={year < 0 ? `−${-year}` : String(year)}
                name={shortYear(year)}
                count={countIn(year)}
                isShown={year === shown}
                isNow={year === thisYear}
                // Thousands of stops for Tab: the keyboard types the year or steps it with the arrows.
                tabIndex={-1}
                onPick={() => onPick(year)}
              />
            ),
          )}
        </div>
      </div>
    </ScrollShade>
  );
}

/** The year, and the panel it is picked in: typed on top, or found in the list, which follows the typing. */
function YearPicker({
  year,
  thisYear,
  countIn,
  onPick,
}: {
  year: number;
  thisYear: number;
  countIn: (year: number) => number;
  onPick: (year: number) => void;
}) {
  const [draft, setDraft] = useState(year);
  return (
    <Popover
      title="Rok"
      width={340}
      placement="bottom-start"
      onOpenChange={() => setDraft(year)}
      trigger={
        <PlainButton className={s.value} aria-label={`Rok: ${shortYear(year)}`}>
          {shortYear(year)}
          <ChevronDown size={16} aria-hidden />
        </PlainButton>
      }
      header={(close) => (
        <form
          className={s.typed}
          onSubmit={(event) => {
            event.preventDefault();
            onPick(draft);
            close();
          }}
        >
          <NumberInput
            aria-label="Rok"
            size="sm"
            className={s.typedYear}
            value={draft}
            min={MIN_YEAR}
            max={MAX_YEAR}
            onChange={setDraft}
          />
          <Button type="submit" size="sm">
            Pokaż
          </Button>
        </form>
      )}
    >
      {(close) => (
        <YearList
          at={draft}
          year={year}
          thisYear={thisYear}
          countIn={countIn}
          onPick={(next) => {
            onPick(next);
            close();
          }}
        />
      )}
    </Popover>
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
        <YearPicker
          year={year}
          thisYear={now.year}
          countIn={(at) => dates.filter((date) => date.year === at).length}
          onPick={(next) => onShow({ year: next, month })}
        />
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
