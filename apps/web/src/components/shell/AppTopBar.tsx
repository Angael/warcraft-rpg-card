import { useCampaign, useCampaignList } from "@/campaign/campaignStore";
import { XpAward } from "@/campaign/components/XpAward";
import { setGmPlace, useGmCampaign } from "@/campaign/gmPlace";
import {
  OwnCampaignSync,
  turnStateOf,
  useOwnCampaign,
  useOwnPlace,
} from "@/campaign/ownCampaign";
import { participantName } from "@/campaign/participantName";
import { PLAYER_VIEW, usePlayerView } from "@/campaign/playerView";
/**
 * Why: the one top bar for every route, mounted once in App so it never remounts between sections. It shows the
 * place you are in and nothing of the others: on the sheet its tabs, in the handbook and in campaigns only their
 * name. A character's campaign is a tab of its sheet ("Kampania"), so there is never a campaign to pick; its GM sees the
 * campaign's name with its own tabs instead (the table, the materials, the calendar when it is on, the settings). The app's icon leads to `/`, the portrait on the right opens the menu with every other place (AppMenu).
 * Away from the sheet a player with a character gets one link back to it; during a fight it says when their turn
 * comes and leads to battle mode. A GM who has gone to look something up gets the same link back to their table.
 * It also says who the user is now, a GM or a character (gmPlace), and on the GM's table it holds the switch to the
 * players' view: the bar stays the same in both, so the switch keeps its place.
 * Tablets/phones (≤992px): the sheet tabs move to a bottom tab bar (SheetTabBar), the character's name takes their place and the bar gains a second row, the
 * ResourceStrip (health/energy/stamina; tap opens the sidebar bottom sheet in SheetView).
 * Also publishes `--app-sticky-top` (bar bottom edge + its margin) so sticky elements sit right under it
 * without shifting when they start sticking.
 * On the sheet the right side also holds the "Helpery" button (HelpersButton), on every width.
 * Use in: App only.
 * Keep out: handbook imports (initial bundle) and other per-page actions.
 */
import { ChargeKeeper } from "@/campaign/renewal/ChargeKeeper";
import { RenewalOverlay } from "@/campaign/renewal/RenewalOverlay";
import { RenewalQuestion } from "@/campaign/renewal/RenewalQuestion";
import { HelpersButton } from "@/components/helpers/HelpersButton";
import { SHEET_PATHS, TAB_TO_PATH } from "@/components/shell/sheetPaths";
import { hasAlchemySchoolAccess } from "@/lib/alchemy/access";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useCharacterStore } from "@/store/characterStore";
import { useUiStore } from "@/store/uiStore";
import { useAuthStore } from "@/store/useAuthStore";
import { IconButton, Tooltip, cx } from "@/ui";
import { QuickFindTrigger } from "@/wiki/components/QuickFind";
import { type CampaignSummary, hasFeature } from "@wrpg/campaign";
import {
  CalendarDays,
  Crown,
  Eye,
  EyeOff,
  NotebookText,
  ScrollText,
  Settings,
  Swords,
} from "lucide-react";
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
  { path: TAB_TO_PATH.companions, label: "Towarzysze", short: "Towarz." },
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

/** The way back to the table for its GM, who went to look something up. */
function TableLink({ campaign: { id } }: { campaign: CampaignSummary }) {
  const view = useCampaign(id)?.view;
  const { combat, participants = [] } = view?.state ?? {};
  const active = participants.find((p) => p.id === combat?.activeId);
  const label =
    view && active ? `Tura: ${participantName(view, active)}` : "Wróć do stołu";
  return (
    <Link
      to={`/campaigns/${id}`}
      className={classes.sheetLink}
      aria-label={active ? `Wróć do stołu. ${label}` : label}
    >
      {active ? <Swords size={17} /> : <Crown size={17} />}
      <span className={classes.sheetLinkLabel}>{label}</span>
    </Link>
  );
}

/** The table as the players see it, and back. */
function PlayerViewSwitch() {
  const [isOn, setOn] = usePlayerView();
  return (
    <IconButton
      size={40}
      tone={isOn ? "info" : "neutral"}
      variant={isOn ? "light" : "subtle"}
      tooltip={isOn ? "Zakończ podgląd" : PLAYER_VIEW}
      aria-label={PLAYER_VIEW}
      aria-pressed={isOn}
      onClick={() => setOn(!isOn)}
    >
      {isOn ? <EyeOff size={18} /> : <Eye size={18} />}
    </IconButton>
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
  const runsThis = shownCampaign?.role === "gm";
  const ranView = useCampaign(runsThis ? shownCampaign.id : null)?.view;
  // The open character's campaign is one more page of its sheet, also when the user runs it. There a GM leaves the
  // sheet: the same address is their table, with its own tabs.
  const partyPath = ownCampaign ? `/campaigns/${ownCampaign.id}` : null;
  const onParty =
    !runsThis && partyPath !== null && shownCampaign?.id === ownCampaign?.id;
  const hasTabs = onSheet || onParty;
  const gmCampaign = useGmCampaign();
  const isSignedOut = useAuthStore(
    ({ user, isAuthLoading }) => !user && !isAuthLoading,
  );
  /** Who the user becomes by being here: undefined = as they were. */
  const becomes = runsThis
    ? shownCampaign.id
    : hasTabs || isSignedOut || pathname === "/create" || (list && !gmCampaign)
      ? null
      : undefined;
  // Before paint: the sheet never shows a GM's formulas.
  useLayoutEffect(() => {
    if (becomes !== undefined) setGmPlace(becomes);
  }, [becomes]);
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
          ...(hasFeature(ranView?.state.world, "calendar")
            ? [
                {
                  path: `/campaigns/${shownCampaign.id}/calendar`,
                  label: "Kalendarz",
                  icon: CalendarDays,
                },
              ]
            : []),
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
      <ChargeKeeper />
      <XpAward />
      <RenewalOverlay />
      <RenewalQuestion />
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
          {runsThis ? (
            pathname === `/campaigns/${shownCampaign.id}` ? (
              <PlayerViewSwitch />
            ) : null
          ) : gmCampaign ? (
            <TableLink campaign={gmCampaign} />
          ) : isCreated && !hasTabs && pathname !== "/create" ? (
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
