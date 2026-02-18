import { ExperiencePanel } from "@/components/ExperiencePanel";
import { UiTile } from "@/components/UiTile";
import { getRaceOriginsById } from "@/data/abilities/races/raceAbilityBook";
import { CLASS_NAME } from "@/data/classes";
import { getClassPathNameById } from "@/data/classPaths";
import { RACE_NAME } from "@/data/races";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Grid,
  NumberInput,
  Select,
  Stack,
  Text,
  TextInput,
  Textarea,
  Tooltip,
} from "@mantine/core";

export function InfoTab() {
  const name = useCharacterStore((state) => state.character.name);
  const raceId = useCharacterStore((state) => state.character.raceId);
  const originId = useCharacterStore((state) => state.character.originId);
  const classId = useCharacterStore((state) => state.character.classId);
  const pathId = useCharacterStore((state) => state.character.pathId);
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

  return (
    <Stack gap="lg">
      <UiTile title="Podstawowe informacje" collapsible={false}>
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
              <Text size="sm" fw={500} mb={4}>
                Rasa
              </Text>
              <Badge variant="light" size="lg">
                {race || "—"}
              </Badge>
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
              <Text size="sm" fw={500} mb={4}>
                Pochodzenie
              </Text>
              <Badge variant="light" size="lg">
                {origin || "—"}
              </Badge>
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
              <Text size="sm" fw={500} mb={4}>
                Klasa
              </Text>
              <Badge variant="light" size="lg">
                {characterClass || "—"}
              </Badge>
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
              <Text size="sm" fw={500} mb={4}>
                Ścieżka
              </Text>
              <Badge variant="light" size="lg">
                {path || "—"}
              </Badge>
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
      </UiTile>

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
