/**
 * Why: the sheet's ability card shows cast time, range and cooldown from `fields`/`mechanics` only, so
 * an ability that tells them just in prose ("raz na dwie tury, jako darmowej akcji") looks like it has
 * none. This heuristic finds prose where the ability describes its own use and the stat is missing.
 * On failure: add the stat to the entry's `fields` (FORMAT.md › Abilities). If the sentence is about
 * something else (another ability, one of several variants), add it to KNOWN_EXCLUSIONS.
 * Keep out: exact parsing of values (src/mechanics.ts).
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { ABILITY_TEXT_INDEX, ENGINE_ABILITY_INDEX } from "../src/catalog.ts";
import { stripLinks } from "../src/links.ts";

type Stat = "Czas rzucania" | "Odnowienie" | "Zasięg";

const ACTION = "(?:re)?akcj\\p{L}*";
/** "darmowa, pewna akcja", "akcji darmowej", "darmową reakcję" (any inflection). */
const FREE_ACTION = `(?:darmow\\p{L}*[^.]{0,12}?${ACTION}|${ACTION}[^.]{0,12}?darmow\\p{L}*)`;
const TIMES =
  "(?:raz|razy) (?:dziennie|(?:na|w ciągu) (?:cel na )?(?:[\\p{L}\\d]+ )?(?:tur|minut|godzin|dzień|dnia|dni|dob|walk))";

const CUES: Record<Stat, RegExp[]> = {
  "Czas rzucania": [
    // "Jest to darmowa akcja", "Można użyć …, jako darmowej akcji", "Aktywacja … jest darmową akcją"
    `(?:jest to|(?:można|możesz) (?:\\p{L}+ )?(?:użyć|wykonać)[^.]*?jako|(?:użycie|aktywacja|przemiana)[^.]{0,40}? jest|efekt to)[^.]{0,25}?${FREE_ACTION}`,
    // "jako akcję darmową możesz …", "możesz (jako darmowa akcja) …"
    `(?:^|[.:] )jako (?:pewn\\p{L}* )?${FREE_ACTION},? (?:\\p{L}+ )?(?:możesz|może)`,
    `możesz,? \\(?jako (?:pewn\\p{L}* )?${FREE_ACTION}`,
  ].map((source) => new RegExp(source, "iu")),
  Odnowienie: [
    // "Można użyć trzy razy na dzień", "którą możesz wykonać raz na turę"
    `(?:można|możesz) (?:\\p{L}+ ){0,2}?(?:użyć|wykonać|wykorzystać)[^.]{0,40}?${TIMES}`,
    // "Raz na godzinę, jako akcja darmowa, możesz …"
    `${TIMES}\\p{L}*,?(?: \\(?jako [^.,)]{0,40}[,)]*)? (?:możesz|może|masz możliwość)`,
  ].map((source) => new RegExp(source, "iu")),
  Zasięg: [
    /w zasięgu (?:do |maksymalnie )?\d/iu,
    /o zasięgu (?:rzucania równym )?(?:\d|dotyk)/iu,
    /zasięg zdolności to/iu,
  ],
};

