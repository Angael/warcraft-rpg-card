/**
 * Why: one pick inside a race, origin or class grant (HANDBOOK_GRANTS `choice`): the class "+2 STA lub
 * +2 CHA", the starter ability "X lub Y", the advanced skill package, the Zandalari Loa. Saved as
 * `grantChoices[choice.key] = optionId`.
 * Use in: the creation wizard (IdentityDetails).
 */
import { ZandalariLoaPicker } from "@/components/shared/ZandalariLoaPicker/ZandalariLoaPicker";
import { pickSlotsOf } from "@/components/tabs/classTab/grantSummary";
import type { CreationChoice } from "@/domain/character/creationOptions";
import {
  ZANDALARI_LOA_CHOICE_KEY,
  isZandalariLoaId,
} from "@/domain/character/zandalariLoaIds";
import { Chip, ChipGroup, Stack, Text } from "@/ui";

const CHOICE_LABEL: Partial<Record<string, string>> = {
  characteristic: "Wybierz cechę",
  starter_ability: "Wybierz zdolność startową",
  advanced_skill: "Wybierz umiejętność zaawansowaną",
};

interface GrantChoicePickerProps {
  choice: CreationChoice;
  value: string | undefined;
  onChange: (key: string, optionId: string) => void;
}

export function GrantChoicePicker({
  choice,
  value,
  onChange,
}: GrantChoicePickerProps) {
  if (choice.key === ZANDALARI_LOA_CHOICE_KEY)
    return (
      <ZandalariLoaPicker
        value={isZandalariLoaId(value) ? value : null}
        onChange={(loa) => onChange(choice.key, loa)}
      />
    );
  const labels = new Map(
    pickSlotsOf(choice.ownerId)
      .find((slot) => slot.key === choice.key)
      ?.options.map((option) => [option.value, option.label]),
  );
  return (
    <Stack gap="xs">
      <Text size="sm" weight="medium">
        {CHOICE_LABEL[choice.choiceId] ?? "Do wyboru"}
      </Text>
      <ChipGroup>
        {choice.optionIds.map((optionId) => (
          <Chip
            key={optionId}
            component="button"
            type="button"
            active={value === optionId}
            onClick={() => onChange(choice.key, optionId)}
          >
            {labels.get(optionId) || optionId}
          </Chip>
        ))}
      </ChipGroup>
    </Stack>
  );
}
