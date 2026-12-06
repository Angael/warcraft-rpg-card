/**
 * Why: what the wizard shows for a race, origin, class or path: its handbook name, picture,
 * description and fields ("Rozmiar", "Języki"…), what it gives (HANDBOOK_GRANTS, the class tab's effect
 * chips) and the picks its grants ask for.
 * Use in: the creation wizard steps.
 * Keep out: wizard state (the parent owns the picks).
 */
import { OptionEffects } from "@/components/tabs/classTab/OptionEffects";
import {
  creationChoicesOf,
  identityName,
} from "@/domain/character/creationOptions";
import { Button, Card, Stack, Text, cx } from "@/ui";
import { stripLinks } from "@wrpg/handbook";
import { useState } from "react";
import { GrantChoicePicker } from "./GrantChoicePicker";
import s from "./IdentityDetails.module.css";

/** The lazily loaded handbook entry: only what this view reads. */
export interface IdentityProse {
  text?: string;
  fields?: Readonly<Record<string, string>>;
  images?: ReadonlyArray<{ src: string }>;
}

// Shown as effect chips from HANDBOOK_GRANTS instead.
const HIDDEN_FIELDS = new Set(["Cechy rasowe", "Cechy", "Otrzymuje"]);

const Description = ({ text }: { text: string }) => {
  const [open, setOpen] = useState(false);
  // "### Heading" lines become their own block, even when the paragraph follows on the next line.
  const blocks = stripLinks(text)
    .split(/\n{2,}|\n(?=#)|(?<=^#[^\n]*)\n/m)
    .map((block) => block.trim())
    .filter(Boolean);
  if (blocks.length === 0) return null;
  const shown = open ? blocks : blocks.slice(0, 2);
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
            color="muted"
            style={{ whiteSpace: "pre-line" }}
          >
            {block}
          </Text>
        ),
      )}
      {blocks.length > shown.length || open ? (
        <Button
          variant="subtle"
          size="xs"
          onClick={() => setOpen(!open)}
          style={{ alignSelf: "flex-start" }}
        >
          {open ? "Zwiń opis" : "Pokaż cały opis"}
        </Button>
      ) : null}
    </Stack>
  );
};

interface IdentityDetailsProps {
  entryId: string;
  /** Undefined while the handbook loads. */
  prose: IdentityProse | undefined;
  picks: Readonly<Record<string, string>>;
  onPick: (key: string, optionId: string) => void;
  /** Rendered after the picks (e.g. the class starter kit). */
  children?: React.ReactNode;
}

export function IdentityDetails({
  entryId,
  prose,
  picks,
  onPick,
  children,
}: IdentityDetailsProps) {
  const image = prose?.images?.[0]?.src;
  const fields = Object.entries(prose?.fields ?? {}).filter(
    ([name]) => !HIDDEN_FIELDS.has(name),
  );
  const choices = creationChoicesOf(entryId);
  return (
    <Card surface="inset" padding="md">
      <Stack gap="md">
        <div className={cx(s.layout, image && s.withImage)}>
          {image ? (
            <img className={s.image} src={image} alt="" loading="lazy" />
          ) : null}
          <Stack gap="sm">
            <Text size="lg" weight="bold">
              {identityName(entryId)}
            </Text>
            {fields.length > 0 ? (
              <Stack gap={2}>
                {fields.map(([name, value]) => (
                  <Text key={name} size="sm">
                    <Text as="span" weight="semibold">
                      {name}:
                    </Text>{" "}
                    {stripLinks(value)}
                  </Text>
                ))}
              </Stack>
            ) : null}
            {prose ? (
              prose.text ? (
                <Description text={prose.text} />
              ) : null
            ) : (
              <Text size="sm" color="muted">
                Wczytywanie opisu z podręcznika…
              </Text>
            )}
          </Stack>
        </div>
        <Stack gap="xs">
          <Text size="sm" weight="semibold">
            Otrzymujesz
          </Text>
          <OptionEffects entryId={entryId} picks={picks} />
        </Stack>
        {choices.map((choice) => (
          <GrantChoicePicker
            key={choice.key}
            choice={choice}
            value={picks[choice.key]}
            onChange={onPick}
          />
        ))}
        {children}
      </Stack>
    </Card>
  );
}
