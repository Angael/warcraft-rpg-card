import { CLASS_ID, type ClassId } from "@/domain/character/v1IdentityIds";

export const CLASS_NAME: Record<ClassId, string> = {
  [CLASS_ID.wojownik]: "Wojownik",
  [CLASS_ID.paladyn]: "Paladyn",
  [CLASS_ID.lowca]: "Łowca",
  [CLASS_ID.lotr]: "Łotr",
  [CLASS_ID.kaplan]: "Kapłan",
  [CLASS_ID.mnich]: "Mnich",
  [CLASS_ID.druid]: "Druid",
  [CLASS_ID.szaman]: "Szaman",
  [CLASS_ID.czarnoksieznik]: "Czarnoksiężnik",
  [CLASS_ID.mag]: "Mag",
  [CLASS_ID.majster]: "Majster",
};
