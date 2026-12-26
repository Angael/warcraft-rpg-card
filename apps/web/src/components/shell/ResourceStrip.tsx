import {
  RenewalCaption,
  RenewalDelta,
  renewalPoolProps,
} from "@/campaign/renewal/RenewalMarks";
import type { Pool } from "@/campaign/renewal/renewal";
/**
 * Why: on tablets/phones the sheet sidebar is not on screen, but health/energy/stamina are what a player checks
 * every turn. This strip (second row of the top bar, so it stays sticky) shows them as mini meters; tapping it
 * opens the sidebar bottom sheet (full resource editing, notes) and the swords button enters battle mode.
 * Use in: AppTopBar, sheet routes, ≤992px only.
 * A renewal (RenewalMarks) shows its change next to each icon and its reason hung under the strip.
 * Keep out: editing controls (they live in SidebarResourcesPanel inside the sheet).
 */
import {
  CLASS_POOLS,
  type ResourceAppearance,
  type ResourceKey,
  resourceVisual,
} from "@/components/shared/resourceVisuals";
import { TAB_TO_PATH } from "@/components/shell/sheetPaths";
import { classResourcePools, customPools } from "@/domain/character/extraPools";
import { hasHealth } from "@/domain/character/vital";
import { useCharacterStore } from "@/store/characterStore";
import { useUiStore } from "@/store/uiStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { IconButton, PlainButton } from "@/ui";
import { ChevronUp, Flame, Swords } from "lucide-react";
import type { CSSProperties } from "react";
import { useLocation, useNavigate } from "react-router";
import classes from "./ResourceStrip.module.css";

type Meter = {
  key: Pool;
  label: string;
  resource: ResourceKey | ResourceAppearance;
  current: number;
  max: number;
};

/** A phone fits this many readable meters; more of the player's own resources wait in the panel the strip opens. */
const MAX_METERS = 6;

function MeterView({ meter }: { meter: Meter }) {
  const { icon: Icon, tone, color } = resourceVisual(meter.resource);
  const max = Math.max(1, Math.floor(meter.max));
  const current = Math.floor(meter.current);
  const pct = Math.min(100, Math.max(0, (current / max) * 100));
  return (
    <span
      className={classes.meter}
      style={
        { "--meter-tone": color ?? `var(--tone-${tone})` } as CSSProperties
      }
      {...renewalPoolProps(meter.key, tone)}
    >
      <span className={classes.meterHead}>
        <Icon
          size={14}
          strokeWidth={2.25}
          className={classes.meterIcon}
          aria-hidden
        />
        <span className={classes.srOnly}>{meter.label}</span>
        <RenewalDelta
          pool={meter.key}
          tone={tone}
          className={classes.meterDelta}
        />
        <span className={classes.meterValue}>
          {current}/{max}
        </span>
      </span>
      <span className={classes.meterTrack} data-renewal-bar>
        <span className={classes.meterFill} style={{ width: `${pct}%` }} />
      </span>
    </span>
  );
}

export function ResourceStrip() {
  const character = useCharacterStore((state) => state.character);
  const { resources } = character;
  const setSheetOpen = useUiStore((state) => state.setSidebarSheetOpen);
  const location = useLocation();
  const navigate = useNavigate();
  const inBattle = location.pathname === TAB_TO_PATH.battle;

  const derived = useDerivedCharacter();
  // Maxima come from the engine (#35); the save keeps only current values here.
  const health = { ...resources.health, max: derived.resources.health.max };
  const stamina = { ...resources.stamina, max: derived.resources.stamina.max };
  const meters: Meter[] = [
    ...(hasHealth({ health })
      ? [
          {
            key: "health" as const,
            label: "Zdrowie",
            resource: "health" as const,
            ...health,
          },
        ]
      : []),
    ...CLASS_POOLS.flatMap(({ key, label }) => {
      const own = resources[key];
      const rules = derived.resources[key];
      return own && rules
        ? [{ key, label, resource: key, current: own.current, max: rules.max }]
        : [];
    }),
    {
      key: "stamina",
      label: "Kondycja",
      resource: "stamina",
      ...stamina,
    },
    ...classResourcePools(character).map(({ field, ...pool }) => ({
      key: field,
      resource: field,
      ...pool,
    })),
  ];
  for (const { field, label, current, max, appearance } of customPools(
    character,
  )) {
    if (meters.length >= MAX_METERS) break;
    meters.push({
      key: field,
      label,
      resource: appearance,
      current,
      max,
    });
  }

  return (
    <div className={classes.strip}>
      <PlainButton
        className={classes.meters}
        data-crowded={meters.length > 4 || undefined}
        onClick={() => setSheetOpen(true)}
        aria-label="Zasoby i notatki: otwórz panel"
      >
        {meters.map((meter) => (
          <MeterView key={meter.key} meter={meter} />
        ))}
        <ChevronUp size={16} className={classes.chevron} aria-hidden />
      </PlainButton>
      <RenewalCaption />
      <IconButton
        tone="accent"
        variant={inBattle ? "filled" : "light"}
        tooltip={inBattle ? "Tryb walki aktywny" : "Przejdź do trybu walki"}
        aria-pressed={inBattle}
        onClick={() => navigate(TAB_TO_PATH.battle)}
      >
        {inBattle ? <Flame size={18} /> : <Swords size={18} />}
      </IconButton>
    </div>
  );
}
