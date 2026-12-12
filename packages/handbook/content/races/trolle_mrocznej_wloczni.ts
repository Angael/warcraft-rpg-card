import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:trolle_mrocznej_wloczni",
    kind: "race",
    name: "Trolle Mrocznej Włóczni",
    page: 32,
    images: [
      {
        src: "/wiki/images/race/trolle_mrocznej_wloczni.avif",
        page: 32,
        width: 598,
        height: 634,
      },
    ],
    text: "Plemię Mrocznej Włóczni wyruszyło z dżungli Wschodnich Królestw w ucieczce przed agresją innych plemion, które popadały we wpływy Hakkara, Loa Krwi. Zbudowały okręty i wyruszyły na Zachód przez Ocean. Podczas pobytu na wyspie niedaleko Maelstromu, Trolle zostały zaatakowane przez Murloki pod wodzą Morskiej Wiedźmy. Pomoc uzyskały od podróżujących do Kalimdoru Orków pod przywództwem wodza Thralla. Trolle pamiętają o pomocy w trudnych czasach – zostały zaufanymi sojusznikami Orków i dołączyły do „Nowej Hordy”.",
    fields: {
      Rozmiar: "średni [2,0-2,5 m]",
      Języki: "wspólny, zandali, orczy lub taur-ahe",
      Przynależność: "Horda",
      "Cechy rasowe": "+2 AGY, +3 SPT",
      Otrzymuje: "„Pływanie (1)” oraz „Żegluga & Nawigacja (1)”",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 3,
      },
      {
        kind: "skillRank",
        skillId: "skill:plywanie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:zegluga_nawigacja",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:trolle_mrocznej_wloczni:trollowa_regeneracja",
      },
      {
        kind: "ability",
        abilityId: "ability:trolle_mrocznej_wloczni:patroni_lowcow_cieni",
      },
    ],
  },
  abilities: [
    {
      id: "ability:trolle_mrocznej_wloczni:trollowa_regeneracja",
      kind: "ability",
      name: "Trollowa regeneracja",
      page: 32,
      text: "jeśli troll jest ranny, a nie otrzymał obrażeń w ciągu tej i ostatniej tury, na końcu tury przywraca sobie 1d4-1 punkty [[Życia|keyword:zycie]] (1d2-1 jeśli troll jest nieprzytomny).",
      combat: {
        triggers: [
          {
            on: "manual",
            label: "Koniec tury bez obrażeń",
            gain: [{ pool: { resource: "health" }, amount: "1d4-1" }],
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Tylko gdy jesteś ranny i nie otrzymałeś obrażeń w tej ani ostatniej turze, na końcu tury. Nieprzytomny: 1d2-1 zamiast 1d4-1.",
          },
        ],
      },
    },
    {
      id: "ability:trolle_mrocznej_wloczni:patroni_lowcow_cieni",
      kind: "ability",
      name: "Patroni Łowców Cieni",
      page: 32,
      text: "wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo:\n- Legba, Loa Szybkości – możesz (jako akcja darmowa) dać sobie 0,5 tury w obecnej turze i przywrócić sobie 1d4+1 [[Życia|keyword:zycie]]. Efektu można użyć raz na godzinę.\n- Lukou, Pani Uzdrowienia – raz na 4 tury możesz przywrócić wybranemu sojusznikowi w zasięgu 10 j. d6+1 punkty Życia. Akcja ta zajmuje 0,5 tury i jest uznawana za akcje „Inną”. Szansa na sukces pewna.\n- Ogoun, Bóg Wojny – kiedy otrzymujesz obrażenia, twoja szansa na sukces kolejnego ataku lub strzału podstawowego rośnie o 5 oraz sprawiasz, że zada on dodatkowo 1 punkt obrażeń. Nie kumuluje się.\n- Bwonsamdi, Loa Śmierci – kiedy otrzymujesz obrażenia i masz z tego powodu stracić przytomność, otrzymujesz dodatkową pełną turę (można użyć raz na godzinę). Tracisz przytomność dopiero, jeśli na jej koniec twoje Życie nadal pozostaje ujemne.",
      combat: {
        pending: [
          {
            need: "buff",
            note: "Legba: raz na godzinę za darmo +0,5 tury i 1d4+1 Życia.",
          },
          {
            need: "trigger",
            note: "Bwonsamdi: raz na godzinę 1 dodatkowa pełna tura przed utratą przytomności, jeśli Życie pozostanie ujemne.",
          },
        ],
        triggers: [
          {
            on: "damageTaken",
            when: [
              {
                kind: "judged",
                note: "Jeśli wybrano Ogouna, kolejny atak lub strzał podstawowy ma +5 do sukcesu i +1 do obrażeń, bez kumulacji.",
              },
            ],
            startsEffect: true,
          },
        ],
        effect: {
          kind: "buff",
          noManualExit: true,
          bonuses: [
            { kind: "chance", scope: { kind: "basicAttack" }, amount: 5 },
            { kind: "damage", scope: { kind: "basicAttack" }, amount: 1 },
            { kind: "chance", scope: { kind: "basicShot" }, amount: 5 },
            { kind: "damage", scope: { kind: "basicShot" }, amount: 1 },
          ],
          triggers: [
            { on: "use", scope: { kind: "basicAttack" }, endsEffect: true },
            { on: "use", scope: { kind: "basicShot" }, endsEffect: true },
          ],
        },
      },
    },
  ],
  origins: [],
};

export default data;
