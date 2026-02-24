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
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import { Edit3, ScrollText, UserRound } from "lucide-react";
import { memo, useState } from "react";
import classes from "./ProfileDetailsTile.module.css";

export const ProfileDetailsTile = memo(function ProfileDetailsTile() {
  const faithOrPatron = useCharacterStore(
    (state) => state.character.faithOrPatron,
  );
  const affiliation = useCharacterStore((state) => state.character.affiliation);
  const profession = useCharacterStore((state) => state.character.profession);
  const background = useCharacterStore((state) => state.character.background);
  const physicalAttributes = useCharacterStore(
    (state) => state.character.physicalAttributes,
  );
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const updatePhysicalAttributes = useCharacterStore(
    (state) => state.updatePhysicalAttributes,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [faithOrPatronDraft, setFaithOrPatronDraft] = useState(faithOrPatron);
  const [affiliationDraft, setAffiliationDraft] = useState(affiliation);
  const [professionDraft, setProfessionDraft] = useState(profession);
  const [backgroundDraft, setBackgroundDraft] = useState(background);
  const [ageDraft, setAgeDraft] = useState<number | string>(
    physicalAttributes.age,
  );
  const [heightDraft, setHeightDraft] = useState(physicalAttributes.height);
  const [weightDraft, setWeightDraft] = useState(physicalAttributes.weight);
  const [sizeDraft, setSizeDraft] = useState(physicalAttributes.size);
  const [appearanceDraft, setAppearanceDraft] = useState(
    physicalAttributes.appearance,
  );

  const hasContent = Boolean(
    faithOrPatron ||
      affiliation ||
      profession ||
      background ||
      physicalAttributes.age ||
      physicalAttributes.height ||
      physicalAttributes.weight ||
      physicalAttributes.appearance,
  );

  const openEditModal = () => {
    setFaithOrPatronDraft(faithOrPatron);
    setAffiliationDraft(affiliation);
    setProfessionDraft(profession);
    setBackgroundDraft(background);
    setAgeDraft(physicalAttributes.age);
    setHeightDraft(physicalAttributes.height);
    setWeightDraft(physicalAttributes.weight);
    setSizeDraft(physicalAttributes.size);
    setAppearanceDraft(physicalAttributes.appearance);
    setIsModalOpen(true);
  };

  const saveDetails = () => {
    updateBasicInfo({
      faithOrPatron: faithOrPatronDraft,
      affiliation: affiliationDraft,
      profession: professionDraft,
      background: backgroundDraft,
    });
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
        title="Edytuj lore i cechy fizyczne"
        centered
        size="xl"
      >
        <Stack gap="lg">
          <Stack gap="sm">
            <Group gap="xs">
              <ScrollText size={16} />
              <Text fw={700}>Lore</Text>
            </Group>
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
          </Stack>

          <Stack gap="sm">
            <Group gap="xs">
              <UserRound size={16} />
              <Text fw={700}>Cechy fizyczne</Text>
            </Group>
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
          </Stack>

          <Group justify="flex-end">
            <Button variant="default" onClick={() => setIsModalOpen(false)}>
              Anuluj
            </Button>
            <Button onClick={saveDetails}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>

      <UiTile
        title="Lore i Cechy Fizyczne"
        titleIcon={<ScrollText size={18} />}
        defaultExpanded={hasContent}
        rightSection={
          <ActionIcon
            variant="subtle"
            color="gray"
            aria-label="Edytuj lore i cechy fizyczne"
            onClick={openEditModal}
          >
            <Edit3 size={16} />
          </ActionIcon>
        }
      >
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
          <Stack gap={6} className={classes.sectionCard}>
            <Text size="xs" c="dimmed" className={classes.sectionTitle}>
              Lore
            </Text>
            <Text size="sm" className={classes.contentText}>
              <Text span c="dimmed" fw={700}>
                Wiara / Patron:{" "}
              </Text>
              {faithOrPatron || "—"}
            </Text>
            <Text size="sm" className={classes.contentText}>
              <Text span c="dimmed" fw={700}>
                Przynależność:{" "}
              </Text>
              {affiliation || "—"}
            </Text>
            <Text size="sm" className={classes.contentText}>
              <Text span c="dimmed" fw={700}>
                Zawód:{" "}
              </Text>
              {profession || "—"}
            </Text>
            <Text size="sm" className={classes.contentText}>
              <Text span c="dimmed" fw={700}>
                Tło:{" "}
              </Text>
              {background || "—"}
            </Text>
          </Stack>

          <Stack gap={6} className={classes.sectionCard}>
            <Text size="xs" c="dimmed" className={classes.sectionTitle}>
              Cechy fizyczne
            </Text>
            <Text size="sm" className={classes.contentText}>
              <Text span c="dimmed" fw={700}>
                Wiek:{" "}
              </Text>
              {physicalAttributes.age || "—"}
            </Text>
            <Text size="sm" className={classes.contentText}>
              <Text span c="dimmed" fw={700}>
                Wzrost:{" "}
              </Text>
              {physicalAttributes.height || "—"}
            </Text>
            <Text size="sm" className={classes.contentText}>
              <Text span c="dimmed" fw={700}>
                Waga:{" "}
              </Text>
              {physicalAttributes.weight || "—"}
            </Text>
            <Text size="sm" className={classes.contentText}>
              <Text span c="dimmed" fw={700}>
                Rozmiar:{" "}
              </Text>
              {physicalAttributes.size || "—"}
            </Text>
            <Text size="sm" className={classes.contentText}>
              <Text span c="dimmed" fw={700}>
                Wygląd:{" "}
              </Text>
              {physicalAttributes.appearance || "—"}
            </Text>
          </Stack>
        </SimpleGrid>
      </UiTile>
    </>
  );
});
