import '@mantine/core/styles.css';
import { MantineProvider, Container, Title, Text, Card, Tabs, TextInput, Select, Textarea, Button, NumberInput, Stack, Grid, Badge, Group, Loader, Modal, FileButton, Progress } from '@mantine/core';
import { useCharacterStore } from '@/store/characterStore';
import type { Characteristic } from '@/types/enums';
import { WeaponsTable } from '@/components/WeaponsTable';
import { CharacteristicCard } from '@/components/CharacteristicCard';
import { ResourcesPanel } from '@/components/ResourcesPanel';
import { SkillsTable } from '@/components/SkillsTable';
import { TalentsTable } from '@/components/TalentsTable';
import { ArmorTable } from '@/components/ArmorTable';
import { ItemsTable } from '@/components/ItemsTable';
import { AbilitiesTable } from '@/components/AbilitiesTable';
import { SkillPointsPanel } from '@/components/SkillPointsPanel';
import { useMemo, useCallback, useState, useRef } from 'react';
import { calculateXPForNextLevel, calculateExperienceCoefficient, applyExperienceCoefficient, calculateLevelUps, getCharacteristicTotal as calcCharTotal } from '@/lib/calculations';

function App() {
  const {
    character,
    updateBasicInfo,
    updatePhysicalAttributes,
    updateExperience,
    updateCharacteristic,
    getCharacteristicTotal,
    updateResource,
    updatePreparationPoints,
    updateDestinyPoints,
    updateCombatStats,
    addWeapon,
    updateWeapon,
    removeWeapon,
    getTotalArmor,
    getInitiative,
    addSkill,
    updateSkill,
    removeSkill,
    getSkillChance,
    addTalent,
    updateTalent,
    removeTalent,
    addArmor,
    updateArmor,
    removeArmor,
    addItem,
    updateItem,
    removeItem,
    updateCurrency,
    addAbility,
    updateAbility,
    removeAbility,
    addPermanentBonus,
    updatePermanentBonus,
    removePermanentBonus,
    exportJSON,
    importJSON,
    resetCharacter,
    saveStatus,
  } = useCharacterStore();

  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const resetFileRef = useRef<() => void>(null);
  const intTotal = useMemo(() =>
    calcCharTotal(character.characteristics, 'INT'),
    [character.characteristics.INT]
  );
  const expCoefficient = useMemo(() => calculateExperienceCoefficient(intTotal), [intTotal]);
  const sessionEffectiveXP = useMemo(() => applyExperienceCoefficient(character.experience.sessionRawXP, intTotal), [character.experience.sessionRawXP, intTotal]);
  const sessionLevelUp = useMemo(() =>
    calculateLevelUps(character.experience.level, character.experience.currentXP, sessionEffectiveXP),
    [character.experience.level, character.experience.currentXP, sessionEffectiveXP]
  );
  const levelsGained = sessionLevelUp.newLevel - character.experience.level;

  const handleApplySessionXP = useCallback(() => {
    if (sessionEffectiveXP <= 0) return;
    updateExperience({
      level: sessionLevelUp.newLevel,
      currentXP: sessionLevelUp.remainingXP,
      sessionRawXP: 0,
    });
  }, [sessionEffectiveXP, sessionLevelUp, updateExperience]);

  const handleImport = useCallback((file: File | null) => {
    if (!file) return;
    setImportError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const json = e.target?.result as string;
      const result = importJSON(json);
      if (!result.success) {
        setImportError(result.error || 'Nieprawidłowy plik postaci');
      }
      resetFileRef.current?.();
    };
    reader.readAsText(file);
  }, [importJSON]);

  const handleReset = useCallback(() => {
    resetCharacter();
    setResetModalOpen(false);
  }, [resetCharacter]);

  const handleExport = useCallback(() => {
    const json = exportJSON();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${character.name}-character.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, [exportJSON, character.name]);

  const characteristics = useMemo<Array<{ key: Characteristic; name: string }>>(() => [
    { key: "WS", name: "Walka Wręcz" },
    { key: "BS", name: "Strzelnictwo" },
    { key: "STR", name: "Siła" },
    { key: "AGY", name: "Zręczność" },
    { key: "STA", name: "Żywotność" },
    { key: "INT", name: "Inteligencja" },
    { key: "SPT", name: "Duch" },
    { key: "PER", name: "Percepcja" },
    { key: "CHA", name: "Charyzma" },
  ], []);

  const totalArmor = useMemo(() => getTotalArmor(), [getTotalArmor, character.combatStats.baseArmor, character.combatStats.armorBonus, character.combatStats.shieldBonus]);

  const totalInitiative = useMemo(() => getInitiative(), [getInitiative, character.characteristics.AGY, character.combatStats.initiative]);



  return (
    <MantineProvider>
      <div className="min-h-screen bg-gray-50 p-6">
        <Container size="xl">
          {/* Header */}
          <div className="mb-8">
            <Group justify="space-between" align="flex-end">
              <div>
                <Title order={1} className="mb-2">Karta postaci WoW RPG</Title>
                <Text c="dimmed">Zarządzaj statystykami, ekwipunkiem i rozwojem swojej postaci</Text>
              </div>
              <Group gap="xs">
                {saveStatus === 'saving' && (
                  <Group gap={6}>
                    <Loader size="xs" />
                    <Text size="sm" c="dimmed">Zapisywanie...</Text>
                  </Group>
                )}
                {saveStatus === 'saved' && (
                  <Text size="sm" c="green">Zapisano</Text>
                )}
              </Group>
            </Group>
          </div>

          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Tabs defaultValue="info">
              <Tabs.List grow>
                <Tabs.Tab value="info">Informacje</Tabs.Tab>
                <Tabs.Tab value="stats">Statystyki</Tabs.Tab>
                <Tabs.Tab value="combat">Walka</Tabs.Tab>
                <Tabs.Tab value="skills">Umiejętności</Tabs.Tab>
                <Tabs.Tab value="equipment">Ekwipunek</Tabs.Tab>
                <Tabs.Tab value="abilities">Zdolności</Tabs.Tab>
              </Tabs.List>

              {/* INFO TAB */}
              <Tabs.Panel value="info" pt="md">
                <Stack gap="lg">
                  {/* Basic Information */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Podstawowe informacje</Title>
                    <Stack gap="md">
                      <Grid>
                        <Grid.Col span={6}>
                          <TextInput
                            label="Imię postaci"
                            placeholder="Wprowadź imię postaci"
                            value={character.name}
                            onChange={(e) => updateBasicInfo({ name: e.currentTarget.value })}
                          />
                        </Grid.Col>
                        <Grid.Col span={6}>
                          <TextInput
                            label="Pochodzenie"
                            placeholder="Pochodzenie postaci"
                            value={character.background}
                            onChange={(e) => updateBasicInfo({ background: e.currentTarget.value })}
                          />
                        </Grid.Col>
                      </Grid>

                      <Grid>
                        <Grid.Col span={4}>
                          <Select
                            label="Rasa"
                            placeholder="Wybierz rasę"
                            data={['Człowiek', 'Krasnolud', 'Gnom', 'Nocny Elf', 'Draenei', 'Worgen', 'Ork', 'Goblin', 'Tauren', 'Troll', 'Nieumarły', 'Elf Krwi', 'Pandaren']}
                            value={character.race}
                            onChange={(value) => updateBasicInfo({ race: value || '' })}
                          />
                        </Grid.Col>
                        <Grid.Col span={4}>
                          <Select
                            label="Klasa"
                            placeholder="Wybierz klasę"
                            data={['Wojownik', 'Paladyn', 'Łowca', 'Łotrzyk', 'Kapłan', 'Szaman', 'Mag', 'Czarnoksiężnik', 'Mnich', 'Druid', 'Łowca Demonów', 'Rycerz Śmierci']}
                            value={character.class}
                            onChange={(value) => updateBasicInfo({ class: value || '' })}
                          />
                        </Grid.Col>
                        <Grid.Col span={4}>
                          <TextInput
                            label="Płeć"
                            placeholder="Płeć postaci"
                            value={character.physicalAttributes.gender}
                            onChange={(e) => updatePhysicalAttributes({ gender: e.currentTarget.value })}
                          />
                        </Grid.Col>
                      </Grid>
                    </Stack>
                  </Card>

                  {/* Physical Attributes */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Cechy fizyczne</Title>
                    <Stack gap="md">
                      <Grid>
                        <Grid.Col span={3}>
                          <NumberInput
                            label="Wiek"
                            placeholder="25"
                            min={1}
                            value={character.physicalAttributes.age}
                            onChange={(value) => updatePhysicalAttributes({ age: Number(value) || 0 })}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <TextInput
                            label="Wzrost"
                            placeholder="180 cm"
                            value={character.physicalAttributes.height}
                            onChange={(e) => updatePhysicalAttributes({ height: e.currentTarget.value })}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <TextInput
                            label="Waga"
                            placeholder="80 kg"
                            value={character.physicalAttributes.weight}
                            onChange={(e) => updatePhysicalAttributes({ weight: e.currentTarget.value })}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <Select
                            label="Rozmiar"
                            placeholder="Średni"
                            data={['Mały', 'Średni', 'Duży']}
                            value={character.physicalAttributes.size}
                            onChange={(value) => updatePhysicalAttributes({ size: value || 'Średni' })}
                          />
                        </Grid.Col>
                      </Grid>

                      <Textarea
                        label="Wygląd"
                        placeholder="Opisz wygląd postaci..."
                        rows={3}
                        value={character.physicalAttributes.appearance}
                        onChange={(e) => updatePhysicalAttributes({ appearance: e.currentTarget.value })}
                      />
                    </Stack>
                  </Card>

                  {/* Experience */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Doświadczenie</Title>
                    <Stack gap="md">
                      <Grid align="flex-end">
                        <Grid.Col span={3}>
                          <NumberInput
                            label="Poziom"
                            min={1}
                            max={25}
                            value={character.experience.level}
                            onChange={(value) => updateExperience({ level: Number(value) || 1 })}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <NumberInput
                            label="Punkty doświadczenia"
                            min={0}
                            value={character.experience.currentXP}
                            onChange={(value) => updateExperience({ currentXP: Number(value) || 0 })}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <Text size="sm" fw={500} className="mb-1">Współczynnik dośw.</Text>
                          <Badge size="lg" variant="light" color="blue">
                            {expCoefficient}% (100 + {Math.floor(intTotal / 5)})
                          </Badge>
                        </Grid.Col>
                      </Grid>

                      {/* Progress to next level */}
                      <div>
                        <Group justify="space-between" className="mb-1">
                          <Text size="sm">Postęp do poziomu {character.experience.level + 1}</Text>
                          <Text size="sm" c="dimmed">
                            {character.experience.currentXP} / {calculateXPForNextLevel(character.experience.level)} PD
                          </Text>
                        </Group>
                        <Progress
                          value={Math.min(100, (character.experience.currentXP / calculateXPForNextLevel(character.experience.level)) * 100)}
                          size="lg"
                          radius="md"
                          color="blue"
                        />
                      </div>
                    </Stack>
                  </Card>

                  {/* Session XP */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Doświadczenie z sesji</Title>
                    <Stack gap="md">
                      <Grid align="flex-end">
                        <Grid.Col span={3}>
                          <NumberInput
                            label="Surowe PD z sesji"
                            min={0}
                            value={character.experience.sessionRawXP}
                            onChange={(value) => updateExperience({ sessionRawXP: Number(value) || 0 })}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <div>
                            <Text size="sm" fw={500} className="mb-1">Po mnożniku ({expCoefficient}%)</Text>
                            <Badge
                              size="xl"
                              variant="light"
                              color="blue"
                              style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1rem', padding: '0.5rem 0.75rem' }}
                            >
                              {sessionEffectiveXP} PD
                            </Badge>
                          </div>
                        </Grid.Col>
                        <Grid.Col span={3}>
                          {levelsGained > 0 && (
                            <div>
                              <Text size="sm" fw={500} className="mb-1">Awans!</Text>
                              <Badge size="xl" variant="filled" color="green" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1rem' }}>
                                +{levelsGained} {levelsGained === 1 ? 'poziom' : levelsGained < 5 ? 'poziomy' : 'poziomów'}
                              </Badge>
                            </div>
                          )}
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <Button
                            fullWidth
                            disabled={character.experience.sessionRawXP <= 0}
                            onClick={handleApplySessionXP}
                          >
                            Dodaj doświadczenie
                          </Button>
                        </Grid.Col>
                      </Grid>
                      {character.experience.sessionRawXP > 0 && (
                        <Text size="xs" c="dimmed">
                          Po dodaniu: Poziom {sessionLevelUp.newLevel}, {sessionLevelUp.remainingXP} PD
                          {levelsGained > 0 && ` (+${levelsGained * 2} PU, +${levelsGained} PU podst.)`}
                        </Text>
                      )}
                    </Stack>
                  </Card>

                  {/* Notes */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Notatki</Title>
                    <Textarea
                      placeholder="Zapiski, historia postaci, cele, ważne wydarzenia..."
                      rows={12}
                      autosize
                      minRows={12}
                      value={character.notes}
                      onChange={(e) => updateBasicInfo({ notes: e.currentTarget.value })}
                    />
                  </Card>
                </Stack>
              </Tabs.Panel>

              {/* STATS TAB */}
              <Tabs.Panel value="stats" pt="md">
                <Stack gap="lg">
                  {/* Characteristics */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Cechy</Title>
                    <Stack gap="sm">
                      {characteristics.map((char) => (
                        <CharacteristicCard
                          key={char.key}
                          charKey={char.key}
                          name={char.name}
                          value={character.characteristics[char.key]}
                          total={getCharacteristicTotal(char.key)}
                          onUpdate={updateCharacteristic}
                        />
                      ))}
                    </Stack>
                  </Card>

                  {/* Skill Points */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Punkty Umiejętności</Title>
                    <SkillPointsPanel
                      level={character.experience.level}
                      spentPU={character.experience.spentPU}
                      spentBasicPU={character.experience.spentBasicPU}
                      onUpdateSpentPU={(v) => updateExperience({ spentPU: v })}
                      onUpdateSpentBasicPU={(v) => updateExperience({ spentBasicPU: v })}
                    />
                  </Card>

                  {/* Other points */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Inne punkty</Title>
                    <Grid>
                      <Grid.Col span={6}>
                        <NumberInput
                          label="Punkty przygotowania"
                          value={character.resources.preparationPoints}
                          onChange={(value) => updatePreparationPoints(Number(value) || 0)}
                        />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <NumberInput
                          label="Punkty przeznaczenia"
                          value={character.resources.destinyPoints}
                          onChange={(value) => updateDestinyPoints(Number(value) || 0)}
                        />
                      </Grid.Col>
                    </Grid>
                  </Card>
                </Stack>
              </Tabs.Panel>

              {/* COMBAT TAB */}
              <Tabs.Panel value="combat" pt="md">
                <Stack gap="lg">
                  {/* Resources in Combat */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Zasoby</Title>
                    <ResourcesPanel
                      health={character.resources.health}
                      energy={character.resources.energy}
                      stamina={character.resources.stamina}
                      onUpdateResource={updateResource}
                    />
                  </Card>

                  {/* Combat Statistics */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Statystyki walki</Title>
                    <Stack gap="md">
                      <Grid>
                        <Grid.Col span={3}>
                          <NumberInput
                            label="Bazowa zbroja"
                            description="Bazowy KP (zwykle 10)"
                            value={character.combatStats.baseArmor}
                            onChange={(value) => updateCombatStats({ baseArmor: Number(value) || 10 })}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <NumberInput
                            label="Bonus zbroi"
                            description="Z noszonej zbroi"
                            value={character.combatStats.armorBonus}
                            onChange={(value) => updateCombatStats({ armorBonus: Number(value) || 0 })}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <NumberInput
                            label="Bonus tarczy"
                            description="Z tarczy"
                            value={character.combatStats.shieldBonus}
                            onChange={(value) => updateCombatStats({ shieldBonus: Number(value) || 0 })}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <div>
                            <Text size="sm" fw={500} className="mb-1">Łączna zbroja</Text>
                            <Badge
                              size="xl"
                              variant="filled"
                              color="green"
                              style={{
                                fontFamily: 'JetBrains Mono, monospace',
                                fontSize: '1.125rem',
                                padding: '0.5rem 0.75rem',
                                width: '100%',
                                display: 'flex',
                                justifyContent: 'center'
                              }}
                            >
                              {totalArmor}
                            </Badge>
                            <Text size="xs" c="dimmed" className="mt-1">Baza + Zbroja + Tarcza</Text>
                          </div>
                        </Grid.Col>
                      </Grid>

                      <Grid>
                        <Grid.Col span={3}>
                          <NumberInput
                            label="Odporność"
                            description="Odporność na magię"
                            value={character.combatStats.resistance}
                            onChange={(value) => updateCombatStats({ resistance: Number(value) || 0 })}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <NumberInput
                            label="Reakcje"
                            description="Na rundę"
                            min={0}
                            value={character.combatStats.reactions}
                            onChange={(value) => updateCombatStats({ reactions: Number(value) || 1 })}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <NumberInput
                            label="Modyfikator inicjatywy"
                            description="Bonus do inicjatywy"
                            value={character.combatStats.initiative}
                            onChange={(value) => updateCombatStats({ initiative: Number(value) || 0 })}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <div>
                            <Text size="sm" fw={500} className="mb-1">Łączna inicjatywa</Text>
                            <Badge
                              size="xl"
                              variant="filled"
                              color="orange"
                              style={{
                                fontFamily: 'JetBrains Mono, monospace',
                                fontSize: '1.125rem',
                                padding: '0.5rem 0.75rem',
                                width: '100%',
                                display: 'flex',
                                justifyContent: 'center'
                              }}
                            >
                              {totalInitiative >= 0 ? '+' : ''}{totalInitiative}
                            </Badge>
                            <Text size="xs" c="dimmed" className="mt-1">Mod. AGY + modyfikator</Text>
                          </div>
                        </Grid.Col>
                      </Grid>
                    </Stack>
                  </Card>

                  {/* Movement Ranges */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Zasięg ruchu</Title>
                    <Grid>
                      <Grid.Col span={4}>
                        <Card withBorder padding="sm" className="bg-gray-50">
                          <Text fw={600} className="mb-3">Ruch</Text>
                          <Badge
                            size="xl"
                            variant="filled"
                            color="blue"
                            style={{
                              fontFamily: 'JetBrains Mono, monospace',
                              fontSize: '1.5rem',
                              padding: '0.75rem 1rem',
                              width: '100%',
                              display: 'flex',
                              justifyContent: 'center'
                            }}
                          >
                            {character.combatStats.movement} m
                          </Badge>
                          <Text size="xs" c="dimmed" className="mt-2">
                            Obliczany z Zręczności
                          </Text>
                        </Card>
                      </Grid.Col>
                      <Grid.Col span={4}>
                        <Card withBorder padding="sm" className="bg-gray-50">
                          <Text fw={600} className="mb-3">Szarża</Text>
                          <Badge
                            size="xl"
                            variant="filled"
                            color="cyan"
                            style={{
                              fontFamily: 'JetBrains Mono, monospace',
                              fontSize: '1.5rem',
                              padding: '0.75rem 1rem',
                              width: '100%',
                              display: 'flex',
                              justifyContent: 'center'
                            }}
                          >
                            {character.combatStats.charge} m
                          </Badge>
                          <Text size="xs" c="dimmed" className="mt-2">
                            Ruch × 2
                          </Text>
                        </Card>
                      </Grid.Col>
                      <Grid.Col span={4}>
                        <Card withBorder padding="sm" className="bg-gray-50">
                          <Text fw={600} className="mb-3">Bieg</Text>
                          <Badge
                            size="xl"
                            variant="filled"
                            color="teal"
                            style={{
                              fontFamily: 'JetBrains Mono, monospace',
                              fontSize: '1.5rem',
                              padding: '0.75rem 1rem',
                              width: '100%',
                              display: 'flex',
                              justifyContent: 'center'
                            }}
                          >
                            {character.combatStats.run} m
                          </Badge>
                          <Text size="xs" c="dimmed" className="mt-2">
                            Ruch × 3
                          </Text>
                        </Card>
                      </Grid.Col>
                    </Grid>
                  </Card>

                  {/* Weapons */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Bronie</Title>
                    <WeaponsTable
                      weapons={character.weapons}
                      onAdd={addWeapon}
                      onUpdate={updateWeapon}
                      onRemove={removeWeapon}
                    />
                  </Card>
                </Stack>
              </Tabs.Panel>

              {/* SKILLS TAB */}
              <Tabs.Panel value="skills" pt="md">
                <Stack gap="lg">
                  {/* Skills Section */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Umiejętności</Title>
                    <Text size="sm" c="dimmed" className="mb-4">
                      Szansa na sukces obliczana z modyfikatora cechy + ranga + bonus.
                    </Text>
                    <SkillsTable
                      skills={character.skills}
                      onAdd={addSkill}
                      onUpdate={updateSkill}
                      onRemove={removeSkill}
                      getSkillChance={getSkillChance}
                    />
                  </Card>

                  {/* Talents Section */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Talenty</Title>
                    <Text size="sm" c="dimmed" className="mb-4">
                      Wybierz talenty na poziomach 5, 10, 15, 20 i 25. Talenty dają unikalne bonusy i zdolności.
                    </Text>
                    <TalentsTable
                      talents={character.talents}
                      onAdd={addTalent}
                      onUpdate={updateTalent}
                      onRemove={removeTalent}
                    />
                  </Card>

                  {/* Skill Points */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Punkty Umiejętności</Title>
                    <SkillPointsPanel
                      level={character.experience.level}
                      spentPU={character.experience.spentPU}
                      spentBasicPU={character.experience.spentBasicPU}
                      onUpdateSpentPU={(v) => updateExperience({ spentPU: v })}
                      onUpdateSpentBasicPU={(v) => updateExperience({ spentBasicPU: v })}
                    />
                  </Card>
                </Stack>
              </Tabs.Panel>

              {/* EQUIPMENT TAB */}
              <Tabs.Panel value="equipment" pt="md">
                <Stack gap="lg">
                  {/* Currency Section */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Waluta</Title>
                    <Grid>
                      <Grid.Col span={4}>
                        <NumberInput
                          label="Złoto"
                          min={0}
                          value={character.equipment.currency.gold}
                          onChange={(value) => updateCurrency({ gold: Number(value) || 0 })}
                        />
                      </Grid.Col>
                      <Grid.Col span={4}>
                        <NumberInput
                          label="Srebro"
                          min={0}
                          value={character.equipment.currency.silver}
                          onChange={(value) => updateCurrency({ silver: Number(value) || 0 })}
                        />
                      </Grid.Col>
                      <Grid.Col span={4}>
                        <NumberInput
                          label="Miedź"
                          min={0}
                          value={character.equipment.currency.copper}
                          onChange={(value) => updateCurrency({ copper: Number(value) || 0 })}
                        />
                      </Grid.Col>
                    </Grid>
                  </Card>

                  {/* Armor Section */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Zbroja</Title>
                    <Text size="sm" c="dimmed" className="mb-4">
                      Załóż elementy zbroi, aby zwiększyć klasę pancerza i ochronę.
                    </Text>
                    <ArmorTable
                      armor={character.equipment.armor}
                      onAdd={addArmor}
                      onUpdate={updateArmor}
                      onRemove={removeArmor}
                    />
                  </Card>

                  {/* Items Section */}
                  <Card withBorder padding="md">
                    <Title order={3} className="mb-4">Przedmioty i ekwipunek</Title>
                    <Text size="sm" c="dimmed" className="mb-4">
                      Śledź noszone przedmioty, konsumpcyjne i wyposażenie postaci.
                    </Text>
                    <ItemsTable
                      items={character.equipment.items}
                      onAdd={addItem}
                      onUpdate={updateItem}
                      onRemove={removeItem}
                    />
                  </Card>
                </Stack>
              </Tabs.Panel>

              {/* ABILITIES TAB */}
              <Tabs.Panel value="abilities" pt="md">
                <Card withBorder padding="md">
                  <Title order={3} className="mb-4">Zdolności i bonusy</Title>
                  <Text size="sm" c="dimmed" className="mb-4">
                    Zarządzaj zdolnościami specjalnymi, zaklęciami i stałymi bonusami postaci.
                  </Text>
                  <AbilitiesTable
                    abilities={character.abilities.abilities}
                    permanentBonuses={character.abilities.permanentBonuses}
                    onAddAbility={addAbility}
                    onUpdateAbility={updateAbility}
                    onRemoveAbility={removeAbility}
                    onAddBonus={addPermanentBonus}
                    onUpdateBonus={updatePermanentBonus}
                    onRemoveBonus={removePermanentBonus}
                  />
                </Card>
              </Tabs.Panel>
            </Tabs>

            {/* Actions */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <Group>
                <Button onClick={handleExport}>Eksportuj JSON</Button>
                <FileButton onChange={handleImport} accept="application/json" resetRef={resetFileRef}>
                  {(props) => <Button variant="outline" {...props}>Importuj JSON</Button>}
                </FileButton>
                <Button color="red" variant="outline" onClick={() => setResetModalOpen(true)}>Resetuj postać</Button>
              </Group>
              {importError && (
                <Text c="red" size="sm" className="mt-2">{importError}</Text>
              )}
            </div>

            {/* Reset Confirmation Modal */}
            <Modal opened={resetModalOpen} onClose={() => setResetModalOpen(false)} title="Resetuj postać" centered>
              <Text className="mb-4">Czy na pewno chcesz zresetować postać? Wszystkie dane zostaną utracone.</Text>
              <Group justify="flex-end">
                <Button variant="default" onClick={() => setResetModalOpen(false)}>Anuluj</Button>
                <Button color="red" onClick={handleReset}>Resetuj</Button>
              </Group>
            </Modal>
          </Card>
        </Container>
      </div>
    </MantineProvider>
  );
}

export default App;
