import {
  applyExperienceCoefficient,
  calculateExperienceCoefficient,
  calculateLevelUps,
  calculateXPForNextLevel,
} from "@/lib/calculations";
import {
  WOW_CLASSES,
  WOW_RACES,
  getWowSpecializationsForClass,
  isKnownWowClass,
  isKnownWowRace,
  isKnownWowSpecialization,
} from "@/lib/wowReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import {
  Autocomplete,
  Badge,
  Button,
  Card,
  Grid,
  Group,
  NumberInput,
  Progress,
  Select,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from "@mantine/core";

export function InfoTab() {
  const name = useCharacterStore((state) => state.character.name);
  const race = useCharacterStore((state) => state.character.race);
  const characterClass = useCharacterStore((state) => state.character.class);
  const path = useCharacterStore((state) => state.character.path);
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
  const experience = useCharacterStore((state) => state.character.experience);
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const updatePhysicalAttributes = useCharacterStore(
    (state) => state.updatePhysicalAttributes,
  );
  const updateExperience = useCharacterStore((state) => state.updateExperience);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const intTotal = getCharacteristicTotal("INT");
  const expCoefficient = calculateExperienceCoefficient(intTotal);
  const sessionEffectiveXP = applyExperienceCoefficient(
    experience.sessionRawXP,
    intTotal,
  );
  const sessionLevelUp = calculateLevelUps(
    experience.level,
    experience.currentXP,
    sessionEffectiveXP,
  );
  const levelsGained = sessionLevelUp.newLevel - experience.level;
  const nextLevelXP = calculateXPForNextLevel(experience.level);
  const raceIsKnown = isKnownWowRace(race);
  const classIsKnown = isKnownWowClass(characterClass);
  const pathIsKnown = isKnownWowSpecialization(path);
  const specializationSuggestions =
    getWowSpecializationsForClass(characterClass);

  const handleApplySessionXP = () => {
    if (sessionEffectiveXP <= 0) return;
    updateExperience({
      level: sessionLevelUp.newLevel,
      currentXP: sessionLevelUp.remainingXP,
      sessionRawXP: 0,
    });
  };

  return (
    <Stack gap="lg">
      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Podstawowe informacje
        </Title>
        <Stack gap="md">
          <Grid>
            <Grid.Col span={6}>
              <TextInput
                label="Imię postaci"
                placeholder="Wprowadź imię postaci"
                value={name}
                onChange={(e) =>
                  updateBasicInfo({ name: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={6} />
          </Grid>

          <Grid>
            <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
              <Autocomplete
                label="Rasa"
                placeholder="Wpisz rasę"
                data={WOW_RACES}
                value={race}
                onChange={(e) => updateBasicInfo({ race: e })}
                rightSection={
                  raceIsKnown ? (
                    <Text c="green.7" fw={700}>
                      ✓
                    </Text>
                  ) : undefined
                }
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
              <Autocomplete
                label="Klasa"
                placeholder="Wpisz klasę"
                data={WOW_CLASSES}
                value={characterClass}
                onChange={(value) => updateBasicInfo({ class: value })}
                rightSection={
                  classIsKnown ? (
                    <Text c="green.7" fw={700}>
                      ✓
                    </Text>
                  ) : undefined
                }
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
              <Autocomplete
                label="Ścieżka"
                placeholder="Wpisz ścieżkę"
                data={specializationSuggestions}
                value={path}
                onChange={(value) => updateBasicInfo({ path: value })}
                rightSection={
                  pathIsKnown ? (
                    <Text c="green.7" fw={700}>
                      ✓
                    </Text>
                  ) : undefined
                }
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
              <TextInput
                label="Płeć"
                placeholder="Płeć postaci"
                value={physicalAttributes.gender}
                onChange={(e) =>
                  updatePhysicalAttributes({ gender: e.currentTarget.value })
                }
              />
            </Grid.Col>
          </Grid>
        </Stack>
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Lore
        </Title>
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
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Obłęd
        </Title>
        <Stack gap="md">
          <TextInput
            label="Szaleństwo"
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
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Cechy fizyczne
        </Title>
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
                  updatePhysicalAttributes({ height: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <TextInput
                label="Waga"
                placeholder="80 kg"
                value={physicalAttributes.weight}
                onChange={(e) =>
                  updatePhysicalAttributes({ weight: e.currentTarget.value })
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
              updatePhysicalAttributes({ appearance: e.currentTarget.value })
            }
          />
        </Stack>
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Doświadczenie
        </Title>
        <Stack gap="md">
          <Grid align="flex-end">
            <Grid.Col span={4}>
              <NumberInput
                label="Poziom"
                min={1}
                max={25}
                value={experience.level}
                onChange={(value) =>
                  updateExperience({ level: Number(value) || 1 })
                }
              />
            </Grid.Col>
            <Grid.Col span={4}>
              <NumberInput
                label="Punkty doświadczenia"
                min={0}
                value={experience.currentXP}
                onChange={(value) =>
                  updateExperience({ currentXP: Number(value) || 0 })
                }
              />
            </Grid.Col>
          </Grid>

          <div>
            <Group justify="space-between" className="mb-1">
              <Text size="sm">Postęp do poziomu {experience.level + 1}</Text>
              <Text size="sm" c="dimmed">
                {experience.currentXP} / {nextLevelXP} PD
              </Text>
            </Group>
            <Progress
              value={Math.min(100, (experience.currentXP / nextLevelXP) * 100)}
              size="lg"
              radius="md"
              color="blue"
            />
          </div>
        </Stack>
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Doświadczenie z sesji
        </Title>
        <Stack gap="md">
          <Grid align="flex-end">
            <Grid.Col span={3}>
              <NumberInput
                label="Surowe PD z sesji"
                min={0}
                value={experience.sessionRawXP}
                onChange={(value) =>
                  updateExperience({ sessionRawXP: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <div>
                <Text size="sm" fw={500} className="mb-1">
                  Po mnożniku ({expCoefficient}%)
                </Text>
                <Badge
                  size="xl"
                  variant="light"
                  color="blue"
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "1rem",
                    padding: "0.5rem 0.75rem",
                  }}
                >
                  {sessionEffectiveXP} PD
                </Badge>
              </div>
            </Grid.Col>
            <Grid.Col span={3}>
              {levelsGained > 0 && (
                <div>
                  <Text size="sm" fw={500} className="mb-1">
                    Awans!
                  </Text>
                  <Badge
                    size="xl"
                    variant="filled"
                    color="green"
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: "1rem",
                    }}
                  >
                    +{levelsGained}{" "}
                    {levelsGained === 1
                      ? "poziom"
                      : levelsGained < 5
                        ? "poziomy"
                        : "poziomów"}
                  </Badge>
                </div>
              )}
            </Grid.Col>
            <Grid.Col span={3}>
              <Button
                fullWidth
                disabled={experience.sessionRawXP <= 0}
                onClick={handleApplySessionXP}
              >
                Dodaj doświadczenie
              </Button>
            </Grid.Col>
          </Grid>
          {experience.sessionRawXP > 0 && (
            <Text size="xs" c="dimmed">
              Po dodaniu: Poziom {sessionLevelUp.newLevel},{" "}
              {sessionLevelUp.remainingXP} PD
              {levelsGained > 0 &&
                ` (+${levelsGained * 2} PU, +${levelsGained} PU podst.)`}
            </Text>
          )}
        </Stack>
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Notatki
        </Title>
        <Textarea
          placeholder="Zapiski, historia postaci, cele, ważne wydarzenia..."
          rows={12}
          autosize
          minRows={12}
          value={notes}
          onChange={(e) => updateBasicInfo({ notes: e.currentTarget.value })}
        />
      </Card>
    </Stack>
  );
}
