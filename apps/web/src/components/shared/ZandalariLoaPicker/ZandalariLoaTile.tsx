/**
 * Why: lets a Zandalari character (including saves made before the Loa was
 * recorded) set or change the "Kraina Bogów" pick on the sheet.
 * Use in: the class tab, next to the starting bonuses. Renders nothing for other races.
 */
import {
  ZANDALARI_LOA_BY_ID,
  isZandalariCharacter,
} from "@/domain/character/zandalariLoa";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, UiTile } from "@/ui";
import { Sparkles } from "lucide-react";
import { ZandalariLoaPicker } from "./ZandalariLoaPicker";

export function ZandalariLoaTile() {
  const raceId = useCharacterStore((state) => state.character.raceId);
  const loaId = useCharacterStore(
    (state) => state.character.raceCreationChoices.zandalariLoa ?? null,
  );
  const setLoa = useCharacterStore((state) => state.setZandalariLoa);
  if (!isZandalariCharacter({ raceId })) return null;
  return (
    <UiTile
      title="Kraina Bogów"
      titleIcon={<Sparkles size={18} />}
      collapsible={false}
      rightSection={
        loaId ? (
          <Badge tone="accent">{ZANDALARI_LOA_BY_ID[loaId].name}</Badge>
        ) : (
          <Badge tone="warning">Nie wybrano Loa</Badge>
        )
      }
    >
      <ZandalariLoaPicker
        value={loaId}
        onChange={setLoa}
        intro={
          loaId
            ? "Twój Loa. Zmiana cofa poprzednie błogosławieństwo."
            : "Ta postać nie ma jeszcze wybranego Loa. Wybierz, którego czcisz."
        }
      />
    </UiTile>
  );
}
