import { UiTile } from "@/components/UiTile";
import { useCharacterStore } from "@/store/characterStore";
import {
  ActionIcon,
  Button,
  Grid,
  Group,
  Modal,
  NumberInput,
  Select,
  Stack,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import { Edit3, UserRound } from "lucide-react";
import { memo, useState } from "react";

export const PhysicalInfoTile = memo(function PhysicalInfoTile() {
  const physicalAttributes = useCharacterStore(
    (state) => state.character.physicalAttributes,
  );
  const updatePhysicalAttributes = useCharacterStore(
    (state) => state.updatePhysicalAttributes,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ageDraft, setAgeDraft] = useState<number | string>(
    physicalAttributes.age,
  );
  const [heightDraft, setHeightDraft] = useState(physicalAttributes.height);
  const [weightDraft, setWeightDraft] = useState(physicalAttributes.weight);
  const [sizeDraft, setSizeDraft] = useState(physicalAttributes.size);
  const [appearanceDraft, setAppearanceDraft] = useState(
    physicalAttributes.appearance,
  );

  const hasPhysicalContent = Boolean(
    physicalAttributes.age ||
      physicalAttributes.height ||
      physicalAttributes.weight ||
      physicalAttributes.appearance,
  );

  const openEditModal = () => {
    setAgeDraft(physicalAttributes.age);
    setHeightDraft(physicalAttributes.height);
    setWeightDraft(physicalAttributes.weight);
    setSizeDraft(physicalAttributes.size);
    setAppearanceDraft(physicalAttributes.appearance);
    setIsModalOpen(true);
  };

  const savePhysical = () => {
    updatePhysicalAttributes({
      age: Number(ageDraft) || 0,
      height: heightDraft,
      weight: weightDraft,
      size: sizeDraft || "Średni",
      appearance: appearanceDraft,
    });
    setIsModalOpen(false);
  };

  return (
    <>
      <Modal
        opened={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Edytuj cechy fizyczne"
        centered
        size="lg"
      >
        <Stack gap="md">
          <Grid gutter="sm">
            <Grid.Col span={{ base: 6, md: 3 }}>
              <NumberInput
                label="Wiek"
                min={1}
                value={ageDraft}
                onChange={setAgeDraft}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 6, md: 3 }}>
              <TextInput
                label="Wzrost"
                value={heightDraft}
                onChange={(e) => setHeightDraft(e.currentTarget.value)}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 6, md: 3 }}>
              <TextInput
                label="Waga"
                value={weightDraft}
                onChange={(e) => setWeightDraft(e.currentTarget.value)}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 6, md: 3 }}>
              <Select
                label="Rozmiar"
                data={["Mały", "Średni", "Duży"]}
                value={sizeDraft}
                onChange={(value) => setSizeDraft(value || "Średni")}
              />
            </Grid.Col>
          </Grid>
          <Textarea
            label="Wygląd"
            minRows={4}
            autosize
            value={appearanceDraft}
            onChange={(e) => setAppearanceDraft(e.currentTarget.value)}
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={() => setIsModalOpen(false)}>
              Anuluj
            </Button>
            <Button onClick={savePhysical}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>

      <UiTile
        title="Cechy fizyczne"
        titleIcon={<UserRound size={18} />}
        defaultExpanded={hasPhysicalContent}
        rightSection={
          <ActionIcon
            variant="subtle"
            color="gray"
            aria-label="Edytuj cechy fizyczne"
            onClick={openEditModal}
          >
            <Edit3 size={16} />
          </ActionIcon>
        }
      >
        <Stack gap={6}>
          <Text size="sm">
            <Text span c="dimmed" fw={700}>
              Wiek:{" "}
            </Text>
            {physicalAttributes.age || "—"}
          </Text>
          <Text size="sm">
            <Text span c="dimmed" fw={700}>
              Wzrost:{" "}
            </Text>
            {physicalAttributes.height || "—"}
          </Text>
          <Text size="sm">
            <Text span c="dimmed" fw={700}>
              Waga:{" "}
            </Text>
            {physicalAttributes.weight || "—"}
          </Text>
          <Text size="sm">
            <Text span c="dimmed" fw={700}>
              Rozmiar:{" "}
            </Text>
            {physicalAttributes.size || "—"}
          </Text>
          <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
            <Text span c="dimmed" fw={700}>
              Wygląd:{" "}
            </Text>
            {physicalAttributes.appearance || "—"}
          </Text>
        </Stack>
      </UiTile>
    </>
  );
});
