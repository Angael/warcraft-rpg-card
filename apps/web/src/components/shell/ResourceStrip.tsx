/**
 * Why: on tablets/phones the sheet sidebar is not on screen, but health/energy/stamina are what a player checks
 * every turn. This strip (second row of the top bar, so it stays sticky) shows them as mini meters; tapping it
 * opens the sidebar bottom sheet (full resource editing, notes) and the swords button enters battle mode.
 * Use in: AppTopBar, sheet routes, ≤992px only.
 * Keep out: editing controls (they live in SidebarResourcesPanel inside the sheet).
 */
import { TAB_TO_PATH } from "@/components/shell/sheetPaths";
import { classResourceAsOther } from "@/domain/save/saveV2";
import { useCharacterStore } from "@/store/characterStore";
import { useUiStore } from "@/store/uiStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { IconButton, PlainButton, type Tone } from "@/ui";
import {
  ChevronUp,
  Flame,
  Heart,
  type LucideIcon,
  Sparkles,
  Swords,
  Wind,
  Zap,
} from "lucide-react";
import type { CSSProperties } from "react";
import { useLocation, useNavigate } from "react-router";
import classes from "./ResourceStrip.module.css";

type Meter = {
  key: string;
  label: string;
  icon: LucideIcon;
  current: number;
  max: number;
  tone: Tone;
};

function MeterView({ meter }: { meter: Meter }) {
  const max = Math.max(1, Math.floor(meter.max));
  const current = Math.floor(meter.current);
  const pct = Math.min(100, Math.max(0, (current / max) * 100));
  return (
    <span
      className={classes.meter}
      style={{ "--meter-tone": `var(--tone-${meter.tone})` } as CSSProperties}
    >
      <span className={classes.meterHead}>
        <meter.icon size={13} className={classes.meterIcon} aria-hidden />
        <span className={classes.srOnly}>{meter.label}</span>
        <span className={classes.meterValue}>
          {current}/{max}
        </span>
      </span>
      <span className={classes.meterTrack}>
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
    { key: "health", label: "Zdrowie", icon: Heart, ...health, tone: "danger" },
    {
      key: "energy",
      label: energyName.trim() || "Energia",
      icon: Zap,
      ...energy,
      tone: "info",
    },
    {
      key: "stamina",
      label: "Kondycja",
      icon: Wind,
      ...stamina,
      tone: "warning",
    },
  ];
  if (other.name.trim() && other.max > 0) {
    meters.push({
      key: "other",
      label: other.name,
      icon: Sparkles,
      ...other,
      tone: "magic",
    });
  }

  return (
    <div className={classes.strip}>
      <PlainButton
        className={classes.meters}
        onClick={() => setSheetOpen(true)}
        aria-label="Zasoby i notatki: otwórz panel"
      >
        {meters.map((meter) => (
          <MeterView key={meter.key} meter={meter} />
        ))}
        <ChevronUp size={16} className={classes.chevron} aria-hidden />
      </PlainButton>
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