/** Reviewed false positives: the stat in the prose is not the ability's own. */
const KNOWN_EXCLUSIONS: { reason: string; ids: Record<string, Stat[]> }[] = [
  {
    reason: "Several variants, levels or modules, each with its own stats.",
    ids: {
      "ability:trolle_mrocznej_wloczni:patroni_lowcow_cieni": [
        "Czas rzucania",
        "Odnowienie",
        "Zasięg",
      ],
      "ability:plemiona_trolli_trolle_zandalari:kraina_bogow": [
        "Czas rzucania",
        "Odnowienie",
      ],
      "ability:murloki:dlugim_marszem_zycie_jest": [
        "Czas rzucania",
        "Odnowienie",
        "Zasięg",
      ],
      "ability:chodzacy_po_wietrze:polaczenie_duszy": ["Odnowienie", "Zasięg"],
      "ability:inzynieria_ogolna:zaawansowana_robotyka": [
        "Czas rzucania",
        "Odnowienie",
      ],
      "ability:fortyfikacja:projekt_mech_plecak": ["Czas rzucania"],
      "ability:czarna_ksiega_smierci:mroczne_porazenie": ["Odnowienie"],
      "pathOption:druid:adept_astromancji:21:wybraniec_sklepienia_niebieskiego":
        ["Odnowienie"],
    },
  },
  {
    reason:
      "The distance is of a side effect around the character, not the ability's range.",
    ids: {
      "pathOption:mnich:droga_ostrza:15:lustrzane_odbicia": ["Zasięg"],
      "pathOption:druid:mowca_lasu:19:namaszczenie_matecznika": ["Zasięg"],
      "pathOption:czarnoksieznik:plugawiciel_krwi:23:fel_w_zylach": ["Zasięg"],
    },
  },
  {
    reason:
      "Changes how another ability or a basic action is used; it is not an action itself.",
    ids: {
      "pathOption:wojownik:wojownik_zywiolow:13:wieksze_dary_zywiolow": [
        "Odnowienie",
        "Zasięg",
      ],
      "pathOption:paladyn:lamacz_zaklec:16:blyskawiczna_ochrona_przed_magia": [
        "Czas rzucania",
      ],
      "pathOption:paladyn:kleryk_kuzni:4:walka_oburacz": ["Czas rzucania"],
      "pathOption:lowca:wybraniec_dzikich_ostepow:11:ksiezycowe_ostrze": [
        "Czas rzucania",
      ],
      "pathOption:lowca:jazda_partyzancka:12:sidla": ["Odnowienie"],
      "pathOption:lowca:lowca_glow:1:elastyczna_taktyka": [
        "Czas rzucania",
        "Odnowienie",
      ],
      "pathOption:lowca:lowca_glow:13:prosto_w_pulapke": ["Czas rzucania"],
      "pathOption:lowca:demoniczny_tropiciel:4:poskromienie_demonicznego_serca":
        ["Czas rzucania"],
      "pathOption:lotr:blazen:23:kuglarz_doskonaly": ["Odnowienie"],
      "pathOption:lotr:komandos:13:tajemny_celownik": [
        "Czas rzucania",
        "Odnowienie",
      ],
      "pathOption:lotr:komandos:22:mistyczna_strzala": ["Odnowienie"],
      "pathOption:mnich:droga_cieni:4:szkolenie_w_walce_zasiegowej": [
        "Czas rzucania",
        "Odnowienie",
      ],
      "pathOption:mnich:droga_piesci:8:opt_3": ["Czas rzucania", "Odnowienie"],
      "pathOption:szaman:goblinska_szkola_szamanizmu:7:czas_to_pieniadz": [
        "Czas rzucania",
      ],
      "pathOption:mag:spaczony_mag:20:moc_otchlani": ["Odnowienie"],
      "pathOption:mag:technomag:7:magiczne_pradnice": ["Czas rzucania"],
      "pathOption:mag:piromanta:13:zar_z_wnetrza": ["Czas rzucania"],
      "ability:ochrona:ulepszona_tarcza_swiatlosci": [
        "Czas rzucania",
        "Odnowienie",
      ],
      "ability:tkanie_mgiel:lekarz_z_powolania": ["Odnowienie"],
      "ability:harmonia_zywiolow:totemiczna_synergia": ["Odnowienie"],
      "ability:powietrze:prowadzace_wiatry": ["Czas rzucania", "Odnowienie"],
      "talent:paladyn:25:laska_niebios": ["Odnowienie", "Zasięg"],
      "talent:lotr:15:szybka_trutka": ["Czas rzucania", "Odnowienie"],
      "talent:kaplan:15:pospiech_ku_dobremu": ["Czas rzucania"],
      "talent:druid:5:wieksze_orzezwienie": ["Odnowienie"],
      "talent:druid:5:symbioza": ["Odnowienie"],
      "talent:druid:20:zwierzeca_dusza": ["Czas rzucania"],
      "talent:mag:15:mobilnosc": ["Czas rzucania", "Odnowienie"],
    },
  },
  {
    reason:
      "The limit is of a follow-up action the ability or crafted item allows, not of its own use.",
    ids: {
      "pathOption:wojownik:kowal_wojenny:13:kunsztowna_bron": ["Odnowienie"],
      "pathOption:wojownik:kowal_wojenny:13:kunsztowna_tarcza": ["Odnowienie"],
      "pathOption:lowca:treser_cyrkowy:1:mistrzostwo_zonglowania": [
        "Odnowienie",
      ],
      "pathOption:lotr:blazen:1:mistrzostwo_zonglowania": ["Odnowienie"],
      "ability:ziemia:dar_deepholm": ["Odnowienie"],
      "ability:ksiega_harpunnika:rzut_harpunem": ["Odnowienie"],
    },
  },
];

