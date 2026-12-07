/**
 * Why: the one top bar for every route (character list, sheet, wiki, wizard), mounted once in App so it never
 * remounts between sections. Left: Home (`/`, the character list) + the active character. Middle: sheet tabs +
 * campaigns + handbook links. Right: quick find (icon button; labelled on wide screens). Always a single row, Home always
 * visible. The character is always a dropdown (CharacterSwitcher): its actions (export, switch, account) are
 * rare, so they stay one tap away and never take over the screen.
 * Tablets/phones (≤992px): the sheet tabs move to a bottom tab bar (SheetTabBar), shown on every route once a
 * character exists (wiki, `/` too) so the sheet is always one tap away, like the desktop top-bar tabs. On the
 * sheet itself the bar also gains a second row, the ResourceStrip (health/energy/stamina; tap opens the sidebar bottom sheet in SheetView).
 * During a campaign's fight the last row is the CombatStrip (turn, own statuses).
 * Also publishes `--app-sticky-top` (bar bottom edge + its margin) so sticky elements sit right under it
 * without shifting when they start sticking.
 * Use in: App only.
 * Keep out: handbook imports (initial bundle) and per-page actions.
 */
import { CombatStrip } from "@/campaign/components/CombatStrip";
import { SHEET_PATHS, TAB_TO_PATH } from "@/components/shell/sheetPaths";
import { hasAlchemySchoolAccess } from "@/lib/alchemy/access";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useCharacterStore } from "@/store/characterStore";
import { useUiStore } from "@/store/uiStore";
import { useAuthStore } from "@/store/useAuthStore";
import { QuickFindTrigger } from "@/wiki/components/QuickFind";
import { BookOpen, House, Users } from "lucide-react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router";
import classes from "./AppTopBar.module.css";
import { CharacterSwitcher } from "./CharacterChip";
import { ResourceStrip } from "./ResourceStrip";
import { SheetTabBar } from "./SheetTabBar";

const SHEET_TABS = [
  { path: TAB_TO_PATH.info, label: "Informacje", short: "Info" },
  { path: TAB_TO_PATH.combat, label: "Statystyki" },
  { path: TAB_TO_PATH.class, label: "Klasa" },
  { path: TAB_TO_PATH.equipment, label: "Ekwipunek" },
  { path: TAB_TO_PATH.abilities, label: "Zdolności" },
] as const;

const navClass = ({ isActive }: { isActive: boolean }) =>
  [classes.navLink, isActive ? classes.navLinkActive : ""].join(" ");

/** Keeps `--app-sticky-top` on <html> equal to the bar's sticky bottom edge plus its margin, i.e. exactly where
 * the content below it starts, so sticky siblings never jump when they engage. */
function useStickyOffset(ref: React.RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const style = getComputedStyle(el);
      const top = Number.parseFloat(style.top) || 0;
      const gap = Number.parseFloat(style.marginBottom) || 0;
      document.documentElement.style.setProperty(
        "--app-sticky-top",
        `${Math.round(top + el.offsetHeight + gap)}px`,
      );
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [ref]);
}

export function AppTopBar() {
  const location = useLocation();
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const hasAlchemy = useCharacterStore((state) =>
    hasAlchemySchoolAccess(state.character),
  );
  const cloudEnabled = useAuthStore((state) => state.cloudEnabled);
  const setSheetOpen = useUiStore((state) => state.setSidebarSheetOpen);
  const isMobile = useMediaQuery("(max-width: 992px)");
  const wideSearch = useMediaQuery("(min-width: 1440px)");
  const ref = useRef<HTMLElement>(null);
  useStickyOffset(ref);

  // Any navigation (tab link, chip menu, search result) or growing past tablet width closes the bottom sheet.
  // biome-ignore lint/correctness/useExhaustiveDependencies: location/viewport change is the trigger
  useEffect(() => {
    setSheetOpen(false);
  }, [location.pathname, isMobile, setSheetOpen]);

  const onSheet = isCreated && SHEET_PATHS.includes(location.pathname);
  const showTabBar = isCreated && location.pathname !== "/create";
  const tabs = hasAlchemy
    ? [...SHEET_TABS, { path: TAB_TO_PATH.alchemy, label: "Alchemia" }]
    : SHEET_TABS;

  return (
    <>
      <header ref={ref} className={classes.bar}>
        <div className={classes.lead}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              [
                classes.navLink,
                classes.homeLink,
                isActive ? classes.navLinkActive : "",
              ].join(" ")
            }
            aria-label="Postacie"
            title="Postacie"
          >
            <House size={17} />
          </NavLink>
          <CharacterSwitcher />
        </div>

        <nav className={classes.nav} aria-label="Nawigacja">
          {isCreated && !isMobile
            ? tabs.map((tab) => (
                <NavLink key={tab.path} to={tab.path} className={navClass}>
                  {tab.label}
                </NavLink>
              ))
            : null}
          {isCreated && !isMobile ? (
            <span className={classes.navSep} aria-hidden />
          ) : null}
          {cloudEnabled ? (
            <NavLink to="/campaigns" className={navClass} aria-label="Kampanie">
              <Users size={15} />
              <span className={classes.wikiLabel}>Kampanie</span>
            </NavLink>
          ) : null}
          <NavLink to="/wiki" className={navClass} aria-label="Podręcznik">
            <BookOpen size={15} />
            <span className={classes.wikiLabel}>Podręcznik</span>
          </NavLink>
        </nav>

        <QuickFindTrigger
          compact={!wideSearch}
          label="Szukaj…"
          className={wideSearch ? classes.search : classes.searchIcon}
        />

        {isMobile ? (
          <div
            className={classes.stripCollapse}
            data-open={onSheet}
            inert={!onSheet}
            aria-hidden={!onSheet}
          >
            <div className={classes.stripCollapseInner}>
              <ResourceStrip />
            </div>
          </div>
        ) : null}

        <CombatStrip />
      </header>

      {isMobile && showTabBar ? <SheetTabBar tabs={tabs} /> : null}
    </>
  );
}
