export const WOW_CLASSES = [
  "Wojownik",
  "Paladyn",
  "Łowca",
  "Łotr",
  "Kapłan",
  "Mnich",
  "Druid",
  "Szaman",
  "Czarnoksiężnik",
  "Mag",
] as const;

export const WOW_RACES = [
  "Ludzie",
  "Krasnoludy",
  "Gnomy",
  "Królestwo Gilneas",
  "Draenei",
  "Nocne Elfy",
  "Wysokie Elfy",
  "Orkowie",
  "Taureni",
  "Ogry",
  "Plemiona Trolli",
  "Plemię Mrocznej Włóczni",
  "Gobliny",
  "Nieumarli",
  "Pandareni",
  "Tuskarrowie",
  "Tortollanie",
  "Sethrakowie",
  "Trolle Zandalari",
  "Arakkoa",
  "Aqir",
  "Mogu",
  "Tol'vir",
  "Murloki",
  "Nagi",
  "Jinyu",
  "Hozeni",
  "Furbolgi",
  "Smoczy Służebnicy",
  "Vrykule",
  "Centaury",
  "Kolcobestie",
  "Gnolle",
  "Koboldy",
  "Eteryczni",
  "Vulpera",
] as const;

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

export const WOW_SPECIALIZATIONS = Array.from(
  new Set(Object.values(WOW_SPECIALIZATIONS_BY_CLASS).flat()),
).sort((a, b) => a.localeCompare(b, "pl"));

// Based on the class section in Warcraft-RPG-9.2.0 (class abilities),
// only Wojownik explicitly starts with the "Gniew" resource.
export const WOW_CLASSES_WITH_GNIEW = ["Wojownik"] as const;

export const isKnownWowClass = (value: string): value is WowClass => {
  const normalized = value.trim().toLocaleLowerCase("pl-PL");
  return WOW_CLASSES.some(
    (className) => className.toLocaleLowerCase("pl-PL") === normalized,
  );
};

export const isKnownWowRace = (value: string): boolean => {
  const normalized = value.trim().toLocaleLowerCase("pl-PL");
  return WOW_RACES.some(
    (raceName) => raceName.toLocaleLowerCase("pl-PL") === normalized,
  );
};

export const isKnownWowSpecialization = (value: string): boolean => {
  const normalized = value.trim().toLocaleLowerCase("pl-PL");
  return WOW_SPECIALIZATIONS.some(
    (specialization) =>
      specialization.toLocaleLowerCase("pl-PL") === normalized,
  );
};

export const getWowSpecializationsForClass = (value: string): string[] => {
  const knownClass = WOW_CLASSES.find(
    (className) =>
      className.toLocaleLowerCase("pl-PL") ===
      value.trim().toLocaleLowerCase("pl-PL"),
  );
  if (!knownClass) return WOW_SPECIALIZATIONS;
  return [...WOW_SPECIALIZATIONS_BY_CLASS[knownClass]].sort((a, b) =>
    a.localeCompare(b, "pl"),
  );
};

export const getDefaultEnergyResourceNameForClass = (value: string): string => {
  const normalizedClass = value.trim().toLocaleLowerCase("pl-PL");
  const hasGniew = WOW_CLASSES_WITH_GNIEW.some(
    (className) => className.toLocaleLowerCase("pl-PL") === normalizedClass,
  );
  return hasGniew ? "Gniew" : "Energia";
};
