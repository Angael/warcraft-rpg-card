/**
 * Why: an ability with "Awanse" grows with the levels gained since it was bought, which only the player knows for an
 * old purchase. This line says from which level they count and lets the player correct it.
 * Use in: AbilityCard, AbilityDetail. Keep out: what the advances give (grants with `when.advances`).
 */
import type { DerivedAbilityView } from "@/components/abilities/derivedAbilityView";
import { plural } from "@/lib/plural";
import { useCharacterStore } from "@/store/characterStore";
import { Select, Text } from "@/ui";
import { ALL_ADVANCES } from "@wrpg/handbook";
import s from "./AdvancesLine.module.css";

export function AdvancesLine({
  derived: { gainedAt, advances = 0, isBought },
  index,
  canEdit,
}: {
  derived: Pick<DerivedAbilityView, "gainedAt" | "advances" | "isBought">;
  /** Its place in the character's list; below 0 it is not there. */
  index: number;
  canEdit: boolean;
}) {
  const level = useCharacterStore((state) => state.character.experience.level);
  const setTakenAt = useCharacterStore((state) => state.setAbilityTakenAt);
  if (gainedAt === ALL_ADVANCES)
    return (
      <Text size="sm" color="muted">
        Masz wszystkie awanse tej zdolności.
      </Text>
    );
  const count = `${advances} ${plural(advances, "awans", "awanse", "awansów")}`;
  if (!isBought || !canEdit || index < 0)
    return gainedAt === undefined ? null : (
      <Text size="sm" color="muted">
        Od {gainedAt}. poziomu: {count}
      </Text>
    );
  return (
    <div className={s.line} data-missing={gainedAt === undefined || undefined}>
      <span>Wykupiona na poziomie</span>
      <Select
        aria-label="Poziom wykupienia"
        size="sm"
        className={s.level}
        value={gainedAt ? String(gainedAt) : ""}
        onChange={(value) => {
          if (value) setTakenAt(index, Number(value));
        }}
        options={[
          ...(gainedAt === undefined ? [{ value: "", label: "?" }] : []),
          ...Array.from({ length: level }, (_, i) => ({
            value: String(i + 1),
            label: String(i + 1),
          })),
        ]}
      />
      <span>
        {gainedAt === undefined
          ? "Wybierz go, żeby działały awanse."
          : `· ${count}`}
      </span>
    </div>
  );
}
