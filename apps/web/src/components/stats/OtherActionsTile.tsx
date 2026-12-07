import battleClasses from "@/components/tabs/BattleTab.module.css";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { ruleExcerpt, ruleList } from "@/lib/handbookRules";
/**
 * Why: keep the most common non-attack battle actions visible next to other combat quick references.
 * Use in: battle-focused layouts that need fast reminders for utility and tempo actions.
 * Keep out: class abilities, item-specific rules, and full combat procedure explanations.
 */
import { Stack, Text, Tooltip, UiTile } from "@/ui";
import { Hand, ShieldPlus, Sparkles } from "lucide-react";

interface BattleAction {
  eyebrow: string;
  title: string;
  body: string;
  /** The full rule, when the card shows only its main sentence. */
  tooltip?: string;
}

const REACTIONS = "keyword:reakcja";

const OTHER_ACTIONS: readonly BattleAction[] = [
  ...ruleList("keyword:akcje_inne").map(({ name, note, text }) => ({
    eyebrow: note ?? "Najczęściej 0,5 tury",
    title: name,
    body: text,
  })),
  {
    eyebrow: "Akcja Reakcji",
    title: "Blok",
    body: ruleExcerpt(REACTIONS, "Blok to szansa", "Blok jest reakcją"),
    tooltip: GAME_TOOLTIPS.blok,
  },
  {
    eyebrow: "Akcja Reakcji",
    title: "Atak Okazji",
    body: ruleExcerpt(REACTIONS, "Umożliwia zaatakowanie", "Jeśli wróg"),
    tooltip: GAME_TOOLTIPS.atakOkazji,
  },
];

export function OtherActionsTile() {
  return (
    <UiTile
      title="Akcje typu Inne"
      titleIcon={<Hand size={18} />}
      collapsible={false}
    >
      <Stack gap="md">
        <div className={battleClasses.ruleGrid}>
          {OTHER_ACTIONS.map((action, index) => (
            <Tooltip
              key={action.title}
              label={action.tooltip}
              disabled={!action.tooltip}
              size="lg"
            >
              <div className={battleClasses.ruleCard}>
                <Text className={battleClasses.ruleCardEyebrow}>
                  {action.eyebrow}
                </Text>
                <Text className={battleClasses.ruleCardTitle}>
                  {action.title}
                </Text>
                <Text size="sm" className={battleClasses.ruleCardBody}>
                  {action.body}
                </Text>
                {index % 3 === 0 ? (
                  <Sparkles
                    size={14}
                    className={battleClasses.ruleCardCorner}
                  />
                ) : (
                  <ShieldPlus
                    size={14}
                    className={battleClasses.ruleCardCorner}
                  />
                )}
              </div>
            </Tooltip>
          ))}
        </div>
      </Stack>
    </UiTile>
  );
}