/** Stats the prose describes as the ability's own but neither `fields` nor `mechanics` hold. */
function missingStats(entry: {
  text: string;
  fields?: Record<string, string>;
  hasCooldown?: boolean;
}): Stat[] {
  const text = stripLinks(entry.text);
  const labels = Object.keys(entry.fields ?? {});
  const told = (stat: Stat) => CUES[stat].some((cue) => cue.test(text));
  const has = (stat: Stat) => labels.some((label) => label.startsWith(stat));
  const free = told("Czas rzucania");
  const limited = told("Odnowienie");
  const missing: Stat[] = [];
  if (free && !has("Czas rzucania")) missing.push("Czas rzucania");
  if (limited && !has("Odnowienie") && !entry.hasCooldown)
    missing.push("Odnowienie");
  // A distance alone is often an aura or a condition; only an ability one uses has a range.
  if ((free || limited) && told("Zasięg") && !has("Zasięg"))
    missing.push("Zasięg");
  return missing;
}

const found = new Map(
  Object.entries(ABILITY_TEXT_INDEX.abilities).flatMap(([id, entry]) => {
    const stats = missingStats({
      ...entry,
      hasCooldown: Boolean(ENGINE_ABILITY_INDEX.mechanics[id]?.cooldown),
    });
    return stats.length ? [[id, stats] as const] : [];
  }),
);

test("the heuristic sees stats told in prose", () => {
  const text =
    "przywraca celowi w zasięgu 10 j. 1d6+2 [[Życia|keyword:zycie]]. Można użyć trzy razy na dzień, raz na dwie tury, jako darmowej, pewnej akcji „Inne”.";
  assert.deepEqual(missingStats({ text }), [
    "Czas rzucania",
    "Odnowienie",
    "Zasięg",
  ]);
  assert.deepEqual(
    missingStats({
      text,
      fields: {
        "Czas rzucania": "darmowe",
        Zasięg: "10 j.",
        Odnowienie: "raz na 2 tury, 3 razy na dzień",
      },
    }),
    [],
  );
  assert.deepEqual(
    missingStats({
      text: "Raz na godzinę, możesz jako darmową akcję przywrócić sobie 1d6 Życia.",
    }),
    ["Czas rzucania", "Odnowienie"],
  );
  assert.deepEqual(
    missingStats({
      text: "wróg w zasięgu 3 j. musi zdać darmowy test na „Koncentrację”.",
    }),
    [],
  );
});

test("abilities hold the cast time, cooldown and range their prose tells", () => {
  const excluded = new Map(
    KNOWN_EXCLUSIONS.flatMap(({ ids }) => Object.entries(ids)),
  );
  const offenders = [...found].flatMap(([id, stats]) => {
    const left = stats.filter((stat) => !excluded.get(id)?.includes(stat));
    return left.length
      ? [
          `${id}: ${left.join(", ")} — ${stripLinks(ABILITY_TEXT_INDEX.abilities[id].text)}`,
        ]
      : [];
  });
  assert.deepEqual(offenders, []);
});

test("every exclusion is still needed", () => {
  const stale = KNOWN_EXCLUSIONS.flatMap(({ ids }) =>
    Object.entries(ids).flatMap(([id, stats]) =>
      stats
        .filter((stat) => !found.get(id)?.includes(stat))
        .map((stat) => `${id}: ${stat}`),
    ),
  );
  assert.deepEqual(stale, []);
});
