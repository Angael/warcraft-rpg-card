import assert from "node:assert/strict";
import { test } from "node:test";
import { applyAction, isAllowed, parseAction } from "./actions.ts";
import { applyNoteEdit, parseNoteEdit } from "./notes.ts";
import { EMPTY_CAMPAIGN_STATE, stateForPlayers } from "./state.ts";
import {
  type CampaignWorld,
  DAWN,
  NEW_WORLD,
  type WorldAction,
  type WorldEvent,
  type WorldFeature,
  applyWorldAction,
  dateOf,
  dayIn,
  dayOf,
  nightMinutes,
  weekdayOf,
  worldAfter,
  worldForPlayers,
} from "./world.ts";

const on = (...features: WorldFeature[]): CampaignWorld => ({
  ...NEW_WORLD,
  features: Object.fromEntries(features.map((f) => [f, true])),
});
const day = (year: number, month: number, date: number) =>
  dayOf({ year, month, date });
const event: WorldEvent = {
  id: "event-001",
  day: day(33, 3, 14),
  kind: "meeting",
  title: "Narada",
};
const put = (
  participantId: string | null,
  change: Partial<WorldEvent> = {},
): WorldAction => ({
  type: "putEvent",
  participantId,
  event: { ...event, ...change },
});

test("a day is a number both ways, in every year, also before the Portal", () => {
  assert.equal(day(0, 1, 1), 0);
  for (const date of [
    { year: 33, month: 12, date: 31 },
    { year: 36, month: 2, date: 29 },
    { year: 0, month: 6, date: 1 },
    { year: -10_000, month: 1, date: 2 },
  ])
    assert.deepEqual(dateOf(dayOf(date)), date);
  assert.equal(day(34, 1, 1) - day(33, 1, 1), 365);
  assert.equal(weekdayOf(day(33, 1, 8)), weekdayOf(day(33, 1, 1)));
  assert.equal(dayIn({ year: 33, month: 2, date: 31 }), day(33, 2, 28));
});

test("with the clock on time moves the hour, and the date with it", () => {
  const at = (minute: number) => ({ ...on("time", "calendar"), minute });
  const after = (minute: number, minutes: number, newDay = false) => {
    const next = worldAfter(at(minute), { minutes, newDay });
    return [next.day - NEW_WORLD.day, next.minute];
  };
  assert.deepEqual(after(8 * 60, 90), [0, 9 * 60 + 30]);
  assert.deepEqual(after(22 * 60, 480, true), [1, 6 * 60]);
  // Asleep after midnight: the date has already changed.
  assert.deepEqual(after(2 * 60, 480, true), [0, 10 * 60]);
  // The GM calls a new day in the afternoon.
  assert.deepEqual(after(14 * 60, 0, true), [1, DAWN]);
  assert.deepEqual(after(8 * 60, 3 * 24 * 60, true), [3, 8 * 60]);

  // A night is the handbook's 8 hours, or as long as it takes to dawn.
  assert.equal(nightMinutes(at(22 * 60)), 480);
  assert.equal(nightMinutes(at(20 * 60)), 600);
  assert.equal(nightMinutes(at(2 * 60)), 480);
  assert.equal(nightMinutes(undefined), 480);
});

test("without the clock only whole days move the date, and with both off it stands", () => {
  const after = (world: CampaignWorld, minutes: number, newDay: boolean) =>
    worldAfter(world, { minutes, newDay }).day - NEW_WORLD.day;
  assert.equal(after(on("calendar"), 23 * 60, false), 0);
  assert.equal(after(on("calendar"), 480, true), 1);
  assert.equal(after(on("calendar"), 3 * 24 * 60, true), 3);
  assert.equal(after(on("weather"), 480, true), 0);
});

test("the GM's passing of time moves the world of the campaign, and a campaign without one stays without it", () => {
  const passed = {
    type: "timePassed",
    minutes: 480,
    newDay: true,
    at: 1,
  } as const;
  const run = (world?: CampaignWorld) =>
    applyAction(
      { ...EMPTY_CAMPAIGN_STATE, ...(world ? { world } : {}) },
      passed,
      () => "",
    );
  assert.equal(run(on("calendar")).world?.day, NEW_WORLD.day + 1);
  assert.equal("world" in run(), false);
});

