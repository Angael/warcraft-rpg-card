/**
 * Why: the "race · class" line of a character summary and the props a character list item takes.
 * Use in: CharacterCard (the `/` roster) and AppMenu.
 * Keep out: rendering and loading/import logic.
 */
import {
  getWowClassNameById,
  getWowRaceNameById,
} from "@/lib/wowReferenceData";

export const characterSubtitle = (raceId?: string, classId?: string) => {
  const raceName = (raceId ? getWowRaceNameById(raceId) : null) ?? raceId ?? "";
  const className =
    (classId ? getWowClassNameById(classId) : null) ?? classId ?? "";
  return [raceName, className].filter(Boolean).join(" · ");
};

export interface CharacterRowProps {
  name: string;
  raceId?: string;
  classId?: string;
  imageUrl?: string;
  savedAt?: string;
  /** Name of the campaign it plays in. */
  campaign?: string;
  /** Cover of that campaign: the card's banner shows it instead of the class art. */
  campaignCoverUrl?: string;
  /** The campaign is fighting right now. */
  campaignInCombat?: boolean;
  isCurrent?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  onDelete?: () => void;
  /** Download this character's save as a JSON file. */
  onExport?: () => void;
}
