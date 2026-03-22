/**
 * Why: keep the most common non-attack battle actions visible next to other combat quick references.
 * Use in: battle-focused layouts that need fast reminders for utility and tempo actions.
 * Keep out: class abilities, item-specific rules, and full combat procedure explanations.
 */
import { UiTile } from "@/components/UiTile";
import battleClasses from "@/components/tabs/BattleTab.module.css";
import { PanelHeader } from "@/components/ui/PanelHeader";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { Stack, Text } from "@mantine/core";
import { Hand, ShieldPlus, Sparkles } from "lucide-react";

const OTHER_ACTIONS = [
  {
    eyebrow: "0,5 tury",
    title: "Celowanie",
    body: "Zwiększa szansę na trafienie Strzału podstawowego o 10.",
    accent: "Akcja typu Inne",
    tooltip: GAME_TOOLTIPS.celowanie,
  },
  {
    eyebrow: "1 tura",
    title: "Skupienie",
    body: "Zwiększa szansę na sukces użycia kolejnej zdolności o 10.",
    accent: "Akcja typu Inne",
    tooltip: GAME_TOOLTIPS.skupienie,
  },
  {
    eyebrow: "1 tura",
    title: "Akcja defensywa",
    body: "Zwiększa liczbę akcji Reakcji do początku kolejnej tury o 1.",
    accent: "Akcja typu Inne",
    tooltip: GAME_TOOLTIPS.akcjaDefensywa,
  },
  {
    eyebrow: "1 tura",
    title: "Rozbrojenie",
    body: "Wykonujesz test przeciwstawny na WS + MBB w zwarciu. Jeśli osiągniesz więcej stopni sukcesu, wytrącasz broń z ręki przeciwnika.",
    accent: "Podniesienie broni zajmuje 0,5 tury",
    tooltip: GAME_TOOLTIPS.rozbrojenie,
  },
  {
    eyebrow: "Najczęściej 0,5 tury",
    title: "Użycie przedmiotu",
    body: "Używasz przedmiotu, np. dźwigni, mikstury albo artefaktu. Szczegóły zależą od typu przedmiotu.",
    accent: "Akcja typu Inne",
    tooltip: GAME_TOOLTIPS.uzyciePrzedmiotu,
  },
  {
    eyebrow: "0,5 tury",
    title: "Dobranie / Zmiana broni",
    body: "Dobierasz uzbrojenie do rąk z ekwipunku lub z pola obok siebie. Poprzednią broń możesz schować albo upuścić.",
    accent: "Akcja typu Inne",
    tooltip: GAME_TOOLTIPS.dobranieZmianaBroni,
  },
] as const;

export function OtherActionsTile() {
  return (
    <UiTile collapsible={false}>
      <Stack gap="md">
        <PanelHeader icon={<Hand size={16} />} title="Akcje typu Inne" />

        <div className={battleClasses.ruleGrid}>
          {OTHER_ACTIONS.map((action, index) => (
            <div
              key={action.title}
              className={battleClasses.ruleCard}
              title={action.tooltip}
            >
              <Text className={battleClasses.ruleCardEyebrow}>
                {action.eyebrow}
              </Text>
              <Text className={battleClasses.ruleCardTitle}>
                {action.title}
              </Text>
              <Text size="sm" className={battleClasses.ruleCardBody}>
                {action.body}
              </Text>
              <Text className={battleClasses.ruleCardAccent}>
                {action.accent}
              </Text>
              {index % 3 === 0 ? (
                <Sparkles size={14} className={battleClasses.ruleCardCorner} />
              ) : (
                <ShieldPlus
                  size={14}
                  className={battleClasses.ruleCardCorner}
                />
              )}
            </div>
          ))}
        </div>
      </Stack>
    </UiTile>
  );
}
