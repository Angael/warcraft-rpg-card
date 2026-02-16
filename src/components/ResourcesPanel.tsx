import { ResourceCard } from "@/components/ResourceCard";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import type { Resource } from "@/types/schemas";
import {
  ActionIcon,
  Badge,
  Button,
  Grid,
  Group,
  Modal,
  NumberInput,
  Stack,
  TextInput,
} from "@mantine/core";
import { Pencil } from "lucide-react";
import { memo, useState } from "react";

type BonusResourceKey = "health" | "energy" | "stamina";

const formatBonus = (value: number): string => {
  const normalized = Math.floor(value);
  const sign = normalized >= 0 ? "+" : "";
  return `${sign}${normalized}`;
};

export const ResourcesPanel = memo(function ResourcesPanel() {
  const character = useCharacterStore((state) => state.character);
  const health = useCharacterStore((state) => state.character.resources.health);
  const energy = useCharacterStore((state) => state.character.resources.energy);
  const energyName = useCharacterStore(
    (state) => state.character.resources.energyName,
  );
  const stamina = useCharacterStore(
    (state) => state.character.resources.stamina,
  );
  const other = useCharacterStore((state) => state.character.resources.other);
  const preparationPoints = useCharacterStore(
    (state) => state.character.resources.preparationPoints,
  );
  const destinyPoints = useCharacterStore(
    (state) => state.character.resources.destinyPoints,
  );
  const updateResource = useCharacterStore((state) => state.updateResource);
  const updatePreparationPoints = useCharacterStore(
    (state) => state.updatePreparationPoints,
  );
  const updateDestinyPoints = useCharacterStore(
    (state) => state.updateDestinyPoints,
  );
  const updateOtherResource = useCharacterStore(
    (state) => state.updateOtherResource,
  );
  const replaceCharacter = useCharacterStore((state) => state.replaceCharacter);

  const [modalOpen, setModalOpen] = useState(false);
  const [bonusModalOpen, setBonusModalOpen] = useState(false);
  const [bonusTarget, setBonusTarget] = useState<BonusResourceKey>("health");
  const [bonusDraft, setBonusDraft] = useState(0);
  const [draftName, setDraftName] = useState("");
  const [draftMax, setDraftMax] = useState(0);
  const isOtherResourceConfigured =
    other.name.trim().length > 0 && other.max > 0;

  const openEditModal = () => {
    setDraftName(other.name);
    setDraftMax(other.max);
    setModalOpen(true);
  };

  const saveOtherResource = () => {
    const normalizedName = draftName.trim();
    const normalizedMax = Math.max(0, draftMax);
    const isValid = normalizedName.length > 0 && normalizedMax > 0;
    if (!isValid) {
      return;
    }
    updateOtherResource({
      name: normalizedName,
      max: normalizedMax,
      current: isOtherResourceConfigured
        ? Math.min(other.current, normalizedMax)
        : normalizedMax,
    });
    setModalOpen(false);
  };

  const openBonusModal = (target: BonusResourceKey) => {
    setBonusTarget(target);
    const current =
      target === "health"
        ? character.resources.maxHealthBonus
        : target === "energy"
          ? character.resources.maxEnergyBonus
          : character.resources.maxStaminaBonus;
    setBonusDraft(current);
    setBonusModalOpen(true);
  };

  const saveResourceBonus = () => {
    const normalized = Math.floor(Number(bonusDraft) || 0);
    const updatedResources =
      bonusTarget === "health"
        ? { ...character.resources, maxHealthBonus: normalized }
        : bonusTarget === "energy"
          ? { ...character.resources, maxEnergyBonus: normalized }
          : { ...character.resources, maxStaminaBonus: normalized };

    replaceCharacter({
      ...character,
      resources: updatedResources,
    });
    setBonusModalOpen(false);
  };

  return (
    <>
      <Grid gutter="md">
        <Grid.Col span={{ base: 6, sm: 6, lg: 3 }}>
          <ResourceCard
            title="Zdrowie"
            titleTooltip={GAME_TOOLTIPS.zycie}
            resource={health}
            color="red"
            titleSuffix={
              <Group gap={4} wrap="nowrap">
                <Badge size="xs" variant="outline">
                  max {formatBonus(character.resources.maxHealthBonus)}
                </Badge>
                <ActionIcon
                  size="sm"
                  variant="subtle"
                  aria-label="Edytuj bonus maksymalnego zdrowia"
                  onClick={() => openBonusModal("health")}
                >
                  <Pencil size={14} />
                </ActionIcon>
              </Group>
            }
            onUpdate={(updates: Partial<Resource>) =>
              updateResource("health", updates)
            }
          />
        </Grid.Col>
        <Grid.Col span={{ base: 6, sm: 6, lg: 3 }}>
          <ResourceCard
            title={energyName.trim() || "Energia"}
            titleTooltip={
              energyName.trim().toLocaleLowerCase("pl-PL") === "gniew"
                ? `${GAME_TOOLTIPS.energia}\n\n${GAME_TOOLTIPS.gniew}`
                : GAME_TOOLTIPS.energia
            }
            resource={energy}
            color="blue"
            titleSuffix={
              <Group gap={4} wrap="nowrap">
                <Badge size="xs" variant="outline">
                  max {formatBonus(character.resources.maxEnergyBonus)}
                </Badge>
                <ActionIcon
                  size="sm"
                  variant="subtle"
                  aria-label="Edytuj bonus maksymalnej energii"
                  onClick={() => openBonusModal("energy")}
                >
                  <Pencil size={14} />
                </ActionIcon>
              </Group>
            }
            onUpdate={(updates: Partial<Resource>) =>
              updateResource("energy", updates)
            }
          />
        </Grid.Col>
        <Grid.Col span={{ base: 6, sm: 6, lg: 3 }}>
          <ResourceCard
            title="Kondycja"
            titleTooltip={GAME_TOOLTIPS.kondycja}
            resource={stamina}
            color="yellow"
            titleSuffix={
              <Group gap={4} wrap="nowrap">
                <Badge size="xs" variant="outline">
                  max {formatBonus(character.resources.maxStaminaBonus)}
                </Badge>
                <ActionIcon
                  size="sm"
                  variant="subtle"
                  aria-label="Edytuj bonus maksymalnej kondycji"
                  onClick={() => openBonusModal("stamina")}
                >
                  <Pencil size={14} />
                </ActionIcon>
              </Group>
            }
            onUpdate={(updates: Partial<Resource>) =>
              updateResource("stamina", updates)
            }
          />
        </Grid.Col>
        {isOtherResourceConfigured ? (
          <Grid.Col span={{ base: 6, sm: 6, lg: 3 }}>
            <ResourceCard
              title={other.name.trim()}
              resource={{ current: other.current, max: other.max }}
              color="grape"
              titleSuffix={
                <ActionIcon
                  size="sm"
                  variant="subtle"
                  aria-label="Edytuj inny zasób"
                  onClick={openEditModal}
                >
                  <Pencil size={14} />
                </ActionIcon>
              }
              onUpdate={(updates: Partial<Resource>) =>
                updateOtherResource({
                  current: updates.current ?? other.current,
                })
              }
            />
          </Grid.Col>
        ) : (
          <Grid.Col span={{ base: 6, sm: 6, lg: 3 }}>
            <Stack h="100%" justify="center" align="center">
              <Button
                variant="default"
                onClick={openEditModal}
                style={{ margin: "0 auto" }}
              >
                Dodaj inny zasób
              </Button>
            </Stack>
          </Grid.Col>
        )}
        <Grid.Col span={{ base: 6, sm: 6, lg: 3 }}>
          <ResourceCard
            title="Punkty Przygotowania"
            titleTooltip={GAME_TOOLTIPS.punktyPrzygotowania}
            resource={{
              current: preparationPoints,
              max: 0,
            }}
            color="gray"
            hasMax={false}
            showProgress={false}
            onUpdate={(updates: Partial<Resource>) =>
              updatePreparationPoints(
                Math.max(0, updates.current ?? preparationPoints),
              )
            }
          />
        </Grid.Col>
        <Grid.Col span={{ base: 6, sm: 6, lg: 3 }}>
          <ResourceCard
            title="Punkty Przeznaczenia"
            titleTooltip={GAME_TOOLTIPS.punktyPrzeznaczenia}
            resource={{ current: destinyPoints, max: 0 }}
            color="gray"
            hasMax={false}
            showProgress={false}
            onUpdate={(updates: Partial<Resource>) =>
              updateDestinyPoints(Math.max(0, updates.current ?? destinyPoints))
            }
          />
        </Grid.Col>
      </Grid>

      <Modal
        opened={bonusModalOpen}
        onClose={() => setBonusModalOpen(false)}
        title={
          bonusTarget === "health"
            ? "Edytuj bonus maksymalnego Zdrowia"
            : bonusTarget === "energy"
              ? "Edytuj bonus maksymalnej Energii"
              : "Edytuj bonus maksymalnej Kondycji"
        }
        centered
      >
        <NumberInput
          label="Bonus do maksimum"
          value={bonusDraft}
          step={1}
          onChange={(value) => setBonusDraft(Number(value) || 0)}
        />
        <Group justify="flex-end" className="mt-4">
          <Button variant="default" onClick={() => setBonusModalOpen(false)}>
            Anuluj
          </Button>
          <Button onClick={saveResourceBonus}>Zapisz</Button>
        </Group>
      </Modal>

      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          isOtherResourceConfigured ? "Edytuj inny zasób" : "Dodaj inny zasób"
        }
        centered
      >
        <Grid>
          <Grid.Col span={12}>
            <TextInput
              label="Nazwa zasobu"
              value={draftName}
              onChange={(e) => setDraftName(e.currentTarget.value)}
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <NumberInput
              label="Maksymalna wartość"
              min={0}
              value={draftMax}
              onChange={(value) => setDraftMax(Number(value) || 0)}
            />
          </Grid.Col>
        </Grid>
        <Group justify="space-between" className="mt-4">
          {isOtherResourceConfigured ? (
            <Button
              variant="subtle"
              color="red"
              onClick={() => {
                updateOtherResource({ name: "", current: 0, max: 0 });
                setModalOpen(false);
              }}
            >
              Usuń zasób
            </Button>
          ) : (
            <div />
          )}
          <Group gap="sm">
            <Button variant="default" onClick={() => setModalOpen(false)}>
              Anuluj
            </Button>
            <Button
              onClick={saveOtherResource}
              disabled={draftName.trim().length === 0 || draftMax <= 0}
            >
              Zapisz
            </Button>
          </Group>
        </Group>
      </Modal>
    </>
  );
});
