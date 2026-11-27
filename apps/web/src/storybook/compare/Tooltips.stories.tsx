import { AbilityHoverCard } from "@/components/tabs/classTab/OptionEffects";
/**
 * Every tooltip flavour the app has today (left) next to the unified `Tooltip` (right).
 * Use this to sign off on the new component before migrating call sites.
 */
import { BetterTooltip } from "@/components/ui/BetterTooltip";
import {
  Badge,
  Card,
  Group,
  Stack,
  Text,
  Title,
  Tooltip,
} from "@/components/ui/primitives";
import { ABILITY_REGISTRY_BY_ID } from "@/lib/abilityCatalog";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { EntryPreview } from "@/wiki/components/Entry";
import previewCss from "@/wiki/components/HoverPreviewLayer.module.css";
import { useHandbook } from "@/wiki/lib/loadHandbook";
import { ActionIcon } from "@mantine/core";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Trash2 } from "lucide-react";
import { type ReactNode, useState } from "react";

const meta = {
  title: "Compare/Tooltips",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Row({
  name,
  where,
  legacy,
  next,
}: {
  name: string;
  where: string;
  legacy: ReactNode;
  next: ReactNode;
}) {
  return (
    <Card padding="md">
      <Stack gap="sm">
        <div>
          <Title order={4}>{name}</Title>
          <Text size="xs" c="dimmed">
            {where}
          </Text>
        </div>
        <Group grow align="flex-start" gap="lg">
          <Stack gap={6}>
            <Badge color="gray" variant="outline" size="sm">
              Teraz
            </Badge>
            <div style={{ padding: "12px 0" }}>{legacy}</div>
          </Stack>
          <Stack gap={6}>
            <Badge color="teal" size="sm">
              Nowy Tooltip
            </Badge>
            <div style={{ padding: "12px 0" }}>{next}</div>
          </Stack>
        </Group>
      </Stack>
    </Card>
  );
}

const sampleAbility =
  Object.values(ABILITY_REGISTRY_BY_ID).find(
    (a) => (a.description?.length ?? 0) > 120,
  ) ?? Object.values(ABILITY_REGISTRY_BY_ID)[0];

function WikiPreviewPair() {
  const hb = useHandbook();
  const [kind, setKind] = useState<string>();
  if (!hb) return <Text size="sm">Ładowanie podręcznika…</Text>;
  const kinds = [...hb.byKind.keys()].filter((k) => k !== "table");
  const k = kind ?? kinds[0];
  const entry = hb.byKind.get(k as never)?.[0];
  if (!entry) return null;
  return (
    <Stack gap="sm">
      <select
        value={k}
        onChange={(e) => setKind(e.target.value)}
        style={{ maxWidth: 220 }}
      >
        {kinds.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
      <Group grow align="flex-start" gap="lg">
        <Stack gap={6}>
          <Badge color="gray" variant="outline" size="sm">
            Teraz (HoverPreviewLayer, statycznie)
          </Badge>
          <div
            className={`${previewCss.card}`}
            data-placed=""
            style={{ position: "relative", width: 420, maxHeight: 360 }}
          >
            <EntryPreview entry={entry} />
          </div>
        </Stack>
        <Stack gap={6}>
          <Badge color="teal" size="sm">
            Nowy Tooltip (najedź)
          </Badge>
          <Tooltip
            wrap="dotted"
            size="xl"
            maxHeight={520}
            placement="bottom-start"
            content={<EntryPreview entry={entry} />}
          >
            {entry.name}
          </Tooltip>
        </Stack>
      </Group>
    </Stack>
  );
}

export const AllVariants: Story = {
  render: () => (
    <Stack gap="md" maw={1100}>
      <Text size="sm" c="dimmed">
        Najedź na elementy. Lewa kolumna to obecne implementacje (Mantine
        Tooltip/HoverCard, własna warstwa wiki, natywne title=), prawa to jeden
        komponent `Tooltip`.
      </Text>

      <Row
        name="1. Krótka podpowiedź (ikonka)"
        where="BetterTooltip label=… — CharacterRow, AppSidebar, ~40 miejsc"
        legacy={
          <BetterTooltip label="Usuń z chmury">
            <ActionIcon variant="subtle" color="red">
              <Trash2 size={16} />
            </ActionIcon>
          </BetterTooltip>
        }
        next={
          <Tooltip label="Usuń z chmury">
            <button
              type="button"
              aria-label="Usuń z chmury"
              style={{
                all: "unset",
                cursor: "pointer",
                color: "var(--c-red-6)",
              }}
            >
              <Trash2 size={16} />
            </button>
          </Tooltip>
        }
      />

      <Row
        name="2. Wyjaśnienie zasady (multiline)"
        where="BetterTooltip multiline maw=380–460 — ExperiencePanel, AttackTile, LegendInputGrid, BattleMetricCell"
        legacy={
          <Text size="sm">
            Wsp.:{" "}
            <BetterTooltip
              label={GAME_TOOLTIPS.wspolczynnikDoswiadczenia}
              multiline
              maw={460}
            >
              <Text span style={{ cursor: "help" }}>
                115%
              </Text>
            </BetterTooltip>
          </Text>
        }
        next={
          <Text size="sm">
            Wsp.:{" "}
            <Tooltip
              wrap="dotted"
              size="lg"
              label={GAME_TOOLTIPS.wspolczynnikDoswiadczenia}
            >
              115%
            </Tooltip>
          </Text>
        }
      />

      <Row
        name="3. Rozbicie wzoru"
        where="FormulaText (wiki) — BetterTooltip z liniami składowych"
        legacy={
          <BetterTooltip
            multiline
            label={
              <>
                <div>10 + ZRC/2 + pancerz</div>
                <div>10 (bazowa)</div>
                <div>+3 (Zręczność 6 / 2)</div>
                <div>+1 (skórzana zbroja)</div>
              </>
            }
          >
            <span
              style={{
                fontWeight: 700,
                borderBottom: "1px dashed currentColor",
              }}
            >
              14
            </span>
          </BetterTooltip>
        }
        next={
          <Tooltip
            wrap="dotted"
            size="sm"
            title="10 + ZRC/2 + pancerz"
            label={"10 (bazowa)\n+3 (Zręczność 6 / 2)\n+1 (skórzana zbroja)"}
          >
            <b>14</b>
          </Tooltip>
        }
      />

      <Row
        name="4. Karta zdolności"
        where="AbilityHoverCard (Mantine HoverCard) — ClassTab opcje ścieżki, BonusSection"
        legacy={
          <AbilityHoverCard
            ability={{
              id: sampleAbility.id,
              name: sampleAbility.name,
              isPassive: Boolean(sampleAbility.isPassive),
            }}
          />
        }
        next={
          <Tooltip
            wrap="dotted"
            kicker="Zdolność"
            title={sampleAbility.name}
            aside={
              <Badge
                size="xs"
                color={sampleAbility.isPassive ? "blue" : "teal"}
              >
                {sampleAbility.isPassive ? "Pasywna" : "Aktywna"}
              </Badge>
            }
            label={sampleAbility.description || "Brak opisu."}
          >
            <Text span size="xs" c="dimmed">
              • Zdolność: {sampleAbility.name}
            </Text>
          </Tooltip>
        }
      />

      <Row
        name="5. Natywny title="
        where="KindMarker (wiki), kilka przycisków — przeglądarkowy dymek, bez stylu, nie działa na dotyku"
        legacy={
          <span
            title="Zaklęcie"
            style={{
              cursor: "help",
              padding: "2px 8px",
              border: "1px solid var(--line)",
              borderRadius: 999,
            }}
          >
            ✦
          </span>
        }
        next={
          <Tooltip label="Zaklęcie">
            <span
              style={{
                cursor: "help",
                padding: "2px 8px",
                border: "1px solid var(--line)",
                borderRadius: 999,
              }}
            >
              ✦
            </span>
          </Tooltip>
        }
      />

      <Card padding="md">
        <Stack gap="sm">
          <div>
            <Title order={4}>6. Podgląd hasła z podręcznika</Title>
            <Text size="xs" c="dimmed">
              HoverPreviewLayer — jedna delegowana warstwa dla tysięcy linków
              wiki. Po migracji warstwa zostaje (wydajność), ale renderuje
              `TooltipSurface`, więc wygląda identycznie jak reszta.
            </Text>
          </div>
          <WikiPreviewPair />
        </Stack>
      </Card>
    </Stack>
  ),
};
