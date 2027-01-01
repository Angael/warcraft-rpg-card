---
name: agent-playtest
description: Use only when user deliberately invokes this skill, play one race × class × path combination of the Warcraft RPG app end to end and record findings
---

# Agent playtest

Play one combination as a player would and write down everything that would trip them up. One run covers one combination and ends with two files: the report in `apps/web/src/data/support/playtests/` and a fast test of the same name in `apps/web/src/test/playtests/`, which keeps the report true when the app changes later. Play and write first, fix afterwards: the report describes the app as you found it, then "Propose and fix" below says what to do about it.

The report is the only record. The creation wizard reads its `playtest` export and shows players how well the app supports each race, origin, class and path; its `notes` export is for you and the developer. Types and field descriptions: `apps/web/src/data/support/types.ts`. Don't write Markdown reports, and use no arrow characters (a test rejects them in app text).

## Pick the combination

```sh
node .claude/skills/agent-playtest/scripts/status.ts   # --all lists the whole queue
gh pr list --state open --json number,title,files \
  --jq '.[] | select(any(.files[]; .path | contains("data/support/playtests/"))) | "#\(.number) \(.title)"'
```

The script reads the playtests and the order in `apps/web/src/data/support/queue.ts`. Take what the user named; otherwise an unfinished one, otherwise the first in the queue. Skip a combination that an open PR already covers. If the user only asked what is covered or what is next, answer from the script and stop.

Read the files it lists for the same race or class first. Books, class talents and racial abilities are shared, so don't redo what an earlier run checked: spend the time on what is new here, and name the earlier file instead of repeating its finding.

When the user asks to retest a covered combination, update its two files instead of adding new ones. Run its test first: a failing one shows what changed since.

## What counts

Judge each thing by what it does to the player at the table. These are real cases; find the closest one.

**Not a finding.** The app says what to do and the player does it, or the rules leave it to people.
- At dawn Duchowy Wir gives 2d4. The card says so, the player rolls and presses plus. Dice are always the player's.
- "To ten totem" works only with two totems standing. The card states the condition and the player can see the table.
- Buying with no PU left shows −1 in red. The GM may allow it and it isn't hidden.
- Which spirit answers Rytuał Komunikacji. The GM decides.
- Totems have 5 Życia and the app has no bar for it. The number is on the card and changes rarely: an idea, not a finding.

**A note (`manual`).** The player has to remember something that the card doesn't tell them at the moment they need it, and the app can't know it or it would cost far more than it gives. The character is still `playable`.
- A bonus that depends on the place or the opponent, printed on another card than the one it changes.
- A discount only when paying from one of two pools, which the button doesn't ask about.

**An error (`partly`).** The app shows a wrong number, doesn't count what it has all the data for, or allows or forbids the wrong thing. Small is still an error: the player trusts the sheet and won't check.
- The bar stops at 10 when Komunia raises it to 15.
- Totems cost 4 Energii when Totemista makes them cheaper by 1.
- A +3 to Odporność, chosen for good, is missing from the sheet.
- "+1 WD po użyciu" has a button, and the button doesn't add it.
- Krąg III can be bought at level 4, or stays locked forever for a path that should get it.
- The kit puts on armour that the path may not wear.

**Not playable (`no`).** The thing the class is picked for can't be used, or the player would keep the sheet on paper.
- A form that replaces the statistics, and the sheet keeps showing the old ones.
- The path's resource isn't there at all, or a level can't be finished because its choice isn't offered.
- Five things change every turn and none has a place.

**Only in `notes`.** True, but no reason to pick another character: a dot in "brak.", a long list, a floating bar over the text on a phone, wording of a tooltip.

When in doubt between a note and an error, ask: does the app already have everything it needs to do it? If yes, it is an error. When in doubt whether to write it at all, ask: would a player at the table get a wrong result or stop to look something up? If no, leave it out or make it an idea.

`playable` allows notes. `with-notes` has at least one error. Many small errors don't add up to `not-playable`.

## Know what is expected

