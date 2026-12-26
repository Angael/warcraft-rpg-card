/**
 * Why: on tablets/phones the sheet tabs don't fit the top bar (they used to scroll sideways, hiding half of
 * them). A fixed bottom tab bar keeps every tab visible and in thumb reach, the standard mobile pattern.
 * Use in: AppTopBar, ≤992px, on the sheet and in the GM's campaign. Desktop keeps the tabs in the top bar.
 * Keep out: non-sheet destinations (AppMenu).
 */
import {
  Backpack,
  BarChart3,
  FlaskConical,
  type LucideIcon,
  PawPrint,
  ScrollText,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import { NavLink } from "react-router";
import classes from "./SheetTabBar.module.css";
import { TAB_TO_PATH } from "./sheetPaths";

const ICONS: Record<string, LucideIcon> = {
  [TAB_TO_PATH.info]: ScrollText,
  [TAB_TO_PATH.combat]: BarChart3,
  [TAB_TO_PATH.class]: Shield,
  [TAB_TO_PATH.equipment]: Backpack,
  [TAB_TO_PATH.companions]: PawPrint,
  [TAB_TO_PATH.abilities]: Sparkles,
  [TAB_TO_PATH.alchemy]: FlaskConical,
};

export interface SheetTab {
  path: string;
  label: string;
  short?: string;
  /** Of a tab outside the sheet. */
  icon?: LucideIcon;
  /** Active only at exactly this address. */
  end?: boolean;
}

export function SheetTabBar({
  tabs,
  label,
}: { tabs: readonly SheetTab[]; label: string }) {
  return (
    <nav className={classes.bar} data-bottom-bar aria-label={label}>
      {tabs.map((tab) => {
        // The party, to a player and to their GM.
        const Icon = tab.icon ?? ICONS[tab.path] ?? Users;
        return (
          <NavLink
            key={tab.path}
            to={tab.path}
            end={tab.end}
            className={({ isActive }) =>
              [classes.tab, isActive ? classes.tabActive : ""].join(" ")
            }
          >
            <span className={classes.icon}>
              <Icon size={20} />
            </span>
            <span className={classes.label}>{tab.short ?? tab.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
