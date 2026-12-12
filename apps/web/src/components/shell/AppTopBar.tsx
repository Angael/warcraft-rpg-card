/**
 * Why: the one top bar for every route, mounted once in App so it never remounts between sections. It shows the
 * place you are in and nothing of the others: on the sheet its tabs, in the handbook and in campaigns only their
 * name. A player's campaign is a tab of their sheet ("Kampania"), so there is never a campaign to pick; its GM sees the
 * campaign's name with its own tabs instead (the table, the materials, the settings). The app's icon leads to `/`, the portrait on the right opens the menu with every other place (AppMenu).
 * Away from the sheet a player with a character gets one link back to it; during a fight it says when their turn
 * comes and leads to battle mode. A GM in their campaign has no use for it and does not get it.
 * Tablets/phones (≤992px): the sheet tabs move to a bottom tab bar (SheetTabBar), the character's name takes their place and the bar gains a second row, the
 * ResourceStrip (health/energy/stamina; tap opens the sidebar bottom sheet in SheetView).
 * Also publishes `--app-sticky-top` (bar bottom edge + its margin) so sticky elements sit right under it
 * without shifting when they start sticking.
 * On the sheet the right side also holds the "Helpery" button (HelpersButton), on every width.
 * Use in: App only.
 * Keep out: handbook imports (initial bundle) and per-page actions.
 */
import { useCampaignList } from "@/campaign/campaignStore";
import { XpAward } from "@/campaign/components/XpAward";
import {
  OwnCampaignSync,
  turnStateOf,
  useOwnCampaign,
  useOwnPlace,
} from "@/campaign/ownCampaign";
import { RenewalOverlay } from "@/campaign/renewal/RenewalOverlay";
import { HelpersButton } from "@/components/helpers/HelpersButton";
import { SHEET_PATHS, TAB_TO_PATH } from "@/components/shell/sheetPaths";
import { hasAlchemySchoolAccess } from "@/lib/alchemy/access";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useCharacterStore } from "@/store/characterStore";
import { useUiStore } from "@/store/uiStore";
import { Tooltip, cx } from "@/ui";
import { QuickFindTrigger } from "@/wiki/components/QuickFind";
import { NotebookText, ScrollText, Settings, Swords } from "lucide-react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { AppMenu } from "./AppMenu";
import classes from "./AppTopBar.module.css";
import { ResourceStrip } from "./ResourceStrip";
import { type SheetTab, SheetTabBar } from "./SheetTabBar";

const SHEET_TABS = [
  { path: TAB_TO_PATH.info, label: "Informacje", short: "Info" },
  { path: TAB_TO_PATH.combat, label: "Statystyki", short: "Staty" },
  { path: TAB_TO_PATH.class, label: "Klasa" },
  { path: TAB_TO_PATH.equipment, label: "Ekwipunek", short: "Ekw." },
  { path: TAB_TO_PATH.abilities, label: "Zdolności" },
] as const;

/** Places with a name instead of tabs. */
const PLACES = [
  { path: "/wiki", label: "Podręcznik" },
  { path: "/campaigns", label: "Kampanie" },
] as const;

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

/** The way back to the sheet, or straight into the fight when there is one. */
function SheetLink() {
  const own = useOwnCampaign();
  const turn = own && turnStateOf(own.view, own.me.id);
  const label = turn
    ? turn.isMine
      ? "Twoja tura"
      : `Tura: ${turn.activeName}`
    : "Karta postaci";
  return (
    <Link
      to={turn ? TAB_TO_PATH.battle : TAB_TO_PATH.info}
      className={classes.sheetLink}
      data-my-turn={turn?.isMine || undefined}
      aria-label={label}
    >
      {turn ? <Swords size={17} /> : <ScrollText size={17} />}
      <span className={classes.sheetLinkLabel}>{label}</span>
    </Link>
  );
}

