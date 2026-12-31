/**
 * Why: one pick inside a race, origin or class grant (`choice`, `characteristicChoice`): the class "+2 STA lub
 * +2 CHA", the starter ability "X lub Y", the advanced skill package, the Zandalari Loa. Saved as
 * `grantChoices[choice.key] = optionId`.
 * Use in: the creation wizard (IdentityDetails) and the class tab (StartingChoices).
 */
import { ZandalariLoaPicker } from "@/components/shared/ZandalariLoaPicker/ZandalariLoaPicker";
import { AbilityName } from "@/components/tabs/classTab/OptionEffects";
import { pickSlot } from "@/components/tabs/classTab/grantSummary";
import {
  ZANDALARI_LOA_CHOICE_KEY,
  isZandalariLoaId,
} from "@/domain/character/zandalariLoaIds";
import type { ActiveChoice } from "@/domain/engine/handbookGrants";
import type { FormulaValues } from "@/lib/formula";
import { ChoiceList, Stack, Text } from "@/ui";

const CHOICE_LABEL: Partial<Record<string, string>> = {
  characteristic: "Wybierz cechę",
  starter_ability: "Wybierz zdolność startową",
  advanced_skill: "Wybierz umiejętność zaawansowaną",
};

/** "Wybierz Loa", "Wybierz cechę": the pick's title here and what the wizard says is still missing. */
export const grantChoiceLabel = (choice: ActiveChoice): string => {
  if (choice.key === ZANDALARI_LOA_CHOICE_KEY) return "Wybierz Loa";
  const own =
    choice.entryId === choice.root.entryId && !choice.grant.when
      ? CHOICE_LABEL[choice.grant.id]
      : undefined;
  return own ?? String(pickSlot(choice).label);
};

/** The ability an option gives, when it gives nothing else. */
const abilityOf = ({ grant }: ActiveChoice, optionId: string) => {
  if (grant.kind !== "choice") return undefined;
  const [given, ...rest] =
    grant.options.find(({ id }) => id === optionId)?.grants ?? [];
  return given?.kind === "ability" && !rest.length
    ? given.abilityId
    : undefined;
};

interface GrantChoicePickerProps {
  choice: ActiveChoice;
  value: string | undefined;
  /** The numbers on an ability's card (see AbilityTooltip). */
  values?: FormulaValues | null;
  onChange: (key: string, optionId: string) => void;
}

export function GrantChoicePicker({
  choice,
  value,
  values,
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
  const label = grantChoiceLabel(choice);
  return (
    <Stack gap="xs">
      <Text size="sm" weight="medium">
        {label}
      </Text>
      <ChoiceList
        aria-label={label}
        minColumnWidth={200}
        value={value ?? undefined}
        onChange={(optionId) => onChange(choice.key, optionId)}
        options={slot.options.map(({ value: id, label: name }) => {
          const abilityId = abilityOf(choice, id);
          return {
            value: id,
            label: abilityId ? (
              <AbilityName abilityId={abilityId} values={values}>
                {name}
              </AbilityName>
            ) : (
              name
            ),
          };
        })}
      />
    </Stack>
  );
}
