/**
 * Why: gameplay tooltip copy, quoted from the same handbook entries the wiki shows.
 * Use in: stat and skill UI that needs consistent explanatory text.
 * Keep out: gameplay calculations, component logic and retyped rule text (read it with lib/handbookRules).
 */
import {
  ruleExcerpt,
  ruleListItem,
  ruleText,
  statFormula,
} from "@/lib/handbookRules";

const MOVES = "keyword:ruch";
const REACTIONS = "keyword:reakcja";
const LEVEL_UP = "rule:rozwoj_postaci:awans_na_wyzszy_poziom";
const HERBALISM = "ability:ksiega_tajemnic_alchemicznych:herbalizm";

const withFormula = (text: string, stat: string) =>
  `${text}\n\nRównanie: ${statFormula(stat)}`;

const otherAction = (name: string) => {
  const { note, text } = ruleListItem("keyword:akcje_inne", name);
  return `${name}${note ? ` (${note})` : ""}: ${text}`;
};

/** The paragraph of "Cechy i statystyki" about one characteristic. */
const characteristic = (token: string) => {
  const paragraph = ruleText("rule:cechy_i_statystyki")
    .split("\n\n")
    .find((text) => text.includes(`(${token})**`));
  if (!paragraph) throw new Error(`No handbook text for ${token}`);
  return paragraph.replaceAll("**", "");
};

export const GAME_TOOLTIPS = {
  gniew: ruleText("ability:furia:gniew"),
  zycie: ruleText("keyword:zycie"),
  energia: ruleText("keyword:energia"),
  pancerz: ruleText("keyword:pancerz"),
  um: ruleText("keyword:umiejetnosci_magiczne"),
  puOgolne: `${ruleExcerpt(
    "rule:tworzenie_postaci:krok_szosty_rozdanie_punktow_umiejetnosci",
    "Na start",
    "Na każdym",
  )}\n\n${ruleExcerpt(LEVEL_UP, "Awans na kolejny", "Przy każdym awansie")}`,
  puPodstawowe: `${ruleExcerpt(
    LEVEL_UP,
    "Przy każdym awansie",
    "Na poziomach 5",
  )}\n\nDo puli wlicza się też bonus klasowy na start.`,
  wspolczynnikDoswiadczenia: withFormula(
    ruleText("keyword:wspolczynnik_doswiadczenia"),
    "Współczynnik Doświadczenia",
  ),
  szybkosc: withFormula(ruleText("keyword:szybkosc"), "Szybkość"),
  ruch: ruleExcerpt(MOVES, "Akcja „Ruch”", "Akcja „Szarża”"),
  szarza: ruleExcerpt(MOVES, "Akcja „Szarża”", "Akcja „Bieg”"),
  bieg: ruleExcerpt(MOVES, "Akcja „Bieg”", "Akcja „Skok”"),
  zasiegStrzalu: ruleText("keyword:zasieg_strzalu"),
  zasiegRzutu: ruleText("keyword:zasieg_rzutu"),
  kondycja: ruleText("keyword:kondycja"),
  obciazenie: ruleText("keyword:obciazenie"),
  odwaga: ruleText("keyword:odwaga"),
  odwagaRownanie: withFormula(ruleText("keyword:odwaga"), "Odwaga"),

  "skill:parada": ruleText("skill:parada"),
  "skill:unik": ruleText("skill:unik"),
  "skill:koncentracja": ruleText("skill:koncentracja"),
  "skill:wytrzymalosc": ruleText("skill:wytrzymalosc"),

  trafienieKrytyczne: withFormula(
    ruleText("keyword:trafienie_krytyczne"),
    "Trafienie Krytyczne",
  ),
  obrazeniaKrytyczne: `Obrażenia Krytyczne: ${statFormula("Obrażenia Krytyczne")}`,
  karaZaStrzalWZwarciu: ruleExcerpt(
    "keyword:strzal_podstawowy",
    "Kara za strzał w zwarciu",
    "W przeciwieństwie",
  ),
  celowanie: otherAction("Celowanie"),
  skupienie: otherAction("Skupienie"),
  akcjaDefensywa: otherAction("Akcja defensywna"),
  blok: ruleExcerpt(REACTIONS, "„Blok” jest nietypową", "Akcja „Atak okazji”"),
  atakOkazji: ruleExcerpt(REACTIONS, "Akcja „Atak okazji”"),
  rozbrojenie: otherAction("Rozbrojenie"),
  uzyciePrzedmiotu: otherAction("Użycie przedmiotu"),
  dobranieZmianaBroni: otherAction("Dobranie / Zmiana broni"),
  punktyPrzeznaczenia: ruleText("keyword:punkty_przeznaczenia"),
  punktyPrzygotowania: withFormula(
    ruleText("keyword:punkty_przygotowania"),
    "Punkty Przygotowania",
  ),
  punktyPrzygotowaniaAlchemia: `Zestaw Małego Alchemika: ${ruleText(
    "pathOption:lotr:truciciel:4:zestaw_malego_alchemika",
  )}\n\nPrzygotowany Truciciel: ${ruleExcerpt(
    "pathOption:lotr:truciciel:21:przygotowany_truciciel",
    "podwaja pulę",
    "Na początku walki",
  )}`,
  pospolitosc: ruleExcerpt(HERBALISM, "Rodzaj roślin", "Spis roślin"),
  // Help for the sheet's own counter, not a rule quote.
  herbalizmWydanePunktyPrzygotowania:
    "Wpisz łączną liczbę Punktów Przygotowania wydanych na poszukiwania Herbalizmu. Każde użycie Herbalizmu kosztuje 1 Punkt Przygotowania i trwa 1 godzinę. Ten licznik służy do odblokowywania zadań Zielarza (10/20/40/80).",
  szalenstwo: ruleText("keyword:szalenstwo"),

  ws: characteristic("WS"),
  bs: characteristic("BS"),
  str: characteristic("STR"),
  agy: characteristic("AGY"),
  sta: characteristic("STA"),
  int: characteristic("INT"),
  spt: characteristic("SPT"),
  per: characteristic("PER"),
  cha: characteristic("CHA"),
} as const;