- The rules: `apps/web/public/warcraft-rpg-10.1.0.txt` is the source. `packages/handbook/content` is our transcription, so it can be wrong too; when the app looks off, check the source text before deciding which one is at fault.
- Known gaps: read issues #64 (rules that are still only text) and #86 (campaigns and combat). On `main` the app may simply not have a "use ability" button or a cooldown counter. Don't file such a gap again as a new bug, unless one concrete case hurts this build a lot; then file that case and name the issue. Do record what it costs *this* character at the table, because that is what tells us which gap to close first.
- The app is an aid, not a referee. A condition that the ability's own text states clearly ("tylko w Formie Kota") is the player's job. It is a finding when the app hides the condition, contradicts it or gets a number wrong.

## Drive the app

If `node_modules` is missing, run `pnpm install`. Start the web app alone in the background (no API, no cloud saves) and stop it when you finish:

```sh
pnpm --filter @wrpg/web exec vite --port 5198 --strictPort
```

Play through the real UI with short scripts in `tmp/playtest/` (gitignored). `session` keeps one browser profile per character, so each script continues where the last one stopped:

```ts
// tmp/playtest/step.ts — run with: PLAYWRIGHT_CHROMIUM_PATH=/usr/bin/chromium node tmp/playtest/step.ts
import { session } from "../../.claude/skills/agent-playtest/scripts/session.ts";

await session("dalinar", "/abilities", async (page, shot) => {
  console.log(await page.getByRole("main").innerText());
  await shot("abilities");
});
```

The wizard's draft is not saved, so go from the first step to "Utwórz postać" in one script. Pass `{ phone: true }` as the last argument for a 400px viewport. If port 5198 is taken, use another one and set `PLAYTEST_URL`. `apps/web/e2e/creation.spec.ts` and `src/**/*.flow.test.tsx` have working locators for the wizard, level-up and the buy book. Set the level on `/info` with "Ustaw poziom i PD"; pick path levels and talents on `/class` with the "Poziom N: wybierz" buttons; buy on `/abilities` under "Edytuj". Tooltips have no `tooltip` role: hover, then read the body text. Keep your own helpers in one file so each step stays short.

Read the text for facts and look at the screenshots for looks. Always create the character in the wizard: never write a save by hand and never use the real players' saves, since that skips what is being tested.

## Play it

These steps are what every run has to cover, not a script. Change the order, follow what looks suspicious, try odd builds and spend the time where this class is interesting. Write findings into the report and what you checked into the test as you go, so an interrupted run leaves a usable `partial` pair.

Play it as someone who wants to enjoy this class, and have opinions. The user wants your own ideas too: what would make this class simpler or more fun to run in the app, what you would show, merge, automate or drop. Ideas need no proof and no rulebook quote; they go in `notes.ideas`.

1. **Create.** Go through the wizard with this race, origin, class and path. Is every choice the handbook asks for offered, once, with enough explanation to choose? Does the summary match what you picked?
2. **Check the numbers at level 1.** Work out from the source text, before looking at the sheet or `derive.ts`: characteristics, max health, energy, stamina, any class resource, movement, starting skills and PU. Then compare. Open the breakdown tooltips and check that every bonus names its source and none is missing or counted twice.
3. **Level up, stopping at every decision.** After level 1, stop at every level where the path gives something and at every talent level (5, 10, 15, 20, 25), up to 25. Take the levels from the path's file in `packages/handbook/content/classes/<class>/paths/`. At each stop: is the pending choice visible, are all its options there and explained, does what you pick (and what comes without a pick) arrive at this level and not earlier, do the numbers change by exactly that much, and is it still there after a reload? Pick what suits the build, but read the options you leave too.
4. **Buy abilities.** Spend the PU the way a player of this build would, from every book they can open. Check prices, refunds, circles and locked books. Try to buy what should not be available: a foreign book, too high a circle, an unmet requirement, no PU left. A visible warning is enough where the GM may allow it; silence is not.
5. **Go through the abilities.** Every ability from the race, origin, class, path and talents, plus the ones you bought. For each one compare the card with the source text:
   - cost, cooldown, range, duration, damage formula and success chance are shown and right, including changes made by talents or path options;
   - a passive that changes a number really changes it, exactly once, and one that applies only in some state is not added permanently;
   - active and passive are told apart, the text is complete and readable, and the card looks good;
   - what the player must do or remember by hand. Classify it: **obsłużona** (the app does it), **częściowo**, **ręcznie** (the player does it all), and whether manual is fine here.
