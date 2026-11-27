import { Stack, Text } from "@/components/ui/primitives";
import {
  getAbilityIdentityKey,
  toStoredAbility,
} from "@/domain/abilities/editor";
import { resolveAbility } from "@/lib/abilityCatalog";
import { getRaceAbilityBook } from "@/lib/raceAbilityBook";
import { useCharacterStore } from "@/store/characterStore";
import { Button, Paper } from "@mantine/core";
import { memo, useMemo } from "react";

export const EmptyAbilitiesState = memo(function EmptyAbilitiesState() {
  const abilities = useCharacterStore(
    (state) => state.character.abilities.abilities,
  );
  const raceId = useCharacterStore((state) => state.character.raceId);
  const originId = useCharacterStore((state) => state.character.originId);
  const addAbility = useCharacterStore((state) => state.addAbility);

  const raceBook = useMemo(() => getRaceAbilityBook(raceId), [raceId]);

  const raceCandidates = useMemo(() => {
    if (!raceBook) return [];
    const selectedOrigin = raceBook.origins.find(
      (origin) => origin.originId === originId,
    );
    const originAbilities = selectedOrigin
      ? selectedOrigin.abilities
      : raceBook.origins.flatMap((origin) => origin.abilities);
    return [...raceBook.baseAbilities, ...originAbilities];
  }, [originId, raceBook]);

  const addedAbilityIdentitySet = useMemo(
    () =>
      new Set(
        abilities.map((ability) =>
          getAbilityIdentityKey(
            ability.abilityId,
            resolveAbility(ability).name,
          ),
        ),
      ),
    [abilities],
  );

  const initializeRaceAbilities = () => {
    for (const candidate of raceCandidates) {
      const identityKey = getAbilityIdentityKey(
        candidate.id ?? undefined,
        candidate.name,
      );
      if (addedAbilityIdentitySet.has(identityKey)) continue;
      addAbility(
        toStoredAbility({
          abilityId: candidate.id,
          name: candidate.name,
          description: candidate.description,
          isPassive: candidate.isPassive,
          puCost: Math.max(0, candidate.puCost ?? 0),
          hasHelperNote: false,
          helperNote: "",
        }),
      );
    }
  };

  return (
    <Paper withBorder p="lg">
      <Stack align="center" gap="sm">
        <Text size="sm" c="dimmed" ta="center">
          Brak zdolności. Możesz je dodać ręcznie albo zainicjalizować zdolności
          rasowe i pochodzenia.
        </Text>
        <Button onClick={initializeRaceAbilities}>
          Zainicjalizuj zdolności rasowe
        </Button>
      </Stack>
    </Paper>
  );
});
