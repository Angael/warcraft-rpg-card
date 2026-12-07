/**
 * Why: the pure view of the Experience tile, driven only by props so every state (fresh character, unspent or
 * overspent PU, pending class decisions, max level, any width or stretched height) is reproducible in Storybook.
 * Hierarchy: a level ring (level + XP progress in one glance) → XP numbers → things to do (unspent PU, pending
 * decisions) → header actions (Ustaw / + PD). The rarely used PU breakdown hides behind a header icon.
 * Use in: ExperiencePanel (store + modals). Keep out: store access, XP maths, modals.
 */
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { Button, IconButton, PlainButton, Tooltip, UiTile } from "@/ui";
import {
  ArrowRight,
  Hourglass,
  Plus,
  ReceiptText,
  SquarePen,
} from "lucide-react";
import s from "./ExperienceSummary.module.css";

export const MAX_LEVEL = 25;

export type ExperienceSummaryProps = {
  level: number;
  currentXP: number;
  /** XP needed to reach level + 1. Ignored at MAX_LEVEL. */
  nextLevelXP: number;
  /** Remaining general PU (negative = overspent). */
  generalPu: number;
  /** Remaining basic-skill PU (negative = overspent). */
  basicPu: number;
  pendingPathDecisions?: number;
  pendingTalentDecisions?: number;
  /** Open picks of the race, origin, class and their abilities. */
  pendingStartingDecisions?: number;
  className?: string;
  onSetExperience: () => void;
  onAddExperience: () => void;
  onOpenPuDetails: () => void;
  onOpenClassTab: () => void;
};

/** Polish noun form for a count: 1 → one, 2–4 (not 12–14) → few, else many. */
function plural(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const mod10 = n % 10;
  const mod100 = n % 100;
  return mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? few : many;
}

const formatXP = (xp: number) => String(Number(xp.toFixed(2)));

export function ExperienceSummary({
  level,
  currentXP,
  nextLevelXP,
  generalPu,
  basicPu,
  pendingPathDecisions = 0,
  pendingTalentDecisions = 0,
  pendingStartingDecisions = 0,
  className,
  onSetExperience,
  onAddExperience,
  onOpenPuDetails,
  onOpenClassTab,
}: ExperienceSummaryProps) {
  const isMax = level >= MAX_LEVEL;
  const percent = isMax
    ? 100
    : Math.min(100, Math.max(0, (currentXP / nextLevelXP) * 100));
  const missing = Math.max(0, nextLevelXP - currentXP);

  const puItems = [
    {
      key: "general",
      value: generalPu,
      label: "PU do rozdania",
      overLabel: "PU ponad pulę",
      hint: GAME_TOOLTIPS.puOgolne,
    },
    {
      key: "basic",
      value: basicPu,
      label: "PU podstawowe",
      overLabel: "PU podst. ponad pulę",
      hint: GAME_TOOLTIPS.puPodstawowe,
    },
  ].filter((item) => item.value !== 0);

  const decisionItems = [
    {
      key: "path",
      count: pendingPathDecisions,
      text: plural(
        pendingPathDecisions,
        "bonus ścieżki",
        "bonusy ścieżki",
        "bonusów ścieżki",
      ),
    },
    {
      key: "talent",
      count: pendingTalentDecisions,
      text: plural(pendingTalentDecisions, "talent", "talenty", "talentów"),
    },
    {
      key: "starting",
      count: pendingStartingDecisions,
      text: plural(
        pendingStartingDecisions,
        "wybór rasy lub klasy",
        "wybory rasy lub klasy",
        "wyborów rasy lub klasy",
      ),
    },
  ].filter((item) => item.count > 0);

  const hasTodo = puItems.length > 0 || decisionItems.length > 0;
  const progressLabel = isMax
    ? "Maksymalny poziom"
    : `Postęp do poziomu ${level + 1}`;

  return (
    <UiTile
      title="Doświadczenie"
      titleIcon={<Hourglass size={18} />}
      collapsible={false}
      className={className ? `${s.tile} ${className}` : s.tile}
      rightSection={
        <div className={s.actions}>
          <IconButton
            variant="subtle"
            tone="neutral"
            className={s.detailsAction}
            tooltip="Rozliczenie PU"
            onClick={onOpenPuDetails}
          >
            <ReceiptText size={16} />
          </IconButton>
          <IconButton
            variant="subtle"
            tone="neutral"
            tooltip="Ustaw poziom i PD"
            onClick={onSetExperience}
          >
            <SquarePen size={16} />
          </IconButton>
          <Button
            size="xs"
            leftSection={<Plus size={14} />}
            onClick={onAddExperience}
          >
            PD
          </Button>
        </div>
      }
    >
      <div className={s.body}>
        <div
          className={s.ring}
          data-max={isMax || undefined}
          role="progressbar"
          aria-label={progressLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(percent)}
          tabIndex={-1}
        >
          <svg viewBox="0 0 100 100" className={s.ringSvg} aria-hidden="true">
            <circle className={s.ringTrack} cx="50" cy="50" r="44" />
            <circle
              className={s.ringFill}
              cx="50"
              cy="50"
              r="44"
              pathLength={100}
              strokeDasharray={`${percent} 100`}
            />
          </svg>
          <div className={s.ringCenter}>
            <span className={s.ringLabel}>Poziom</span>
            <span className={s.ringValue}>{level}</span>
          </div>
        </div>

        <div className={s.info}>
          <div className={s.xp}>
            <span className={s.xpLabel}>
              {isMax ? "Maksymalny poziom" : `Do poziomu ${level + 1}`}
            </span>
            <span className={s.xpValue}>
              {formatXP(currentXP)}
              <span className={s.xpTotal}>
                {isMax ? " PD" : ` / ${nextLevelXP} PD`}
              </span>
            </span>
            {isMax ? null : (
              <span className={s.xpMissing}>
                Brakuje {formatXP(missing)} PD
              </span>
            )}
          </div>

          {hasTodo ? (
            <div className={s.todo}>
              {puItems.map((item) => {
                const over = item.value < 0;
                return (
                  <Tooltip key={item.key} label={item.hint} width={380}>
                    <PlainButton
                      className={s.pill}
                      data-tone={over ? "danger" : "accent"}
                      onClick={onOpenPuDetails}
                    >
                      <span className={s.pillValue}>
                        {Math.abs(item.value)}
                      </span>
                      <span className={s.pillText}>
                        {over ? item.overLabel : item.label}
                      </span>
                    </PlainButton>
                  </Tooltip>
                );
              })}
              {decisionItems.map((item) => (
                <Tooltip key={item.key} label="Do wyboru w zakładce Klasa">
                  <PlainButton
                    className={s.pill}
                    data-tone="warning"
                    onClick={onOpenClassTab}
                  >
                    <span className={s.pillValue}>{item.count}</span>
                    <span className={s.pillText}>{item.text}</span>
                    <ArrowRight
                      size={14}
                      className={s.pillArrow}
                      aria-hidden="true"
                    />
                  </PlainButton>
                </Tooltip>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </UiTile>
  );
}