6. **Play a fight.** On the battle tab, act out about five rounds against an opponent with an opening, the signature combo, taking damage, a reaction and running low on resources; then rest. Update the resources only through the UI. Count what you had to hold in your head at the worst moment: stacks, durations, cooldowns, stances, companions' health, "once per day".
7. **Look for what the app has no place for.** Summons and pets with their own statistics, recipes and ingredients, brews, gadgets, runes, totems, marks on enemies, a second resource, a form's replaced statistics. One counter in a note is fine; five things changing every turn are not.
8. **Look at it.** Every tab at desktop width and at phone width: overflow, cut text, empty or duplicated sections, console errors.

Answer the last question honestly: would you bring this character to a session with only this app open?

## Before you write a finding

Reproduce it once more from a clean reload, and quote the source text with its page. A wrong number needs the expected calculation. If the handbook itself is ambiguous, say so instead of calling it a bug. Search the issues (`gh issue list --search`) and the other playtests for the same thing, and link it if it is there. Don't open new issues unless the user asks.

Say what you didn't get to. A guess marked as a guess is useful; an ability listed as checked when it wasn't is worse than a gap.

## Write it down

The report is `<race>[-<origin>]--<class>-<path>.ts`; copy the shape of `ludzie-upadle_krolestwa--wojownik-gladiator.ts`. Write in Polish, short and concrete.

`playtest` is what players see:

- `status`: `partial` until all eight steps are done, then `done`. `sketch` is a guess from reading code and never counts as tested. Set `done` only for a character you played; green tests or clean code prove nothing here.
- `verdict` (only when `done`): `playable` (everything works; no open problem in `known`), `with-notes` (errors or manual work a player can live with) or `not-playable` (something breaks the character or its signature mechanic).
- `known`: what is true in the app now. `works` is `partly`, `no` or `manual` (works, but the player keeps count). `text` is for a player choosing a character: one or two plain sentences, what happens and what to do about it; no code words, ids or issue numbers.
- `affects`: the narrowest true option. A path's own feature → the path; a class book, class ability or talent → the class; a racial ability → the race or origin. A problem of the whole app (a long list, a confusing dialog) goes only in `notes`.

The wizard works the marks out from this (`apps/web/src/domain/support/support.ts`), so there is no mark to set: one run vouches for its path, a class counts as tested once all its paths are, a race or origin after two different classes.

`notes` is for the developer, who should be able to act on a finding without replaying the character:

- `findings`: open ones have a `known` id when players see them. On a retest set `state: "fixed"`, say in `fix` what you checked in the running app, and delete the entry from `known`. Keep the finding's text.
- `proposal`: on every open finding, see "Propose and fix".
- `levels`: every level you stopped at. `commit`: the `main` commit the app was played at (`git merge-base HEAD origin/main`).
- `books`: school ids whose abilities you checked in full, so later runs can skip them.
- `ideas`: simplifications and impressions that are not findings. Don't leave it empty.

## Propose and fix

Every open finding gets a `proposal`: the best solution you can see, concrete enough to start from. Look into the code before you write it, because most gaps turn out to need one line of data where a similar ability already has one.

- Good: "`raised` w regule `wir-duchow` w `charges.ts`, tak jak maksimum innych ładunków. Pasek sam pokaże 15."
- Good: "Życie totemów: pasek przy liczniku tur na karcie albo towarzysz na czas walki. Wziąłbym pasek, bo towarzysz zajmuje zakładkę na trzy tury."
- Useless: "Poprawić Komunię."

