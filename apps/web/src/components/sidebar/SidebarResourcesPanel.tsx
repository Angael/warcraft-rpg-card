import { adjustManualModifier } from "@/domain/character/mutations";
import { classResourceAsOther } from "@/domain/save/saveV2";
import { calculateAlchemyPreparationPoints } from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import {
  Badge,
  Box,
  Button,
  Group,
  IconButton,
  Stack,
  Text,
  type Tone,
  Tooltip,
} from "@/ui";
import {
  Grid,
  Modal,
  NumberInput,
  Slider,
  Switch,
  TextInput,
} from "@mantine/core";
import { Pencil, RotateCcw } from "lucide-react";
import { memo, useState } from "react";
import classes from "./SidebarResourcesPanel.module.css";

interface SidebarResourceSliderProps {
  label: string;
  tooltip: string;
  value: number;
  max: number;
  tone: Tone;
  onChange: (value: number) => void;
}

function SidebarResourceSlider({
  label,
  tooltip,
  value,
  max,
  tone,
  onChange,
}: SidebarResourceSliderProps) {
  const safeMax = Math.max(1, Math.floor(max));
  const safeValue = Math.min(Math.max(0, Math.floor(value)), safeMax);

  return (
    <Box>
      <Group style={{ marginBottom: 6 }} justify="space-between">
        <Tooltip label={tooltip} width={460}>
          <Text
            size="xs"
            weight="bold"
            uppercase
            color="muted"
            style={{ cursor: "help" }}
          >
            {label}
          </Text>
        </Tooltip>
        <Badge variant="light" tone={tone} size="sm">
          {safeValue}/{safeMax}
        </Badge>
      </Group>
      <Slider
        size="sm"
        color={`var(--tone-${tone})`}
        min={0}
        max={safeMax}
        value={safeValue}
        onChange={onChange}
        label={(nextValue) => `${nextValue}`}
      />
    </Box>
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
  const replaceCharacter = useCharacterStore((state) => state.replaceCharacter);

  // Maxima come from the engine (#35): grants from the handbook plus hand
  // edits. The stored max fields are v1's and only hold the hand-edit part.
  const derived = useDerivedCharacter();
  const { energyName } = character.resources;
  // The class resource (Triumf) takes its maximum from the engine (#35): not editable here.
  const other = classResourceAsOther(
    character.resources.other,
    derived.resources.classResource,
  );
  const otherIsClassResource =
    derived.resources.classResource.max !== undefined &&
    other.max === derived.resources.classResource.max &&
    other.name.toLocaleLowerCase("pl-PL") ===
      (derived.resources.classResource.name ?? "").toLocaleLowerCase("pl-PL");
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
    character.pathDecisionHistory,
  );

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [draftHealthMax, setDraftHealthMax] = useState(health.max);
  const [draftEnergyMax, setDraftEnergyMax] = useState(energy.max);
  const [draftStaminaMax, setDraftStaminaMax] = useState(stamina.max);
  const [draftDestinyMax, setDraftDestinyMax] = useState(maxDestinyPoints);
  const [draftOtherEnabled, setDraftOtherEnabled] = useState(
    other.name.trim().length > 0 && other.max > 0,
  );
  const [draftOtherName, setDraftOtherName] = useState(other.name);
  const [draftOtherMax, setDraftOtherMax] = useState(other.max);

  const otherConfigured = other.name.trim().length > 0 && other.max > 0;
  const isGniew = energyName.trim().toLocaleLowerCase("pl-PL") === "gniew";
  const energyTooltip = isGniew
    ? `${GAME_TOOLTIPS.energia}\n\n${GAME_TOOLTIPS.gniew}`
    : GAME_TOOLTIPS.energia;
  const deathThreshold = Math.floor(10 + health.max / 2);

  const openEditModal = () => {
    setDraftHealthMax(health.max);
    setDraftEnergyMax(energy.max);
    setDraftStaminaMax(stamina.max);
    setDraftDestinyMax(maxDestinyPoints);
    setDraftOtherEnabled(otherConfigured);
    setDraftOtherName(other.name);
    setDraftOtherMax(other.max);
    setIsEditOpen(true);
  };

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

  const saveMaxValues = () => {
    const nextHealthMax = Math.max(1, Math.floor(Number(draftHealthMax) || 0));
    const nextEnergyMax = Math.max(1, Math.floor(Number(draftEnergyMax) || 0));
    const nextStaminaMax = Math.max(
      1,
      Math.floor(Number(draftStaminaMax) || 0),
    );
    const nextPreparationMax = maxPreparationPoints;
    const nextDestinyMax = Math.max(
      0,
      Math.floor(Number(draftDestinyMax) || 0),
    );

    // A new maximum is a manual modifier on that maximum (#35 decision 1):
    // the difference to the derived maximum is added to it.
    let edited = character;
    for (const [resource, next, current] of [
      ["health", nextHealthMax, health.max],
      ["energy", nextEnergyMax, energy.max],
      ["stamina", nextStaminaMax, stamina.max],
      ["destinyPoints", nextDestinyMax, maxDestinyPoints],
    ] as const) {
      edited = adjustManualModifier(
        edited,
        { kind: "resourceMax", resource },
        next - current,
      );
    }

    const normalizedOtherName = draftOtherName.trim();
    const normalizedOtherMax = Math.max(0, Number(draftOtherMax) || 0);
    const shouldSaveOther =
      draftOtherEnabled &&
      normalizedOtherName.length > 0 &&
      normalizedOtherMax > 0;

    const nextOther = shouldSaveOther
      ? {
          name: normalizedOtherName,
          max: normalizedOtherMax,
          current: Math.min(other.current, normalizedOtherMax),
        }
      : { name: "", current: 0, max: 0 };

    replaceCharacter({
      ...edited,
      resources: {
        ...edited.resources,
        health: {
          ...health,
          current: Math.min(health.current, nextHealthMax),
        },
        energy: {
          ...energy,
          current: Math.min(energy.current, nextEnergyMax),
        },
        stamina: {
          ...stamina,
          current: Math.min(stamina.current, nextStaminaMax),
        },
        preparationPoints: Math.min(preparationPoints, nextPreparationMax),
        destinyPoints: Math.min(destinyPoints, nextDestinyMax),
        other: nextOther,
      },
    });

    setIsEditOpen(false);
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
              tooltip="Edytuj maksymalne wartości zasobów"
              onClick={openEditModal}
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
          tone="danger"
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
          tone="info"
          onChange={(value) => updateResource("energy", { current: value })}
        />

        <SidebarResourceSlider
          label="Kondycja"
          tooltip={GAME_TOOLTIPS.kondycja}
          value={stamina.current}
          max={stamina.max}
          tone="warning"
          onChange={(value) => updateResource("stamina", { current: value })}
        />

        {otherConfigured ? (
          <Box>
            <Group style={{ marginBottom: 6 }} justify="space-between">
              <Text size="xs" weight="bold" uppercase color="muted">
                {other.name}
              </Text>
              <Badge variant="light" tone="magic" size="sm">
                {Math.max(0, Math.floor(other.current))}/
                {Math.max(1, Math.floor(other.max))}
              </Badge>
            </Group>
            <Slider
              size="sm"
              color="var(--tone-magic)"
              min={0}
              max={Math.max(1, Math.floor(other.max))}
              value={Math.min(
                Math.max(0, Math.floor(other.current)),
                Math.max(1, Math.floor(other.max)),
              )}
              onChange={(value) => updateOtherResource({ current: value })}
              label={(nextValue) => `${nextValue}`}
            />
          </Box>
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
                <Group gap={4} wrap="nowrap" align="center">
                  <Tooltip
                    label={GAME_TOOLTIPS.punktyPrzeznaczenia}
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
                      Przeznaczenie
                    </Text>
                  </Tooltip>
                  <IconButton
                    size="xs"
                    variant="subtle"
                    aria-label="Edytuj maksymalne Przeznaczenie"
                    onClick={openEditModal}
                    tooltip="Edytuj maksymalną wartość Przeznaczenia"
                  >
                    <Pencil size={12} />
                  </IconButton>
                </Group>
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

      <Modal
        opened={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title="Edytuj zasoby"
        centered
      >
        <Stack gap="sm">
          <Grid gutter="sm" className={classes.modalGrid}>
            <Grid.Col span={6}>
              <NumberInput
                label="Maks Zdrowie"
                min={1}
                value={draftHealthMax}
                onChange={(value) => setDraftHealthMax(Number(value) || 1)}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <NumberInput
                label={`Maks ${energyName.trim() || "Energia"}`}
                min={1}
                value={draftEnergyMax}
                onChange={(value) => setDraftEnergyMax(Number(value) || 1)}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <NumberInput
                label="Maks Kondycja"
                min={1}
                value={draftStaminaMax}
                onChange={(value) => setDraftStaminaMax(Number(value) || 1)}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <NumberInput
                label="Maks Punkty Przeznaczenia"
                min={0}
                value={draftDestinyMax}
                step={1}
                allowDecimal={false}
                onChange={(value) => setDraftDestinyMax(Number(value) || 0)}
              />
            </Grid.Col>
          </Grid>

          <Switch
            checked={draftOtherEnabled}
            onChange={(event) =>
              setDraftOtherEnabled(event.currentTarget.checked)
            }
            label="Własny dodatkowy zasób"
          />

          <Grid gutter="sm">
            <Grid.Col span={8}>
              <TextInput
                label="Nazwa dodatkowego zasobu"
                value={draftOtherName}
                disabled={!draftOtherEnabled}
                onChange={(event) =>
                  setDraftOtherName(event.currentTarget.value)
                }
              />
            </Grid.Col>
            <Grid.Col span={4}>
              <NumberInput
                label={otherIsClassResource ? "Maks (z zasad)" : "Maks"}
                min={0}
                disabled={!draftOtherEnabled || otherIsClassResource}
                value={draftOtherMax}
                onChange={(value) => setDraftOtherMax(Number(value) || 0)}
              />
            </Grid.Col>
          </Grid>

          <Group justify="flex-end" gap="sm">
            <Button variant="default" onClick={() => setIsEditOpen(false)}>
              Anuluj
            </Button>
            <Button onClick={saveMaxValues}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
});
