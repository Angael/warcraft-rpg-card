import { ExperiencePanel } from "@/components/ExperiencePanel";
import { MadnessInput } from "@/components/info/MadnessInput";
import { ProfileDetailsTile } from "@/components/info/ProfileDetailsTile";
import { CharacterNotesPanel } from "@/components/notes/CharacterNotesPanel";
import { CLASS_NAME } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
import { getClassPathNameById } from "@/lib/classPathCatalog";
import { getRaceOriginsById } from "@/lib/raceAbilityBook";
import { useCharacterStore } from "@/store/characterStore";
import {
  Box,
  Button,
  Group,
  IconButton,
  PlainButton,
  Stack,
  Text,
  UiTile,
} from "@/ui";
import { Grid, Modal, TextInput, Textarea } from "@mantine/core";
import { Edit3, Sparkles, UserRound } from "lucide-react";
import { useState } from "react";
import classes from "./InfoTab.module.css";

export function InfoTab() {
  const name = useCharacterStore((state) => state.character.name);
  const raceId = useCharacterStore((state) => state.character.raceId);
  const originId = useCharacterStore((state) => state.character.originId);
  const classId = useCharacterStore((state) => state.character.classId);
  const pathId = useCharacterStore((state) => state.character.pathId);
  const characterImageUrl = useCharacterStore(
    (state) => state.character.characterImageUrl,
  );
  const madness = useCharacterStore((state) => state.character.madness);
  const phobias = useCharacterStore((state) => state.character.phobias);
  const manias = useCharacterStore((state) => state.character.manias);
  const physicalAttributes = useCharacterStore(
    (state) => state.character.physicalAttributes,
  );
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const updatePhysicalAttributes = useCharacterStore(
    (state) => state.updatePhysicalAttributes,
  );
  const [characterImageModalOpened, setCharacterImageModalOpened] =
    useState(false);
  const [identityModalOpened, setIdentityModalOpened] = useState(false);
  const [characterImageDraft, setCharacterImageDraft] = useState("");

  const [nameDraft, setNameDraft] = useState(name);
  const [genderDraft, setGenderDraft] = useState(physicalAttributes.gender);

  const race = RACE_NAME[raceId as keyof typeof RACE_NAME] ?? "";
  const origin =
    getRaceOriginsById(raceId).find((origin) => origin.id === originId)?.name ??
    "";
  const characterClass = CLASS_NAME[classId as keyof typeof CLASS_NAME] ?? "";
  const path = getClassPathNameById(pathId) ?? "";

  const hasMadnessContent = Boolean(madness > 0 || phobias || manias);
  const characterImageInitial = name.trim().charAt(0).toUpperCase() || "?";

  const openCharacterImageModal = () => {
    setCharacterImageDraft(characterImageUrl);
    setCharacterImageModalOpened(true);
  };

  const saveCharacterImageUrl = () => {
    updateBasicInfo({ characterImageUrl: characterImageDraft.trim() });
    setCharacterImageModalOpened(false);
  };

  const openIdentityModal = () => {
    setNameDraft(name);
    setGenderDraft(physicalAttributes.gender);
    setIdentityModalOpened(true);
  };

  const cancelIdentityEdit = () => {
    setIdentityModalOpened(false);
  };

  const saveIdentityEdit = () => {
    updateBasicInfo({
      name: nameDraft.trim() || "Nowy Bohater",
    });
    updatePhysicalAttributes({
      gender: genderDraft.trim(),
    });
    setIdentityModalOpened(false);
  };

  return (
    <Stack gap="lg">
      <Modal
        opened={characterImageModalOpened}
        onClose={() => setCharacterImageModalOpened(false)}
        title="Obraz postaci"
        centered
      >
        <Stack>
          <TextInput
            label="Link do obrazu postaci"
            placeholder="https://..."
            value={characterImageDraft}
            onChange={(e) => setCharacterImageDraft(e.currentTarget.value)}
          />
          <Group justify="flex-end">
            <Button
              variant="default"
              onClick={() => setCharacterImageDraft("")}
            >
              Wyczyść
            </Button>
            <Button onClick={saveCharacterImageUrl}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>

      <Modal
        opened={identityModalOpened}
        onClose={cancelIdentityEdit}
        title="Edytuj podstawowe informacje"
        centered
      >
        <Stack gap="sm">
          <TextInput
            label="Imię postaci"
            placeholder="Wprowadź imię postaci"
            value={nameDraft}
            onChange={(e) => setNameDraft(e.currentTarget.value)}
          />
          <TextInput
            label="Płeć"
            placeholder="Płeć postaci"
            value={genderDraft}
            onChange={(e) => setGenderDraft(e.currentTarget.value)}
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={cancelIdentityEdit}>
              Anuluj
            </Button>
            <Button onClick={saveIdentityEdit}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>

      <Grid gutter="md" align="start">
        <Grid.Col span={{ base: 12, sm: 4, md: 3, lg: 2 }}>
          <PlainButton
            type="button"
            onClick={openCharacterImageModal}
            className={classes.characterImageButton}
          >
            {characterImageUrl ? (
              <img
                src={characterImageUrl}
                alt={name || "Obraz postaci"}
                className={classes.characterImage}
              />
            ) : (
              <div className={classes.characterPlaceholder}>
                <span className={classes.placeholderRune} aria-hidden="true">
                  ⚔
                </span>
                <span className={classes.placeholderInitial}>
                  {characterImageInitial}
                </span>
              </div>
            )}
          </PlainButton>
        </Grid.Col>

        <Grid.Col span={{ base: 12, sm: 8, md: 9, lg: 10 }}>
          <UiTile
            title="Podstawowe informacje"
            titleIcon={<UserRound size={18} />}
            collapsible={false}
            rightSection={
              <IconButton
                variant="subtle"
                tone="neutral"
                tooltip="Edytuj podstawowe informacje"
                onClick={openIdentityModal}
              >
                <Edit3 size={16} />
              </IconButton>
            }
            style={{ width: "100%" }}
          >
            <Stack gap="md">
              <Grid gutter="xs">
                <Grid.Col span={{ base: 12, md: 8 }}>
                  <Text color="muted" size="xs" uppercase weight="semibold">
                    Imię postaci
                  </Text>
                  <Text size="xl" weight="bold" style={{ lineHeight: 1.15 }}>
                    {name || "—"}
                  </Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 4 }}>
                  <Text color="muted" size="xs" uppercase weight="semibold">
                    Płeć
                  </Text>
                  <Text size="lg" weight="semibold">
                    {physicalAttributes.gender || "—"}
                  </Text>
                </Grid.Col>
              </Grid>

              <Grid>
                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                  <Text
                    color="muted"
                    size="xs"
                    weight="semibold"
                    uppercase
                    style={{ marginBottom: 6 }}
                  >
                    Rasa
                  </Text>
                  <Box className={classes.infoValueBox}>
                    <Text weight="semibold" size="sm">
                      {race || "—"}
                    </Text>
                  </Box>
                </Grid.Col>
                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                  <Text
                    color="muted"
                    size="xs"
                    weight="semibold"
                    uppercase
                    style={{ marginBottom: 6 }}
                  >
                    Pochodzenie
                  </Text>
                  <Box className={classes.infoValueBox}>
                    <Text weight="semibold" size="sm">
                      {origin || "—"}
                    </Text>
                  </Box>
                </Grid.Col>
                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                  <Text
                    color="muted"
                    size="xs"
                    weight="semibold"
                    uppercase
                    style={{ marginBottom: 6 }}
                  >
                    Klasa
                  </Text>
                  <Box className={classes.infoValueBox}>
                    <Text weight="semibold" size="sm">
                      {characterClass || "—"}
                    </Text>
                  </Box>
                </Grid.Col>
                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                  <Text
                    color="muted"
                    size="xs"
                    weight="semibold"
                    uppercase
                    style={{ marginBottom: 6 }}
                  >
                    Ścieżka
                  </Text>
                  <Box className={classes.infoValueBox}>
                    <Text weight="semibold" size="sm">
                      {path || "—"}
                    </Text>
                  </Box>
                </Grid.Col>
              </Grid>
            </Stack>
          </UiTile>
        </Grid.Col>
      </Grid>

      <ProfileDetailsTile />

      <ExperiencePanel />

      <UiTile
        title="Szaleństwo i Obłęd"
        titleIcon={<Sparkles size={18} />}
        defaultExpanded={hasMadnessContent}
      >
        <Stack gap="md">
          <MadnessInput
            value={madness}
            onChange={(next) => updateBasicInfo({ madness: next })}
          />
          <Grid>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Textarea
                label="Fobie"
                placeholder="Opisz fobie postaci..."
                minRows={5}
                autosize
                value={phobias}
                onChange={(e) =>
                  updateBasicInfo({ phobias: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Textarea
                label="Manie"
                placeholder="Opisz manie postaci..."
                minRows={5}
                autosize
                value={manias}
                onChange={(e) =>
                  updateBasicInfo({ manias: e.currentTarget.value })
                }
              />
            </Grid.Col>
          </Grid>
        </Stack>
      </UiTile>

      <CharacterNotesPanel />
    </Stack>
  );
}
