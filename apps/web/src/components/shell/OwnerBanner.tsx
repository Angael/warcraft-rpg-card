/**
 * Why: make it impossible to miss that the open character is another player's (admin view) and that edits save
 * into their account. Shown under the top bar on every route while an owner is set.
 * Use in: App frame only.
 * Keep out: save routing (persistence/characterSync).
 */
import {
  ownerLabel,
  useCharacterOwnerStore,
} from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import { Button } from "@/ui";
import { ShieldAlert } from "lucide-react";
import { useNavigate } from "react-router";
import classes from "./OwnerBanner.module.css";

export function OwnerBanner() {
  const owner = useCharacterOwnerStore((s) => s.owner);
  const name = useCharacterStore((s) => s.character.name);
  const navigate = useNavigate();
  if (!owner) return null;
  return (
    <output className={classes.banner}>
      <ShieldAlert size={18} className={classes.icon} />
      <span className={classes.text}>
        <strong>{name || "Postać"}</strong> należy do gracza{" "}
        <strong>{ownerLabel(owner)}</strong>
        {owner.name ? (
          <span className={classes.email}> ({owner.email})</span>
        ) : null}
        . Zmiany zapisują się na koncie tego gracza.
      </span>
      <Button
        size="compact-sm"
        variant="light"
        tone="warning"
        onClick={() => navigate("/admin")}
      >
        Panel admina
      </Button>
    </output>
  );
}
