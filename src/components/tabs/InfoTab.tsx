import {
  getRaceAbilityBook,
  getRaceOrigins,
} from "@/data/abilities/races/raceAbilityBook";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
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
  Accordion,
  Autocomplete,
  Card,
  Grid,
  NumberInput,
  Select,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
  Tooltip,
} from "@mantine/core";
import { useMemo } from "react";
import classes from "./InfoTab.module.css";

export function InfoTab() {
  const name = useCharacterStore((state) => state.character.name);
  const race = useCharacterStore((state) => state.character.race);
  const origin = useCharacterStore((state) => state.character.origin);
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
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const updatePhysicalAttributes = useCharacterStore(
    (state) => state.updatePhysicalAttributes,
  );
  const raceIsKnown = isKnownWowRace(race);
  const classIsKnown = isKnownWowClass(characterClass);
  const pathIsKnown = isKnownWowSpecialization(path);
  const specializationSuggestions =
    getWowSpecializationsForClass(characterClass);
  const raceOriginSuggestions = useMemo(() => getRaceOrigins(race), [race]);
  const raceHasOrigins = raceOriginSuggestions.length > 0;
  const originIsKnown = raceOriginSuggestions.some(
    (knownOrigin) =>
      knownOrigin.toLocaleLowerCase("pl-PL") ===
      origin.trim().toLocaleLowerCase("pl-PL"),
  );
  const raceHasAbilityBook = Boolean(getRaceAbilityBook(race));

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
                onChange={(value) =>
                  updateBasicInfo({ race: value, origin: "" })
                }
                rightSection={
                  raceIsKnown || raceHasAbilityBook ? (
                    <Text c="green.7" fw={700}>
                      ✓
                    </Text>
                  ) : undefined
                }
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
              <Autocomplete
                label="Pochodzenie"
                placeholder={
                  raceHasOrigins
                    ? "Wpisz pochodzenie"
                    : "Brak wariantów pochodzenia dla tej rasy"
                }
                data={raceOriginSuggestions}
                value={origin}
                disabled={!raceHasOrigins}
                onChange={(value) => updateBasicInfo({ origin: value })}
                rightSection={
                  raceHasOrigins && originIsKnown ? (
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

      <Accordion
        classNames={classes}
        defaultValue={
          faithOrPatron || affiliation || profession || background
            ? "lore"
            : null
        }
      >
        <Accordion.Item value="lore">
          <Accordion.Control>
            <Title order={3}>Lore</Title>
          </Accordion.Control>
          <Accordion.Panel>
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
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>

      <Accordion
        classNames={classes}
        defaultValue={madness || phobias || manias ? "oblед" : null}
      >
        <Accordion.Item value="oblед">
          <Accordion.Control>
            <Title order={3}>Obłęd</Title>
          </Accordion.Control>
          <Accordion.Panel>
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
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>

      <Accordion
        classNames={classes}
        defaultValue={
          physicalAttributes.age ||
          physicalAttributes.height ||
          physicalAttributes.weight ||
          physicalAttributes.appearance
            ? "cechy"
            : null
        }
      >
        <Accordion.Item value="cechy">
          <Accordion.Control>
            <Title order={3}>Cechy fizyczne</Title>
          </Accordion.Control>
          <Accordion.Panel>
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
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>

      <Accordion classNames={classes} defaultValue={notes ? "notatki" : null}>
        <Accordion.Item value="notatki">
          <Accordion.Control>
            <Title order={3}>Notatki</Title>
          </Accordion.Control>
          <Accordion.Panel>
            <Textarea
              placeholder="Zapiski, historia postaci, cele, ważne wydarzenia..."
              rows={12}
              autosize
              minRows={12}
              value={notes}
              onChange={(e) =>
                updateBasicInfo({ notes: e.currentTarget.value })
              }
            />
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </Stack>
  );
}
