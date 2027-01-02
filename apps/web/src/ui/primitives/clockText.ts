/**
 * Why: an hour as text and back: how it is written, what a pasted or unfinished one means, and the "GG:MM" mask that
 * shapes it while it is typed. Hours are minutes since midnight, on a 24-hour clock.
 * Use in: ClockInput (mask, parse) and wherever an hour is shown (`clockOf`). Keep out: dates and how time passes.
 */
export const DAY_MINUTES = 24 * 60;

/** "08:05". */
export const clockOf = (minute: number): string =>
  `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;

/**
 * The minute meant by "19:30", "19.30", "1930", "930", "7", "19:" or "7:30 pm"; null when it is no hour.
 * A lone digit of the minutes is the tens, as it is typed: "19:3" is half past.
 */
export const parseClock = (text: string): number | null => {
  const [, h, marked, joined, half] =
    /^(\d{1,2}?)(?:\s*[:.,h]\s*(\d{0,2})|(\d{2}))?\s*(am|pm)?$/i.exec(
      text.trim(),
    ) ?? [];
  if (!h) return null;
  const m = marked ?? joined ?? "";
  let hour = Number(h);
  const minute = Number(m.length === 1 ? `${m}0` : m);
  if (half) {
    if (hour < 1 || hour > 12) return null;
    hour = (hour % 12) + (half.toLowerCase() === "pm" ? 12 : 0);
  }
  if (hour === 24 && minute === 0) hour = 0;
  return hour < 24 && minute < 60 ? hour * 60 + minute : null;
};

export type Typed = { text: string; caret: number };

const digits = (text: string) => text.replace(/\D/g, "");

/**
 * Shapes what was just typed into "GG:MM" and says where the caret goes. Typing needs only digits: the colon comes by
 * itself, "7" can only be 07, and a full field is typed over. Deleting never adds anything back.
 */
export const maskClock = (
  { text: raw, caret }: Typed,
  deleting = false,
): Typed => {
  const text = raw.replace(/[^\d]+/g, ":");
  const mark = text.indexOf(":");
  const before = digits(raw.slice(0, caret)).length;
  const atEnd = caret >= raw.length;
  let hour = mark < 0 ? text : text.slice(0, mark);
  let minute = mark < 0 ? "" : digits(text.slice(mark));
  let at = before;

  if (hour.length > 2) {
    if (mark >= 0 && before < 3) {
      hour = hour.slice(0, before) + hour.slice(before + 1);
    } else {
      const over = hour.slice(2);
      hour = hour.slice(0, 2);
      minute = over + minute.slice(over.length);
    }
  }
  if (hour.length === 2 && Number(hour) > 23) {
    // "25" typed from nothing is 02:5; over an hour that has its minutes, the new digit counts.
    if (minute && at !== 1) hour = `0${hour[1]}`;
    else if (minute && Number(hour[0]) < 3) hour = `${hour[0]}0`;
    else if (minute) {
      hour = `0${hour[0]}`;
      at += 1;
    } else {
      minute = hour.slice(1);
      hour = `0${hour[0]}`;
      at += 1;
    }
  }
  if (!deleting && hour.length === 1 && at <= 1) {
    const marked = mark >= 0 && !minute;
    if (marked || (at === 1 && Number(hour) > 2)) {
      hour = `0${hour}`;
      at += 1;
    }
  }
  if (minute.length > 2) {
    const inMinute = at - hour.length;
    minute = atEnd
      ? minute.slice(2, 3)
      : (minute.slice(0, inMinute) + minute.slice(inMinute + 1)).slice(0, 2);
  }
  if (!deleting && minute.length === 1 && Number(minute) > 5)
    minute = `0${minute}`;
  if (minute.length === 2 && Number(minute) > 59) minute = `0${minute[1]}`;

  const hasColon =
    minute !== "" || (deleting ? mark >= 0 && hour !== "" : hour.length === 2);
  const shaped = `${hour}${hasColon ? ":" : ""}${minute}`;
  if (atEnd) return { text: shaped, caret: shaped.length };
  const pastColon =
    at > hour.length ||
    (!deleting && hasColon && at === hour.length && at === 2);
  return {
    text: shaped,
    caret: Math.min(shaped.length, at + (pastColon ? 1 : 0)),
  };
};
