import { useCharacterStore } from "@/store/characterStore";
import { seedMockCharacter } from "@/storybook/mockCharacter";
import { createCharacterNote } from "@/types/character";
import { AppSidebar } from "../AppSidebar";
import { CharacterNotesPanel } from "./CharacterNotesPanel";

export default {
  title: "Sheet/Info/Notes",
  beforeEach() {
    seedMockCharacter();
    useCharacterStore.getState().updateBasicInfo({
      notes: ["Port", "Karczma", "Warta", "Stara mapa"].map((title, i) =>
        createCharacterNote({
          title,
          content:
            i === 3
              ? `${"Droga prowadzi przez las. ".repeat(12)}Za mostem leży Żelazny Klucz do skarbca.`
              : "Spotkanie o świcie.",
        }),
      ),
    });
  },
};
export const Panel = { render: () => <CharacterNotesPanel /> };
export const Sidebar = {
  render: () => (
    <div style={{ maxWidth: 300 }}>
      <AppSidebar
        activeTab="info"
        showAllOnCompact
        onOpenBattle={() => {}}
        onOpenNotes={() => {}}
      />
    </div>
  ),
};
