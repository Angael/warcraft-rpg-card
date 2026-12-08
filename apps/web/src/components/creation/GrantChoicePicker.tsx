/**
 * Why: one pick inside a race, origin or class grant (`choice`, `characteristicChoice`): the class "+2 STA lub
 * +2 CHA", the starter ability "X lub Y", the advanced skill package, the Zandalari Loa. Saved as
 * `grantChoices[choice.key] = optionId`.
 * Use in: the creation wizard (IdentityDetails) and the class tab (StartingChoices).
 */
import { ZandalariLoaPicker } from "@/components/shared/ZandalariLoaPicker/ZandalariLoaPicker";
import { pickSlot } from "@/components/tabs/classTab/grantSummary";
import {
  ZANDALARI_LOA_CHOICE_KEY,
  isZandalariLoaId,
} from "@/domain/character/zandalariLoaIds";
import type { ActiveChoice } from "@/domain/engine/handbookGrants";
import { ChoiceList, Stack, Text } from "@/ui";

const CHOICE_LABEL: Partial<Record<string, string>> = {
  characteristic: "Wybierz cechę",
  starter_ability: "Wybierz zdolność startową",
  advanced_skill: "Wybierz umiejętność zaawansowaną",
};

interface GrantChoicePickerProps {
  choice: ActiveChoice;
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
  const slot = pickSlot(choice);
  const ownLabel =
    choice.entryId === choice.root.entryId && !choice.grant.when
      ? CHOICE_LABEL[choice.grant.id]
      : undefined;
  return (
    <Stack gap="xs">
      <Text size="sm" weight="medium">
        {ownLabel ?? slot.label}
      </Text>
      <ChoiceList
        aria-label={String(ownLabel ?? slot.label)}
        minColumnWidth={200}
        value={value ?? undefined}
        onChange={(optionId) => onChange(choice.key, optionId)}
        options={slot.options.map((option) => ({
          value: option.value,
          label: option.label,
        }))}
      />
    </Stack>
  );
}
