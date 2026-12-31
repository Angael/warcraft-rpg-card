/**
 * Why: what the wizard shows for a race, origin, class or path: its picture and name, how well the app
 * supports it, its fields ("Rozmiar", "Języki"…), what it gives (HANDBOOK_GRANTS, the class tab's
 * effect list), the picks its grants ask for and its story.
 * Use in: the creation wizard steps.
 * Keep out: wizard state (the parent owns the picks).
 */
import { SupportMark } from "@/components/support/SupportMark";
import { OptionEffects } from "@/components/tabs/classTab/OptionEffects";
import type { SupportedId } from "@/data/support/types";
import { creationChoicesOf } from "@/domain/character/creationOptions";
import type { FormulaValues } from "@/lib/formula";
import { Button, Stack, Text, Title } from "@/ui";
import { stripLinks } from "@wrpg/handbook";
import { useState } from "react";
import { GrantChoicePicker } from "./GrantChoicePicker";
import s from "./IdentityDetails.module.css";
import { OptionPicture } from "./OptionPicture";

/** The handbook entry: only what this view reads. */
export interface IdentityProse {
  text?: string;
  fields?: Readonly<Record<string, string>>;
}

// Shown as effects from HANDBOOK_GRANTS instead.
const HIDDEN_FIELDS = new Set(["Cechy rasowe", "Cechy", "Otrzymuje"]);

const Story = ({ text }: { text: string }) => {
  const [open, setOpen] = useState(false);
  // "### Heading" lines become their own block, even when the paragraph follows on the next line.
  const blocks = stripLinks(text)
    .split(/\n{2,}|\n(?=#)|(?<=^#[^\n]*)\n/m)
    .map((block) => block.trim())
    .filter(Boolean);
  if (blocks.length === 0) return null;
  const first = blocks.findIndex((block) => !block.startsWith("#")) + 1;
  const shown = open ? blocks : blocks.slice(0, first || 1);
  return (
    <Stack gap="xs">
      {shown.map((block, index) =>
        block.startsWith("#") ? (
          <Text key={index} size="sm" weight="semibold">
            {block.replace(/^#+\s*/, "")}
          </Text>
        ) : (
          <Text
            key={index}
            size="sm"
            color="secondary"
            style={{ whiteSpace: "pre-line" }}
          >
            {block}
          </Text>
        ),
      )}
      {blocks.length > shown.length || open ? (
        <Button
          variant="subtle"
          size="compact-sm"
          onClick={() => setOpen(!open)}
          style={{ alignSelf: "flex-start", marginLeft: -8 }}
        >
          {open ? "Zwiń opis" : "Czytaj dalej"}
        </Button>
      ) : null}
    </Stack>
  );
};

export const DetailSection = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className={s.section}>
    <Title order={3} className={s.heading}>
      {title}
    </Title>
    {children}
  </section>
);

interface IdentityDetailsProps {
  entryId: SupportedId;
  name: string;
  prose: IdentityProse | undefined;
  picks: Readonly<Record<string, string>>;
  /** Race, origin and class picked so far (conditions on choices); default: this entry. */
  identityIds?: readonly string[];
  onPick: (key: string, optionId: string) => void;
  /** The new character's numbers for ability cards; null shows the formulas. */
  values?: FormulaValues | null;
  /** Rendered after the picks (the starter kit, the path's levels). */
  children?: React.ReactNode;
}

export function IdentityDetails({
  entryId,
  name,
  prose,
  picks,
  identityIds,
  onPick,
  values = null,
  children,
}: IdentityDetailsProps) {
  const fields = Object.entries(prose?.fields ?? {}).filter(
    ([field]) => !HIDDEN_FIELDS.has(field),
  );
  const choices = creationChoicesOf(entryId, picks, identityIds);
  const effects = (
    <OptionEffects entryId={entryId} picks={picks} values={values} />
  );
  return (
    <article>
      <header className={s.header}>
        <OptionPicture id={entryId} name={name} className={s.picture} />
        <SupportMark
          key={entryId}
          id={entryId}
          look="art"
          className={s.support}
        />
        <Title order={2} className={s.name}>
          {name}
        </Title>
      </header>
      <div className={s.body}>
        {fields.length > 0 ? (
          <dl className={s.fields}>
            {fields.map(([field, value]) => (
              <div key={field}>
                <dt>{field}</dt>
                <dd>{stripLinks(value)}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {choices.map((choice) => (
          <GrantChoicePicker
            key={choice.key}
            choice={choice}
            value={picks[choice.key]}
            values={values}
            onChange={onPick}
          />
        ))}
        {entryId.startsWith("classPath:") ? null : (
          <DetailSection title="Otrzymujesz">{effects}</DetailSection>
        )}
        {children}
        {/* A class entry's text only lists the kit and what it gives, shown above. */}
        {prose?.text && !entryId.startsWith("class:") ? (
          <DetailSection title="Opis">
            <Story key={entryId} text={prose.text} />
          </DetailSection>
        ) : null}
      </div>
    </article>
  );
}
