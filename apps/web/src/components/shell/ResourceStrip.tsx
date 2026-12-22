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
  RESOURCE_VISUALS,
  type ResourceKey,
  mainPoolKey,
  resourceKeyOf,
} from "@/components/shared/resourceVisuals";
import { TAB_TO_PATH } from "@/components/shell/sheetPaths";
import { classResourceAsOther } from "@/domain/save/saveV2";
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
  resource: ResourceKey;
  current: number;
  max: number;
};

function MeterView({ meter }: { meter: Meter }) {
  const { icon: Icon, tone } = RESOURCE_VISUALS[meter.resource];
  const max = Math.max(1, Math.floor(meter.max));
  const current = Math.floor(meter.current);
  const pct = Math.min(100, Math.max(0, (current / max) * 100));
  return (
    <span
      className={classes.meter}
      style={{ "--meter-tone": `var(--tone-${tone})` } as CSSProperties}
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
  const resources = useCharacterStore((state) => state.character.resources);
  const setSheetOpen = useUiStore((state) => state.setSidebarSheetOpen);
  const location = useLocation();
  const navigate = useNavigate();
  const inBattle = location.pathname === TAB_TO_PATH.battle;

  const derived = useDerivedCharacter();
  const { energyName } = resources;
  // The class resource (Triumf) takes its maximum from the engine and clamps the current value.
  const other = classResourceAsOther(
    resources.other,
    derived.resources.classResource,
  );
  // Maxima come from the engine (#35); the save keeps only current values here.
  const health = { ...resources.health, max: derived.resources.health.max };
  const energy = { ...resources.energy, max: derived.resources.energy.max };
  const stamina = { ...resources.stamina, max: derived.resources.stamina.max };
  const meters: Meter[] = [
    { key: "health", label: "Zdrowie", resource: "health", ...health },
    {
      key: "energy",
      label: energyName.trim() || "Energia",
      resource: mainPoolKey(energyName),
      ...energy,
    },
    ...(resources.secondPool && derived.resources.secondPool
      ? [
          {
            key: "secondPool" as const,
            label: derived.resources.secondPool.name,
            resource: mainPoolKey(derived.resources.secondPool.name),
            current: resources.secondPool.current,
            max: derived.resources.secondPool.max,
          },
        ]
      : []),
    {
      key: "stamina",
      label: "Kondycja",
      resource: "stamina",
      ...stamina,
    },
  ];
  if (other.name.trim() && other.max > 0) {
    meters.push({
      key: "other",
      label: other.name,
      resource: resourceKeyOf(other.name),
      ...other,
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
