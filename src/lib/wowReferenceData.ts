import { CLASS } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
import { normalizeLabel, toEntityId } from "@/lib/idUtils";

export const WOW_CLASSES = Object.values(CLASS).map((entry) => entry.name);
export const WOW_RACES = Object.values(RACE_NAME);

export const WOW_SPECIALIZATIONS_BY_CLASS = {
  Wojownik: [
    "Rycerz",
    "Gladiator",
    "Berserker",
    "Pogromca",
    "Wojownik Żywiołów",
    "Karczemny Awanturnik",
    "Kowal Wojenny",
    "Dziki Barbarzyńca",
    "Żołnierz Upadłych",
    "Pieśniarz Bitewny",
    "Zwojownik",
  ],
  Paladyn: [
    "Rycerz Srebrnej Dłoni",
    "Kleryk Kuźni",
    "Słońcowierca",
    "Obrońca",
    "Smoczy Czempion",
    "Tarczownik",
  ],
  Łowca: [
    "Wybraniec Dzikich Ostępów",
    "Łowca Grubego Zwierza",
    "Władca Bestii",
    "Jazda Partyzancka",
    "Szalony Naukowiec",
    "Łowca Głów",
    "Demoniczny Tropiciel",
  ],
  Łotr: [
    "Zawodowiec",
    "Truciciel",
    "Szybkostrzelny",
    "Błazen",
    "Przedsiębiorca",
    "Zwadźca",
    "Komandos",
    "Bukanier",
  ],
  Kapłan: [
    "Wyznawca Świętego Światła",
    "Kultysta Przedwiecznych Bogów",
    "Kapłan Tytanów",
    "Kapłan Dzikich Bogów",
    "Krwawy Apostoł",
    "Zawierzony Smokom",
    "Łowca Cieni",
    "Prorok",
    "Kapłan Banku Światowego",
    "Mentalista",
  ],
  Mnich: [
    "Droga Duszy",
    "Droga Ostrza",
    "Droga Równowagi",
    "Droga Cieni",
    "Droga Niebian",
    "Droga Pięści",
    "Droga Ziół",
  ],
  Druid: [
    "Nauki Cenariusa",
    "Dinomanta",
    "Mówca Lasu",
    "Mieszkaniec Moczarów",
    "Grzybomanta",
    "Druid Płomieni",
    "Adept Astromancji",
    "Druid Kła",
  ],
  Szaman: [
    "Szaman Bitewny",
    "Prorok",
    "Elementalista Kręgu Ziemi",
    "Mroczny Szaman",
    "Wiedźma",
    "Stróż Duchów Dziczy",
    "Mędrzec Głębin",
    "Kultysta Młota Zmierzchu",
    "Mówca Duchów",
    "Zaklinacz Bojowy",
    "Bagienny Pustelnik",
  ],
  Czarnoksiężnik: [
    "Czarnoksiężnik Czarnego Żniwa",
    "Łowca Demonów",
    "Imp-onujący Czarownik",
    "Służebnik Legionu",
    "Nekrolita",
    "Prawnik z Piekła Rodem",
    "Czarownik Pustki",
    "Łamacz Umysłów",
  ],
  Mag: [
    "Mag Dalaranu",
    "Mag Starszej Drogi",
    "Akolita Kultu Potępionych",
    "Spaczony Mag",
    "Dziedzic Tytanów",
    "Magiczne Ostrze",
    "Alchemik",
    "Technomag",
    "Arkaniczny Animator",
    "Zaklinacz Bojowy",
  ],
} as const;

export type WowClass = keyof typeof WOW_SPECIALIZATIONS_BY_CLASS;

export const WOW_CLASS_NAMES_BY_ID: Record<string, string> = Object.fromEntries(
  Object.values(CLASS).map((entry) => [entry.id, entry.name]),
);

export const WOW_RACE_NAMES_BY_ID: Record<string, string> = Object.fromEntries(
  Object.entries(RACE_NAME),
);

const WOW_CLASS_ID_BY_NAME: Record<string, string> = Object.fromEntries(
  Object.values(CLASS).map((entry) => [entry.name, entry.id]),
);

const WOW_RACE_ID_BY_NAME: Record<string, string> = Object.fromEntries(
  Object.entries(RACE_NAME).map(([id, name]) => [name, id]),
);

export const WOW_SPECIALIZATIONS_BY_CLASS_ID: Record<string, readonly string[]> =
  Object.fromEntries(
    Object.entries(WOW_SPECIALIZATIONS_BY_CLASS).map(([className, specs]) => [
      WOW_CLASS_ID_BY_NAME[className],
      specs,
    ]),
  );

export const WOW_CLASSES_WITH_GNIEW = [CLASS.wojownik.id] as const;

export const getWowClassId = (className: string): string | null => {
  const target = normalizeLabel(className);
  for (const [knownName, knownId] of Object.entries(WOW_CLASS_ID_BY_NAME)) {
    if (normalizeLabel(knownName) === target) return knownId;
  }
  return null;
};

export const getWowClassNameById = (classId: string): string | null =>
  WOW_CLASS_NAMES_BY_ID[classId] ?? null;

export const getWowRaceId = (raceName: string): string | null => {
  const target = normalizeLabel(raceName);
  for (const [knownName, knownId] of Object.entries(WOW_RACE_ID_BY_NAME)) {
    if (normalizeLabel(knownName) === target) return knownId;
  }
  return null;
};

export const getWowRaceNameById = (raceId: string): string | null =>
  WOW_RACE_NAMES_BY_ID[raceId] ?? null;

export const getWowSpecializationId = (pathName: string): string =>
  toEntityId(pathName);

export const WOW_SPECIALIZATIONS = Array.from(
  new Set(Object.values(WOW_SPECIALIZATIONS_BY_CLASS).flat()),
).sort((a, b) => a.localeCompare(b, "pl"));

export const isKnownWowClass = (value: string): value is WowClass => {
  const normalized = normalizeLabel(value);
  return WOW_CLASSES.some((className) => normalizeLabel(className) === normalized);
};

export const isKnownWowRace = (value: string): boolean => {
  const normalized = normalizeLabel(value);
  return WOW_RACES.some((raceName) => normalizeLabel(raceName) === normalized);
};

export const isKnownWowSpecialization = (value: string): boolean => {
  const normalized = normalizeLabel(value);
  return WOW_SPECIALIZATIONS.some(
    (specialization) => normalizeLabel(specialization) === normalized,
  );
};

export const getWowSpecializationsForClass = (classId: string): string[] => {
  const specializations = WOW_SPECIALIZATIONS_BY_CLASS_ID[classId];
  if (!specializations) return WOW_SPECIALIZATIONS;
  return [...specializations].sort((a, b) => a.localeCompare(b, "pl"));
};

export const getDefaultEnergyResourceNameForClass = (classId: string): string =>
  WOW_CLASSES_WITH_GNIEW.includes(classId) ? "Gniew" : "Energia";
