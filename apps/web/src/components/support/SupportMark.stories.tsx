import type { KnownIssue } from "@/data/support/types";
import type { Support, SupportLevel } from "@/domain/support/support";
import { Group, Stack } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SupportMark, SupportNote } from "./SupportMark";

const issue = (kind: KnownIssue["kind"], text: string): KnownIssue => ({
  id: kind,
  affects: ["classPath:wojownik:gladiator"],
  kind,
  text,
});
const MANUAL = issue("manual", "Ładunki „Determinacji” liczysz samodzielnie.");
const NOTE = issue("note", "Ładunki „Rozdzierających Uderzeń” licz w notatce.");
const ERROR = issue(
  "error",
  "„Wielocios” pokazuje koszt dla broni dwuręcznej.",
);

const KNOWN: Record<SupportLevel, readonly KnownIssue[]> = {
  untested: [],
  started: [MANUAL],
  works: [],
  notes: [NOTE, MANUAL],
  broken: [ERROR, NOTE],
};
const sample = (
  level: SupportLevel,
  known: readonly KnownIssue[] = KNOWN[level],
): Support => ({
  level,
  known,
  complete: level !== "started",
  tested: level === "untested" ? [] : ["classPath:wojownik:gladiator"],
  parts: level === "started" ? 10 : 1,
  ...(level === "untested" ? {} : { date: "2026-12-22" }),
});
const LEVELS = Object.keys(KNOWN) as SupportLevel[];

const meta = {
  title: "Creation/SupportMark",
  component: SupportMark,
  args: { id: "classPath:wojownik:gladiator" },
} satisfies Meta<typeof SupportMark>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Every level: the icon alone, with its name, and its note. */
export const Levels: Story = {
  render: () => (
    <Stack gap="xl" style={{ maxWidth: 360 }}>
      {LEVELS.map((level) => (
        <Stack key={level} gap="xs">
          <Group>
            <SupportMark
              id="class:wojownik"
              support={sample(level)}
              look="seal"
            />
            <SupportMark id="class:wojownik" support={sample(level)} />
          </Group>
          <SupportNote id="class:wojownik" support={sample(level)} />
        </Stack>
      ))}
    </Stack>
  ),
};
/** Nobody played it, but a problem is known already. */
export const UntestedWithProblem: Story = {
  args: { support: sample("untested", [NOTE]) },
};
export const RealData: Story = { args: { id: "class:wojownik" } };
