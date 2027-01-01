import { AlreadyAdded, useAlreadyAdded } from "@/campaign/renewal/AlreadyAdded";
import {
  RenewalControls,
  holdOptions,
} from "@/campaign/renewal/RenewalControls";
import {
  RenewalDelta,
  renewalPoolProps,
} from "@/campaign/renewal/RenewalMarks";
import { TimePassedPopover } from "@/campaign/renewal/TimePassed";
import { passTimeOnSheet, timeGains } from "@/campaign/renewal/localTime";
import type { Pool } from "@/campaign/renewal/renewal";
import { useOwnRenewal } from "@/campaign/renewal/useOwnRenewal";
import { FormulaBreakdown } from "@/components/shared/FormulaText";
import {
  CLASS_POOLS,
  RESOURCE_VISUALS,
  type ResourceAppearance,
  type ResourceKey,
  resourceVisual,
} from "@/components/shared/resourceVisuals";
import { leavingForm } from "@/domain/abilities/use/forms";
import { classResourcePools, customPools } from "@/domain/character/extraPools";
import { maxAlchemyPreparation } from "@/domain/character/mutations/alchemy";
import { hasHealth, restedHealth } from "@/domain/character/vital";
import { restingPools } from "@/domain/engine/pools";
import { chargeHint } from "@/lib/chargeHint";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { maxBreakdown } from "@/lib/maxBreakdown";
import { poolHint } from "@/lib/poolHint";
import type { StatBreakdown } from "@/lib/statBreakdowns";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import {
  Button,
  Group,
  IconButton,
  NudgeSlider,
  NumberStepper,
  Stack,
  Text,
  type Tone,
  Tooltip,
  showToast,
} from "@/ui";
import { Hourglass, Pencil, RotateCcw } from "lucide-react";
import { type ReactNode, memo, useState } from "react";
import { GmBonusDialog } from "./GmBonusDialog";
import classes from "./SidebarResourcesPanel.module.css";

/** The resource's name; pointing at it shows how its maximum comes together, and its rule. */
function ResourceName({
  hint,
  maximum,
  children,
}: { hint?: string; maximum?: StatBreakdown; children: ReactNode }) {
  const name = (
    <Text
      size="xs"
      weight="semibold"
      color="muted"
      style={hint || maximum ? { cursor: "help" } : undefined}
    >
      {children}
    </Text>
  );
  if (maximum)
    return (
      <Tooltip
        width={460}
        content={<FormulaBreakdown segment={maximum} note={hint} />}
      >
        {name}
      </Tooltip>
    );
  return hint ? (
    <Tooltip label={hint} width={460}>
      {name}
    </Tooltip>
  ) : (
    name
  );
}

const { icon: PreparationIcon, tone: preparationTone } =
  RESOURCE_VISUALS.preparation;

interface SidebarResourceSliderProps {
  label: string;
  tooltip?: string;
  maximum?: StatBreakdown;
  value: number;
  max: number;
  resource: ResourceKey | ResourceAppearance;
  /** Which pool of the save it shows, for the renewal moment. */
  pool: Pool;
  /** What the app gave it this turn, right after the player raised it by hand; 0 = nothing to say. */
  added: number;
  onChange: (value: number) => void;
}

function SidebarResourceSlider({
  label,
  tooltip,
  maximum,
  value,
  max,
  resource,
  pool,
  added,
  onChange,
}: SidebarResourceSliderProps) {
  const { icon: Icon, tone, color } = resourceVisual(resource);
  return (
    <div
      style={
        color ? ({ "--tone-neutral": color } as React.CSSProperties) : undefined
      }
      {...renewalPoolProps(pool, tone)}
    >
      <NudgeSlider
        name={label}
        label={
          <span className={classes.labelLine}>
            <ResourceName hint={tooltip} maximum={maximum}>
              {label}
            </ResourceName>
            {added ? null : <RenewalDelta pool={pool} tone={tone} withReason />}
            <AlreadyAdded amount={added} />
          </span>
        }
        value={value}
        max={max}
        tone={tone}
        icon={<Icon size={16} strokeWidth={2.25} />}
        onChange={onChange}
      />
    </div>
  );
}

