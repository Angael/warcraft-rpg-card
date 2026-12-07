/**
 * Why: every personal detail the player writes (name, looks, lore) in one form. Race, origin, class and path are
 * fixed at creation, so they are not here. Works on a draft until "Zapisz".
 * Use in: ProfileTile. Mount it only while open.
 */
import { useCharacterStore } from "@/store/characterStore";
import {
  Button,
  Dialog,
  Group,
  NumberInput,
  Select,
  SimpleGrid,
  Stack,
  TextInput,
  Textarea,
} from "@/ui";
import { useState } from "react";

const SIZES = ["Mały", "Średni", "Duży"].map((size) => ({
  value: size,
  label: size,
}));

export function ProfileEditorDialog({ onClose }: { onClose: () => void }) {
  const character = useCharacterStore((state) => state.character);
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const updatePhysicalAttributes = useCharacterStore(
    (state) => state.updatePhysicalAttributes,
  );
  const [basic, setBasic] = useState({
    name: character.name,
    faithOrPatron: character.faithOrPatron,
    affiliation: character.affiliation,
    profession: character.profession,
    background: character.background,
  });
  const [physical, setPhysical] = useState(character.physicalAttributes);

  const basicField = (key: keyof typeof basic) => ({
    value: basic[key],
    onChange: (event: { currentTarget: { value: string } }) => {
      const { value } = event.currentTarget;
      setBasic((current) => ({ ...current, [key]: value }));
    },
  });
  const physicalField = (
    key: "gender" | "height" | "weight" | "appearance",
  ) => ({
    value: physical[key],
    onChange: (event: { currentTarget: { value: string } }) => {
      const { value } = event.currentTarget;
      setPhysical((current) => ({ ...current, [key]: value }));
    },
  });

  const save = () => {
    updateBasicInfo({ ...basic, name: basic.name.trim() || "Nowy Bohater" });
    updatePhysicalAttributes({
      ...physical,
      gender: physical.gender.trim(),
      size: physical.size || "Średni",
    });
    onClose();
  };

  return (
    <Dialog opened onClose={onClose} title="Edytuj postać" size="md">
      <Stack gap="sm">
        <SimpleGrid minColWidth={220} spacing="sm">
          <TextInput
            label="Imię postaci"
            placeholder="Wprowadź imię postaci"
            {...basicField("name")}
          />
          <TextInput
            label="Płeć"
            placeholder="Płeć postaci"
            {...physicalField("gender")}
          />
        </SimpleGrid>
        <SimpleGrid minColWidth={120} spacing="sm">
          <NumberInput
            label="Wiek"
            min={0}
            value={physical.age}
            onChange={(age) => setPhysical((current) => ({ ...current, age }))}
          />
          <TextInput label="Wzrost" {...physicalField("height")} />
          <TextInput label="Waga" {...physicalField("weight")} />
          <Select
            label="Rozmiar"
            options={SIZES}
            value={physical.size || "Średni"}
            onChange={(size) =>
              setPhysical((current) => ({ ...current, size }))
            }
          />
        </SimpleGrid>
        <SimpleGrid minColWidth={180} spacing="sm">
          <TextInput label="Wiara / Patron" {...basicField("faithOrPatron")} />
          <TextInput label="Przynależność" {...basicField("affiliation")} />
          <TextInput label="Zawód" {...basicField("profession")} />
        </SimpleGrid>
        <Textarea label="Wygląd" {...physicalField("appearance")} />
        <Textarea label="Tło postaci" {...basicField("background")} />
        <Group justify="flex-end" gap="xs">
          <Button variant="default" onClick={onClose}>
            Anuluj
          </Button>
          <Button onClick={save}>Zapisz</Button>
        </Group>
      </Stack>
    </Dialog>
  );
}
