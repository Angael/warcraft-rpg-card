/**
 * Why: the one "import a character from a JSON file" flow: file picker, reading the file and opening the sheet
 * afterwards, or the campaign invite the character was brought for. An imported file is always a new character: its first cloud save picks its own slug, so it never
 * overwrites another character (no name comparisons here).
 * Use in: the home "Twoje gry" section and the character creation wizard. Render `element` once; call `pick`
 * from any button.
 * Keep out: parsing/migrating saves (characterStore.importJSON) and file helpers (characterFile).
 */
import { analytics } from "@/analytics";
import { useLeaveWithNewCharacter } from "@/campaign/pendingInvite";
import { useCharacterStore } from "@/store/characterStore";
import { type ChangeEvent, type ReactNode, useRef, useState } from "react";
import { readTextFile } from "./characterFile";

export interface CharacterImport {
  /** Opens the file picker. */
  pick: () => void;
  /** The hidden file input; render once. */
  element: ReactNode;
  error: string | null;
}

export function useCharacterImport(): CharacterImport {
  const leave = useLeaveWithNewCharacter();
  const importJSON = useCharacterStore((state) => state.importJSON);
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const onChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    setError(null);
    let json: string;
    try {
      json = await readTextFile(file);
    } catch {
      setError("Nie udało się odczytać pliku postaci");
      return;
    }
    const result = await importJSON(json);
    if (!result.success) {
      setError(result.error || "Nieprawidłowy plik postaci");
      return;
    }
    analytics.track("character_loaded", { source: "file" });
    leave();
  };

  const element = (
    <input
      ref={inputRef}
      type="file"
      accept="application/json,.json"
      hidden
      aria-label="Plik postaci"
      onChange={(e) => void onChange(e)}
    />
  );

  return { pick: () => inputRef.current?.click(), element, error };
}
