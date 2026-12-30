/**
 * Why: shows a player what an admin changed in their character past its read-only setting (MCP admin override):
 * when, why and each value before and after.
 * Use in: IntegrationsPage. Keep out: fetching and restoring versions.
 */
import { Stack, Text } from "@/ui";
import s from "./AdminEditLog.module.css";

export interface AdminEdit {
  at: number;
  reason: string;
  changes: {
    /** Path in the save, e.g. `gear.3.damage`. */
    field: string;
    /** Name of the list entry the change is in. */
    item?: string;
    before: unknown;
    after: unknown;
  }[];
}

/** Names of the save fields people know from the sheet; others are shown as they are. */
const LABELS: Record<string, string> = {
  gear: "Ekwipunek",
  equipment: "Ekwipunek",
  currency: "pieniądze",
  resources: "Zasoby",
  characteristics: "Cechy",
  experience: "Doświadczenie",
  abilities: "Zdolności",
  skills: "Umiejętności",
  modifiers: "Modyfikatory",
  companions: "Towarzysze",
  notes: "Notatki",
  scratchNotes: "Brudnopis",
  background: "Historia postaci",
  alchemy: "Alchemia",
  name: "nazwa",
  damage: "obrażenia",
  count: "ilość",
  weight: "waga",
  inUse: "w użyciu",
  blockChance: "szansa na blok",
  armorValue: "pancerz",
  health: "zdrowie",
  stamina: "wytrzymałość",
  level: "poziom",
  base: "wartość bazowa",
  development: "rozwinięcie",
  order: "kolejność",
};
const MAX_VALUE = 120;

function valueText(value: unknown): string {
  if (value === null || value === undefined || value === "") return "puste";
  if (typeof value === "boolean") return value ? "tak" : "nie";
  const text = typeof value === "object" ? JSON.stringify(value) : `${value}`;
  return text.length > MAX_VALUE ? `${text.slice(0, MAX_VALUE)}…` : text;
}

/** "Ekwipunek, Kosa Eluny, obrażenia: było puste, jest 1d10". */
export function adminChangeText({
  field,
  item,
  before,
  after,
}: AdminEdit["changes"][number]): string {
  const [section, ...rest] = field.split(".");
  // The entry's name replaces its position. Without a name a position counts from one, as people do.
  const path = item === undefined ? rest : [item, ...rest.slice(1)];
  const place = [
    LABELS[section] ?? section,
    ...path.map((part, i) =>
      i === 0 && item !== undefined
        ? part
        : /^\d+$/.test(part)
          ? `${Number(part) + 1}.`
          : (LABELS[part] ?? part),
    ),
  ].join(", ");
  if (rest.at(-1) === "order") return `${place}: zmieniona`;
  const isObject = (value: unknown) =>
    typeof value === "object" && value !== null;
  if (item !== undefined && rest.length === 1) {
    if (after === null && isObject(before)) return `${place}: usunięto`;
    if (before === null && isObject(after)) return `${place}: dodano`;
  }
  return `${place}: było ${valueText(before)}, jest ${valueText(after)}`;
}

export function AdminEditLog({ edits }: { edits: AdminEdit[] }) {
  if (!edits.length) return null;
  return (
    <Stack gap="xs" className={s.log}>
      <Text weight="semibold" size="sm">
        Zmiany administratora
      </Text>
      {edits.map((edit, i) => (
        // Entries are only ever added on top, so the position from the end is stable.
        <Stack key={edits.length - i} gap={4}>
          <Text size="sm" color="secondary">
            {new Date(edit.at).toLocaleString("pl-PL")}
          </Text>
          <Text size="sm">{edit.reason}</Text>
          <ul className={s.changes}>
            {edit.changes.map((change) => {
              const text = adminChangeText(change);
              return <li key={`${change.field} ${text}`}>{text}</li>;
            })}
          </ul>
        </Stack>
      ))}
    </Stack>
  );
}
