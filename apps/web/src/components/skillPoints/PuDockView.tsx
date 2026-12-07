/**
 * Why: the pure view of the floating "unspent PU" card. Renders nothing when every pool is settled, so day to
 * day browsing carries no PU chrome at all; after a level-up (or an overspend) it shows the counts plus links to
 * the tabs where PU are spent: Statystyki, Zdolności and (only while a class choice is open) Klasa.
 * Use in: PuDock (store + fixed positioning). Keep out: store access, positioning, PU maths.
 */
import { TAB_TO_PATH } from "@/components/shell/sheetPaths";
import { cx } from "@/ui";
import { BookOpenCheck } from "lucide-react";
import { NavLink } from "react-router";
import s from "./PuDockView.module.css";

export type PuDockViewProps = {
  /** Remaining general PU (negative = overspent). */
  general: number;
  /** Remaining basic-skill PU (negative = overspent). */
  basic: number;
  /** Remaining PU of the pools for abilities only. */
  abilities?: number;
  /** Unresolved class path/talent choices; > 0 adds the "Klasa" link. */
  pendingClassChoices?: number;
  className?: string;
};

export function PuDockView({
  general,
  basic,
  abilities = 0,
  pendingClassChoices = 0,
  className,
}: PuDockViewProps) {
  if (general === 0 && basic === 0 && abilities === 0) return null;
  const over = general < 0 || basic < 0;
  const parts = [
    { key: "general", value: general, unit: "PU" },
    { key: "basic", value: basic, unit: "podst." },
    { key: "abilities", value: abilities, unit: "zdoln." },
  ].filter((part) => part.value !== 0);

  const links = [
    { to: TAB_TO_PATH.combat, label: "Statystyki", flagged: false },
    { to: TAB_TO_PATH.abilities, label: "Zdolności", flagged: false },
    ...(pendingClassChoices > 0
      ? [{ to: TAB_TO_PATH.class, label: "Klasa", flagged: true }]
      : []),
  ];

  return (
    <nav
      className={cx(s.dock, className)}
      data-tone={over ? "danger" : "accent"}
      aria-label="Punkty umiejętności"
    >
      <span className={s.iconWrap} aria-hidden>
        <BookOpenCheck size={20} />
      </span>
      <div className={s.body}>
        <div className={s.head}>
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
        </div>
        <div className={s.links}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => cx(s.link, isActive && s.linkActive)}
            >
              {link.label}
              {link.flagged ? (
                <span
                  className={s.flag}
                  role="img"
                  aria-label={`${pendingClassChoices} do wyboru`}
                />
              ) : null}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
