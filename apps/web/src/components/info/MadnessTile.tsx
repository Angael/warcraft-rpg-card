/**
 * Why: Szaleństwo with its consequences: points (stepper in the header, they change mid-session), the milestone
 * bar, and the phobias and manias as two small pages written in place.
 * Use in: InfoTab.
 */
import { MadnessField, MadnessMeter } from "@/components/info/MadnessInput";
import { characterInsanityThreshold } from "@/domain/character/combatSummary";
import { useCharacterStore } from "@/store/characterStore";
import { SimpleGrid, Stack, TextPad, UiTile } from "@/ui";
import { Sparkles } from "lucide-react";

export function MadnessTile() {
  const madness = useCharacterStore((state) => state.character.madness);
  const phobias = useCharacterStore((state) => state.character.phobias);
  const manias = useCharacterStore((state) => state.character.manias);
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const threshold = useCharacterStore((state) =>
    characterInsanityThreshold(state.character),
  );

  return (
    <UiTile
      title="Szaleństwo i Obłęd"
      titleIcon={<Sparkles size={18} />}
      collapsible={false}
      rightSection={
        <MadnessField
          value={madness}
          threshold={threshold}
          onChange={(next) => updateBasicInfo({ madness: next })}
        />
      }
    >
      <Stack gap="sm">
        <MadnessMeter value={madness} threshold={threshold} />
        <SimpleGrid minColWidth={160} spacing="xs">
          <TextPad
            label="Fobie"
            placeholder="Brak"
            minRows={1}
            value={phobias}
            onChange={(next) => updateBasicInfo({ phobias: next })}
          />
          <TextPad
            label="Manie"
            placeholder="Brak"
            minRows={1}
            value={manias}
            onChange={(next) => updateBasicInfo({ manias: next })}
          />
        </SimpleGrid>
      </Stack>
    </UiTile>
  );
}