**`small`: fix it in the same PR**, without asking, after the report is written: a missing grant, charge, use rule, discount or hint, a wrong number, a small display bug. The rule must be clear in the source text and the fix must use a mechanism the app has or extend it a little. Look for the same gap in other classes and fix the cause, not this one ability. Check it in the running app, set the finding to `fixed`, and commit it apart from the report.

**`large`: leave it as a proposal**: a new mechanism or screen, a save format change, an unclear rule, a change in how other classes work that the rules don't plainly demand. It stays open in the report, which is the TODO list; don't put TODO comments in the code. Tell the user the two or three most worth doing and ask only about the ones that need their decision.

The verdict and `known` describe the app after your fixes, because that is what players get with the merge.

## Pin it with tests

Every run ends with `apps/web/src/test/playtests/<the report's name>.test.ts`; copy the shape of `ludzie-upadle_krolestwa--wojownik-gladiator.test.ts`. Write it last, after the fixes, so it pins what is merged. Later changes to the app then either keep the report true or fail the test. The test adds to playing in the browser and never replaces it: write into it only what you have seen on the screen.

`src/test/playtest.ts` builds the character without a browser. `played(build)` takes the picks and purchases level by level and returns `at(level)`, which throws when a pick is not offered, a level still asks for one or a purchase is not allowed. `sheetOf` gives the sheet's numbers, `cardOf` an ability's card, `offerOf` its place in the buy book, `holding` and `using` put an item in use and press "Użyj". Extend the helper when a class needs more; don't build characters by hand.

What goes in:

- **Numbers** at level 1 and at each stop where the path, a talent or a development changes them. Expected values come from your calculation from the source text, never copied from the output; put the calculation in a comment when it is not obvious.
- **Decisions:** the whole build up to 25, so every level is walked. Add a variant for an option that changes numbers and that you checked.
- **Cards and books:** the signature abilities (chance, cost, range, damage), what talents and path options change on them, one circle or book that opens and one that stays closed.
- **Fixed findings** on a retest: an ordinary `it` for the right behaviour.
- **Every `known` entry**, in a test whose title starts with `known: <id>:`; `support.test.ts` requires it. For a bug or manual work use `it.fails` with the behaviour the rules want: it goes red when somebody fixes it, and then the report has to change too. When the text describes what the app does ("the card shows the night separately"), assert that with an ordinary `it`.
- **Wrong numbers with no `known` entry** (about the app in general) the same way, without the `known:` prefix.

`it.fails` also passes when the test breaks by accident. Build the character outside it, keep one `expect` inside, and once run it as a plain `it` to see it fail on the expected value.

Keep it fast: plain `*.test.ts`, no DOM, no mocks, the whole file well under a second of test time. When a known issue only exists in the rendered UI, write a small `*.flow.test.tsx` in the nearest component folder, and an `it.todo("known: <id>: see <file>")` in the playtest's test. A purely visual one gets an `it.todo` that says so. Don't repeat what an earlier playtest or a unit test already pins for the shared book or race.

When a playtest's test fails after a change to the app, look at it in the running app. If the app is right now, correct the test and, in the same change, the report: delete or reword the `known` entry and set its finding to `fixed`. If it is wrong, the change broke something. Never just update the expected value.

Before you finish:

1. `pnpm --filter @wrpg/web exec vitest run src/domain/support src/test/playtests` checks ids, that both exports agree and that every `known` entry has its test; `pnpm lint:fix` checks the types.
2. Open `/create` and read your texts in the marks next to the race, origin, class and path, as a player would.
3. If the order should change, edit `queue.ts` in the same change. Rows stay in the queue after they are played. Add a second class for a race there when you want its mark to become complete.

Commit the report, its test (with changes to `src/test/playtest.ts`) and `queue.ts`, and the small fixes in their own commits, on a branch and open a PR titled `Playtest: <race> × <path>`, unless the user asked for something else. Players see the marks once it is merged. Tell the user the verdict, what you fixed, the open findings with your proposals and what comes next. Visible fixes need screenshots in the PR.
