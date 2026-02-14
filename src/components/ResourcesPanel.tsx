import { ResourceCard } from "@/components/ResourceCard";
import { useCharacterStore } from "@/store/characterStore";
import type { Resource } from "@/types/schemas";
import {
  ActionIcon,
  Button,
  Grid,
  Group,
  Modal,
  NumberInput,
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

  const openEditModal = () => {
    setDraftName(other.name);
    setDraftMax(other.max);
    setModalOpen(true);
  };

  const saveOtherResource = () => {
    updateOtherResource({
      name: draftName.trim(),
      max: Math.max(0, draftMax),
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

  const resetResourcesToMax = () => {
    updateResource("health", { current: health.max });
    const useGniew = energyName.toLocaleLowerCase("pl-PL") === "gniew";
    updateResource("energy", { current: useGniew ? 0 : energy.max });
    updateResource("stamina", { current: stamina.max });
    updateOtherResource({ current: other.max });
  };

  return (
    <>
      <Group justify="flex-end" className="mb-2">
        <Button size="xs" variant="light" onClick={resetResourcesToMax}>
          Reset
        </Button>
      </Group>
      <Grid gutter="md">
        <Grid.Col span={{ base: 6, sm: 6, lg: 3 }}>
          <ResourceCard
            title="Zdrowie"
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
            resource={stamina}
            color="yellow"
            onUpdate={(updates: Partial<Resource>) =>
              updateResource("stamina", updates)
            }
          />
        </Grid.Col>
        <Grid.Col span={{ base: 6, sm: 6, lg: 3 }}>
          <ResourceCard
            title={other.name.trim() || "Inny zasób"}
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
              updateOtherResource({ current: updates.current ?? other.current })
            }
          />
        </Grid.Col>
        <Grid.Col span={{ base: 6, sm: 6, lg: 3 }}>
          <ResourceCard
            title="Punkty Przygotowania"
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
        title="Edytuj inny zasób"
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
        <Group justify="flex-end" className="mt-4">
          <Button variant="default" onClick={() => setModalOpen(false)}>
            Anuluj
          </Button>
          <Button onClick={saveOtherResource}>Zapisz</Button>
        </Group>
      </Modal>
    </>
  );
});
