/**
 * Why: what an ability called stands on its card while it is there, with its Życie at hand: a totem in a fight is not
 * worth a trip to another tab. It is the same companion as on the companions tab; its name opens the whole card.
 * Use in: AbilityCard on the player's own sheet.
 * Keep out: calling and replacing (./summoning), numbers (domain/companions).
 */
import { useFormulaValues } from "@/components/shared/FormulaText";
import {
  companionHealth,
  companionView,
} from "@/domain/companions/companionStats";
import { goesWithTime } from "@/domain/companions/standing";
import { useCharacterStore } from "@/store/characterStore";
import type { Companion } from "@/types/companions";
import { Dialog, IconButton, PlainButton } from "@/ui";
import { Shield, Trash2 } from "lucide-react";
import { useState } from "react";
import s from "./CalledCompanions.module.css";
import { CompanionCard } from "./CompanionCard";
import { CompanionPortrait } from "./CompanionDetails";
import { HealthBar } from "./HealthBar";

function Called({
  companion,
  isOver,
}: { companion: Companion; isOver: boolean }) {
  const companions = useCharacterStore((state) => state.character.companions);
  const removeCompanion = useCharacterStore((state) => state.removeCompanion);
  const values = useFormulaValues();
  const [open, setOpen] = useState(false);
  const view = companionView(companion, companions);
  const health = companionHealth(companion, view, values);
  const { armor } = view.block.stats;
  return (
    <li className={s.row} data-companion={companion.id}>
      <CompanionPortrait
        image={view.image}
        standing={view.creature?.standing}
        className={s.portrait}
      />
      <PlainButton
        className={s.name}
        aria-label={`Otwórz: ${view.name}`}
        onClick={() => setOpen(true)}
      >
        <b>{view.name}</b>
        {armor ? (
          <span className={s.armor}>
            <Shield size={13} aria-hidden /> Pancerz {armor}
          </span>
        ) : null}
        {isOver && goesWithTime(companion.creatureId) ? (
          <span className={s.over}>Czas minął</span>
        ) : null}
      </PlainButton>
      <IconButton
        size="sm"
        variant="subtle"
        tooltip="Usuń"
        aria-label={`Usuń: ${view.name}`}
        onClick={() => removeCompanion(companion.id)}
      >
        <Trash2 size={15} />
      </IconButton>
      {health ? (
        <div className={s.health}>
          <HealthBar companion={companion} view={view} health={health} />
        </div>
      ) : null}
      {open ? (
        <Dialog opened onClose={() => setOpen(false)} title="Towarzysz">
          <CompanionCard companion={companion} />
        </Dialog>
      ) : null}
    </li>
  );
}

export function CalledCompanions({
  abilityId,
  isOver,
}: {
  abilityId: string;
  /** The ability's time has run out. */
  isOver: boolean;
}) {
  const companions = useCharacterStore((state) => state.character.companions);
  const called = companions.filter(
    ({ active, calledBy }) => active && calledBy === abilityId,
  );
  return called.length ? (
    <ul className={s.list} aria-label="Przywołane">
      {called.map((companion) => (
        <Called key={companion.id} companion={companion} isOver={isOver} />
      ))}
    </ul>
  ) : null;
}
