import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties, ReactNode } from "react";
import s from "./Tokens.module.css";
import {
  Badge,
  Button,
  Group,
  Stack,
  TONES,
  Text,
  type Tone,
} from "./primitives";

const meta = {
  title: "Shared/Foundations/Tokens",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const Section = ({
  title,
  children,
}: { title: string; children: ReactNode }) => (
  <section className={s.section}>
    <h3 className={s.heading}>{title}</h3>
    {children}
  </section>
);

const Token = ({
  name,
  note,
  swatch,
}: {
  name: string;
  note: string;
  swatch: CSSProperties;
}) => (
  <div className={s.token}>
    <div className={s.swatch} style={swatch} />
    <span className={s.name}>{name}</span>
    <span className={s.note}>{note}</span>
  </div>
);

const TEXT: [string, string][] = [
  ["--text", "body copy, headings"],
  ["--text-secondary", "labels, secondary copy"],
  ["--text-muted", "helper text, captions"],
  ["--text-faint", "kickers, disabled, meta"],
  ["--text-link", "links (follows accent)"],
];
const BG: [string, string][] = [
  ["--bg-panel", "Card surface=panel, tiles"],
  ["--bg-inset", "recessed blocks inside a panel (Card surface=inset)"],
  ["--bg-inset-2", "an inset nested inside an inset (applied automatically)"],
  ["--bg-float", "tooltips, menus, popovers"],
  ["--bg-field", "inputs"],
  ["--bg-hover", "row / item hover"],
];
const LINES: [string, string][] = [
  ["--border", "default dividers & outlines"],
  ["--border-strong", "hovered / emphasised outline"],
  ["--focus-ring", "keyboard focus (follows accent)"],
];
const TONE_USE: Record<Tone, string> = {
  accent: "primary actions, selection, brand",
  neutral: "secondary actions, chrome",
  success: "enough, gained, valid",
  warning: "close to a limit, caution",
  danger: "destructive, overspent, errors",
  info: "computed values, rules info",
  magic: "spells, mana, passives",
};

/** The API: what components use. Ink levels, backgrounds, lines. */
export const Semantic: Story = {
  render: () => (
    <Stack gap="xl">
      <Section title="Text">
        <div className={s.grid}>
          {TEXT.map(([v, note]) => (
            <div key={v} className={s.token}>
              <span
                style={{ color: `var(${v})`, fontWeight: 700, fontSize: 20 }}
              >
                Szybki wilk
              </span>
              <span className={s.name}>{v}</span>
              <span className={s.note}>{note}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Backgrounds">
        <div className={s.grid}>
          {BG.map(([v, note]) => (
            <Token
              key={v}
              name={v}
              note={note}
              swatch={{ background: `var(${v})` }}
            />
          ))}
        </div>
      </Section>
      <Section title="Lines">
        <div className={s.grid}>
          {LINES.map(([v, note]) => (
            <Token
              key={v}
              name={v}
              note={note}
              swatch={{
                background: "var(--bg-field)",
                border: `2px solid var(${v})`,
              }}
            />
          ))}
        </div>
      </Section>
    </Stack>
  ),
};

/**
 * The only colours a component may carry. Each tone is one token; soft / text / border variants are
 * derived with color-mix() in component CSS, exactly as Button/Badge do.
 */
export const Tones: Story = {
  render: () => (
    <Stack gap="sm">
      <div className={s.toneRow}>
        <span />
        {["solid", "soft", "text", "outline"].map((h) => (
          <span key={h} className={s.heading}>
            {h}
          </span>
        ))}
      </div>
      {TONES.map((t) => {
        const tone = `var(--tone-${t})`;
        return (
          <div key={t} className={s.toneRow}>
            <Stack gap={0}>
              <span className={s.name}>--tone-{t}</span>
              <span className={s.note}>{TONE_USE[t]}</span>
            </Stack>
            <div
              className={s.toneCell}
              style={{ background: tone, color: "var(--text-on-tone)" }}
            >
              Aa
            </div>
            <div
              className={s.toneCell}
              style={{
                background: `color-mix(in srgb, ${tone} 12%, transparent)`,
                color: `color-mix(in srgb, ${tone} 80%, #000)`,
              }}
            >
              Aa
            </div>
            <div className={s.toneCell} style={{ color: tone }}>
              Aa
            </div>
            <div
              className={s.toneCell}
              style={{ border: `1px solid ${tone}`, color: tone }}
            >
              Aa
            </div>
          </div>
        );
      })}
    </Stack>
  ),
};

const ACCENTS = ["orange", "blue", "green", "grape", "red", "teal"] as const;
const accentOverride = (hue: string) =>
  Object.fromEntries(
    Array.from({ length: 10 }, (_, i) => [
      `--accent-${i}`,
      `var(--palette-${hue}-${i})`,
    ]),
  ) as CSSProperties;

/**
 * Theming hook (not exposed to users yet): the accent is one 10-step scale pointed at a palette hue.
 * Re-pointing those ten variables re-themes every accent-derived token (buttons, links, focus, tile icons).
 */
export const Accent: StoryObj<{ hue: (typeof ACCENTS)[number] }> = {
  args: { hue: "orange" },
  argTypes: { hue: { control: "inline-radio", options: ACCENTS } },
  render: ({ hue }) => (
    <div className={s.preview} data-accent={hue} style={accentOverride(hue)}>
      <div className={s.scale}>
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} style={{ background: `var(--accent-${i})` }} />
        ))}
      </div>
      <Group gap="xs">
        <Button>Zapisz postać</Button>
        <Button variant="light">Dodaj broń</Button>
        <Button variant="outline">Anuluj</Button>
        <Badge>Aktywna</Badge>
        <Badge variant="dot">Wybrana</Badge>
      </Group>
      <Text size="sm">
        Tekst z{" "}
        <a href="#accent" style={{ color: "var(--text-link)" }}>
          linkiem do wiki
        </a>{" "}
        i akcentem{" "}
        <Text as="span" color="accent" weight="bold">
          +3 do obrony
        </Text>
        .
      </Text>
    </div>
  ),
};

