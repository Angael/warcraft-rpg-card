import { ShortcutAwareText } from "@/components/ui/ShortcutAwareText";
import { useCharacterStore } from "@/store/characterStore";
import type { Talent } from "@/types/schemas";
import {
  ActionIcon,
  Button,
  Card,
  Grid,
  Group,
  Modal,
  Stack,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import { Pencil } from "lucide-react";
import { memo, useEffect, useState } from "react";

const TALENT_LEVELS = [5, 10, 15, 20, 25] as const;

const createTalentForTier = (tier: (typeof TALENT_LEVELS)[number]): Talent => ({
  name: "",
  description: "",
  tier,
  acquired: true,
  puCost: 1,
  isPassive: false,
  isFree: false,
});

export const TalentsTable = memo(function TalentsTable() {
  const level = useCharacterStore((state) => state.character.experience.level);
  const talents = useCharacterStore((state) => state.character.talents);
  const addTalent = useCharacterStore((state) => state.addTalent);
  const updateTalent = useCharacterStore((state) => state.updateTalent);
  const unlockedTiers = TALENT_LEVELS.filter((tier) => tier <= level);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTier, setEditingTier] = useState<
    (typeof TALENT_LEVELS)[number] | null
  >(null);
  const [draft, setDraft] = useState<Talent>(createTalentForTier(5));

  useEffect(() => {
    for (const tier of unlockedTiers) {
      const exists = talents.some((talent) => talent.tier === tier);
      if (!exists) {
        addTalent(createTalentForTier(tier));
      }
    }
  }, [talents, unlockedTiers, addTalent]);

  const openEditModal = (tier: (typeof TALENT_LEVELS)[number]) => {
    const existing = talents.find((talent) => talent.tier === tier);
    setEditingTier(tier);
    setDraft(existing ?? createTalentForTier(tier));
    setIsModalOpen(true);
  };

  const saveTalent = () => {
    if (editingTier === null) return;
    const index = talents.findIndex((talent) => talent.tier === editingTier);
    if (index === -1) {
      addTalent({ ...draft, tier: editingTier });
    } else {
      updateTalent(index, { ...draft, tier: editingTier });
    }
    setIsModalOpen(false);
    setEditingTier(null);
  };

  return (
    <Stack gap="sm">
      <Text size="sm" c="dimmed">
        Talenty: 1 slot na każdy próg 5 poziomów (od poziomu 5 do 25).
      </Text>
      {unlockedTiers.length === 0 ? (
        <Text size="sm" c="dimmed">
          Na obecnym poziomie brak dostępnych talentów.
        </Text>
      ) : null}
      <Grid gutter="md">
        {unlockedTiers.map((tier) => {
          const index = talents.findIndex((talent) => talent.tier === tier);
          const talent =
            index !== -1 ? talents[index] : createTalentForTier(tier);
          return (
            <Grid.Col key={tier} span={{ base: 12, md: 6 }}>
              <Card withBorder padding="md">
                <Stack gap="sm">
                  <Group justify="space-between" align="flex-start">
                    <Text fw={700}>
                      Talent {tier} lvl - {talent.name.trim() || "Brak nazwy"}
                    </Text>
                    <ActionIcon
                      variant="subtle"
                      aria-label={`Edytuj talent ${tier}`}
                      onClick={() => openEditModal(tier)}
                    >
                      <Pencil size={16} />
                    </ActionIcon>
                  </Group>
                  <Text size="sm" c="dimmed" style={{ whiteSpace: "pre-wrap" }}>
                    {talent.description.trim() ? (
                      <ShortcutAwareText text={talent.description.trim()} />
                    ) : (
                      "Brak opisu."
                    )}
                  </Text>
                </Stack>
              </Card>
            </Grid.Col>
          );
        })}
      </Grid>
      <Modal
        opened={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={
          editingTier === null
            ? "Edytuj talent"
            : `Edytuj talent ${editingTier} lvl`
        }
        centered
      >
        <Stack gap="md">
          <TextInput
            label="Nazwa talentu"
            value={draft.name}
            onChange={(event) =>
              setDraft({ ...draft, name: event.currentTarget.value })
            }
          />
          <Textarea
            label="Opis talentu"
            autosize
            minRows={3}
            value={draft.description}
            onChange={(event) =>
              setDraft({ ...draft, description: event.currentTarget.value })
            }
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={() => setIsModalOpen(false)}>
              Anuluj
            </Button>
            <Button onClick={saveTalent}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
  );
});
