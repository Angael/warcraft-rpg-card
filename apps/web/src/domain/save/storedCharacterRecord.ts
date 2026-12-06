/** Unwraps character envelopes for the current reader and the legacy migrator. */
export const recordOf = (value: unknown): Record<string, unknown> | null => {
  if (!value || typeof value !== "object") return null;
  const candidate = value as { character?: unknown };
  if (candidate.character && typeof candidate.character === "object")
    return candidate.character as Record<string, unknown>;
  return value as Record<string, unknown>;
};
