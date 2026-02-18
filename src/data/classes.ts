export interface ClassDefinition {
  id: string;
  name: string;
}

export const CLASS: Record<string, ClassDefinition> = {
  wojownik: { id: "wojownik", name: "Wojownik" },
  paladyn: { id: "paladyn", name: "Paladyn" },
  lowca: { id: "lowca", name: "Łowca" },
  lotr: { id: "lotr", name: "Łotr" },
  kaplan: { id: "kaplan", name: "Kapłan" },
  mnich: { id: "mnich", name: "Mnich" },
  druid: { id: "druid", name: "Druid" },
  szaman: { id: "szaman", name: "Szaman" },
  czarnoksieznik: { id: "czarnoksieznik", name: "Czarnoksiężnik" },
  mag: { id: "mag", name: "Mag" },
};
