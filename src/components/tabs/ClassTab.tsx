import { TalentsTable } from "@/components/TalentsTable";
import { UiTile } from "@/components/UiTile";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Card, Grid, Group, Stack, Text } from "@mantine/core";

export function ClassTab() {
  const classChoices = useCharacterStore(
    (state) => state.character.classCreationChoices,
  );
  const pathDecisionHistory = useCharacterStore(
    (state) => state.character.pathDecisionHistory,
  );
  const characterClass = useCharacterStore((state) => state.character.class);
  const characterPath = useCharacterStore((state) => state.character.path);
  const classPathTitle = [characterClass.trim(), characterPath.trim()]
    .filter(Boolean)
    .join(" - ");

  return (
    <Stack gap="lg">
      <UiTile title={classPathTitle || "Klasa - Ścieżka"} collapsible={false}>
        <Grid gutter="md">
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card withBorder p="md">
              <Stack gap="xs">
                <Text fw={700}>Wybory z tworzenia postaci</Text>
                <Group gap={8}>
                  <Badge variant="light">Klasa: {characterClass || "—"}</Badge>
                  <Badge variant="light">Ścieżka: {characterPath || "—"}</Badge>
                </Group>
                <Text size="sm">
                  Wybrana cecha klasowa: {classChoices.chosenStat || "—"}
                </Text>
                <Text size="sm">
                  Wybrana zdolność klasowa: {classChoices.chosenAbility || "—"}
                </Text>
                <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                  Wybrany pakiet umiejętności zaawansowanych:{" "}
                  {classChoices.advancedSkillPackage || "—"}
                </Text>
                <Text size="sm">
                  Darmowe PU podstawowe: {classChoices.freePUBasic}
                </Text>
              </Stack>
            </Card>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card withBorder p="md">
              <Stack gap="xs">
                <Text fw={700}>Decyzje ścieżki</Text>
                {pathDecisionHistory.length === 0 ? (
                  <Text size="sm" c="dimmed">
                    Brak zapisanych decyzji ścieżki.
                  </Text>
                ) : (
                  pathDecisionHistory
                    .slice()
                    .sort((a, b) => a.level - b.level)
                    .map((record) => (
                      <Card key={record.decisionId} withBorder p="sm">
                        <Stack gap={4}>
                          <Group gap={8}>
                            <Badge variant="light">Poziom {record.level}</Badge>
                            <Badge variant="outline">{record.pathName}</Badge>
                          </Group>
                          <Text size="sm">{record.prompt}</Text>
                          {record.selectedOptions.length > 0 ? (
                            <Stack gap={4}>
                              {record.selectedOptions.map((option) => (
                                <Card
                                  key={`${record.decisionId}-${option.optionId}-${option.title}`}
                                  withBorder
                                  p="xs"
                                >
                                  <Stack gap={2}>
                                    <Group gap={6}>
                                      <Text size="sm" fw={600}>
                                        {option.title}
                                      </Text>
                                      <Badge
                                        size="xs"
                                        variant={
                                          option.manualOnly ? "light" : "filled"
                                        }
                                        color={
                                          option.manualOnly ? "orange" : "teal"
                                        }
                                      >
                                        {option.manualOnly
                                          ? "Wymaga manualnej zmiany"
                                          : "Zaaplikowane"}
                                      </Badge>
                                    </Group>
                                    {option.description.trim() ? (
                                      <Text
                                        size="xs"
                                        c="dimmed"
                                        style={{ whiteSpace: "pre-wrap" }}
                                      >
                                        {option.description}
                                      </Text>
                                    ) : null}
                                  </Stack>
                                </Card>
                              ))}
                            </Stack>
                          ) : record.selectedOptionTitles.length > 0 ? (
                            <Text size="sm">
                              {record.selectedOptionTitles.join(", ")}
                            </Text>
                          ) : null}
                        </Stack>
                      </Card>
                    ))
                )}
              </Stack>
            </Card>
          </Grid.Col>
        </Grid>
      </UiTile>

      <UiTile
        title="Talenty"
        description="Talenty są edytowalne, ale decyzje klasowe i ścieżki pozostają tylko do odczytu."
        collapsible={false}
      >
        <TalentsTable />
      </UiTile>
    </Stack>
  );
}
