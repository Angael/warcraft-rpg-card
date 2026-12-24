/**
 * Everyone who fights or travels at the character's side: mounts on the left, summoned creatures and pets on
 * the right. Riding changes the character's own numbers (domain/engine/riding).
 */
import { CompanionsTile } from "@/components/companions/CompanionsTile";
import s from "./CompanionsTab.module.css";

export function CompanionsTab() {
  return (
    <div className={s.layout}>
      <CompanionsTile kind="mount" />
      <CompanionsTile kind="summon" />
    </div>
  );
}
