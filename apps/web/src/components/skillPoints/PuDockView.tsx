/**
 * Why: the pure view of the floating "unspent PU" pill. Renders nothing when both pools are settled, so day to
 * day browsing carries no PU chrome at all; after a level-up (or an overspend) it shows a compact count that
 * opens a labelled "Dostępne punkty umiejętności" pill with the counts that opens the PU settlement.
 * Use in: PuDock (store + dialog + fixed positioning). Keep out: store access, positioning.
 */
import { PlainButton, cx } from "@/ui";
import { BookOpenCheck } from "lucide-react";
import s from "./PuDockView.module.css";

export type PuDockViewProps = {
  /** Remaining general PU (negative = overspent). */
  general: number;
  /** Remaining basic-skill PU (negative = overspent). */
  basic: number;
  onOpen: () => void;
  className?: string;
};

export function PuDockView({
  general,
  basic,
  onOpen,
  className,
}: PuDockViewProps) {
  if (general === 0 && basic === 0) return null;
  const over = general < 0 || basic < 0;
  const parts = [
    { key: "general", value: general, unit: "PU" },
    { key: "basic", value: basic, unit: "podst." },
  ].filter((part) => part.value !== 0);

  const summary = parts
    .map((part) =>
      part.value < 0
        ? `${-part.value} ${part.unit} ponad pulę`
        : `${part.value} ${part.unit} do rozdania`,
    )
    .join(", ");

  return (
    <PlainButton
      className={cx(s.dock, className)}
      data-tone={over ? "danger" : "accent"}
      onClick={onOpen}
      aria-label={`Punkty umiejętności: ${summary}. Otwórz rozliczenie PU`}
    >
      <span className={s.iconWrap} aria-hidden>
        <BookOpenCheck size={20} />
      </span>
      <span className={s.body}>
        <span className={s.label}>
          <span className={s.labelLong}>
            {over
              ? "Przekroczone punkty umiejętności"
              : "Dostępne punkty umiejętności"}
          </span>
          <span className={s.labelShort}>
            {over ? "Ponad pulę" : "Punkty umiejętności"}
          </span>
        </span>
        <span className={s.values}>
          {parts.map((part, index) => (
            <span key={part.key} className={s.part}>
              {index > 0 ? <span className={s.sep} aria-hidden /> : null}
              <span className={s.value}>
                {part.value < 0 ? `−${-part.value}` : part.value}
              </span>
              <span className={s.unit}>{part.unit}</span>
            </span>
          ))}
        </span>
      </span>
    </PlainButton>
  );
}
