import { AlreadyAdded, useAlreadyAdded } from "@/campaign/renewal/AlreadyAdded";
import {
  RenewalDelta,
  renewalPoolProps,
} from "@/campaign/renewal/RenewalMarks";
import { TimePassedPopover } from "@/campaign/renewal/TimePassed";
import { passTimeOnSheet } from "@/campaign/renewal/localTime";
import type { Pool } from "@/campaign/renewal/renewal";
import { useOwnRenewal } from "@/campaign/renewal/useOwnRenewal";
import {
  RESOURCE_VISUALS,
  type ResourceKey,
  mainPoolKey,
  resourceKeyOf,
} from "@/components/shared/resourceVisuals";
import { restingValue } from "@/domain/character/secondPool";
import { grantedPathOptionIds } from "@/domain/engine/progression";
import { classResourceAsOther } from "@/domain/save/saveV2";
import { calculateAlchemyPreparationPoints } from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { poolHints } from "@/lib/poolHints";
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

const { icon: PreparationIcon, tone: preparationTone } =
  RESOURCE_VISUALS.preparation;

interface SidebarResourceSliderProps {
  label: string;
  tooltip?: string;
  value: number;
  max: number;
  resource: ResourceKey;
  /** Which pool of the save it shows, for the renewal moment. */
  pool: Pool;
  /** What the app gave it this turn, right after the player raised it by hand; 0 = nothing to say. */
  added: number;
  onChange: (value: number) => void;
}

