/**
 * Why: files on their way to the GM's materials, in the corner of every page: how many, how much, what is going now. Sent
 * files leave one after another. What was refused stays, under the reason it shares, until it is tried again or cleared;
 * with nothing refused the card leaves by itself.
 * Use in: App, once (`UploadDock`); `UploadDockView` is the store-free view for stories.
 * Keep out: sending (notesStore), the counts and the order of leaving (uploads).
 */
import { plural } from "@/lib/plural";
import { Button, IconButton, cx } from "@/ui";
import {
  Check,
  ChevronDown,
  CircleAlert,
  RotateCcw,
  Upload as UploadIcon,
  X,
} from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { formatBytes } from "../noteTree";
import { dismissUploads, retryUploads } from "../notesStore";
import {
  LEAVE_MS,
  type Leaving,
  SHOWN_ROWS,
  type Upload,
  failuresByReason,
  isGone,
  leaveNext,
  uploadTotals,
  useUploads,
} from "../uploads";
import s from "./UploadDock.module.css";

const TICK_MS = 140;
/** How long the result stays when everything went. */
const RESULT_MS = 4_000;

const files = (n: number) => `${n} ${plural(n, "plik", "pliki", "plików")}`;

/** Lets the sent files out one by one. */
function useLeaving(uploads: readonly Upload[]) {
  const [leaving, setLeaving] = useState<Leaving>(() => new Map());
  const latest = useRef(uploads);
  latest.current = uploads;
  const now = Date.now();
  const isBusy = uploads.some(
    ({ id, status }) => status === "done" && !isGone(leaving, id, now),
  );
  useEffect(() => {
    if (!isBusy) return;
    const timer = setInterval(
      () =>
        setLeaving((current) => {
          const next = leaveNext(latest.current, current, Date.now());
          // A new map also when a fold has just ended, to take that row away.
          return next === current ? new Map(current) : next;
        }),
      TICK_MS,
    );
    return () => clearInterval(timer);
  }, [isBusy]);
  return { leaving, now, isBusy };
}

function Going({ upload, isLeaving }: { upload: Upload; isLeaving: boolean }) {
  const { fileName, size, status, progress } = upload;
  return (
    <li
      className={s.going}
      data-status={status}
      data-leaving={isLeaving || undefined}
    >
      <span className={s.mark} aria-hidden>
        {status === "done" ? <Check size={14} strokeWidth={3} /> : null}
      </span>
      <span className={s.name}>{fileName}</span>
      <span className={s.size}>
        {status === "sending" && progress > 0 && progress < 1
          ? `${Math.round(progress * 100)}%`
          : formatBytes(size)}
      </span>
    </li>
  );
}

