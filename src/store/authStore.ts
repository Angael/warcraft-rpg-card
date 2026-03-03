/**
 * @deprecated Import from "@/store/useAuthStore" or "@/store/firestoreCharacterRepository" directly.
 * This re-export shim exists for backwards compatibility only.
 */
export { useAuthStore } from "@/store/useAuthStore";
export {
  type CharacterMeta,
  deleteCharacter as deleteCharacterFromFirestore,
  listCharacters as listCharactersFromFirestore,
  loadCharacter as loadCharacterFromFirestore,
  nameToSlug,
  saveCharacter as saveCharacterToFirestore,
} from "@/store/firestoreCharacterRepository";
