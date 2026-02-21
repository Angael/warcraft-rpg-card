import { ExperiencePanel } from "@/components/ExperiencePanel";
import { UiTile } from "@/components/UiTile";
import { getRaceOriginsById } from "@/data/abilities/races/raceAbilityBook";
import { getClassPathNameById } from "@/data/classPaths";
import { CLASS_NAME } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import {
  ActionIcon,
  Avatar,
  Box,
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
  Tooltip,
  UnstyledButton,
} from "@mantine/core";
import { Edit3 } from "lucide-react";
import { useState } from "react";

export function InfoTab() {
  const name = useCharacterStore((state) => state.character.name);
  const raceId = useCharacterStore((state) => state.character.raceId);
  const originId = useCharacterStore((state) => state.character.originId);
  const classId = useCharacterStore((state) => state.character.classId);
  const pathId = useCharacterStore((state) => state.character.pathId);
  const characterImageUrl = useCharacterStore(
    (state) => state.character.characterImageUrl,
  );
  const background = useCharacterStore((state) => state.character.background);
  const faithOrPatron = useCharacterStore(
    (state) => state.character.faithOrPatron,
  );
  const affiliation = useCharacterStore((state) => state.character.affiliation);
  const profession = useCharacterStore((state) => state.character.profession);
  const madness = useCharacterStore((state) => state.character.madness);
  const phobias = useCharacterStore((state) => state.character.phobias);
  const manias = useCharacterStore((state) => state.character.manias);
  const notes = useCharacterStore((state) => state.character.notes);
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
  const [isCharacterImageHovered, setIsCharacterImageHovered] = useState(false);
  const [nameDraft, setNameDraft] = useState(name);
  const [genderDraft, setGenderDraft] = useState(physicalAttributes.gender);
  const race = RACE_NAME[raceId as keyof typeof RACE_NAME] ?? "";
  const origin =
    getRaceOriginsById(raceId).find((origin) => origin.id === originId)?.name ??
    "";
  const characterClass = CLASS_NAME[classId as keyof typeof CLASS_NAME] ?? "";
  const path = getClassPathNameById(pathId) ?? "";

  const hasLoreContent = Boolean(
    faithOrPatron || affiliation || profession || background,
  );
  const hasMadnessContent = Boolean(madness || phobias || manias);
  const hasPhysicalContent = Boolean(
    physicalAttributes.age ||
      physicalAttributes.height ||
      physicalAttributes.weight ||
      physicalAttributes.appearance,
  );
  const hasNotes = Boolean(notes);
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
    setNameDraft(name);
    setGenderDraft(physicalAttributes.gender);
    setIdentityModalOpened(false);
  };

  const saveIdentityEdit = () => {
    updateBasicInfo({ name: nameDraft.trim() || "Nowy Bohater" });
    updatePhysicalAttributes({ gender: genderDraft.trim() });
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

      <Grid gutter="md" align="stretch">
        <Grid.Col
          span={{ base: 12, sm: 4, md: 3, lg: 2 }}
          style={{ display: "flex" }}
        >
          <UnstyledButton
            type="button"
            onClick={openCharacterImageModal}
            onMouseEnter={() => setIsCharacterImageHovered(true)}
            onMouseLeave={() => setIsCharacterImageHovered(false)}
            style={{
              width: "100%",
              height: "100%",
              minHeight: 220,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              borderRadius: 4,
            }}
          >
            {characterImageUrl ? (
              <img
                src={characterImageUrl}
                alt={name || "Obraz postaci"}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: 4,
                  transform: isCharacterImageHovered
                    ? "scale(1.04)"
                    : "scale(1)",
                  transition: "transform 220ms cubic-bezier(0.2, 0.65, 0.3, 1)",
                }}
              />
            ) : (
              <Avatar
                alt={name || "Obraz postaci"}
                size={120}
                radius="xl"
                color="gray.6"
                style={{
                  transform: isCharacterImageHovered
                    ? "scale(1.06)"
                    : "scale(1)",
                  transition: "transform 220ms cubic-bezier(0.2, 0.65, 0.3, 1)",
                }}
              >
                {characterImageInitial}
              </Avatar>
            )}
          </UnstyledButton>
        </Grid.Col>

        <Grid.Col
          span={{ base: 12, sm: 8, md: 9, lg: 10 }}
          style={{ display: "flex" }}
        >
          <UiTile
            title="Podstawowe informacje"
            collapsible={false}
            rightSection={
              <ActionIcon
                variant="subtle"
                color="gray"
                aria-label="Edytuj podstawowe informacje"
                onClick={openIdentityModal}
              >
                <Edit3 size={16} />
              </ActionIcon>
            }
            style={{ width: "100%", height: "100%" }}
          >
            <Stack gap="md">
              <Grid gutter="xs">
                <Grid.Col span={{ base: 12, md: 8 }}>
                  <Text c="dimmed" size="xs" tt="uppercase" fw={600}>
                    Imię postaci
                  </Text>
                  <Text size="xl" fw={700} lh={1.15}>
                    {name || "—"}
                  </Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 4 }}>
                  <Text c="dimmed" size="xs" tt="uppercase" fw={600}>
                    Płeć
                  </Text>
                  <Text size="lg" fw={600}>
                    {physicalAttributes.gender || "—"}
                  </Text>
                </Grid.Col>
              </Grid>

              <Grid>
                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                  <Text c="dimmed" size="xs" fw={600} tt="uppercase" mb={6}>
                    Rasa
                  </Text>
                  <Box
                    style={{
                      borderRadius: 8,
                      padding: "10px 12px",
                      background:
                        "linear-gradient(135deg, var(--mantine-color-gray-1), var(--mantine-color-gray-0))",
                    }}
                  >
                    <Text fw={600} fz="sm">
                      {race || "—"}
                    </Text>
                  </Box>
                </Grid.Col>
                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                  <Text c="dimmed" size="xs" fw={600} tt="uppercase" mb={6}>
                    Pochodzenie
                  </Text>
                  <Box
                    style={{
                      borderRadius: 8,
                      padding: "10px 12px",
                      background:
                        "linear-gradient(135deg, var(--mantine-color-gray-1), var(--mantine-color-gray-0))",
                    }}
                  >
                    <Text fw={600} fz="sm">
                      {origin || "—"}
                    </Text>
                  </Box>
                </Grid.Col>
                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                  <Text c="dimmed" size="xs" fw={600} tt="uppercase" mb={6}>
                    Klasa
                  </Text>
                  <Box
                    style={{
                      borderRadius: 8,
                      padding: "10px 12px",
                      background:
                        "linear-gradient(135deg, var(--mantine-color-gray-1), var(--mantine-color-gray-0))",
                    }}
                  >
                    <Text fw={600} fz="sm">
                      {characterClass || "—"}
                    </Text>
                  </Box>
                </Grid.Col>
                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                  <Text c="dimmed" size="xs" fw={600} tt="uppercase" mb={6}>
                    Ścieżka
                  </Text>
                  <Box
                    style={{
                      borderRadius: 8,
                      padding: "10px 12px",
                      background:
                        "linear-gradient(135deg, var(--mantine-color-gray-1), var(--mantine-color-gray-0))",
                    }}
                  >
                    <Text fw={600} fz="sm">
                      {path || "—"}
                    </Text>
                  </Box>
                </Grid.Col>
              </Grid>
            </Stack>
          </UiTile>
        </Grid.Col>
      </Grid>

      <ExperiencePanel />

      <UiTile title="Lore" defaultExpanded={hasLoreContent}>
        <Grid gutter="md">
          <Grid.Col span={{ base: 12, md: 4 }}>
            <TextInput
              label="Wiara / Patron"
              placeholder="Wpisz wiarę lub patrona"
              value={faithOrPatron}
              onChange={(e) =>
                updateBasicInfo({ faithOrPatron: e.currentTarget.value })
              }
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 4 }}>
            <TextInput
              label="Przynależność"
              placeholder="Wpisz przynależność"
              value={affiliation}
              onChange={(e) =>
                updateBasicInfo({ affiliation: e.currentTarget.value })
              }
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 4 }}>
            <TextInput
              label="Zawód"
              placeholder="Wpisz zawód"
              value={profession}
              onChange={(e) =>
                updateBasicInfo({ profession: e.currentTarget.value })
              }
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <Textarea
              label="Tło postaci"
              placeholder="Historia postaci, pochodzenie, ważne wydarzenia..."
              autosize
              minRows={4}
              value={background}
              onChange={(e) =>
                updateBasicInfo({ background: e.currentTarget.value })
              }
            />
          </Grid.Col>
        </Grid>
      </UiTile>

      <UiTile title="Obłęd" defaultExpanded={hasMadnessContent}>
        <Stack gap="md">
          <TextInput
            label={
              <Tooltip
                label={GAME_TOOLTIPS.szalenstwo}
                multiline
                maw={460}
                withArrow
              >
                <Text span style={{ cursor: "help" }}>
                  Szaleństwo
                </Text>
              </Tooltip>
            }
            placeholder="Krótki opis szaleństwa"
            value={madness}
            onChange={(e) =>
              updateBasicInfo({ madness: e.currentTarget.value })
            }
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

      <UiTile title="Cechy fizyczne" defaultExpanded={hasPhysicalContent}>
        <Stack gap="md">
          <Grid>
            <Grid.Col span={3}>
              <NumberInput
                label="Wiek"
                placeholder="25"
                min={1}
                value={physicalAttributes.age}
                onChange={(value) =>
                  updatePhysicalAttributes({ age: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <TextInput
                label="Wzrost"
                placeholder="180 cm"
                value={physicalAttributes.height}
                onChange={(e) =>
                  updatePhysicalAttributes({
                    height: e.currentTarget.value,
                  })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <TextInput
                label="Waga"
                placeholder="80 kg"
                value={physicalAttributes.weight}
                onChange={(e) =>
                  updatePhysicalAttributes({
                    weight: e.currentTarget.value,
                  })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <Select
                label="Rozmiar"
                placeholder="Średni"
                data={["Mały", "Średni", "Duży"]}
                value={physicalAttributes.size}
                onChange={(value) =>
                  updatePhysicalAttributes({ size: value || "Średni" })
                }
              />
            </Grid.Col>
          </Grid>

          <Textarea
            label="Wygląd"
            placeholder="Opisz wygląd postaci..."
            rows={3}
            value={physicalAttributes.appearance}
            onChange={(e) =>
              updatePhysicalAttributes({
                appearance: e.currentTarget.value,
              })
            }
          />
        </Stack>
      </UiTile>

      <UiTile title="Notatki" defaultExpanded={hasNotes}>
        <Textarea
          placeholder="Zapiski, historia postaci, cele, ważne wydarzenia..."
          rows={12}
          autosize
          minRows={12}
          value={notes}
          onChange={(e) => updateBasicInfo({ notes: e.currentTarget.value })}
        />
      </UiTile>
    </Stack>
  );
}
