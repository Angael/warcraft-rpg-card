/**
 * Why: the book spreads its mounts over seven pages of stat blocks (plus three summoned ones elsewhere), but a
 * player choosing one wants them side by side. Full page width, because the entry pane beside a list is too narrow.
 * Use in: WikiRoutes (`/wiki/wierzchowce`), linked from the wiki home, every mount and the supplement.
 */
import { MountTable } from "@/components/shared/MountTable";
import { ruleText } from "@/lib/handbookRules";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { InlineList, Stack, Text, Title } from "@/ui";
import { Link } from "react-router";
import { EntryLink } from "../components/Entry";
import { KIND_LABELS, kindHref } from "../lib/kinds";
import { Crumbs } from "./WikiShared";
import s from "./wiki.module.css";

const RULES: readonly [string, string][] = [
  ["rule:suplement_wierzchowcow", "Zasady jazdy i walki w siodle"],
  ["skill:jezdziectwo", "Jeździectwo"],
  ["abilitySchool:ksiega_manewrow_jezdzieckich", "Manewry jeździeckie"],
  ["table:zbroje_dla_wierzchowcow", "Zbroje wierzchowców"],
  ["item:motorower_wierzchowiec", "Motorower"],
];

export function WikiMountsPage() {
  useDocumentTitle("Wierzchowce");
  return (
    <div className={s.page}>
      <Crumbs
        items={[
          <Link key="kind" to={kindHref("creature")}>
            {KIND_LABELS.creature}
          </Link>,
          <span key="page">Wierzchowce</span>,
        ]}
      />
      <Stack gap="md">
        <header>
          <Title order={1}>Wierzchowce</Title>
          <Text color="secondary" className={s.mountsLead}>
            {ruleText("keyword:wierzchowiec")}
          </Text>
        </header>
        <InlineList label="Zobacz też">
          {RULES.map(([id, label]) => (
            <EntryLink key={id} id={id}>
              {label}
            </EntryLink>
          ))}
        </InlineList>
        <MountTable
          renderName={(mount, content) => (
            <EntryLink id={mount.id}>{content}</EntryLink>
          )}
        />
        <Text size="sm" color="muted">
          Nagłówek kolumny sortuje. Ruch to kolejno ruch, szarża i bieg. „Baza”
          to wartość wierzchowca, którym Kościany Wierzchowiec był za życia.
        </Text>
      </Stack>
    </div>
  );
}
