---
name: mantine-to-primitive
description: Use when replacing Mantine components (@mantine/core) with @/ui primitives in apps/web, or touching a file that still imports Mantine. Holds the component mapping and the lessons learned from past migration mistakes. Expand it whenever a migration goes wrong.
---

# Mantine → `@/ui` primitives

A living playbook. Mantine is being phased out (see AGENTS.md › UI). Swapping a component is a
**behaviour translation**, not a rename: Mantine props often carry layout or UX semantics the new
primitive expresses differently, or not at all.

## Workflow

1. **Before editing**, write down what the Mantine version *does*: layout at each breakpoint, sizing,
   autosize, clamping, keyboard behaviour, a11y (label wiring, aria). Screenshot it if it's visual.
2. **Read the target primitive's source** (`apps/web/src/ui/primitives/*.tsx`): props, defaults and doc
   comments. Never assume a prop means what the Mantine prop of the same name meant.
3. Migrate. If no primitive exists, add one in `src/ui/primitives` (domain-free, tokens only, story
   required). Don't hand-roll it inside the feature.
4. **Verify visually** at ~1400px and ~400px and compare against step 1. Typecheck is not verification.
5. If anything surprised you, **add a lesson below** (and, when possible, fix the primitive so the
   mistake can't happen again: a safe default beats a documented gotcha).

## Mapping

| Mantine | `@/ui` | Notes |
|---|---|---|
| `Grid` + `Grid.Col span={{ base: 12, md: 6 }}` | `SimpleGrid minColWidth={…}` | Stretches to share the row by default. Pick `minColWidth` ≈ the width below which items should stack. |
| `Grid.Col` with fixed spans like `{ md: 8 }` + `{ md: 4 }` | CSS-module grid (`grid-template-columns: 2fr 1fr` + media query) | `SimpleGrid` only does equal columns. |
| `SimpleGrid cols={n}` | `SimpleGrid cols={n}` | Fixed columns, no responsiveness. |
| `Textarea autosize minRows maxRows` | `Textarea minRows maxRows` | Auto-grows via CSS `field-sizing: content`; no `autosize` prop needed. |
| `Button`, `Badge`, `ActionIcon`, `Paper`, `Card`, `CloseButton`, `UnstyledButton`, `ThemeIcon`, `Kbd` | `Button`, `Badge`, `IconButton`, `Card`, `Card`, `IconButton`, `PlainButton`, `IconMark`, `Kbd` | `IconButton` requires `tooltip`. |
| `Tooltip`, `HoverCard`, native `title=` | `Tooltip` from `@/ui` | |
| `Progress` | `Progress` | Pass `aria-label`. |
| `Modal centered` | `Dialog` (desktop) / `Sheet` (touch) | Same API (`opened`, `onClose`, `title`); `Dialog` `size` sm/md/lg. Switch by `useMediaQuery("(max-width: 992px)")` from `@/lib/useMediaQuery`, see `PuBreakdownDialog`. |
| `NumberInput` | `NumberInput` / `NumberStepper` | `onChange` always gets a clamped number; `decimals` for fractions. `variant="inline"` for a value edited in place, `NumberStepper` when it can go below zero (phone pads have no minus). |
| `Popover` with a form | `Popover` | Focus the first field with `focusField`, never `autoFocus` (it scrolls the page before the panel is placed). |
| `w`, `maw`, `p`, `m`, `c`, `fw`… shorthands | `style` / CSS-module class / parent `gap` / `Text` props | Primitives have no style shorthands by design. |

When you build a new primitive, add it to this table.

## Lessons learned

Each entry: what went wrong → why → the rule now.

### 2026-11-29 · Class warning lost contrast
- Mantine's dark `Alert` rendered pale text over a light tinted panel in the wizard.
- Use the wizard's inset `Card` with semantic `Text` for a static warning, and preserve its alert role.

### 2026-11-28 · Two textareas only used half the tile
- **What:** `Grid.Col span={{ base: 12, md: 6 }}` ×2 became `SimpleGrid minColWidth={280}`. In a ~1300px
  tile the fields took 2 of 4 columns, leaving the right half empty.
- **Why:** `SimpleGrid` used `auto-fill`, which keeps empty column tracks. The opt-in to stretch
  existed but wasn't read, and the result was never looked at.
- **Now:** `SimpleGrid` stretches (`auto-fit`) by default; galleries that want fixed card widths opt in
  with `keepEmptyColumns`. Always render the result at wide width with the *real* item count.

### 2026-12-06 · A toggle inside a card
- Don't wrap a whole card in `PlainButton` when the card holds tooltips of its own; put a checkbox-style
  `PlainButton` (`aria-pressed`) in the card header (PathOptionCard).
- `Select` has no `placeholder`: add a first `{ value: "", label: "Wybierz…", disabled: true }` option.
- `pnpm lint:fix` reformats byte-compared JSON fixtures: list each fixture dir in biome.json ignore.

### 2026-12-06 · Wizard: searchable Select and Radio.Group
- Mantine `Select searchable` has no primitive (the `@/ui` `Select` is a native `<select>`, no filtering).
  For a closed list of ~40 (races) the native select is fine (phones get the OS picker); for short pick-one
  lists (origins, classes, paths) use an `ActionCard` grid with `role="radio"`/`aria-checked` instead.
- `Radio.Group` → `Segmented` (2–4 short options) or `ChoiceList` (longer labels, more options); both are
  native radios, so arrow keys work. Mantine `SegmentedControl` → `Segmented`.
- Native `Select` has no clear button: add a `{ value: "", label: "—" }` option and map `""` back to null.
- Long "label: value" facts: `Readout`s in a `FactStrip` (wraps at 400px), or `Text` lines.

### 2026-12-08 · Chip removed
- Rows of pills read as lazy design; `Chip` is gone. Counters/facts → `Readout`/`FactStrip`; filters →
  `Segmented`; picks → `ChoiceList`; tag clouds → `MarkerList`; link runs → `InlineList`; inline damage
  tags → small-caps tone text (DamageTagText).

### 2026-12-08 · Narrow-card layouts and the helpers panel
- A `@container x (…)` rule never restyles the element that *is* container `x`, only its descendants. Twice a
  card set `container:` on itself and then tried `flex-direction: column` on itself inside the query: nothing
  happened. Put the layout on an inner wrapper (ProfileTile `.layout`).
- Cards in one list must not each pick a layout by their own width: at some widths neighbours differ. Let the
  view decide (battle) or the viewport (AbilityCard `data-layout`).
- Mantine `Accordion` used as a tool switcher → `Segmented` above the active panel (FloatingHelpers).
- A tool that unmounts when hidden (popover, tab, switcher): anything with a debounced save must `flush()` on
  unmount, never `clear()` (ScratchNotesHelper lost the last 1.5 s of typing).
- Mantine `Textarea error=` → `aria-invalid` + a `Text size="xs" color="danger"` line under it. The `@/ui`
  `Textarea` takes `ref` for the native `<textarea>` (selection, focus).
