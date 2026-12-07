/**
 * Why: one category of skills on the Statystyki tab: the readable SkillList, with the full table (all ranks and
 * effects side by side, typed ranks) behind the pencil for level-up day.
 * Use in: StatsTab.
 */
import { SkillsTable } from "@/components/SkillsTable";
import type { SkillCategory } from "@/lib/skillReferenceData";
import { Dialog, IconButton, Stack, Switch, UiTile } from "@/ui";
import { Pencil } from "lucide-react";
import { type ReactNode, useState } from "react";
import { SkillList } from "./SkillList";

export function SkillsTile({
  category,
  title,
  icon,
}: {
  category: SkillCategory;
  title: string;
  icon: ReactNode;
}) {
  const [editing, setEditing] = useState(false);
  const [showAllEffects, setShowAllEffects] = useState(false);

  return (
    <UiTile
      title={title}
      titleIcon={icon}
      collapsible={false}
      rightSection={
        <IconButton
          tooltip="Edytuj wszystkie rangi"
          aria-label={`Edytuj wszystkie rangi: ${title}`}
          onClick={() => setEditing(true)}
        >
          <Pencil size={16} />
        </IconButton>
      }
    >
      <SkillList category={category} />

      <Dialog
        opened={editing}
        onClose={() => setEditing(false)}
        title={title}
        size={category === "advanced" ? "md" : "lg"}
      >
        <Stack gap="sm">
          {category !== "advanced" ? (
            <Switch
              label="Zobacz wszystkie efekty"
              checked={showAllEffects}
              onChange={(event) =>
                setShowAllEffects(event.currentTarget.checked)
              }
            />
          ) : null}
          <SkillsTable
            categories={[category]}
            showUnlearnedEffects={showAllEffects}
          />
        </Stack>
      </Dialog>
    </UiTile>
  );
}
