import { Card, TextInput, NumberInput, Button, Stack, Grid, Group } from '@mantine/core';
import { useState, memo } from 'react';
import type { Weapon } from '@/types/schemas';

interface WeaponsTableProps {
  weapons: Weapon[];
  onAdd: (weapon: Weapon) => void;
  onUpdate: (index: number, weapon: Weapon) => void;
  onRemove: (index: number) => void;
}

export const WeaponsTable = memo(function WeaponsTable({ weapons, onAdd, onUpdate, onRemove }: WeaponsTableProps) {
  const [newWeapon, setNewWeapon] = useState<Weapon>({
    name: '',
    damage: '',
    hitBonus: 0,
    critical: '',
    range: '',
    notes: '',
  });

  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    if (newWeapon.name.trim()) {
      onAdd(newWeapon);
      setNewWeapon({
        name: '',
        damage: '',
        hitBonus: 0,
        critical: '',
        range: '',
        notes: '',
      });
      setIsAdding(false);
    }
  };

  return (
    <Stack gap="md">
      {weapons.map((weapon, index) => (
        <Card key={index} withBorder padding="md" className="bg-gray-50">
          <Grid gutter="sm">
            <Grid.Col span={3}>
              <TextInput
                label="Nazwa broni"
                value={weapon.name}
                onChange={(e) => onUpdate(index, { ...weapon, name: e.currentTarget.value })}
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <TextInput
                label="Obrażenia"
                placeholder="1d8+2"
                value={weapon.damage}
                onChange={(e) => onUpdate(index, { ...weapon, damage: e.currentTarget.value })}
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Bonus do trafienia"
                value={weapon.hitBonus}
                onChange={(value) => onUpdate(index, { ...weapon, hitBonus: Number(value) || 0 })}
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <TextInput
                label="Krytyczne"
                placeholder="19-20/x2"
                value={weapon.critical}
                onChange={(e) => onUpdate(index, { ...weapon, critical: e.currentTarget.value })}
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <TextInput
                label="Zasięg"
                placeholder="—"
                value={weapon.range}
                onChange={(e) => onUpdate(index, { ...weapon, range: e.currentTarget.value })}
              />
            </Grid.Col>
            <Grid.Col span={1}>
              <div className="flex items-end h-full pb-2">
                <Button color="red" size="sm" fullWidth onClick={() => onRemove(index)}>
                  ×
                </Button>
              </div>
            </Grid.Col>
            <Grid.Col span={12}>
              <TextInput
                label="Notatki"
                placeholder="Dodatkowe notatki o broni..."
                value={weapon.notes}
                onChange={(e) => onUpdate(index, { ...weapon, notes: e.currentTarget.value })}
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
                label="Nazwa broni"
                placeholder="Miecz długi"
                value={newWeapon.name}
                onChange={(e) => setNewWeapon({ ...newWeapon, name: e.currentTarget.value })}
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <TextInput
                label="Obrażenia"
                placeholder="1d8+2"
                value={newWeapon.damage}
                onChange={(e) => setNewWeapon({ ...newWeapon, damage: e.currentTarget.value })}
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Bonus do trafienia"
                value={newWeapon.hitBonus}
                onChange={(value) => setNewWeapon({ ...newWeapon, hitBonus: Number(value) || 0 })}
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <TextInput
                label="Krytyczne"
                placeholder="19-20/x2"
                value={newWeapon.critical}
                onChange={(e) => setNewWeapon({ ...newWeapon, critical: e.currentTarget.value })}
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <TextInput
                label="Zasięg"
                placeholder="—"
                value={newWeapon.range}
                onChange={(e) => setNewWeapon({ ...newWeapon, range: e.currentTarget.value })}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <TextInput
                label="Notatki"
                placeholder="Dodatkowe notatki o broni..."
                value={newWeapon.notes}
                onChange={(e) => setNewWeapon({ ...newWeapon, notes: e.currentTarget.value })}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Group>
                <Button onClick={handleAdd}>Dodaj broń</Button>
                <Button variant="default" onClick={() => setIsAdding(false)}>Anuluj</Button>
              </Group>
            </Grid.Col>
          </Grid>
        </Card>
      ) : (
        <Button variant="outline" onClick={() => setIsAdding(true)} fullWidth>
          + Dodaj broń
        </Button>
      )}
    </Stack>
  );
});
