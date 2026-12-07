/**
 * Why: the first page of the sheet: who the character is, how far they got and what haunts them, all readable
 * above the fold; notes below. Each tile owns its editor.
 */
import { ExperiencePanel } from "@/components/ExperiencePanel";
import { MadnessTile } from "@/components/info/MadnessTile";
import { ProfileTile } from "@/components/info/ProfileTile";
import { CharacterNotesPanel } from "@/components/notes/CharacterNotesPanel";
import { Stack } from "@/ui";
import s from "./InfoTab.module.css";

export function InfoTab() {
  return (
    <Stack gap="md">
      <div className={s.top}>
        <ProfileTile />
        <Stack gap="md">
          <ExperiencePanel />
          <MadnessTile />
        </Stack>
      </div>
      <CharacterNotesPanel />
    </Stack>
  );
}