test("a feature turned off keeps its data and hides it from players", () => {
  const full = {
    ...on("calendar", "time", "weather"),
    minute: 90,
    weather: { kind: "storm" } as const,
    events: [event, { ...event, id: "event-002", secret: true as const }],
  };
  assert.deepEqual(worldForPlayers(full)?.events, [event]);
  const off = applyWorldAction(full, {
    type: "setFeature",
    feature: "calendar",
    on: false,
  });
  assert.equal(off.events.length, 2);
  assert.deepEqual(worldForPlayers(off)?.events, []);
  assert.equal(worldForPlayers(off)?.weather?.kind, "storm");
  assert.equal(worldForPlayers({ ...full, features: {} }), undefined);
  const state = { ...EMPTY_CAMPAIGN_STATE, world: full };
  assert.deepEqual(stateForPlayers(state).world?.events, [event]);
});

test("players add events and change only their own; the GM changes all", () => {
  const ala = "character:1:sali";
  const olek = "character:2:zhaara";
  const calendar = on("calendar");
  // Nobody but the GM has secrets.
  const added = applyWorldAction(calendar, put(ala, { secret: true }));
  assert.deepEqual(added.events, [{ ...event, byId: ala }]);
  assert.equal(applyWorldAction(added, put(olek, { title: "Nie" })), added);
  assert.equal(
    applyWorldAction(added, {
      type: "removeEvent",
      participantId: olek,
      eventId: event.id,
    }),
    added,
  );
  // The GM corrects it and it stays the player's.
  const fixed = applyWorldAction(added, put(null, { title: "Bal" }));
  assert.deepEqual(fixed.events, [{ ...event, title: "Bal", byId: ala }]);
  const gone = applyWorldAction(fixed, {
    type: "removeEvent",
    participantId: ala,
    eventId: event.id,
  });
  assert.deepEqual(gone.events, []);
  // A player cannot touch the GM's event.
  const gms = applyWorldAction(calendar, put(null, { secret: true }));
  assert.equal(applyWorldAction(gms, put(ala)), gms);
  assert.equal(applyWorldAction(on("time"), put(null)).events.length, 0);

  const player = { isGm: false, ownIds: [ala] };
  assert.equal(isAllowed(put(ala), player), true);
  assert.equal(isAllowed(put(null), player), false);
  assert.equal(isAllowed(put(olek), player), false);
  for (const action of [
    { type: "setFeature", feature: "time", on: true },
    { type: "setWorldTime", day: 1 },
    { type: "setWeather", weather: null },
  ] as const)
    assert.equal(isAllowed(action, player), false);
});

test("events are kept in the order of time, whole days first", () => {
  const ids = [
    put(null, { id: "event-late", minute: 1200 }),
    put(null, { id: "event-early", minute: 60 }),
    put(null, { id: "event-whole" }),
    put(null, { id: "event-before", day: event.day - 1, minute: 1300 }),
  ]
    .reduce(applyWorldAction, on("calendar"))
    .events.map(({ id }) => id);
  assert.deepEqual(ids, [
    "event-before",
    "event-whole",
    "event-early",
    "event-late",
  ]);
});

test("only valid world actions are read, without anything else in them", () => {
  assert.deepEqual(
    parseAction({
      type: "putEvent",
      participantId: null,
      event: { ...event, title: " Narada ", text: " ", byId: "x", extra: 1 },
    }),
    put(null),
  );
  for (const bad of [
    { type: "setFeature", feature: "moon", on: true },
    { type: "setWorldTime" },
    { type: "setWorldTime", minute: 1440 },
    { type: "setWorldTime", day: 1.5 },
    { type: "setWeather", weather: { kind: "frogs" } },
    { type: "putEvent", participantId: null, event: { ...event, title: " " } },
    { type: "putEvent", event },
    { type: "removeEvent", participantId: null, eventId: "x" },
  ])
    assert.equal(parseAction(bad), null, JSON.stringify(bad));
});

test("a note is pinned to a day and let go; a folder is not", () => {
  const add = (kind: "note" | "folder", id: string) =>
    ({
      type: "add",
      id,
      kind,
      title: "",
      text: "",
      parentId: null,
      beforeId: null,
    }) as const;
  const notes = [add("note", "note-0001"), add("folder", "folder-01")].reduce(
    (list, edit) => applyNoteEdit(list, edit, ""),
    [] as Parameters<typeof applyNoteEdit>[0],
  );
  const pin = (id: string, at: number | null) => {
    const edit = parseNoteEdit({ type: "pin", id, day: at });
    assert.ok(edit);
    return edit;
  };
  const pinned = applyNoteEdit(notes, pin("note-0001", 5), "");
  assert.equal(pinned[0]?.day, 5);
  assert.deepEqual(applyNoteEdit(pinned, pin("note-0001", null), ""), notes);
  assert.equal(applyNoteEdit(notes, pin("folder-01", 5), ""), notes);
  assert.equal(parseNoteEdit({ type: "pin", id: "note-0001" }), null);
});
