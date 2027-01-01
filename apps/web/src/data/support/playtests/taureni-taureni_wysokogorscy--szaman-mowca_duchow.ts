import type { Playtest, PlaytestNotes } from "../types";

export const playtest: Playtest = {
  race: "origin:taureni:taureni_wysokogorscy",
  path: "classPath:szaman:mowca_duchow",
  status: "sketch",
  date: "2026-12-24",
  known: [],
};

export const notes: PlaytestNotes = {
  commit: "c055edee",
  levels: [],
  books: [],
  summary:
    "Wstępny szkic z czytania kodu, postać jeszcze nierozegrana. Uwaga dotyczy każdego Szamana, który ma „Moc Duchów”.",
  build: [],
  findings: [
    {
      title: "Karta nie liczy PU z „Mocy Duchów”",
      state: "fixed",
      kind: "brak funkcji, wysoka dla Szamana",
      where:
        "punkty PU; `ability:harmonia_zywiolow:moc_duchow`, `pathOption:szaman:mowca_duchow:1:bliskosc_duchow`",
      actual:
        "nie ma puli 3 + poziom PU na zdolności aktywne ani jej +3 z „Bliskości Duchów”, a zwykłe PU nie maleją o 1 za awans.",
      source:
        "„zyskuje o 1 mniej PU przy awansie na kolejne poziomy. W zamian, zyskuje pulę Punktów Umiejętności [3+poziom] do wykorzystania na zdolności aktywne” (s. 330); „zwiększona o 3 PU” (s. 145)",
      fix: "#151. Sprawdzone w aplikacji 2026-12-31: pula zdolności ma 7 PU na 1 poziomie i 11 na 5 (3 + poziom + 3), a zwykłe PU 5 i 9 (o 1 mniej za awans).",
    },
  ],
  remarks: [],
  abilities: [],
  stats: [],
  decisions: [],
  fight: [],
  missing: [],
  ideas: [],
  unchecked: [
    "Wszystko poza PU z „Mocy Duchów”: postaci nikt jeszcze nie rozegrał.",
  ],
};
