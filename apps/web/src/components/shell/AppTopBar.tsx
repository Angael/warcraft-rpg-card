/**
 * Why: shared top bar for the pages around the character sheet (hub, wiki, tools, creation wizard):
 * home link, section nav (Karta postaci / Podręcznik / Narzędzia) and the quick-find trigger.
 * Use in: PageShell. The sheet keeps its own tabs header (with its own quick-find trigger).
 * Keep out: handbook imports (this ships in the initial bundle).
 */
import { useCharacterStore } from "@/store/characterStore";
import { QuickFindTrigger } from "@/wiki/components/QuickFind";
import { useMediaQuery } from "@mantine/hooks";
import { BookOpen, Calculator, Shield, UserRound } from "lucide-react";
import { NavLink } from "react-router";
import classes from "./AppTopBar.module.css";

const navClass = ({ isActive }: { isActive: boolean }) =>
  [classes.navLink, isActive ? classes.navLinkActive : ""].join(" ");

export function AppTopBar() {
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const isMobile = useMediaQuery("(max-width: 720px)");

  return (
    <header className={classes.bar}>
      <NavLink to="/" className={classes.brand} end aria-label="Strona główna">
        <span className={classes.brandIcon}>
          <Shield size={18} />
        </span>
        <span className={classes.brandText}>Warcraft RPG</span>
      </NavLink>
      <nav className={classes.nav} aria-label="Sekcje">
        <NavLink to={isCreated ? "/info" : "/create"} className={navClass}>
          <UserRound size={15} />
          <span>{isCreated ? "Karta postaci" : "Stwórz postać"}</span>
        </NavLink>
        <NavLink to="/wiki" className={navClass}>
          <BookOpen size={15} />
          <span>Podręcznik</span>
        </NavLink>
        <NavLink to="/narzedzia" className={navClass}>
          <Calculator size={15} />
          <span>Narzędzia</span>
        </NavLink>
      </nav>
      <QuickFindTrigger
        compact={Boolean(isMobile)}
        className={classes.search}
      />
    </header>
  );
}