/** A small counter: its name on the left, − value + on the right. */
function PointsRow({
  label,
  icon,
  description,
  tooltip,
  maximum,
  value,
  min = 0,
  max,
  pool,
  onChange,
}: {
  /** Which pool of the save it shows, for the renewal moment. */
  pool?: { pool: Pool; tone: Tone };
  label: string;
  icon?: ReactNode;
  description?: string;
  tooltip?: string;
  maximum?: StatBreakdown;
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <Group justify="space-between" gap="xs" wrap="nowrap">
      <div className={classes.pointsName}>
        <span className={classes.labelLine}>
          <ResourceName hint={tooltip} maximum={maximum}>
            {icon}
            {label}
          </ResourceName>
          {pool ? (
            <RenewalDelta pool={pool.pool} tone={pool.tone} withReason />
          ) : null}
        </span>
        {description ? (
          <Text size="xs" color="muted">
            {description}
          </Text>
        ) : null}
      </div>
      <span
        className={classes.stepper}
        {...(pool ? renewalPoolProps(pool.pool, pool.tone, "points") : {})}
      >
        <NumberStepper
          label={label}
          value={value}
          min={min}
          max={max}
          onChange={onChange}
        />
      </span>
    </Group>
  );
}

export const SidebarResourcesPanel = memo(function SidebarResourcesPanel() {
  const character = useCharacterStore((state) => state.character);
  const updateResource = useCharacterStore((state) => state.updateResource);
  const updateCustomResource = useCharacterStore(
    (state) => state.updateCustomResource,
  );
  const updatePreparationPoints = useCharacterStore(
    (state) => state.updatePreparationPoints,
  );
  const updateDestinyPoints = useCharacterStore(
    (state) => state.updateDestinyPoints,
  );
  const updateAlchemyPreparationPoints = useCharacterStore(
    (state) => state.updateAlchemyPreparationPoints,
  );

  // Maxima come from the engine (#35): grants from the handbook plus modifiers
  // (GM bonuses). They are never typed in.
  const derived = useDerivedCharacter();
  const classResources = classResourcePools(character);
  const health = {
    ...character.resources.health,
    max: derived.resources.health.max,
  };
  const pools = CLASS_POOLS.flatMap(({ key, label }) => {
    const own = character.resources[key];
    const rules = derived.resources[key];
    return own && rules
      ? [{ key, label, current: own.current, max: rules.max }]
      : [];
  });
  const stamina = {
    ...character.resources.stamina,
    max: derived.resources.stamina.max,
  };
  const preparationPoints = character.resources.preparationPoints;
  const destinyPoints = character.resources.destinyPoints;
  const maxPreparationPoints = derived.resources.preparationPoints.max;
  const maxDestinyPoints = derived.resources.destinyPoints.max;
  const alchemyPreparationPoints = character.alchemy.alchemyPreparationPoints;
  const alchemyPreparationMax = maxAlchemyPreparation(character);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const own = useOwnRenewal();
  const { participant, state } = own;
  const { added, onManual } = useAlreadyAdded(state, participant);

  const deathThreshold = Math.floor(10 + health.max / 2);

  const handleResourcesReset = () => {
    const { character: rested, replaceCharacter } =
      useCharacterStore.getState();
    // Everything is as after a long rest: nothing is on, nothing waits.
    if (rested.uses)
      replaceCharacter(leavingForm(rested, { ...rested, uses: undefined }));
    updateResource("health", restedHealth({ health }));
    const { custom, ...known } = restingPools(character.resources);
    for (const key of ["energy", "rage", "triumph", "runicPower"] as const) {
      const pool = known[key];
      if (pool) updateResource(key, { current: pool.current });
    }
    updateResource("stamina", { current: stamina.max });
    for (const { id, current } of custom) updateCustomResource(id, current);
    updatePreparationPoints(maxPreparationPoints);
    updateAlchemyPreparationPoints(alchemyPreparationMax);
    updateDestinyPoints(maxDestinyPoints);
  };

  return (
    <>
      <Stack gap="sm">
        <Group justify="space-between" align="center" wrap="nowrap">
          <Group gap={6} align="center" wrap="nowrap">
            <Text weight="bold" size="md">
              Zasoby
            </Text>
            <IconButton
              size="sm"
              variant="subtle"
              tooltip="Bonusy od MG i własne zasoby"
              onClick={() => setIsEditOpen(true)}
            >
              <Pencil size={14} />
            </IconButton>
            <TimePassedPopover
              placement="right-start"
              gainsOf={(elapsed) =>
                timeGains([character], elapsed, state?.clock)
              }
              onPass={(elapsed) => {
                if (!passTimeOnSheet(elapsed, state?.clock))
                  showToast({
                    title: "Nic do odnowienia",
                    message: "Zasoby, które odnawia czas, są już pełne.",
                  });
                return true;
              }}
              trigger={
                <IconButton
                  size="sm"
                  variant="subtle"
                  tooltip="Upływ czasu: odnów zasoby"
                >
                  <Hourglass size={14} />
                </IconButton>
              }
            />
          </Group>
          <Button
            size="compact-xs"
            variant="subtle"
            leftSection={<RotateCcw size={12} />}
            onClick={handleResourcesReset}
          >
            Reset
          </Button>
        </Group>
        {participant ? (
          <RenewalControls own={own} options={holdOptions(derived)} />
        ) : null}

        {hasHealth({ health }) ? (
          <SidebarResourceSlider
            label="Zdrowie"
            tooltip={GAME_TOOLTIPS.zycie}
            maximum={maxBreakdown(derived, "health")}
            pool="health"
            value={health.current}
            max={health.max}
            resource="health"
            added={added("health")}
            onChange={(value) => {
              onManual("health", value - health.current);
              updateResource("health", { current: value });
            }}
          />
        ) : null}
        {hasHealth({ health }) && health.current <= 0 ? (
          <PointsRow
            label="Ujemne Zdrowie"
            description={`Próg śmierci: −${deathThreshold}`}
            value={Math.min(0, Math.floor(health.current))}
            min={-deathThreshold}
            max={0}
            onChange={(value) => updateResource("health", { current: value })}
          />
        ) : null}

        {pools.map(({ key, label, current, max }) => (
          <SidebarResourceSlider
            key={key}
            label={label}
            pool={key}
            tooltip={poolHint(character, key)}
            maximum={maxBreakdown(derived, key)}
            value={current}
            max={max}
            resource={key}
            added={added(key)}
            onChange={(value) => {
              onManual(key, value - current);
              updateResource(key, { current: value });
            }}
          />
        ))}

        <SidebarResourceSlider
          label="Kondycja"
          tooltip={GAME_TOOLTIPS.kondycja}
          maximum={maxBreakdown(derived, "stamina")}
          pool="stamina"
          value={stamina.current}
          max={stamina.max}
          resource="stamina"
          added={added("stamina")}
          onChange={(value) => {
            onManual("stamina", value - stamina.current);
            updateResource("stamina", { current: value });
          }}
        />

        {classResources.map(({ field, label, current, max }) => (
          <SidebarResourceSlider
            key={field}
            label={label}
            value={current}
            pool={field}
            maximum={maxBreakdown(derived, field)}
            max={max}
            resource={field}
            added={added(field)}
            onChange={(value) => {
              onManual(field, value - current);
              updateResource(field, { current: value });
            }}
          />
        ))}
        {customPools(character).map(
          ({ id, field, label, current, max, appearance, sourceId }) => (
            <SidebarResourceSlider
              key={field}
              label={label}
              tooltip={sourceId && chargeHint(sourceId)}
              value={current}
              pool={field}
              max={max}
              resource={appearance}
              added={0}
              onChange={(value) => updateCustomResource(id, value)}
            />
          ),
        )}

        <Stack gap={6} className={classes.points}>
          <PointsRow
            label="Przygotowanie"
            icon={
              <PreparationIcon
                size={13}
                className={classes.pointsIcon}
                color={`var(--tone-${preparationTone})`}
                aria-hidden
              />
            }
            tooltip={GAME_TOOLTIPS.punktyPrzygotowania}
            maximum={maxBreakdown(derived, "preparationPoints")}
            pool={{ pool: "preparationPoints", tone: preparationTone }}
            value={preparationPoints}
            max={maxPreparationPoints}
            onChange={updatePreparationPoints}
          />
          <PointsRow
            label="Przeznaczenie"
            tooltip={GAME_TOOLTIPS.punktyPrzeznaczenia}
            maximum={maxBreakdown(derived, "destinyPoints")}
            pool={{ pool: "destinyPoints", tone: "accent" }}
            value={destinyPoints}
            max={maxDestinyPoints}
            onChange={updateDestinyPoints}
          />
          {alchemyPreparationMax > 0 ? (
            <PointsRow
              label="Przygotowanie (Alchemia)"
              tooltip={GAME_TOOLTIPS.punktyPrzygotowaniaAlchemia}
              pool={{
                pool: "alchemyPreparationPoints",
                tone: preparationTone,
              }}
              value={alchemyPreparationPoints}
              max={alchemyPreparationMax}
              onChange={updateAlchemyPreparationPoints}
            />
          ) : null}
        </Stack>
      </Stack>

      {isEditOpen ? (
        <GmBonusDialog onClose={() => setIsEditOpen(false)} />
      ) : null}
    </>
  );
});
