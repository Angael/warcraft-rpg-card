import { ResourceCard } from "@/components/ResourceCard";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import type { Resource } from "@/types/schemas";
import {
  ActionIcon,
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

export const ResourcesPanel = memo(function ResourcesPanel() {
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
  const updateEnergyResourceName = useCharacterStore(
    (state) => state.updateEnergyResourceName,
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [energyModalOpen, setEnergyModalOpen] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [draftEnergyName, setDraftEnergyName] = useState("");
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

  const openEnergyModal = () => {
    setDraftEnergyName(energyName);
    setEnergyModalOpen(true);
  };

  const saveEnergyResourceName = () => {
    updateEnergyResourceName(draftEnergyName);
    setEnergyModalOpen(false);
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
              <ActionIcon
                size="sm"
                variant="subtle"
                aria-label="Edytuj nazwę zasobu energii"
                onClick={openEnergyModal}
              >
                <Pencil size={14} />
              </ActionIcon>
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
        opened={energyModalOpen}
        onClose={() => setEnergyModalOpen(false)}
        title="Edytuj nazwę zasobu energii"
        centered
      >
        <TextInput
          label="Nazwa zasobu"
          value={draftEnergyName}
          onChange={(e) => setDraftEnergyName(e.currentTarget.value)}
          placeholder="Energia lub Gniew"
        />
        <Group justify="flex-end" className="mt-4">
          <Button variant="default" onClick={() => setEnergyModalOpen(false)}>
            Anuluj
          </Button>
          <Button onClick={saveEnergyResourceName}>Zapisz</Button>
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
