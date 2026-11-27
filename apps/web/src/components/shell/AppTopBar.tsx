/**
 * Why: the one top bar for every route (character list, sheet, wiki, wizard), mounted once in App so it never
 * remounts between sections. Left: Home (`/`, the character list) + the active character. Middle: sheet tabs +
 * handbook link. Right: quick find (icon button; labelled on wide screens). Always a single row, Home always
 * visible. Desktop: the character is a dropdown (CharacterSwitcher). Tablets/phones: the character avatar opens
 * a left drawer with the same actions, where SheetView also portals its sidebar (`uiStore.drawerSlot`).
 * Also publishes `--app-sticky-top` (bar bottom edge + its margin) so sticky elements sit right under it
 * without shifting when they start sticking.
 * Use in: App only.
 * Keep out: handbook imports (initial bundle) and per-page actions.
 */
import { SHEET_PATHS, TAB_TO_PATH } from "@/components/shell/sheetPaths";
import { hasAlchemySchoolAccess } from "@/lib/alchemy/access";
import { useCharacterStore } from "@/store/characterStore";
import { useUiStore } from "@/store/uiStore";
import { QuickFindTrigger } from "@/wiki/components/QuickFind";
import { Drawer } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { BookOpen, House } from "lucide-react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router";
import classes from "./AppTopBar.module.css";
import {
  CharacterAvatarButton,
  CharacterDrawerPanel,
  CharacterSwitcher,
} from "./CharacterChip";

const SHEET_TABS = [
  { path: TAB_TO_PATH.info, label: "Informacje" },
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
  const drawerOpen = useUiStore((state) => state.sheetDrawerOpen);
  const setDrawerOpen = useUiStore((state) => state.setSheetDrawerOpen);
  const setDrawerSlot = useUiStore((state) => state.setDrawerSlot);
  const isMobile = useMediaQuery("(max-width: 992px)");
  const wideSearch = useMediaQuery("(min-width: 1440px)");
  const ref = useRef<HTMLElement>(null);
  useStickyOffset(ref);

  // Any navigation (tab link, chip menu, search result) or growing past tablet width closes the drawer.
  // biome-ignore lint/correctness/useExhaustiveDependencies: location/viewport change is the trigger
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, isMobile, setDrawerOpen]);

  const onSheet = isCreated && SHEET_PATHS.includes(location.pathname);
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
          {isMobile ? (
            <CharacterAvatarButton
              opened={drawerOpen}
              onToggle={() => setDrawerOpen(!drawerOpen)}
            />
          ) : (
            <CharacterSwitcher />
          )}
        </div>

        <nav className={classes.nav} aria-label="Nawigacja">
          {isCreated
            ? tabs.map((tab) => (
                <NavLink key={tab.path} to={tab.path} className={navClass}>
                  {tab.label}
                </NavLink>
              ))
            : null}
          {isCreated ? <span className={classes.navSep} aria-hidden /> : null}
          <NavLink to="/wiki" className={navClass}>
            <BookOpen size={15} />
            <span>Podręcznik</span>
          </NavLink>
        </nav>

        <QuickFindTrigger
          compact={!wideSearch}
          label="Szukaj…"
          className={wideSearch ? classes.search : classes.searchIcon}
        />
      </header>

      <Drawer
        opened={Boolean(isMobile && drawerOpen)}
        onClose={() => setDrawerOpen(false)}
        withCloseButton={false}
        position="left"
        size="min(92vw, 420px)"
        padding="md"
      >
        <CharacterDrawerPanel onNavigate={() => setDrawerOpen(false)} />
        {onSheet ? <div ref={setDrawerSlot} /> : null}
      </Drawer>
    </>
  );
}
