/** Group active effects by their source for the characteristic and magic skill popovers. */
import { signedOrZero } from "@/lib/signed";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import type { Characteristic } from "@/types/enums";
import ed from "./statEditor.module.css";

export function EquipmentSources({ stat }: { stat: Characteristic | "UM" }) {
  const { equipmentEffects } = useDerivedCharacter();
  const groups = new Map<string, string[]>();
  let total = 0;
  for (const { target, label, amount } of equipmentEffects) {
    if (
      target.kind === "characteristic"
        ? target.stat !== stat
        : target.kind !== "um" || stat !== "UM"
    )
      continue;
    total += amount;
    groups.set(label, [...(groups.get(label) ?? []), signedOrZero(amount)]);
  }
  return (
    <div className={ed.sources}>
      <div>
        <b>Ekwipunek</b>
        <b aria-label={`${stat} ekwipunek`} className={ed.fixed}>
          {signedOrZero(total)}
        </b>
      </div>
      {[...groups].map(([name, amounts]) => (
        <div key={name}>
          <span>{name}</span>
          <span>{amounts.join(", ")}</span>
        </div>
      ))}
    </div>
  );
}