export function AppTopBar() {
  const { pathname } = useLocation();
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const characterName = useCharacterStore((state) => state.character.name);
  const hasAlchemy = useCharacterStore((state) =>
    hasAlchemySchoolAccess(state.character),
  );
  const { list } = useCampaignList();
  const { summary: ownCampaign } = useOwnPlace();
  const setSheetOpen = useUiStore((state) => state.setSidebarSheetOpen);
  const isMobile = useMediaQuery("(max-width: 992px)");
  const wideSearch = useMediaQuery("(min-width: 1200px)");
  const ref = useRef<HTMLElement>(null);
  useStickyOffset(ref);

  // Any navigation (tab link, menu, search result) or growing past tablet width closes the bottom sheet.
  // biome-ignore lint/correctness/useExhaustiveDependencies: location/viewport change is the trigger
  useEffect(() => {
    setSheetOpen(false);
  }, [pathname, isMobile, setSheetOpen]);

  const onSheet = isCreated && SHEET_PATHS.includes(pathname);
  const shownCampaign = list?.find(({ id }) => pathname.split("/")[2] === id);
  // To a player their campaign is one more page of their sheet. A GM comes to the same address to run the game.
  const partyPath =
    ownCampaign?.role === "player" ? `/campaigns/${ownCampaign.id}` : null;
  const onParty = partyPath !== null && shownCampaign?.id === ownCampaign?.id;
  const hasTabs = onSheet || onParty;
  const runsThis = shownCampaign?.role === "gm";
  const place = shownCampaign
    ? { path: `/campaigns/${shownCampaign.id}`, label: shownCampaign.name }
    : PLACES.find(
        ({ path }) => pathname === path || pathname.startsWith(`${path}/`),
      );
  const sheetTabs = [
    ...SHEET_TABS,
    ...(hasAlchemy ? [{ path: TAB_TO_PATH.alchemy, label: "Alchemia" }] : []),
    ...(partyPath ? [{ path: partyPath, label: "Kampania" }] : []),
  ];
  const tabs: SheetTab[] = hasTabs
    ? sheetTabs
    : runsThis && shownCampaign
      ? [
          { path: `/campaigns/${shownCampaign.id}`, label: "Stół", end: true },
          {
            path: `/campaigns/${shownCampaign.id}/materials`,
            label: "Materiały",
            icon: NotebookText,
          },
          {
            path: `/campaigns/${shownCampaign.id}/settings`,
            label: "Ustawienia",
            icon: Settings,
          },
        ]
      : [];

  return (
    <>
      <OwnCampaignSync />
      <XpAward />
      <RenewalOverlay />
      <header ref={ref} className={classes.bar}>
        <Tooltip label="Strona główna">
          <Link to="/" className={classes.home} aria-label="Strona główna">
            <img src="/warcraft-favicon.png" alt="" width={34} height={34} />
          </Link>
        </Tooltip>

        <nav className={classes.nav} aria-label="Nawigacja">
          {hasTabs && isMobile ? (
            <Link to={TAB_TO_PATH.info} className={classes.place}>
              {characterName || "Nowy Bohater"}
            </Link>
          ) : null}
          {place && !hasTabs ? (
            <Link to={place.path} className={classes.place}>
              {place.label}
            </Link>
          ) : null}
          {isMobile
            ? null
            : tabs.map((tab) => (
                <NavLink
                  key={tab.path}
                  to={tab.path}
                  end={tab.end}
                  className={({ isActive }) =>
                    cx(classes.tab, isActive && classes.tabActive)
                  }
                >
                  {tab.label}
                </NavLink>
              ))}
        </nav>

        <div className={classes.tools}>
          {isCreated && !hasTabs && !runsThis && pathname !== "/create" ? (
            <SheetLink />
          ) : null}
          {onSheet ? <HelpersButton /> : null}
          <QuickFindTrigger
            compact={!wideSearch}
            label="Szukaj…"
            className={wideSearch ? classes.search : classes.searchIcon}
          />
          <AppMenu />
        </div>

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
      </header>

      {isMobile && tabs.length ? (
        <SheetTabBar
          tabs={tabs}
          label={hasTabs ? "Zakładki karty" : "Zakładki kampanii"}
        />
      ) : null}
    </>
  );
}