function SidebarResourceSlider({
  label,
  tooltip,
  value,
  max,
  resource,
  pool,
  added,
  onChange,
}: SidebarResourceSliderProps) {
  const { icon: Icon, tone } = RESOURCE_VISUALS[resource];
  const heading = (
    <Text
      size="xs"
      weight="semibold"
      color="muted"
      style={tooltip ? { cursor: "help" } : undefined}
    >
      {label}
    </Text>
  );
  return (
    <div {...renewalPoolProps(pool, tone)}>
      <NudgeSlider
        name={label}
        label={
          <span className={classes.labelLine}>
            {tooltip ? (
              <Tooltip label={tooltip} width={460}>
                {heading}
              </Tooltip>
            ) : (
              heading
            )}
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
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
}) {
  const name = (
    <Text
      size="xs"
      weight="semibold"
      color="muted"
      style={tooltip ? { cursor: "help" } : undefined}
    >
      {icon}
      {label}
    </Text>
  );
  return (
    <Group justify="space-between" gap="xs" wrap="nowrap">
      <div className={classes.pointsName}>
        <span className={classes.labelLine}>
          {tooltip ? (
            <Tooltip label={tooltip} width={460}>
              {name}
            </Tooltip>
          ) : (
            name
          )}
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
  const updateOtherResource = useCharacterStore(
    (state) => state.updateOtherResource,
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
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  // Maxima come from the engine (#35): grants from the handbook plus modifiers
  // (GM bonuses). They are never typed in.
  const derived = useDerivedCharacter();
  const { energyName } = character.resources;
  // The class resource (Triumf) takes its maximum from the engine (#35).
  const other = classResourceAsOther(
    character.resources.other,
    derived.resources.classResource,
  );
  const health = {
    ...character.resources.health,
    max: derived.resources.health.max,
  };
  const energy = {
    ...character.resources.energy,
    max: derived.resources.energy.max,
  };
  const stamina = {
    ...character.resources.stamina,
    max: derived.resources.stamina.max,
  };
  const preparationPoints = character.resources.preparationPoints;
  const destinyPoints = character.resources.destinyPoints;
  const maxPreparationPoints = derived.resources.preparationPoints.max;
  const maxDestinyPoints = derived.resources.destinyPoints.max;
  const alchemyPreparationPoints = character.alchemy.alchemyPreparationPoints;
  const alchemyPreparationMax = calculateAlchemyPreparationPoints(
    getCharacteristicTotal("INT"),
    grantedPathOptionIds(character),
  );

  const [isEditOpen, setIsEditOpen] = useState(false);
  const { participant, state } = useOwnRenewal();
  const { added, onRaise } = useAlreadyAdded(state, participant);

  const otherConfigured = other.name.trim().length > 0 && other.max > 0;
  const isGniew = mainPoolKey(energyName) === "rage";
  const hints = poolHints(character);
  const secondPool = character.resources.secondPool &&
    derived.resources.secondPool && {
      name: derived.resources.secondPool.name,
      current: character.resources.secondPool.current,
      max: derived.resources.secondPool.max,
    };
  const deathThreshold = Math.floor(10 + health.max / 2);

  const handleResourcesReset = () => {
    updateResource("health", { current: health.max });
    updateResource("energy", { current: isGniew ? 0 : energy.max });
    if (secondPool)
      updateResource("secondPool", {
        current: restingValue(secondPool.name, secondPool.max),
      });
    updateResource("stamina", { current: stamina.max });
    if (otherConfigured) {
      updateOtherResource({ current: other.max });
    }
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
              tooltip="Bonusy od MG i dodatkowy zasób"
              onClick={() => setIsEditOpen(true)}
            >
              <Pencil size={14} />
            </IconButton>
            <TimePassedPopover
              placement="right-start"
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

        <SidebarResourceSlider
          label="Zdrowie"
          tooltip={GAME_TOOLTIPS.zycie}
          pool="health"
          value={health.current}
          max={health.max}
          resource="health"
          added={added("health")}
          onChange={(value) => {
            if (value > health.current) onRaise("health");
            updateResource("health", { current: value });
          }}
        />
        {health.current <= 0 ? (
          <PointsRow
            label="Ujemne Zdrowie"
            description={`Próg śmierci: −${deathThreshold}`}
            value={Math.min(0, Math.floor(health.current))}
            min={-deathThreshold}
            max={0}
            onChange={(value) => updateResource("health", { current: value })}
          />
        ) : null}

        <SidebarResourceSlider
          label={energyName.trim() || "Energia"}
          pool="energy"
          tooltip={hints.main}
          value={energy.current}
          max={energy.max}
          resource={mainPoolKey(energyName)}
          added={added("energy")}
          onChange={(value) => {
            if (value > energy.current) onRaise("energy");
            updateResource("energy", { current: value });
          }}
        />

        {secondPool ? (
          <SidebarResourceSlider
            label={secondPool.name}
            pool="secondPool"
            tooltip={hints.second}
            value={secondPool.current}
            max={secondPool.max}
            resource={mainPoolKey(secondPool.name)}
            added={added("secondPool")}
            onChange={(value) => {
              if (value > secondPool.current) onRaise("secondPool");
              updateResource("secondPool", { current: value });
            }}
          />
        ) : null}

        <SidebarResourceSlider
          label="Kondycja"
          tooltip={GAME_TOOLTIPS.kondycja}
          pool="stamina"
          value={stamina.current}
          max={stamina.max}
          resource="stamina"
          added={added("stamina")}
          onChange={(value) => {
            if (value > stamina.current) onRaise("stamina");
            updateResource("stamina", { current: value });
          }}
        />

        {otherConfigured ? (
          <SidebarResourceSlider
            label={other.name}
            value={other.current}
            pool="other"
            max={other.max}
            resource={resourceKeyOf(other.name)}
            added={added("other")}
            onChange={(value) => {
              if (value > other.current) onRaise("other");
              updateOtherResource({ current: value });
            }}
          />
        ) : null}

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
            pool={{ pool: "preparationPoints", tone: preparationTone }}
            value={preparationPoints}
            max={maxPreparationPoints}
            onChange={updatePreparationPoints}
          />
          <PointsRow
            label="Przeznaczenie"
            tooltip={GAME_TOOLTIPS.punktyPrzeznaczenia}
            pool={{ pool: "destinyPoints", tone: "accent" }}
            value={destinyPoints}
            max={maxDestinyPoints}
            onChange={updateDestinyPoints}
          />
          {alchemyPreparationMax > 0 ? (
            <PointsRow
              label="Przygotowanie (Alchemia)"
              tooltip={GAME_TOOLTIPS.punktyPrzygotowaniaAlchemia}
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
