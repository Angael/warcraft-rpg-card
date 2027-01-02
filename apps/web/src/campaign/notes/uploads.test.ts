import { beforeEach, expect, it } from "vitest";
import {
  LEAVE_MS,
  type Leaving,
  SHOWN_ROWS,
  type Upload,
  addUploads,
  failuresByReason,
  getUploads,
  isGone,
  leaveNext,
  removeUploads,
  requeueUploads,
  uploadTotals,
} from "./uploads";

const file = (id: string, extra: Partial<Upload> = {}): Upload => ({
  id,
  campaignId: "c",
  parentId: null,
  title: id,
  fileName: `${id}.png`,
  size: 1_000_000,
  status: "waiting",
  progress: 0,
  ...extra,
});
const done = (id: string, doneAt = 0) =>
  file(id, { status: "done", progress: 1, doneAt });
const failed = (id: string, error = "zły") =>
  file(id, { status: "failed", error });
const ids = () => getUploads().map(({ id }) => id);

beforeEach(() => removeUploads(new Set(ids())));

it("joins a batch on its way; a new one starts the count again but keeps what failed", () => {
  addUploads([done("a"), failed("b"), file("c")]);
  addUploads([file("d")]);
  expect(ids()).toEqual(["a", "b", "c", "d"]);
  removeUploads(new Set(["c", "d"]));
  addUploads([file("e")]);
  expect(ids()).toEqual(["b", "e"]);
});

it("puts a file tried again at the end, as new", () => {
  addUploads([failed("a"), file("b")]);
  requeueUploads(new Set(["a"]));
  expect(ids()).toEqual(["b", "a"]);
  expect(getUploads()[1]).toMatchObject({ status: "waiting", progress: 0 });
  expect(getUploads()[1]?.error).toBeUndefined();
});

it("counts the files and the bytes, without the refused ones in the bytes", () => {
  const totals = uploadTotals([
    done("a"),
    failed("b"),
    file("c", { status: "sending", progress: 0.5 }),
    file("d"),
  ]);
  expect(totals).toMatchObject({
    total: 4,
    done: 1,
    failed: 1,
    waiting: 1,
    isRunning: true,
    bytes: 3_000_000,
    sentBytes: 1_500_000,
  });
  expect(totals.share).toBeCloseTo(2.5 / 4);
  expect(uploadTotals([done("a"), failed("b")])).toMatchObject({
    isRunning: false,
    share: 1,
  });
});

it("gathers the refused files under the reason they share", () => {
  const groups = failuresByReason([
    failed("a", "sieć"),
    failed("b", "format"),
    done("c"),
    failed("d", "format"),
  ]);
  expect(
    groups.map(({ reason, uploads }) => [reason, uploads.map(({ id }) => id)]),
  ).toEqual([
    ["format", ["b", "d"]],
    ["sieć", ["a"]],
  ]);
});

it("lets sent files out one at a time, after a moment", () => {
  const uploads = [done("a", 1_000), done("b", 1_000), file("c")];
  let leaving: Leaving = new Map();
  expect(leaveNext(uploads, leaving, 1_100)).toBe(leaving);
  leaving = leaveNext(uploads, leaving, 2_000);
  expect([...leaving.keys()]).toEqual(["a"]);
  expect(isGone(leaving, "a", 2_000)).toBe(false);
  expect(isGone(leaving, "a", 2_000 + LEAVE_MS)).toBe(true);
  leaving = leaveNext(uploads, leaving, 2_140);
  expect([...leaving.keys()]).toEqual(["a", "b"]);
});

it("does not fall behind hundreds of small files", () => {
  const uploads = Array.from({ length: 300 }, (_, i) => done(`f${i}`, 1_000));
  const leaving = leaveNext(uploads, new Map(), 1_001);
  const left = uploads.filter(({ id }) => !isGone(leaving, id, 1_001));
  // The first is folding, the shown ones wait for their turn.
  expect(left).toHaveLength(SHOWN_ROWS + 1);
});
