/**
 * Why: on tablets/phones the sheet tabs don't fit the top bar (they used to scroll sideways, hiding half of
 * them). A fixed bottom tab bar keeps every tab visible and in thumb reach, the standard mobile pattern.
 * Use in: AppTopBar, ≤992px, every route once a character exists (not the wizard), so the sheet stays one tap
 * away from the wiki and the character list. Desktop keeps the tabs in the top bar.
 * Keep out: non-sheet destinations (handbook, character list stay in the top bar).
 */
import {
  Backpack,
  BarChart3,
  FlaskConical,
  type LucideIcon,
  ScrollText,
  Shield,
  Sparkles,
} from "lucide-react";
import { NavLink } from "react-router";
import classes from "./SheetTabBar.module.css";
import { TAB_TO_PATH } from "./sheetPaths";

const ICONS: Record<string, LucideIcon> = {
  [TAB_TO_PATH.info]: ScrollText,
  [TAB_TO_PATH.combat]: BarChart3,
  [TAB_TO_PATH.class]: Shield,
  [TAB_TO_PATH.equipment]: Backpack,
  [TAB_TO_PATH.abilities]: Sparkles,
  [TAB_TO_PATH.alchemy]: FlaskConical,
};

export function SheetTabBar({
  tabs,
}: {
  tabs: ReadonlyArray<{ path: string; label: string; short?: string }>;
}) {
  return (
    <nav className={classes.bar} aria-label="Zakładki karty">
      {tabs.map((tab) => {
        const Icon = ICONS[tab.path] ?? ScrollText;
        return (
          <NavLink
            key={tab.path}
            to={tab.path}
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
