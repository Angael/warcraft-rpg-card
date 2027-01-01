/**
 * Why: an ability with "Awanse" grows with the levels gained since it was bought, which only the player knows for an
 * old purchase. This chip says from which level they count and changes it with one click.
 * Use in: AbilityCard (beside the type), AbilityDetail (among the badges). Keep out: what the advances give (grants
 * with `when.advances`).
 */
import type { DerivedAbilityView } from "@/components/abilities/derivedAbilityView";
import { plural } from "@/lib/plural";
import { useCharacterStore } from "@/store/characterStore";
import { Select, Tooltip } from "@/ui";
import { ALL_ADVANCES } from "@wrpg/handbook";

const fromLevel = (level: number | string) => `Od ${level} lvl`;

export function LevelChip({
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
  if (gainedAt === ALL_ADVANCES) return <span>wszystkie awanse</span>;
  const count = `${advances} ${plural(advances, "awans", "awanse", "awansów")}`;
  if (!isBought || !canEdit || index < 0)
    return gainedAt === undefined ? null : (
      <Tooltip label={count}>
        <span>{fromLevel(gainedAt)}</span>
      </Tooltip>
    );
  // A level above the character's own (a level taken back) still has to show.
  const levels = Math.max(level, gainedAt ?? 0);
  return (
    <Tooltip
      wrap
      label={
        gainedAt === undefined
          ? "Na którym poziomie wykupiona?"
          : `Wykupiona na ${gainedAt}. poziomie: ${count}`
      }
    >
      <Select
        aria-label="Poziom wykupienia"
        variant="chip"
        tone={gainedAt === undefined ? "warning" : undefined}
        value={gainedAt ? String(gainedAt) : ""}
        onChange={(value) => {
          if (value) setTakenAt(index, Number(value));
        }}
        options={[
          ...(gainedAt === undefined
            ? [{ value: "", label: fromLevel("?") }]
            : []),
          ...Array.from({ length: levels }, (_, i) => ({
            value: String(i + 1),
            label: fromLevel(i + 1),
          })),
        ]}
      />
    </Tooltip>
  );
}
