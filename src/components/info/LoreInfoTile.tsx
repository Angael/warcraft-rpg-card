import { UiTile } from "@/components/UiTile";
import { useCharacterStore } from "@/store/characterStore";
import {
  ActionIcon,
  Button,
  Grid,
  Group,
  Modal,
  Stack,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import { Edit3, ScrollText } from "lucide-react";
import { memo, useState } from "react";

export const LoreInfoTile = memo(function LoreInfoTile() {
  const faithOrPatron = useCharacterStore(
    (state) => state.character.faithOrPatron,
  );
  const affiliation = useCharacterStore((state) => state.character.affiliation);
  const profession = useCharacterStore((state) => state.character.profession);
  const background = useCharacterStore((state) => state.character.background);
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [faithOrPatronDraft, setFaithOrPatronDraft] = useState(faithOrPatron);
  const [affiliationDraft, setAffiliationDraft] = useState(affiliation);
  const [professionDraft, setProfessionDraft] = useState(profession);
  const [backgroundDraft, setBackgroundDraft] = useState(background);

  const hasLoreContent = Boolean(
    faithOrPatron || affiliation || profession || background,
  );

  const openEditModal = () => {
    setFaithOrPatronDraft(faithOrPatron);
    setAffiliationDraft(affiliation);
    setProfessionDraft(profession);
    setBackgroundDraft(background);
    setIsModalOpen(true);
  };

  const saveLore = () => {
    updateBasicInfo({
      faithOrPatron: faithOrPatronDraft,
      affiliation: affiliationDraft,
      profession: professionDraft,
      background: backgroundDraft,
    });
    setIsModalOpen(false);
  };

  return (
    <>
      <Modal
        opened={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Edytuj lore postaci"
        centered
        size="lg"
      >
        <Stack gap="md">
          <Grid gutter="sm">
            <Grid.Col span={{ base: 12, md: 4 }}>
              <TextInput
                label="Wiara / Patron"
                value={faithOrPatronDraft}
                onChange={(e) => setFaithOrPatronDraft(e.currentTarget.value)}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 4 }}>
              <TextInput
                label="Przynależność"
                value={affiliationDraft}
                onChange={(e) => setAffiliationDraft(e.currentTarget.value)}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 4 }}>
              <TextInput
                label="Zawód"
                value={professionDraft}
                onChange={(e) => setProfessionDraft(e.currentTarget.value)}
              />
            </Grid.Col>
          </Grid>
          <Textarea
            label="Tło postaci"
            minRows={4}
            autosize
            value={backgroundDraft}
            onChange={(e) => setBackgroundDraft(e.currentTarget.value)}
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={() => setIsModalOpen(false)}>
              Anuluj
            </Button>
            <Button onClick={saveLore}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>

      <UiTile
        title="Lore"
        titleIcon={<ScrollText size={18} />}
        defaultExpanded={hasLoreContent}
        rightSection={
          <ActionIcon
            variant="subtle"
            color="gray"
            aria-label="Edytuj lore"
            onClick={openEditModal}
          >
            <Edit3 size={16} />
          </ActionIcon>
        }
      >
        <Stack gap={6}>
          <Text size="sm">
            <Text span c="dimmed" fw={700}>
              Wiara / Patron:{" "}
            </Text>
            {faithOrPatron || "—"}
          </Text>
          <Text size="sm">
            <Text span c="dimmed" fw={700}>
              Przynależność:{" "}
            </Text>
            {affiliation || "—"}
          </Text>
          <Text size="sm">
            <Text span c="dimmed" fw={700}>
              Zawód:{" "}
            </Text>
            {profession || "—"}
          </Text>
          <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
            <Text span c="dimmed" fw={700}>
              Tło:{" "}
            </Text>
            {background || "—"}
          </Text>
        </Stack>
      </UiTile>
    </>
  );
});
