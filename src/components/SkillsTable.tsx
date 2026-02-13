import { useCharacterStore } from "@/store/characterStore";
import { CHARACTERISTICS } from "@/types/enums";
import type { Skill } from "@/types/schemas";
import {
  Badge,
  Button,
  Card,
  Grid,
  Group,
  NumberInput,
  Select,
  Stack,
  Switch,
  TextInput,
} from "@mantine/core";
import { memo, useState } from "react";

export const SkillsTable = memo(function SkillsTable() {
  const skills = useCharacterStore((state) => state.character.skills);
  const addSkill = useCharacterStore((state) => state.addSkill);
  const updateSkill = useCharacterStore((state) => state.updateSkill);
  const removeSkill = useCharacterStore((state) => state.removeSkill);
  const getSkillChance = useCharacterStore((state) => state.getSkillChance);

  const [newSkill, setNewSkill] = useState<Skill>({
    name: "",
    characteristic: "SIŁ",
    rank: 0,
    bonus: 0,
    isAdvanced: false,
  });

  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    if (newSkill.name.trim()) {
      addSkill(newSkill);
      setNewSkill({
        name: "",
        characteristic: "SIŁ",
        rank: 0,
        bonus: 0,
        isAdvanced: false,
      });
      setIsAdding(false);
    }
  };

  const characteristicOptions = CHARACTERISTICS.map((char) => ({
    value: char,
    label: char,
  }));

  return (
    <Stack gap="md">
      {skills.map((skill, index) => (
        <Card key={index} withBorder padding="md" className="bg-gray-50">
          <Grid gutter="sm">
            <Grid.Col span={3}>
              <TextInput
                label="Nazwa umiejętności"
                value={skill.name}
                onChange={(e) =>
                  updateSkill(index, { ...skill, name: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <Select
                label="Cecha"
                data={characteristicOptions}
                value={skill.characteristic}
                onChange={(value) =>
                  updateSkill(index, {
                    ...skill,
                    characteristic: value || "SIŁ",
                  })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Ranga"
                min={0}
                value={skill.rank}
                onChange={(value) =>
                  updateSkill(index, { ...skill, rank: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Bonus"
                value={skill.bonus}
                onChange={(value) =>
                  updateSkill(index, { ...skill, bonus: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <div>
                <label className="text-sm font-medium mb-1 block">Szansa</label>
                <Badge
                  size="xl"
                  variant="filled"
                  color="cyan"
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "1rem",
                    padding: "0.5rem 0.75rem",
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  {getSkillChance(index)}%
                </Badge>
              </div>
            </Grid.Col>
            <Grid.Col span={1}>
              <div className="flex items-end h-full pb-2">
                <Button
                  color="red"
                  size="sm"
                  fullWidth
                  onClick={() => removeSkill(index)}
                >
                  ×
                </Button>
              </div>
            </Grid.Col>
            <Grid.Col span={12}>
              <Switch
                label="Umiejętność zaawansowana"
                checked={skill.isAdvanced}
                onChange={(e) =>
                  updateSkill(index, {
                    ...skill,
                    isAdvanced: e.currentTarget.checked,
                  })
                }
              />
            </Grid.Col>
          </Grid>
        </Card>
      ))}

      {isAdding ? (
        <Card withBorder padding="md" className="bg-blue-50">
          <Grid gutter="sm">
            <Grid.Col span={3}>
              <TextInput
                label="Nazwa umiejętności"
                placeholder="Akrobatyka"
                value={newSkill.name}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, name: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <Select
                label="Cecha"
                data={characteristicOptions}
                value={newSkill.characteristic}
                onChange={(value) =>
                  setNewSkill({ ...newSkill, characteristic: value || "SIŁ" })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Ranga"
                min={0}
                value={newSkill.rank}
                onChange={(value) =>
                  setNewSkill({ ...newSkill, rank: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Bonus"
                value={newSkill.bonus}
                onChange={(value) =>
                  setNewSkill({ ...newSkill, bonus: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Switch
                label="Umiejętność zaawansowana"
                checked={newSkill.isAdvanced}
                onChange={(e) =>
                  setNewSkill({
                    ...newSkill,
                    isAdvanced: e.currentTarget.checked,
                  })
                }
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Group>
                <Button onClick={handleAdd}>Dodaj umiejętność</Button>
                <Button variant="default" onClick={() => setIsAdding(false)}>
                  Anuluj
                </Button>
              </Group>
            </Grid.Col>
          </Grid>
        </Card>
      ) : (
        <Button variant="outline" onClick={() => setIsAdding(true)} fullWidth>
          + Dodaj umiejętność
        </Button>
      )}
    </Stack>
  );
});
