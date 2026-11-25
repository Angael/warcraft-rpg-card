/**
 * Deterministic slug for handbook entry ids.
 * Polish diacritics → ASCII, lowercase, any run of non [a-z0-9] → "_", trimmed.
 * Example: slugify("Forma Kota") === "forma_kota"; slugify("Łowca Głów") === "lowca_glow".
 */
const MAP: Record<string, string> = {
  ą: "a",
  ć: "c",
  ę: "e",
  ł: "l",
  ń: "n",
  ó: "o",
  ś: "s",
  ź: "z",
  ż: "z",
};

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (ch) => MAP[ch] ?? ch)
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