export function UploadDockView({
  uploads,
  onRetry,
  onDismiss,
}: {
  uploads: readonly Upload[];
  onRetry: (ids: string[]) => void;
  /** Also stops those that wait. */
  onDismiss: (ids: string[]) => void;
}) {
  const [isFolded, setIsFolded] = useState(false);
  const [isHeld, setIsHeld] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const { leaving, now, isBusy } = useLeaving(uploads);
  const totals = uploadTotals(uploads);
  const { total, done, failed, waiting, isRunning, bytes, sentBytes } = totals;
  const failures = failuresByReason(uploads);
  const failedIds = failures.flatMap((group) =>
    group.uploads.map(({ id }) => id),
  );
  const retryIds = failures.flatMap((group) =>
    group.uploads.filter(({ canRetry }) => canRetry).map(({ id }) => id),
  );

  const going: { upload: Upload; isLeaving: boolean }[] = [];
  let staying = 0;
  for (const upload of uploads) {
    if (staying === SHOWN_ROWS) break;
    if (upload.status === "failed" || isGone(leaving, upload.id, now)) continue;
    const isLeaving = leaving.has(upload.id);
    if (!isLeaving) staying++;
    going.push({ upload, isLeaving });
  }

  const isOver = !isRunning && !isBusy;
  const leavesAlone = isOver && !failed && !isHeld;
  const close = useRef(() => {});
  close.current = () => onDismiss(uploads.map(({ id }) => id));
  useEffect(() => {
    if (!leavesAlone) return;
    const timer = setTimeout(() => setIsClosing(true), RESULT_MS);
    return () => clearTimeout(timer);
  }, [leavesAlone]);
  // More files came while it was leaving.
  if (isClosing && isRunning) setIsClosing(false);
  useEffect(() => {
    if (!isClosing) return;
    const timer = setTimeout(() => close.current(), LEAVE_MS);
    return () => clearTimeout(timer);
  }, [isClosing]);

  /** With the last refused file gone there is nothing more to read. */
  const drop = (ids: string[]) => {
    if (!isRunning && ids.length === failed) setIsClosing(true);
    else onDismiss(ids);
  };

  const state = isRunning
    ? "running"
    : !failed
      ? "done"
      : done
        ? "partly"
        : "failed";
  const title = isRunning
    ? `Dodawanie ${Math.min(total, done + failed + 1)} z ${total}`
    : done
      ? `Dodano ${files(done)}`
      : `Nie dodano ${files(failed)}`;
  const hasBody = going.length > 0 || failed > 0;
  return (
    <section
      className={s.dock}
      aria-label="Wysyłanie plików"
      data-state={state}
      data-closing={isClosing || undefined}
      onPointerEnter={() => setIsHeld(true)}
      onPointerLeave={() => setIsHeld(false)}
      // A finger leaves the focus on what it tapped; that holds nothing.
      onFocus={(event) => setIsHeld(event.target.matches(":focus-visible"))}
      onBlur={() => setIsHeld(false)}
    >
      <header className={s.head}>
        <span className={s.sign} key={state} aria-hidden>
          {isRunning ? (
            <UploadIcon size={18} />
          ) : failed ? (
            <CircleAlert size={18} />
          ) : (
            <Check size={18} strokeWidth={2.6} />
          )}
        </span>
        <div className={s.words}>
          <strong>{title}</strong>
          <span>
            {isRunning
              ? `${formatBytes(sentBytes)} z ${formatBytes(bytes)}`
              : done
                ? formatBytes(bytes)
                : null}
            {/* Unfolded, the list below says it. */}
            {isFolded && failed && (isRunning || done) ? (
              <span className={s.bad}>
                {" · "}
                {failed} nie dodano
              </span>
            ) : null}
          </span>
        </div>
        {hasBody ? (
          <IconButton
            size="sm"
            tooltip={isFolded ? "Rozwiń" : "Zwiń"}
            aria-expanded={!isFolded}
            onClick={() => setIsFolded(!isFolded)}
          >
            <ChevronDown size={16} className={cx(s.turn, isFolded && s.up)} />
          </IconButton>
        ) : null}
        {isRunning ? null : (
          <IconButton
            size="sm"
            tooltip="Zamknij"
            onClick={() => setIsClosing(true)}
          >
            <X size={16} />
          </IconButton>
        )}
      </header>
      <div
        className={s.bar}
        aria-hidden
        style={{ "--share": totals.share } as CSSProperties}
      >
        <span />
      </div>
      {/* Said once at the end, not for every file. */}
      <span className={s.srOnly} aria-live="polite">
        {isRunning
          ? ""
          : `${title}${failed && done ? `, nie dodano ${failed}` : ""}`}
      </span>

      <div className={s.body} data-folded={isFolded || undefined}>
        <div inert={isFolded}>
          {going.length ? (
            <ul className={s.rows}>
              {going.map(({ upload, isLeaving }) => (
                <Going key={upload.id} upload={upload} isLeaving={isLeaving} />
              ))}
            </ul>
          ) : null}
          {waiting ? (
            <div className={s.foot}>
              <span>W kolejce: {waiting}</span>
              <Button
                size="xs"
                variant="subtle"
                tone="neutral"
                onClick={() =>
                  onDismiss(
                    uploads.flatMap(({ id, status }) =>
                      status === "waiting" ? [id] : [],
                    ),
                  )
                }
              >
                Przerwij
              </Button>
            </div>
          ) : null}
          {failed ? (
            <div className={s.failed}>
              <div className={s.foot}>
                <strong>Nie dodano: {failed}</strong>
                {retryIds.length ? (
                  <Button
                    size="xs"
                    variant="subtle"
                    leftSection={<RotateCcw size={13} />}
                    onClick={() => onRetry(retryIds)}
                  >
                    Ponów
                  </Button>
                ) : null}
                <Button
                  size="xs"
                  variant="subtle"
                  tone="neutral"
                  onClick={() => drop(failedIds)}
                >
                  Wyczyść
                </Button>
              </div>
              <div className={s.reasons}>
                {failures.map(({ reason, uploads: group }) => (
                  <section key={reason}>
                    <p role="alert">{reason}</p>
                    <ul>
                      {group.map(({ id, fileName, canRetry }) => (
                        <li key={id}>
                          <span className={s.name}>{fileName}</span>
                          {canRetry ? (
                            <IconButton
                              size="sm"
                              tooltip={null}
                              aria-label={`Spróbuj ponownie: ${fileName}`}
                              onClick={() => onRetry([id])}
                            >
                              <RotateCcw size={13} />
                            </IconButton>
                          ) : null}
                          <IconButton
                            size="sm"
                            tooltip={null}
                            aria-label={`Porzuć: ${fileName}`}
                            onClick={() => drop([id])}
                          >
                            <X size={14} />
                          </IconButton>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function UploadDock() {
  const uploads = useUploads((state) => state.uploads);
  return uploads.length ? (
    <UploadDockView
      uploads={uploads}
      onRetry={retryUploads}
      onDismiss={dismissUploads}
    />
  ) : null;
}
