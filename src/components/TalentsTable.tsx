import { useCharacterStore } from "@/store/characterStore";
import type { Talent } from "@/types/schemas";
import { Card, Grid, Stack, Text, TextInput, Textarea } from "@mantine/core";
import { memo, useEffect } from "react";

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

  useEffect(() => {
    for (const tier of unlockedTiers) {
      const exists = talents.some((talent) => talent.tier === tier);
      if (!exists) {
        addTalent(createTalentForTier(tier));
      }
    }
  }, [talents, unlockedTiers, addTalent]);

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
                <Stack gap="xs">
                  <Text fw={700}>Talent {tier} lvl</Text>
                  <TextInput
                    placeholder="Nazwa talentu"
                    value={talent.name}
                    onChange={(event) =>
                      updateTalent(index, {
                        ...talent,
                        name: event.currentTarget.value,
                      })
                    }
                  />
                  <Textarea
                    placeholder="Opis talentu"
                    autosize
                    minRows={2}
                    value={talent.description}
                    onChange={(event) =>
                      updateTalent(index, {
                        ...talent,
                        description: event.currentTarget.value,
                      })
                    }
                  />
                </Stack>
              </Card>
            </Grid.Col>
          );
        })}
      </Grid>
    </Stack>
  );
});