const HUES = [
  "gray",
  "orange",
  "red",
  "yellow",
  "green",
  "teal",
  "blue",
  "grape",
];

/** Raw palette. Components never reference these; tokens.css maps them to semantic roles. */
export const Palette: Story = {
  render: () => (
    <Stack gap="xs">
      {HUES.map((h) => (
        <div key={h} className={s.paletteRow}>
          <span className={s.name}>{h}</span>
          <div className={s.scale}>
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i} style={{ background: `var(--palette-${h}-${i})` }} />
            ))}
          </div>
        </div>
      ))}
    </Stack>
  ),
};

export const Typography: Story = {
  render: () => (
    <Stack gap="xs">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <Text key={size} size={size}>
          <span className={s.name}>--fs-{size}</span> Szybki brązowy wilk
          przeskoczył nad leniwym orkiem
        </Text>
      ))}
    </Stack>
  ),
};

export const SpacingRadiusElevation: Story = {
  render: () => (
    <Stack gap="xl">
      <Section title="Spacing (gap / padding)">
        <Stack gap="xs">
          {["xs", "sm", "md", "lg", "xl"].map((k) => (
            <Group key={k} gap="sm">
              <span className={s.name} style={{ width: 60 }}>
                --sp-{k}
              </span>
              <div
                style={{
                  width: `var(--sp-${k})`,
                  height: 14,
                  background: "var(--tone-accent)",
                }}
              />
            </Group>
          ))}
        </Stack>
      </Section>
      <Section title="Radius">
        <Group gap="md">
          {["sm", "md", "lg", "card", "pill"].map((k) => (
            <Stack key={k} gap={4} align="center">
              <div
                style={{
                  width: 64,
                  height: 40,
                  borderRadius: `var(--r-${k})`,
                  border: "1px solid var(--border-strong)",
                  background: "var(--bg-panel)",
                }}
              />
              <span className={s.name}>--r-{k}</span>
            </Stack>
          ))}
        </Group>
      </Section>
      <Section title="Elevation">
        <Group gap="lg">
          {["sm", "card", "float"].map((k) => (
            <Stack key={k} gap={6} align="center">
              <div
                style={{
                  width: 120,
                  height: 64,
                  borderRadius: "var(--r-md)",
                  background: "var(--bg-solid)",
                  boxShadow: `var(--shadow-${k})`,
                }}
              />
              <span className={s.name}>--shadow-{k}</span>
            </Stack>
          ))}
        </Group>
      </Section>
    </Stack>
  ),
};
