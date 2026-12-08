/** Validates GM resource edits and applies them to saved inputs without deriving character rules. */
export const RESOURCE_FIELDS = [
  "health",
  "energy",
  "stamina",
  "other",
  "destinyPoints",
  "healthMaxBonus",
  "energyMaxBonus",
  "staminaMaxBonus",
  "destinyPointsMaxBonus",
  "otherMax",
] as const;

export type ResourceField = (typeof RESOURCE_FIELDS)[number];
export interface ResourceEdit {
  field: ResourceField;
  value: number;
  rev: number;
}
export type ResourceValues = Partial<Record<ResourceField, number>>;

const fields: ReadonlySet<string> = new Set(RESOURCE_FIELDS);
const bonusFields = {
  healthMaxBonus: "health",
  energyMaxBonus: "energy",
  staminaMaxBonus: "stamina",
  destinyPointsMaxBonus: "destinyPoints",
} as const;

export function parseResourceValues(body: unknown): ResourceValues | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const entries = Object.entries(body);
  if (!entries.length) return null;
  const values: ResourceValues = {};
  for (const [key, value] of entries) {
    if (!fields.has(key)) return null;
    const field = key as ResourceField;
    const min =
      field === "otherMax"
        ? 1
        : field === "health" || field in bonusFields
          ? -99_999
          : 0;
    if (
      typeof value !== "number" ||
      !Number.isInteger(value) ||
      value < min ||
      value > 99_999
    )
      return null;
    values[field] = value;
  }
  return values;
}

/** Missing or invalid revision metadata is treated as an unseen edit. */
export function readGmRevision(envelope: unknown): number {
  const rev = (envelope as { meta?: { gmRev?: unknown } } | null)?.meta?.gmRev;
  return typeof rev === "number" && Number.isSafeInteger(rev) && rev > 0
    ? rev
    : 0;
}

type CurrentResource = "health" | "energy" | "stamina" | "destinyPoints";
interface SavedModifier {
  id: string;
  target: { kind: string; resource?: string };
  amount: number;
}
interface SavedCharacter {
  resources: { health: number } & Partial<Record<CurrentResource, number>> & {
      other?: { current?: number; max?: number };
    };
  modifiers?: SavedModifier[];
}

export function canEditResources(
  character: unknown,
): character is SavedCharacter {
  return (
    typeof (character as Partial<SavedCharacter> | null)?.resources?.health ===
    "number"
  );
}

export function applyResourceValues(
  character: SavedCharacter,
  values: ResourceValues,
): SavedCharacter {
  const resources = { ...character.resources };
  for (const field of [
    "health",
    "energy",
    "stamina",
    "destinyPoints",
  ] as const) {
    const value = values[field];
    if (value !== undefined) resources[field] = value;
  }
  if (
    values.other !== undefined ||
    (values.otherMax !== undefined && typeof resources.other?.max === "number")
  ) {
    resources.other = {
      ...resources.other,
      ...(values.other === undefined ? {} : { current: values.other }),
      ...(values.otherMax !== undefined &&
      typeof resources.other?.max === "number"
        ? { max: values.otherMax }
        : {}),
    };
  }
  let modifiers = character.modifiers;
  for (const [field, resource] of Object.entries(bonusFields)) {
    const amount = values[field as keyof typeof bonusFields];
    if (amount === undefined) continue;
    const matches = (modifier: SavedModifier) =>
      modifier?.target?.kind === "resourceMax" &&
      modifier.target.resource === resource;
    const previous = Array.isArray(modifiers) ? modifiers : [];
    const total = previous.reduce(
      (sum, mod) => sum + (matches(mod) ? mod.amount : 0),
      0,
    );
    if (total === amount) continue;
    const id = `gm:resourceMax:${resource}`;
    modifiers = previous.filter((mod) => !matches(mod) && mod?.id !== id);
    if (amount !== 0) {
      const modifier = {
        id,
        target: { kind: "resourceMax", resource },
        source: "gm",
        label: "Bonus od MG",
        temporary: false,
        freeFromGm: true,
        amount,
      };
      modifiers.push(modifier);
    }
  }
  return {
    ...character,
    resources,
    ...(modifiers !== character.modifiers ? { modifiers } : {}),
  };
}
