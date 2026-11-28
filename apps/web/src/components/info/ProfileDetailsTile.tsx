import { useCharacterStore } from "@/store/characterStore";
import { Button, Group, IconButton, Stack, Text, UiTile } from "@/ui";
import {
  Grid,
  Modal,
  NumberInput,
  Select,
  TextInput,
  Textarea,
} from "@mantine/core";
import { Edit3, ScrollText, UserRound } from "lucide-react";
import { memo, useState } from "react";
import classes from "./ProfileDetailsTile.module.css";

export const ProfileDetailsTile = memo(function ProfileDetailsTile() {
  const faithOrPatron = useCharacterStore(
    (state) => state.character.faithOrPatron,
  );
  const affiliation = useCharacterStore((state) => state.character.affiliation);
  const profession = useCharacterStore((state) => state.character.profession);
  const background = useCharacterStore((state) => state.character.background);
  const physicalAttributes = useCharacterStore(
    (state) => state.character.physicalAttributes,
  );
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const updatePhysicalAttributes = useCharacterStore(
    (state) => state.updatePhysicalAttributes,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [faithOrPatronDraft, setFaithOrPatronDraft] = useState(faithOrPatron);
  const [affiliationDraft, setAffiliationDraft] = useState(affiliation);
  const [professionDraft, setProfessionDraft] = useState(profession);
  const [backgroundDraft, setBackgroundDraft] = useState(background);
  const [ageDraft, setAgeDraft] = useState<number | string>(
    physicalAttributes.age,
  );
  const [heightDraft, setHeightDraft] = useState(physicalAttributes.height);
  const [weightDraft, setWeightDraft] = useState(physicalAttributes.weight);
  const [sizeDraft, setSizeDraft] = useState(physicalAttributes.size);
  const [appearanceDraft, setAppearanceDraft] = useState(
    physicalAttributes.appearance,
  );

  const filled = (fields: { label: string; value: string }[]) =>
    fields.filter((field) => field.value.trim().length > 0);

  // One-liners go in a dense multi-column list; free-text fields get full width.
  const shortFacts = filled([
    {
      label: "Wiek",
      value: physicalAttributes.age > 0 ? String(physicalAttributes.age) : "",
    },
    { label: "Wzrost", value: physicalAttributes.height },
    { label: "Waga", value: physicalAttributes.weight },
    { label: "Rozmiar", value: physicalAttributes.size },
    { label: "Wiara / Patron", value: faithOrPatron },
    { label: "Przynależność", value: affiliation },
    { label: "Zawód", value: profession },
  ]);
  const longFacts = filled([
    { label: "Wygląd", value: physicalAttributes.appearance },
    { label: "Tło", value: background },
  ]);

  const openEditModal = () => {
    setFaithOrPatronDraft(faithOrPatron);
    setAffiliationDraft(affiliation);
    setProfessionDraft(profession);
    setBackgroundDraft(background);
    setAgeDraft(physicalAttributes.age);
    setHeightDraft(physicalAttributes.height);
    setWeightDraft(physicalAttributes.weight);
    setSizeDraft(physicalAttributes.size);
    setAppearanceDraft(physicalAttributes.appearance);
    setIsModalOpen(true);
  };

  const saveDetails = () => {
    updateBasicInfo({
      faithOrPatron: faithOrPatronDraft,
      affiliation: affiliationDraft,
      profession: professionDraft,
      background: backgroundDraft,
    });
    updatePhysicalAttributes({
      age: Number(ageDraft) || 0,
      height: heightDraft,
      weight: weightDraft,
      size: sizeDraft || "Średni",
      appearance: appearanceDraft,
    });
    setIsModalOpen(false);
  };

  return (
    <>
      <Modal
        opened={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Edytuj lore i cechy fizyczne"
        centered
        size="xl"
      >
        <Stack gap="lg">
          <Stack gap="sm">
            <Group gap="xs">
              <ScrollText size={16} />
              <Text weight="bold">Lore</Text>
            </Group>
            <Grid gutter="sm">
              <Grid.Col span={{ base: 12, md: 4 }}>
                <TextInput
                  label="Wiara / Patron"
                  value={faithOrPatronDraft}
                  onChange={(e) => setFaithOrPatronDraft(e.currentTarget.value)}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 4 }}>
                <TextInput
                  label="Przynależność"
                  value={affiliationDraft}
                  onChange={(e) => setAffiliationDraft(e.currentTarget.value)}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 4 }}>
                <TextInput
                  label="Zawód"
                  value={professionDraft}
                  onChange={(e) => setProfessionDraft(e.currentTarget.value)}
                />
              </Grid.Col>
            </Grid>
            <Textarea
              label="Tło postaci"
              minRows={4}
              autosize
              value={backgroundDraft}
              onChange={(e) => setBackgroundDraft(e.currentTarget.value)}
            />
          </Stack>

          <Stack gap="sm">
            <Group gap="xs">
              <UserRound size={16} />
              <Text weight="bold">Cechy fizyczne</Text>
            </Group>
            <Grid gutter="sm">
              <Grid.Col span={{ base: 6, md: 3 }}>
                <NumberInput
                  label="Wiek"
                  min={1}
                  value={ageDraft}
                  onChange={setAgeDraft}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 6, md: 3 }}>
                <TextInput
                  label="Wzrost"
                  value={heightDraft}
                  onChange={(e) => setHeightDraft(e.currentTarget.value)}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 6, md: 3 }}>
                <TextInput
                  label="Waga"
                  value={weightDraft}
                  onChange={(e) => setWeightDraft(e.currentTarget.value)}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 6, md: 3 }}>
                <Select
                  label="Rozmiar"
                  data={["Mały", "Średni", "Duży"]}
                  value={sizeDraft}
                  onChange={(value) => setSizeDraft(value || "Średni")}
                />
              </Grid.Col>
            </Grid>
            <Textarea
              label="Wygląd"
              minRows={4}
              autosize
              value={appearanceDraft}
              onChange={(e) => setAppearanceDraft(e.currentTarget.value)}
            />
          </Stack>

          <Group justify="flex-end">
            <Button variant="default" onClick={() => setIsModalOpen(false)}>
              Anuluj
            </Button>
            <Button onClick={saveDetails}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>

      <UiTile
        title="Lore i Cechy Fizyczne"
        titleIcon={<ScrollText size={18} />}
        defaultExpanded={false}
        rightSection={
          <IconButton
            variant="subtle"
            tone="neutral"
            tooltip="Edytuj lore i cechy fizyczne"
            onClick={openEditModal}
          >
            <Edit3 size={16} />
          </IconButton>
        }
      >
        {shortFacts.length === 0 && longFacts.length === 0 ? (
          <Text size="sm" color="muted">
            Brak opisu. Uzupełnij go ołówkiem w nagłówku.
          </Text>
        ) : (
          <Stack gap="sm">
            {shortFacts.length > 0 ? (
              <dl className={classes.facts}>
                {shortFacts.map((field) => (
                  <div key={field.label} className={classes.fact}>
                    <dt>{field.label}</dt>
                    <dd>{field.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {longFacts.map((field) => (
              <div key={field.label} className={classes.longFact}>
                <Text size="xs" weight="bold" uppercase color="muted">
                  {field.label}
                </Text>
                <Text size="sm" className={classes.longText}>
                  {field.value}
                </Text>
              </div>
            ))}
          </Stack>
        )}
      </UiTile>
    </>
  );
});
