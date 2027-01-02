/**
 * Why: the top of a campaign for its players, the same on each of their pages: its name, the way between the table and the
 * calendar (when the GM has it on) and the settings. The GM has all that as tabs in the top bar.
 * Use in: CampaignPage and CampaignCalendarPage, for players. Keep out: the GM's header and the fight itself (passed in).
 */
import { IconButton } from "@/ui";
import { type CampaignView, hasFeature } from "@wrpg/campaign";
import { CalendarDays, Settings, Users } from "lucide-react";
import type { ReactNode } from "react";
import { Link, NavLink } from "react-router";
import { calendarPath } from "../world/calendarPath";
import s from "./PlayerHead.module.css";

export function PlayerHead({
  view,
  children,
}: { view: CampaignView; children?: ReactNode }) {
  const table = `/campaigns/${view.id}`;
  return (
    <header className={s.head}>
      <h1 className={s.title}>{view.name}</h1>
      {hasFeature(view.state.world, "calendar") ? (
        <nav className={s.tabs} aria-label="Widoki kampanii">
          <NavLink className={s.tab} to={table} end>
            <Users size={16} aria-hidden />
            Stół
          </NavLink>
          <NavLink className={s.tab} to={calendarPath(view.id)}>
            <CalendarDays size={16} aria-hidden />
            Kalendarz
          </NavLink>
        </nav>
      ) : null}
      {children}
      <span className={s.settings}>
        <IconButton
          size={40}
          tooltip="Ustawienia kampanii"
          component={Link}
          to={`${table}/settings`}
        >
          <Settings size={18} />
        </IconButton>
      </span>
    </header>
  );
}
