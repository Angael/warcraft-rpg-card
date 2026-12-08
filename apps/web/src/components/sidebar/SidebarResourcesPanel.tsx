import {
  RESOURCE_VISUALS,
  type ResourceKey,
  mainPoolKey,
  resourceKeyOf,
} from "@/components/shared/resourceVisuals";
import { grantedPathOptionIds } from "@/domain/engine/progression";
import { classResourceAsOther } from "@/domain/save/saveV2";
import { calculateAlchemyPreparationPoints } from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import {
  Button,
  Group,
  IconButton,
  NudgeSlider,
  Stack,
  Text,
  Tooltip,
} from "@/ui";
import { Grid, NumberInput } from "@mantine/core";
import { Pencil, RotateCcw } from "lucide-react";
import { memo, useState } from "react";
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
  onChange: (value: number) => void;
}

function SidebarResourceSlider({
  label,
  tooltip,
  value,
  max,
  resource,
  onChange,
}: SidebarResourceSliderProps) {
  const { icon: Icon, tone } = RESOURCE_VISUALS[resource];
  const heading = (
    <Text
      size="xs"
      weight="bold"
      uppercase
      color="muted"
      style={tooltip ? { cursor: "help" } : undefined}
    >
      {label}
    </Text>
  );
  return (
    <NudgeSlider
      name={label}
      label={
        tooltip ? (
          <Tooltip label={tooltip} width={460}>
            {heading}
          </Tooltip>
        ) : (
          heading
        )
      }
      value={value}
      max={max}
      tone={tone}
      icon={<Icon size={16} strokeWidth={2.25} />}
      onChange={onChange}
    />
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

  const otherConfigured = other.name.trim().length > 0 && other.max > 0;
  const isGniew = energyName.trim().toLocaleLowerCase("pl-PL") === "gniew";
  const energyTooltip = isGniew
    ? `${GAME_TOOLTIPS.energia}\n\n${GAME_TOOLTIPS.gniew}`
    : GAME_TOOLTIPS.energia;
  const deathThreshold = Math.floor(10 + health.max / 2);

  const handleResourcesReset = () => {
    updateResource("health", { current: health.max });
    updateResource("energy", { current: isGniew ? 0 : energy.max });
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
        <Group justify="space-between" align="center">
          <Group gap={6} align="center">
            <Text
              weight="black"
              size="sm"
              uppercase
              color="muted"
              className={classes.headerTitle}
            >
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
          value={health.current}
          max={health.max}
          resource="health"
          onChange={(value) => updateResource("health", { current: value })}
        />
        {health.current <= 0 ? (
          <NumberInput
            size="xs"
            label="Ujemne Zdrowie"
            description={`Próg śmierci: -${deathThreshold}`}
            value={Math.min(0, Math.floor(health.current))}
            min={-deathThreshold}
            max={0}
            step={1}
            onChange={(value) =>
              updateResource("health", {
                current: Math.min(0, Number(value) || 0),
              })
            }
          />
        ) : null}

        <SidebarResourceSlider
          label={energyName.trim() || "Energia"}
          tooltip={energyTooltip}
          value={energy.current}
          max={energy.max}
          resource={mainPoolKey(energyName)}
          onChange={(value) => updateResource("energy", { current: value })}
        />

        <SidebarResourceSlider
          label="Kondycja"
          tooltip={GAME_TOOLTIPS.kondycja}
          value={stamina.current}
          max={stamina.max}
          resource="stamina"
          onChange={(value) => updateResource("stamina", { current: value })}
        />

        {otherConfigured ? (
          <SidebarResourceSlider
            label={other.name}
            value={other.current}
            max={other.max}
            resource={resourceKeyOf(other.name)}
            onChange={(value) => updateOtherResource({ current: value })}
          />
        ) : null}

        <Grid gutter="xs" className={classes.pointsGrid}>
          <Grid.Col span={6}>
            <NumberInput
              size="xs"
              label={
                <Tooltip label={GAME_TOOLTIPS.punktyPrzygotowania} width={460}>
                  <Text
                    as="span"
                    size="xs"
                    weight="bold"
                    uppercase
                    color="muted"
                    style={{ cursor: "help" }}
                  >
                    <PreparationIcon
                      size={13}
                      className={classes.pointsIcon}
                      color={`var(--tone-${preparationTone})`}
                      aria-hidden
                    />
                    Przygotowanie
                  </Text>
                </Tooltip>
              }
              value={preparationPoints}
              min={0}
              max={maxPreparationPoints}
              step={1}
              allowDecimal={false}
              styles={{ input: { textAlign: "center" } }}
              onChange={(value) =>
                updatePreparationPoints(Math.max(0, Number(value) || 0))
              }
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              size="xs"
              label={
                <Tooltip label={GAME_TOOLTIPS.punktyPrzeznaczenia} width={460}>
                  <Text
                    as="span"
                    size="xs"
                    weight="bold"
                    uppercase
                    color="muted"
                    style={{ cursor: "help" }}
                  >
                    Przeznaczenie
                  </Text>
                </Tooltip>
              }
              value={destinyPoints}
              min={0}
              max={maxDestinyPoints}
              step={1}
              allowDecimal={false}
              styles={{ input: { textAlign: "center" } }}
              onChange={(value) =>
                updateDestinyPoints(Math.max(0, Number(value) || 0))
              }
            />
          </Grid.Col>
          {alchemyPreparationMax > 0 ? (
            <Grid.Col span={12}>
              <NumberInput
                size="xs"
                label={
                  <Tooltip
                    label={GAME_TOOLTIPS.punktyPrzygotowaniaAlchemia}
                    width={460}
                  >
                    <Text
                      as="span"
                      size="xs"
                      weight="bold"
                      uppercase
                      color="muted"
                      style={{ cursor: "help" }}
                    >
                      Przygotowanie (Alchemia)
                    </Text>
                  </Tooltip>
                }
                value={alchemyPreparationPoints}
                min={0}
                max={alchemyPreparationMax}
                step={1}
                allowDecimal={false}
                styles={{ input: { textAlign: "center" } }}
                onChange={(value) =>
                  updateAlchemyPreparationPoints(
                    Math.max(0, Number(value) || 0),
                  )
                }
              />
            </Grid.Col>
          ) : null}
        </Grid>
      </Stack>

      {isEditOpen ? (
        <GmBonusDialog onClose={() => setIsEditOpen(false)} />
      ) : null}
    </>
  );
});
