import { calculateAlchemyPreparationPoints } from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Grid,
  Group,
  Modal,
  NumberInput,
  Slider,
  Stack,
  Switch,
  Text,
  TextInput,
  Tooltip,
} from "@mantine/core";
import { Pencil, RotateCcw } from "lucide-react";
import { memo, useState } from "react";
import classes from "./SidebarResourcesPanel.module.css";

interface SidebarResourceSliderProps {
  label: string;
  tooltip: string;
  value: number;
  max: number;
  color: string;
  onChange: (value: number) => void;
}

function SidebarResourceSlider({
  label,
  tooltip,
  value,
  max,
  color,
  onChange,
}: SidebarResourceSliderProps) {
  const safeMax = Math.max(1, Math.floor(max));
  const safeValue = Math.min(Math.max(0, Math.floor(value)), safeMax);

  return (
    <Box>
      <Group justify="space-between" mb={6}>
        <Tooltip label={tooltip} multiline maw={460} withArrow>
          <Text
            size="xs"
            fw={700}
            tt="uppercase"
            c="dimmed"
            style={{ cursor: "help" }}
          >
            {label}
          </Text>
        </Tooltip>
        <Badge variant="light" color={color} size="sm">
          {safeValue}/{safeMax}
        </Badge>
      </Group>
      <Slider
        size="sm"
        color={color}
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

  const { health, energy, energyName, stamina, other } = character.resources;
  const preparationPoints = character.resources.preparationPoints;
  const destinyPoints = character.resources.destinyPoints;
  const maxPreparationPoints = character.resources.maxPreparationPoints;
  const maxDestinyPoints = character.resources.maxDestinyPoints;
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

    const baseHealth = health.max - character.resources.maxHealthBonus;
    const baseEnergy = energy.max - character.resources.maxEnergyBonus;
    const baseStamina = stamina.max - character.resources.maxStaminaBonus;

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
      ...character,
      resources: {
        ...character.resources,
        maxHealthBonus: nextHealthMax - baseHealth,
        maxEnergyBonus: nextEnergyMax - baseEnergy,
        maxStaminaBonus: nextStaminaMax - baseStamina,
        maxPreparationPoints: nextPreparationMax,
        maxDestinyPoints: nextDestinyMax,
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
              fw={800}
              size="sm"
              tt="uppercase"
              c="dimmed"
              className={classes.headerTitle}
            >
              Zasoby
            </Text>
            <ActionIcon
              size="sm"
              variant="subtle"
              aria-label="Edytuj maksymalne wartości zasobów"
              onClick={openEditModal}
            >
              <Pencil size={14} />
            </ActionIcon>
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
          color="red"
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
          color="blue"
          onChange={(value) => updateResource("energy", { current: value })}
        />

        <SidebarResourceSlider
          label="Kondycja"
          tooltip={GAME_TOOLTIPS.kondycja}
          value={stamina.current}
          max={stamina.max}
          color="yellow"
          onChange={(value) => updateResource("stamina", { current: value })}
        />

        {otherConfigured ? (
          <Box>
            <Group justify="space-between" mb={6}>
              <Text size="xs" fw={700} tt="uppercase" c="dimmed">
                {other.name}
              </Text>
              <Badge variant="light" color="grape" size="sm">
                {Math.max(0, Math.floor(other.current))}/
                {Math.max(1, Math.floor(other.max))}
              </Badge>
            </Group>
            <Slider
              size="sm"
              color="grape"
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
                <Tooltip
                  label={GAME_TOOLTIPS.punktyPrzygotowania}
                  multiline
                  maw={460}
                  withArrow
                >
                  <Text
                    span
                    size="xs"
                    fw={700}
                    tt="uppercase"
                    c="dimmed"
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
                    multiline
                    maw={460}
                    withArrow
                  >
                    <Text
                      span
                      size="xs"
                      fw={700}
                      tt="uppercase"
                      c="dimmed"
                      style={{ cursor: "help" }}
                    >
                      Przeznaczenie
                    </Text>
                  </Tooltip>
                  <Tooltip
                    label="Edytuj maksymalną wartość Przeznaczenia"
                    withArrow
                  >
                    <ActionIcon
                      size="xs"
                      variant="subtle"
                      aria-label="Edytuj maksymalne Przeznaczenie"
                      onClick={openEditModal}
                    >
                      <Pencil size={12} />
                    </ActionIcon>
                  </Tooltip>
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
                    multiline
                    maw={460}
                    withArrow
                  >
                    <Text
                      span
                      size="xs"
                      fw={700}
                      tt="uppercase"
                      c="dimmed"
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
                label="Maks Punkty Przygotowania"
                min={0}
                value={maxPreparationPoints}
                step={1}
                allowDecimal={false}
                description="Wyliczane automatycznie z CHA."
                readOnly
                disabled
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
                label="Maks"
                min={0}
                disabled={!draftOtherEnabled}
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
